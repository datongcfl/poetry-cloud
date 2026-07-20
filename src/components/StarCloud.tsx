import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { poems, DYNASTY_COLORS, generatePositions, type Poem } from '../data/poems'
import { useStore } from '../store/useStore'

function createStarTexture(): THREE.Texture {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.2, 'rgba(255,255,255,0.8)')
  gradient.addColorStop(0.5, 'rgba(255,255,255,0.2)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(canvas)
}

function BackgroundStars() {
  const ref = useRef<THREE.Points>(null!)
  const positions = useMemo(() => {
    const count = 3000
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 200 + Math.random() * 300
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.01
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.8} color={0x444466} transparent opacity={0.6} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function PoemStar({ poem, position, color, texture }: {
  poem: Poem
  position: [number, number, number]
  color: string
  texture: THREE.Texture
}) {
  const meshRef = useRef<THREE.Sprite>(null!)
  const hovered = useStore(s => s.hoveredPoemId === poem.id)
  const setHovered = useStore(s => s.setHovered)
  const selectPoem = useStore(s => s.selectPoem)
  const activeDynasties = useStore(s => s.activeDynasties)
  const dimmed = activeDynasties.size > 0 && !activeDynasties.has(poem.dynasty)

  useFrame((state) => {
    if (meshRef.current) {
      const baseScale = hovered ? 2.5 : 1.5
      const pulse = Math.sin(state.clock.elapsedTime * 0.5 + poem.id) * 0.1
      meshRef.current.scale.setScalar(baseScale + pulse)
      const mat = meshRef.current.material as THREE.SpriteMaterial
      mat.opacity = dimmed ? 0.1 : (hovered ? 1 : 0.8)
    }
  })

  return (
    <sprite
      ref={meshRef}
      position={position}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(poem.id); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHovered(null); document.body.style.cursor = 'default' }}
      onClick={(e) => { e.stopPropagation(); selectPoem(poem) }}
    >
      <spriteMaterial map={texture} color={color} transparent depthWrite={false} />
    </sprite>
  )
}

function PoemStars({ texture }: { texture: THREE.Texture }) {
  const positions = useMemo(() => generatePositions(), [])

  return (
    <group>
      {poems.map((poem, i) => (
        <PoemStar
          key={poem.id}
          poem={poem}
          position={[positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]]}
          color={DYNASTY_COLORS[poem.dynasty] || '#ffffff'}
          texture={texture}
        />
      ))}
    </group>
  )
}

function CameraController() {
  const { camera } = useThree()
  const controlsRef = useRef<any>(null)
  const cameraTarget = useStore(s => s.cameraTarget)
  const setCameraTarget = useStore(s => s.setCameraTarget)

  useEffect(() => {
    if (cameraTarget && controlsRef.current) {
      const target = new THREE.Vector3(...cameraTarget)
      const offset = new THREE.Vector3(5, 3, 5)
      const startPos = camera.position.clone()
      const endPos = target.clone().add(offset)
      const startTarget = controlsRef.current.target.clone()
      let progress = 0

      const animate = () => {
        progress += 0.02
        if (progress >= 1) {
          progress = 1
          camera.position.copy(endPos)
          controlsRef.current.target.copy(target)
          controlsRef.current.update()
          setCameraTarget(null)
          return
        }
        const eased = 1 - Math.pow(1 - progress, 3)
        camera.position.lerpVectors(startPos, endPos, eased)
        controlsRef.current.target.lerpVectors(startTarget, target, eased)
        controlsRef.current.update()
        requestAnimationFrame(animate)
      }
      animate()
    }
  }, [cameraTarget])

  return <OrbitControls ref={controlsRef} enableDamping dampingFactor={0.05} rotateSpeed={0.5} zoomSpeed={0.8} minDistance={5} maxDistance={200} />
}

function Scene() {
  const starTexture = useMemo(() => createStarTexture(), [])

  return (
    <>
      <ambientLight intensity={0.5} />
      <BackgroundStars />
      <PoemStars texture={starTexture} />
      <CameraController />
    </>
  )
}

export default function StarCloud() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 10, 60], fov: 60, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor('#000005')
        }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
