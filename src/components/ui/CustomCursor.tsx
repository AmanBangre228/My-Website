// ─────────────────────────────────────────────────────────────────────────────
// CustomCursor — Premium cursor that replaces the default browser cursor.
//
// Features:
//  • Small dot that follows mouse exactly
//  • Larger ring that lerps behind with easing (feels smooth and premium)
//  • Expands on interactive elements (buttons, links, project cards)
//  • Changes color to match active theme
//  • Hidden on touch devices
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useEffect, useRef } from 'react'
import styles from './CustomCursor.module.css'

export function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // --- State ---
    let mouseX = 0, mouseY = 0    // actual mouse position
    let ringX  = 0, ringY  = 0    // ring lerp position
    let rafId  = 0
    let isHovering = false

    const dot  = dotRef.current!
    const ring = ringRef.current!

    // --- Mouse move: update raw position ---
    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      // Dot follows instantly
      dot.style.transform  = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`
    }

    // --- Detect interactive elements ---
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [data-cursor="expand"]')) {
        isHovering = true
        ring.classList.add(styles.expand)
        dot.classList.add(styles.dotHide)
      }
    }

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [data-cursor="expand"]')) {
        isHovering = false
        ring.classList.remove(styles.expand)
        dot.classList.remove(styles.dotHide)
      }
    }

    // Click flash feedback
    const onClick = () => {
      ring.classList.add(styles.click)
      setTimeout(() => ring.classList.remove(styles.click), 300)
    }

    // --- RAF loop: ring lerps toward mouse ---
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const animate = () => {
      // Smooth factor: 0.12 = slow/premium, 0.2 = snappier
      ringX = lerp(ringX, mouseX, 0.12)
      ringY = lerp(ringY, mouseY, 0.12)
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`
      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)

    // Show cursor only after first mouse move
    const onFirstMove = () => {
      dot.style.opacity  = '1'
      ring.style.opacity = '1'
      document.removeEventListener('mousemove', onFirstMove)
    }

    document.addEventListener('mousemove', onFirstMove, { passive: true })
    document.addEventListener('mousemove', onMouseMove,  { passive: true })
    document.addEventListener('mouseover', onMouseOver,  { passive: true })
    document.addEventListener('mouseout',  onMouseOut,   { passive: true })
    document.addEventListener('click',     onClick)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('mousemove', onFirstMove)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout',  onMouseOut)
      document.removeEventListener('click',     onClick)
    }
  }, [])

  return (
    <>
      {/* Small dot — follows instantly */}
      <div ref={dotRef}  className={styles.dot}  aria-hidden="true" />
      {/* Larger ring — lerps behind with easing */}
      <div ref={ringRef} className={styles.ring} aria-hidden="true" />
    </>
  )
}
