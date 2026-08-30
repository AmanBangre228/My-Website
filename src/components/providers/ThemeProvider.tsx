// ─────────────────────────────────────────────────────────────────────────────
// ThemeProvider — React Context for "Color as Navigation"
//
// Sets data-theme on <html> and exposes the current theme to all children.
// Uses 'use client' because it reads/writes DOM attributes and manages state.
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react'
import type { ThemeName } from '@/types'

interface ThemeContextValue {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'lime',
  setTheme: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}

interface ThemeProviderProps {
  children: ReactNode
  initialTheme?: ThemeName
}

export function ThemeProvider({ children, initialTheme = 'lime' }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeName>(initialTheme)

  const setTheme = useCallback((next: ThemeName) => {
    if (next === theme) return

    const html = document.documentElement

    // Brief transition class so CSS variables animate smoothly
    html.classList.add('theme-transitioning')
    html.setAttribute('data-theme', next)
    setThemeState(next)

    const timer = setTimeout(() => {
      html.classList.remove('theme-transitioning')
    }, 800) // matches --transition-theme

    return () => clearTimeout(timer)
  }, [theme])

  // Apply initial theme on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
