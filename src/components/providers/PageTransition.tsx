// ─────────────────────────────────────────────────────────────────────────────
// PageTransition — Cinematic route-change animation
//
// Architecture:
//  • A fixed overlay panel sits above all content at z-index 200.
//  • On navigation: panel sweeps DOWN (enters from top, covers screen)
//    in the current page's accent color.
//  • New page mounts behind the panel.
//  • Panel then sweeps UP (exits through bottom), revealing the new page.
//
// This wraps {children} in the root layout.
// It is a Client Component because it reads pathname and manages animation state.
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { useTheme } from '@/components/providers/ThemeProvider'
import styles from './PageTransition.module.css'

// Map each route to its theme color for the overlay
const ROUTE_COLORS: Record<string, string> = {
  '/':        '#C8FF00',
  '/about':   '#FF2D78',
  '/work':    '#00C2FF',
  '/contact': '#ff7b00',
}

const ROUTE_NAMES: Record<string, string> = {
  '/':        'Home',
  '/about':   'About',
  '/work':    'Work',
  '/contact': 'Contact',
}

interface PageTransitionProps {
  children: React.ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname      = usePathname()
  const overlayRef    = useRef<HTMLDivElement>(null)
  const textRef       = useRef<HTMLDivElement>(null)
  const [displayPath, setDisplayPath] = useState(pathname)
  const isFirstRender = useRef(true)
  const { theme }     = useTheme()

  useEffect(() => {
    // Skip animation on first page load — just show content immediately
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    const overlay = overlayRef.current
    if (!overlay) return

    // Pick overlay color based on destination route
    const color = ROUTE_COLORS[pathname] ?? '#C8FF00'

    // Kill any ongoing animation
    gsap.killTweensOf(overlay)

    const tl = gsap.timeline()
    const textEl = textRef.current

    // Phase 1: Overlay sweeps DOWN covering the screen (old page disappears)
    tl.set(overlay, {
      backgroundColor: color,
      yPercent: -100,
      display: 'flex',
    })
    
    if (textEl) {
      tl.set(textEl, {
        opacity: 0,
        y: 20
      }, '<')
    }

    tl.to(overlay, {
      yPercent: 0,
      duration: 0.55,
      ease: 'power4.inOut',
      onComplete: () => {
        // Switch content while overlay is covering everything
        setDisplayPath(pathname)
      },
    })
    
    if (textEl) {
      // Fade text in
      tl.to(textEl, {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: 'power2.out'
      }, '-=0.2')
      
      // Hold to read text
      tl.to(textEl, { duration: 0.2 })
      
      // Fade text out
      tl.to(textEl, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: 'power2.in'
      })
    } else {
      // Brief hold so new page has time to mount
      tl.to(overlay, { duration: 0.15 })
    }

    // Phase 2: Overlay sweeps DOWN out of view revealing the new page
    tl.to(overlay, {
      yPercent: 100,
      duration: 0.6,
      ease: 'power4.inOut',
      onComplete: () => {
        gsap.set(overlay, { display: 'none' })
      },
    }, textEl ? '-=0.1' : undefined)
  }, [pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Transition overlay — covers entire viewport during navigation */}
      <div
        ref={overlayRef}
        className={styles.overlay}
        aria-hidden="true"
      >
        <div 
          ref={textRef} 
          className={styles.overlayText}
          style={{ color: pathname === '/' ? '#111111' : '#ffffff' }}
        >
          {ROUTE_NAMES[pathname] || 'Loading...'}
        </div>
      </div>
      {/* Page content — rendered immediately, revealed by overlay exit */}
      <div key={displayPath} className={styles.content}>
        {children}
      </div>
    </>
  )
}
