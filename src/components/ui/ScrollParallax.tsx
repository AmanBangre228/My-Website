'use client'
// ─────────────────────────────────────────────────────────────────────────────
// ScrollParallax — Adds a vertical scroll-driven parallax effect to children
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollParallaxProps {
  children: React.ReactNode
  speed?: number // Positive = moves slower than scroll, Negative = moves faster
  className?: string
  yOffset?: number // Total translation amount in pixels or percent
}

export function ScrollParallax({
  children,
  speed = 1,
  className = '',
  yOffset = 100
}: ScrollParallaxProps) {
  const triggerRef = useRef<HTMLDivElement>(null)
  const targetRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const trigger = triggerRef.current
    const target  = targetRef.current
    if (!trigger || !target) return

    const tween = gsap.fromTo(
      target,
      { y: -yOffset * speed },
      {
        y: yOffset * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: trigger,
          start: 'top bottom', // Start when top of element hits bottom of viewport
          end: 'bottom top',   // End when bottom of element hits top of viewport
          scrub: true,
        },
      }
    )

    return () => { tween.kill() }
  }, [speed, yOffset])

  return (
    <div ref={triggerRef} className={className} style={{ overflow: 'visible' }}>
      <div ref={targetRef} style={{ willChange: 'transform' }}>
        {children}
      </div>
    </div>
  )
}
