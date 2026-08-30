// ─────────────────────────────────────────────────────────────────────────────
// ThemeController — Client Component that sets the active theme on mount.
// Used by Server Component pages to declare which theme they belong to.
// This is a "headless" component — renders nothing to the DOM.
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useEffect } from 'react'
import { useTheme } from '@/components/providers/ThemeProvider'
import type { ThemeName } from '@/types'

interface ThemeControllerProps {
  theme: ThemeName
}

export function ThemeController({ theme }: ThemeControllerProps) {
  const { setTheme } = useTheme()

  useEffect(() => {
    setTheme(theme)
  }, [theme, setTheme])

  // Renders nothing — side-effect only
  return null
}
