'use client'
// ─────────────────────────────────────────────────────────────────────────────
// BuildCTA — "Let's build something extraordinary." section
// Appears at the bottom of every page (except contact), linking to /contact.
// Rich micro-animations: char-by-char headline reveal, magnetic CTA,
// ambient glow, floating particles, and scroll-triggered entry.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MagneticButton } from '@/components/ui/MagneticButton'
import styles from './BuildCTA.module.css'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE_LINE1 = "Let's build"
const HEADLINE_LINE2 = 'something'
const HEADLINE_LINE3 = 'extraordinary.'

function splitChars(text: string) {
  return text.split('').map((ch, i) => (
    <span key={i} className={styles.char} data-char>
      {ch === ' ' ? '\u00A0' : ch}
    </span>
  ))
}

export function BuildCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const glowRef    = useRef<HTMLDivElement>(null)
  const charsRef   = useRef<HTMLDivElement>(null)
  const lineRef    = useRef<HTMLDivElement>(null)
  const subRef     = useRef<HTMLDivElement>(null)

  // Character-by-character headline reveal
  useEffect(() => {
    const chars  = charsRef.current?.querySelectorAll('[data-char]')
    const sub    = subRef.current
    const line   = lineRef.current
    const section = sectionRef.current
    if (!chars || !section) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    })

    tl.fromTo(
      chars,
      { opacity: 0, y: '120%', rotateX: -60 },
      {
        opacity: 1,
        y: '0%',
        rotateX: 0,
        stagger: 0.018,
        duration: 0.7,
        ease: 'power4.out',
      }
    )
    .fromTo(
      line,
      { scaleX: 0, transformOrigin: 'left' },
      { scaleX: 1, duration: 1, ease: 'power4.out' },
      '-=0.4'
    )
    .fromTo(
      sub,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      '-=0.5'
    )

    return () => { tl.kill() }
  }, [])

  // Mouse parallax on glow orb
  useEffect(() => {
    const section = sectionRef.current
    const glow    = glowRef.current
    if (!section || !glow) return

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width  - 0.5
      const ny = (e.clientY - rect.top)  / rect.height - 0.5
      gsap.to(glow, { x: nx * 80, y: ny * 60, duration: 1.2, ease: 'power2.out' })
    }

    section.addEventListener('mousemove', onMove, { passive: true })
    return () => section.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Call to action — Let's build something extraordinary">
      {/* Ambient glow */}
      <div ref={glowRef} className={styles.glow} aria-hidden="true" />

      {/* Floating particles */}
      <div className={styles.particles} aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={styles.particle} style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Label */}
        <p className={`text-label ${styles.label}`}>Ready to start?</p>

        {/* Headline with char-split animation */}
        <div ref={charsRef} className={styles.headline} aria-label="Let's build something extraordinary.">
          <div className={styles.headlineLine}>
            {splitChars(HEADLINE_LINE1)}
          </div>
          <div className={styles.headlineLine}>
            {splitChars(HEADLINE_LINE2)}
          </div>
          <div className={`${styles.headlineLine} ${styles.accentLine}`}>
            {splitChars(HEADLINE_LINE3)}
          </div>
        </div>

        {/* Animated divider */}
        <div ref={lineRef} className={styles.divider} aria-hidden="true" />

        {/* Sub-row: copy + CTA */}
        <div ref={subRef} className={styles.sub}>
          <p className={`text-body-lg ${styles.copy}`}>
            Have an idea? Let's make it real.
          </p>
          <MagneticButton strength={0.4} className={styles.ctaWrap}>
            <Link href="/contact" className={styles.cta} id="build-cta-link">
              <span className={styles.ctaText}>Get in touch</span>
              <span className={styles.ctaArrow} aria-hidden="true">↗</span>
              <span className={styles.ctaRipple} aria-hidden="true" />
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
