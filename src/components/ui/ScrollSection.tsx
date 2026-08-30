'use client'
// ─────────────────────────────────────────────────────────────────────────────
// ScrollSection — Scroll-driven horizontal marquee text reveal
//
// A full-width section with large text that scrolls horizontally as the user
// scrolls vertically. Creates that signature awwwards "sliding text" effect.
// Usage: <ScrollSection text="Engineering · Innovation · Space ·" />
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './ScrollSection.module.css'

gsap.registerPlugin(ScrollTrigger)

interface ScrollSectionProps {
  text: string
  direction?: 'left' | 'right'
  color?: string
  className?: string
}

export function ScrollSection({
  text,
  direction = 'left',
  color,
  className = '',
}: ScrollSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    // Duplicate text so the scroll loop looks infinite
    const amount  = direction === 'left' ? '-30%' : '30%'
    const start   = direction === 'left' ? '0%'   : '-30%'

    const tween = gsap.fromTo(
      track,
      { x: start },
      {
        x: amount,
        ease: 'none',
        scrollTrigger: {
          trigger: track.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      }
    )

    return () => { tween.kill() }
  }, [direction])

  // Triple the text for a seamless infinite look
  const repeated = `${text} ${text} ${text}`

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <div
        ref={trackRef}
        className={styles.track}
        style={color ? ({ '--scroll-text-color': color } as React.CSSProperties) : undefined}
      >
        <span className={styles.text} aria-hidden="true">{repeated}</span>
      </div>
    </div>
  )
}
