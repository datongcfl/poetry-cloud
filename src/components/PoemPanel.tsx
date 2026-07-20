import { useStore } from '../store/useStore'
import { DYNASTY_COLORS } from '../data/poems'

export default function PoemPanel() {
  const poem = useStore(s => s.selectedPoem)
  const selectPoem = useStore(s => s.selectPoem)

  if (!poem) return null

  const dynastyColor = DYNASTY_COLORS[poem.dynasty] || '#ffffff'

  return (
    <div className="poem-panel">
      <button
        className="close-btn"
        onClick={() => selectPoem(null)}
        aria-label="关闭"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div className="poem-dynasty">
        <span style={{ color: dynastyColor, marginRight: 6 }}>&bull;</span>
        {poem.dynasty}
      </div>
      <div className="poem-title">{poem.title}</div>
      <div className="poem-poet">{poem.poet}</div>
      <div className="poem-content">{poem.content}</div>
    </div>
  )
}
