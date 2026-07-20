import { DYNASTIES, DYNASTY_COLORS } from '../data/poems'
import { useStore } from '../store/useStore'

export default function DynastyFilter() {
  const activeDynasties = useStore(s => s.activeDynasties)
  const toggleDynasty = useStore(s => s.toggleDynasty)

  return (
    <div className="dynasty-filter">
      {DYNASTIES.map(d => {
        const isActive = activeDynasties.size === 0 || activeDynasties.has(d)
        const isSelected = activeDynasties.has(d)
        return (
          <div
            key={d}
            className={`dynasty-chip ${isActive ? 'active' : ''}`}
            style={{
              backgroundColor: isSelected ? DYNASTY_COLORS[d] + '22' : 'transparent',
              borderColor: isSelected ? DYNASTY_COLORS[d] + '88' : 'transparent',
            }}
            onClick={() => toggleDynasty(d)}
          >
            <span style={{
              display: 'inline-block',
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: DYNASTY_COLORS[d],
              marginRight: 6,
              verticalAlign: 'middle',
              opacity: isActive ? 1 : 0.3,
              boxShadow: isActive ? `0 0 6px ${DYNASTY_COLORS[d]}` : 'none',
              transition: 'opacity 0.25s ease-out',
            }} />
            {d}
          </div>
        )
      })}
    </div>
  )
}
