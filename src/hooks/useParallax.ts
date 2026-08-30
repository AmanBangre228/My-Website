// ─────────────────────────────────────────────────────────────────────────────
// useParallax — Moves an element at a fraction of the scroll speed,
// creating depth. Uses GSAP ScrollTrigger scrub for perfect sync.
//
// Usage:
//   const ref = useParallax<HTMLDivElement>(0.3) // 30% of scroll speed
//   return <div ref={ref}>...</div>
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * @param speed  0 = no movement (same as normal scroll)
 *               0.5 = moves at half scroll speed (subtle depth)
 *               -0.3 = moves opposite direction (foreground feel)
 */
export function useParallax<T extends HTMLElement>(speed: number = 0.3) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Reduce motion check
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const yMove = speed * 100 // convert speed to pixel range

    const tween = gsap.fromTo(
      el,
      { y: -yMove },
      {
        y: yMove,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end:   'bottom top',
          scrub: true,
        },
      }
    )

    return () => {
      tween.kill()
      ScrollTrigger.getAll()
        .filter((st) => st.trigger === el)
        .forEach((st) => st.kill())
    }
  }, [speed])

  return ref
}
