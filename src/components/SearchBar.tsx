import { useState, useMemo } from 'react'
import { poems, getPositionForPoem, type Poem } from '../data/poems'
import { useStore } from '../store/useStore'

export default function SearchBar() {
  const [open, setOpen] = useState(false)
  const searchQuery = useStore(s => s.searchQuery)
  const setSearchQuery = useStore(s => s.setSearchQuery)
  const selectPoem = useStore(s => s.selectPoem)
  const setCameraTarget = useStore(s => s.setCameraTarget)

  const results = useMemo(() => {
    if (!searchQuery.trim()) return []
    const q = searchQuery.trim().toLowerCase()
    return poems
      .filter(p =>
        p.poet.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
      )
      .slice(0, 20)
  }, [searchQuery])

  const handleSelect = (poem: Poem) => {
    selectPoem(poem)
    setCameraTarget(getPositionForPoem(poem.id))
    setSearchQuery('')
    setOpen(false)
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="搜索诗人 / 诗名 / 诗句"
        value={searchQuery}
        onChange={(e) => { setSearchQuery(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
      />
      {open && results.length > 0 && (
        <div className="search-results">
          {results.map(poem => (
            <div
              key={poem.id}
              className="search-result-item"
              onClick={() => handleSelect(poem)}
            >
              <div className="poet-name">{poem.poet} · {poem.dynasty}</div>
              <div className="poem-title">{poem.title}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
