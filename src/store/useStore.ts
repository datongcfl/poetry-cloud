import { create } from 'zustand'
import type { Poem } from '../data/poems'

interface AppState {
  selectedPoem: Poem | null
  hoveredPoemId: number | null
  searchQuery: string
  activeDynasties: Set<string>
  cameraTarget: [number, number, number] | null
  selectPoem: (poem: Poem | null) => void
  setHovered: (id: number | null) => void
  setSearchQuery: (q: string) => void
  toggleDynasty: (d: string) => void
  setCameraTarget: (pos: [number, number, number] | null) => void
}

export const useStore = create<AppState>((set) => ({
  selectedPoem: null,
  hoveredPoemId: null,
  searchQuery: '',
  activeDynasties: new Set(),
  cameraTarget: null,
  selectPoem: (poem) => set({ selectedPoem: poem }),
  setHovered: (id) => set({ hoveredPoemId: id }),
  setSearchQuery: (q) => set({ searchQuery: q }),
  toggleDynasty: (d) => set((state) => {
    const next = new Set(state.activeDynasties)
    if (next.has(d)) next.delete(d)
    else next.add(d)
    return { activeDynasties: next }
  }),
  setCameraTarget: (pos) => set({ cameraTarget: pos }),
}))
