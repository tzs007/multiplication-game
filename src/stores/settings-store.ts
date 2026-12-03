import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const ALL_TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

type SettingsState = {
  tables: number[]
  toggleTable: (n: number) => void
  setAllTables: () => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      tables: ALL_TABLES,
      toggleTable: (n) =>
        set((s) => {
          if (s.tables.includes(n)) {
            return s.tables.length > 1 ? { tables: s.tables.filter((t) => t !== n) } : s
          }
          return { tables: [...s.tables, n].sort((x, y) => x - y) }
        }),
      setAllTables: () => set({ tables: ALL_TABLES }),
    }),
    { name: 'szorzo-settings', version: 1, partialize: (s) => ({ tables: s.tables }) },
  ),
)
