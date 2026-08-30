'use client'
// ─────────────────────────────────────────────────────────────────────────────
// PageTransition — Cinematic two-panel wipe with GIANT centered Sdasian font
//
// Design:
//  • Top + bottom panels slam in from edges (0.75s, slow)
//  • A FULL-SCREEN overlay sits at z:501 with the route name centered
//  • Route number ticks in above the name
//  • Both panels retract outward revealing the new page (0.8s)
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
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
  // The text layer is FIXED, full-screen, centered — sits above both panels
  const textLayerRef  = useRef<HTMLDivElement>(null)
  const nameRef       = useRef<HTMLDivElement>(null)
  const numRef        = useRef<HTMLDivElement>(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    const top       = topRef.current
    const bottom    = bottomRef.current
    const textLayer = textLayerRef.current
    const nameEl    = nameRef.current
    const numEl     = numRef.current
    if (!top || !bottom || !textLayer) return

    const color     = ROUTE_COLORS[pathname] ?? '#C8FF00'
    const textColor = pathname === '/' ? '#111111' : '#ffffff'

    gsap.killTweensOf([top, bottom, nameEl, numEl, textLayer])

    const tl = gsap.timeline({ defaults: { ease: 'power4.inOut' } })

    // ── INIT ─────────────────────────────────────────────────────────────────
    tl.set([top, bottom], { backgroundColor: color, display: 'block' })
    tl.set(textLayer,  { display: 'flex' })
    tl.set(top,        { yPercent: -100 })
    tl.set(bottom,     { yPercent:  100 })
    if (nameEl) tl.set(nameEl, { opacity: 0, y: 80, color: textColor }, '<')
    if (numEl)  tl.set(numEl,  { opacity: 0, color: textColor }, '<')

    // ── ENTER (0.75s) — panels slam toward center ──────────────────────────
    tl.to(top,    { yPercent: 0, duration: 0.75 }, '<')
    tl.to(bottom, { yPercent: 0, duration: 0.75 }, '<')

    // ── TEXT IN (after panels meet) ───────────────────────────────────────
    if (numEl)  tl.to(numEl,  { opacity: 1, duration: 0.35, ease: 'power2.out' }, '-=0.1')
    if (nameEl) tl.to(nameEl, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, '<0.05')

    // ── HOLD ──────────────────────────────────────────────────────────────
    tl.to({}, { duration: 0.45 })

    // ── TEXT OUT ──────────────────────────────────────────────────────────
    if (nameEl) tl.to(nameEl, { opacity: 0, y: -60, duration: 0.4, ease: 'power2.in' })
    if (numEl)  tl.to(numEl,  { opacity: 0, duration: 0.3, ease: 'power2.in' }, '<')

    // ── EXIT (0.8s) — panels fly apart ────────────────────────────────────
    tl.to(top,    { yPercent: -100, duration: 0.8,
      onComplete: () => gsap.set([top, textLayer], { display: 'none' })
    }, '-=0.1')
    tl.to(bottom, { yPercent: 100, duration: 0.8,
      onComplete: () => gsap.set(bottom, { display: 'none' })
    }, '<')

  }, [pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Top strip — colored panel */}
      <div ref={topRef} className={styles.panelTop} aria-hidden="true" />

      {/* Bottom strip — colored panel */}
      <div ref={bottomRef} className={styles.panelBottom} aria-hidden="true" />

      {/* Centered text layer — sits ABOVE both panels, full-viewport */}
      <div ref={textLayerRef} className={styles.textLayer} aria-hidden="true">
        <div className={styles.textInner}>
          <div ref={numRef} className={styles.routeNum}>
            {ROUTE_NUMS[pathname] ?? '01'}
          </div>
          <div ref={nameRef} className={styles.routeName}>
            {ROUTE_NAMES[pathname] ?? ''}
          </div>
        </div>
      </div>

      {/* Page content */}
      <div className={styles.content}>
        {children}
      </div>
    </>
  )
}
