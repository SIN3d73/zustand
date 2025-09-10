import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type ThemeMode = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

type ThemeState = {
  mode: ThemeMode
  resolved: ResolvedTheme
  setMode: (mode: ThemeMode) => void
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const useThemeStore = create<ThemeState>()(
  persist((set, get) => {
      const initialResolved = getSystemTheme()

      if (typeof window !== 'undefined' && typeof window.matchMedia !== 'undefined') {
        const mql = window.matchMedia('(prefers-color-scheme: dark)')
        const handleChange = () => {
          if (get().mode === 'system') {
            const nextResolved = mql.matches ? 'dark' : 'light'
            set({resolved: nextResolved})
          }
        }
        try {
          mql.addEventListener?.('change', handleChange)
        } catch {
          // Safari < 14 fallback
          mql.addListener?.(handleChange)
        }
      }

      return {
        mode: 'system',
        resolved: initialResolved,
        setMode: (mode) => {
          const resolved = mode === 'system' ? getSystemTheme() : (mode as ResolvedTheme)
          set({mode, resolved})
        },
      }
    },
    {
      name: 'theme-store',
      storage: createJSONStorage(() => localStorage),
      partialize: ({resolved, mode}) => ({mode, resolved}),
    }
  )
)

// Selectors
export const selectThemeMode = (s: ThemeState) => s.mode
export const selectResolvedTheme = (s: ThemeState) => s.resolved
