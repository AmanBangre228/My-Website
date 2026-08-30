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
    // Create Lenis instance with sensible defaults
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo out
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    })

    // Tell GSAP's ScrollTrigger to use Lenis's scroll position
    lenis.on('scroll', ScrollTrigger.update)

    // Hook Lenis into GSAP's ticker so they stay in sync
    const rafId = gsap.ticker.add((time) => {
      lenis.raf(time * 1000) // GSAP time is in seconds; Lenis expects ms
    })

    // Disable GSAP's built-in lag smoothing to avoid conflicts
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafId)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
