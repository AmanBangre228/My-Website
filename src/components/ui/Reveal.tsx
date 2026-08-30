// ─────────────────────────────────────────────────────────────────────────────
// Reveal — Wrapper component that animates its children into view on scroll.
//
// This is the primary tool for adding scroll reveals across all sections.
// Uses useScrollReveal internally and clips overflow to prevent flashes.
//
// Usage:
//   <Reveal>
//     <p>This text fades in from below as it enters the viewport.</p>
//   </Reveal>
//
//   <Reveal delay={0.2} y={80}>
//     <img ... />
//   </Reveal>
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import type { ReactNode, ElementType } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'

interface RevealProps {
  children: ReactNode
  y?:        number
  x?:        number
  delay?:    number
  duration?: number
  ease?:     string
  once?:     boolean
  className?: string
  as?: ElementType
}

export function Reveal({
  children,
  y        = 48,
  x        = 0,
  delay    = 0,
  duration = 1.0,
  ease,
  once     = false,
  className,
  as       = 'div',
}: RevealProps) {
  const ref = useScrollReveal<HTMLDivElement>({ y, x, delay, duration, ease, once })
  const Tag: any = as

  return <Tag ref={ref} className={className}>{children}</Tag>
}
