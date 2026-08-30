// ─────────────────────────────────────────────────────────────────────────────
// useScrollReveal — Triggers a GSAP entrance animation when an element
// scrolls into view. Cleanup on unmount prevents memory leaks.
//
// Usage:
//   const ref = useScrollReveal<HTMLDivElement>({ y: 60 })
//   return <div ref={ref}>...</div>
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EASE_OUT_EXPO, DEFAULT_SCROLL_TRIGGER } from '@/lib/animations'

gsap.registerPlugin(ScrollTrigger)

interface UseScrollRevealOptions {
  y?:        number   // Starting vertical offset (px)
  x?:        number   // Starting horizontal offset (px)
  opacity?:  number   // Starting opacity
  duration?: number
  delay?:    number
  ease?:     string
  start?:    string   // ScrollTrigger start position
  once?:     boolean  // If false, reverses on scroll up
}

export function useScrollReveal<T extends HTMLElement>(
  options: UseScrollRevealOptions = {}
) {
  const ref = useRef<T>(null)

  const {
    y        = 50,
    x        = 0,
    opacity  = 0,
    duration = 1.0,
    delay    = 0,
    ease     = EASE_OUT_EXPO,
    start    = DEFAULT_SCROLL_TRIGGER.start,
    once     = false,
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const tween = gsap.fromTo(
      el,
      { opacity, y, x },
      {
        opacity: 1,
        y: 0,
        x: 0,
        duration,
        delay,
        ease,
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: once
            ? 'play none none none'
            : 'play none none reverse',
        },
      }
    )

    return () => {
      tween.kill()
      ScrollTrigger.getAll()
        .filter((st) => st.trigger === el)
        .forEach((st) => st.kill())
    }
  }, [y, x, opacity, duration, delay, ease, start, once])

  return ref
}
