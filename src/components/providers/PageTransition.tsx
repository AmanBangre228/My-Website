// ─────────────────────────────────────────────────────────────────────────────
// PageTransition — Cinematic route-change animation
//
// Design:
//  • Two-panel wipe: accent-color overlay splits into top + bottom strips
//  • Route number ticks up (01 → 02 → 03 → 04) on the overlay
//  • Route name slams in with Sdasian-WyDon, then slams out
//  • Panels retract opposite directions revealing the new page
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { useTheme } from '@/components/providers/ThemeProvider'
import styles from './PageTransition.module.css'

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

const ROUTE_NUMS: Record<string, string> = {
  '/':        '01',
  '/about':   '02',
  '/work':    '03',
  '/contact': '04',
}

interface PageTransitionProps {
  children: React.ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname      = usePathname()
  const topRef        = useRef<HTMLDivElement>(null)
  const bottomRef     = useRef<HTMLDivElement>(null)
  const nameRef       = useRef<HTMLDivElement>(null)
  const numRef        = useRef<HTMLDivElement>(null)
  const isFirstRender = useRef(true)
  const { theme }     = useTheme()

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    const top    = topRef.current
    const bottom = bottomRef.current
    const nameEl = nameRef.current
    const numEl  = numRef.current
    if (!top || !bottom) return

    const color    = ROUTE_COLORS[pathname] ?? '#C8FF00'
    const isDark   = pathname === '/'
    const textColor = isDark ? '#111111' : '#ffffff'

    gsap.killTweensOf([top, bottom, nameEl, numEl])

    const tl = gsap.timeline()

    // ── ENTER: panels slam in from top + bottom simultaneously ───────────────
    tl.set([top, bottom], { backgroundColor: color, display: 'flex' })
    tl.set(top,    { yPercent: -100 })
    tl.set(bottom, { yPercent: 100 })

    if (nameEl) tl.set(nameEl, { opacity: 0, y: 60, color: textColor }, '<')
    if (numEl)  tl.set(numEl,  { opacity: 0, color: textColor }, '<')

    tl.to(top,    { yPercent: 0,  duration: 0.5, ease: 'power4.inOut' }, '<')
    tl.to(bottom, { yPercent: 0,  duration: 0.5, ease: 'power4.inOut' }, '<')

    // ── Text animates in once panels meet ────────────────────────────────────
    if (numEl) {
      tl.to(numEl, { opacity: 1, duration: 0.25, ease: 'power2.out' }, '-=0.05')
    }
    if (nameEl) {
      tl.to(nameEl, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, '<0.05')
    }

    // ── Hold ─────────────────────────────────────────────────────────────────
    tl.to({}, { duration: 0.28 })

    // ── Text exits ───────────────────────────────────────────────────────────
    if (nameEl) {
      tl.to(nameEl, { opacity: 0, y: -40, duration: 0.3, ease: 'power2.in' })
    }
    if (numEl) {
      tl.to(numEl, { opacity: 0, duration: 0.2, ease: 'power2.in' }, '<')
    }

    // ── EXIT: panels retract opposite directions ──────────────────────────────
    tl.to(top,    { yPercent: 100,  duration: 0.55, ease: 'power4.inOut',
      onComplete: () => gsap.set(top, { display: 'none' })
    }, '-=0.05')
    tl.to(bottom, { yPercent: -100, duration: 0.55, ease: 'power4.inOut',
      onComplete: () => gsap.set(bottom, { display: 'none' })
    }, '<')

  }, [pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Top panel */}
      <div ref={topRef} className={styles.panelTop} aria-hidden="true">
        <div ref={numRef} className={styles.routeNum}>
          {ROUTE_NUMS[pathname] ?? '01'}
        </div>
        <div ref={nameRef} className={styles.routeName}>
          {ROUTE_NAMES[pathname] ?? 'Loading'}
        </div>
      </div>

      {/* Bottom panel — mirrors top */}
      <div ref={bottomRef} className={styles.panelBottom} aria-hidden="true" />

      {/* Page content */}
      <div className={styles.content}>
        {children}
      </div>
    </>
  )
}
