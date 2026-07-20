import { useStore } from '../store/useStore'

export default function PoemPanel() {
  const poem = useStore(s => s.selectedPoem)
  const selectPoem = useStore(s => s.selectPoem)

  if (!poem) return null

  return (
    <div className="poem-panel">
      <button className="close-btn" onClick={() => selectPoem(null)}>x</button>
      <div className="poem-dynasty">{poem.dynasty}</div>
      <div className="poem-title">{poem.title}</div>
      <div className="poem-poet">{poem.poet}</div>
      <div className="poem-content">{poem.content}</div>
    </div>
  )
}
