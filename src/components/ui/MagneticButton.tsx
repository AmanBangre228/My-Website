// ─────────────────────────────────────────────────────────────────────────────
// MagneticButton — Interactive wrapper that pulls toward the cursor
//
// How it works:
//  1. On mouse enter: scale up slightly + track cursor distance to element center
//  2. The wrapper translates toward the cursor by a fraction of the distance
//  3. On mouse leave: spring back to origin with GSAP elastic easing
//
// Usage: wrap any button/link content in <MagneticButton>
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'

interface MagneticButtonProps {
  children: ReactNode
  strength?: number   // 0.2 = subtle, 0.4 = moderate, 0.7 = strong
  className?: string
}

export function MagneticButton({
  children,
  strength = 0.35,
  className = '',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)

  const onMouseEnter = () => {
    if (!ref.current) return
    gsap.to(ref.current, { scale: 1.06, duration: 0.3, ease: 'power2.out' })
  }

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width  / 2
    const cy = rect.top  + rect.height / 2
    const dx = (e.clientX - cx) * strength
    const dy = (e.clientY - cy) * strength

    gsap.to(el, {
      x: dx,
      y: dy,
      duration: 0.4,
      ease: 'power2.out',
    })
  }

  const onMouseLeave = () => {
    if (!ref.current) return
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.7,
      ease: 'elastic.out(1, 0.4)',
    })
  }

  return (
    <div
      ref={ref}
      className={className}
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-cursor="expand"
    >
      {children}
    </div>
  )
}
