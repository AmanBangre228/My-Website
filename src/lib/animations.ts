// ─────────────────────────────────────────────────────────────────────────────
// Shared GSAP animation presets — centralized so all components
// use the same timing, easing, and naming conventions.
// Import specific presets rather than duplicating magic numbers.
// ─────────────────────────────────────────────────────────────────────────────

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ── Easing presets ────────────────────────────────────────────────────────────
export const EASE_OUT_EXPO  = 'power4.out'
export const EASE_OUT_QUART = 'power3.out'
export const EASE_IN_OUT    = 'power2.inOut'
export const EASE_ELASTIC   = 'elastic.out(1, 0.4)'

// ── Duration presets (seconds) ────────────────────────────────────────────────
export const DUR_FAST   = 0.35
export const DUR_BASE   = 0.65
export const DUR_SLOW   = 1.0
export const DUR_CINEMA = 1.4

// ── Default ScrollTrigger settings used across reveal animations ──────────────
export const DEFAULT_SCROLL_TRIGGER = {
  start: 'top 88%',
  end:   'top 40%',
  toggleActions: 'play none none reverse',
} as const

// ── Reveal from below — the most common entrance animation ────────────────────
export function revealFromBelow(
  target: gsap.TweenTarget,
  options?: {
    y?: number
    duration?: number
    delay?: number
    stagger?: number
    ease?: string
    scrollTrigger?: gsap.DOMTarget | ScrollTrigger.Vars
  }
) {
  const {
    y        = 50,
    duration = DUR_SLOW,
    delay    = 0,
    stagger  = 0,
    ease     = EASE_OUT_EXPO,
    scrollTrigger,
  } = options ?? {}

  return gsap.fromTo(
    target,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      stagger,
      ease,
      scrollTrigger,
    }
  )
}

// ── Clip-path reveal — great for headlines and images ────────────────────────
export function clipReveal(
  target: gsap.TweenTarget,
  options?: {
    direction?: 'up' | 'down' | 'left' | 'right'
    duration?: number
    delay?: number
    scrollTrigger?: gsap.DOMTarget | ScrollTrigger.Vars
  }
) {
  const { direction = 'up', duration = DUR_SLOW, delay = 0, scrollTrigger } = options ?? {}

  const clipMap = {
    up:    ['inset(100% 0 0 0)', 'inset(0% 0 0 0)'],
    down:  ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'],
    left:  ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'],
    right: ['inset(0 0 0 100%)', 'inset(0 0 0 0%)'],
  }

  return gsap.fromTo(
    target,
    { clipPath: clipMap[direction][0] },
    {
      clipPath: clipMap[direction][1],
      duration,
      delay,
      ease: EASE_OUT_EXPO,
      scrollTrigger,
    }
  )
}

// ── Staggered children reveal ─────────────────────────────────────────────────
export function staggerReveal(
  parent: gsap.DOMTarget,
  childSelector: string,
  options?: {
    y?: number
    stagger?: number
    duration?: number
    delay?: number
    scrollTrigger?: gsap.DOMTarget | ScrollTrigger.Vars
  }
) {
  const {
    y        = 40,
    stagger  = 0.08,
    duration = DUR_BASE,
    delay    = 0,
    scrollTrigger,
  } = options ?? {}

  return gsap.fromTo(
    `${parent} ${childSelector}`,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      stagger,
      duration,
      delay,
      ease: EASE_OUT_EXPO,
      scrollTrigger,
    }
  )
}
