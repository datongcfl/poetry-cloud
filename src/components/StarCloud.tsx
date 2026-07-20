import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { poems, DYNASTY_COLORS, generatePositions, type Poem } from '../data/poems'
import { useStore } from '../store/useStore'

function createStarTexture(): THREE.Texture {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.1, 'rgba(255,255,255,0.95)')
  gradient.addColorStop(0.25, 'rgba(255,255,255,0.6)')
  gradient.addColorStop(0.5, 'rgba(255,255,255,0.15)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 128, 128)
  ctx.beginPath()
  ctx.arc(64, 64, 2, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(255,255,255,1)'
  ctx.fill()
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

function BackgroundStars() {
  const ref = useRef<THREE.Points>(null!)
  const { positions, sizes } = useMemo(() => {
    const count = 5000
    const pos = new Float32Array(count * 3)
    const sz = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const r = 200 + Math.random() * 400
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
      sz[i] = Math.random() * 1.5 + 0.3
    }
    return { positions: pos, sizes: sz }
  }, [])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.008
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={1.2} color={0x556677} transparent opacity={0.5} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

function NebulaCloud() {
  const ref = useRef<THREE.Points>(null!)
  const positions = useMemo(() => {
    const count = 800
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 30 + Math.random() * 120
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 0.6
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.3
      arr[i * 3 + 2] = r * Math.cos(phi) * 0.6
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.005
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={3} color={0x1a1530} transparent opacity={0.3} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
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
  const glowRef = useRef<THREE.Sprite>(null!)
  const hovered = useStore(s => s.hoveredPoemId === poem.id)
  const selected = useStore(s => s.selectedPoem?.id === poem.id)
  const setHovered = useStore(s => s.setHovered)
  const selectPoem = useStore(s => s.selectPoem)
  const activeDynasties = useStore(s => s.activeDynasties)
  const dimmed = activeDynasties.size > 0 && !activeDynasties.has(poem.dynasty)

  useFrame((state) => {
    if (meshRef.current) {
      const baseScale = hovered ? 3 : (selected ? 2.8 : 1.8)
      const pulse = Math.sin(state.clock.elapsedTime * 0.4 + poem.id * 0.5) * 0.12
      meshRef.current.scale.setScalar(baseScale + pulse)
      const mat = meshRef.current.material as THREE.SpriteMaterial
      mat.opacity = dimmed ? 0.08 : (hovered || selected ? 1 : 0.85)
    }
    if (glowRef.current) {
      const glowScale = hovered ? 6 : (selected ? 5.5 : 3.5)
      glowRef.current.scale.setScalar(glowScale + Math.sin(state.clock.elapsedTime * 0.3 + poem.id) * 0.3)
      const mat = glowRef.current.material as THREE.SpriteMaterial
      mat.opacity = dimmed ? 0.02 : (hovered || selected ? 0.25 : 0.1)
    }
  })

  return (
    <group position={position}>
      <sprite
        ref={glowRef}
        scale={[3.5, 3.5, 3.5]}
      >
        <spriteMaterial map={texture} color={color} transparent opacity={0.1} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <sprite
        ref={meshRef}
        scale={[1.8, 1.8, 1.8]}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(poem.id); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(null); document.body.style.cursor = 'default' }}
        onClick={(e) => { e.stopPropagation(); selectPoem(poem) }}
      >
        <spriteMaterial map={texture} color={color} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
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
      const offset = new THREE.Vector3(6, 4, 6)
      const startPos = camera.position.clone()
      const endPos = target.clone().add(offset)
      const startTarget = controlsRef.current.target.clone()
      let progress = 0

      const animate = () => {
        progress += 0.018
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

  return <OrbitControls ref={controlsRef} enableDamping dampingFactor={0.06} rotateSpeed={0.5} zoomSpeed={0.8} minDistance={5} maxDistance={250} autoRotate autoRotateSpeed={0.15} />
}

function Scene() {
  const starTexture = useMemo(() => createStarTexture(), [])

  return (
    <>
      <ambientLight intensity={0.3} />
      <BackgroundStars />
      <NebulaCloud />
      <PoemStars texture={starTexture} />
      <CameraController />
    </>
  )
}

export default function StarCloud() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 15, 70], fov: 60, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor('#000005')
        }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
