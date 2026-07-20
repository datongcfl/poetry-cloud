import { DYNASTIES, DYNASTY_COLORS } from '../data/poems'
import { useStore } from '../store/useStore'

export default function DynastyFilter() {
  const activeDynasties = useStore(s => s.activeDynasties)
  const toggleDynasty = useStore(s => s.toggleDynasty)

  return (
    <div className="dynasty-filter">
      {DYNASTIES.map(d => (
        <div
          key={d}
          className={`dynasty-chip ${activeDynasties.size === 0 || activeDynasties.has(d) ? 'active' : ''}`}
          style={{
            backgroundColor: activeDynasties.has(d)
              ? DYNASTY_COLORS[d] + '33'
              : 'transparent',
            borderColor: activeDynasties.has(d)
              ? DYNASTY_COLORS[d]
              : 'transparent',
          }}
          onClick={() => toggleDynasty(d)}
        >
          {d}
        </div>
      ))}
    </div>
  )
}
