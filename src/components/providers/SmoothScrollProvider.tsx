// ─────────────────────────────────────────────────────────────────────────────
// SmoothScrollProvider — Initializes Lenis and syncs it with GSAP ScrollTrigger
//
// Must be a Client Component because it uses browser APIs (window, RAF).
// Wraps children without adding any DOM element.
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger once at module level
gsap.registerPlugin(ScrollTrigger)

interface SmoothScrollProviderProps {
  children: ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,          // was 1.2 — snappier without feeling abrupt
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,   // was 2 — less twitchy on mobile
    })

    lenis.on('scroll', ScrollTrigger.update)

    const rafId = gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    // Keep default lag smoothing (500, 33) — disabling it causes jitter spikes
    // when GPU frames are heavy (WebGL scenes)
    gsap.ticker.lagSmoothing(500, 33)

    return () => {
      gsap.ticker.remove(rafId)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
