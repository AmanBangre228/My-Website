// ─────────────────────────────────────────────────────────────────────────────
// Hero Section — Full-viewport cinematic opening
// Stage 3 additions: GSAP ScrollTrigger parallax on orb + ambient glow
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MagneticButton } from '@/components/ui/MagneticButton'
import styles from './Hero.module.css'

gsap.registerPlugin(ScrollTrigger)

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
}

const wordVariants = {
  hidden: { opacity: 0, y: '110%', rotateX: -40 },
  visible: {
    opacity: 1,
    y: '0%',
    rotateX: 0,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
}

const headlineWords = ['Hello', 'World!']

export function Hero() {
  const orbRef      = useRef<HTMLDivElement>(null)
  const glowRef     = useRef<HTMLDivElement>(null)
  const statsRef    = useRef<HTMLDivElement>(null)
  const sectionRef  = useRef<HTMLElement>(null)
  const contentRef  = useRef<HTMLDivElement>(null)

  // ── Mouse parallax on orb — use quickSetter to avoid creating a tween per event
  useEffect(() => {
    const orb = orbRef.current
    if (!orb) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const setX = gsap.quickSetter(orb, 'x', 'px')
    const setY = gsap.quickSetter(orb, 'y', 'px')
    let targetX = 0, targetY = 0
    let rafId = 0

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth  - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      targetX = nx * 40
      targetY = ny * 30
    }

    // Lerp in RAF instead of spawning a GSAP tween per event
    let currentX = 0, currentY = 0
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t
    const tick = () => {
      currentX = lerp(currentX, targetX, 0.06)
      currentY = lerp(currentY, targetY, 0.06)
      setX(currentX)
      setY(currentY)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  // ── Scroll-driven parallax: orb + glow drift as user scrolls ─────────────
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const section = sectionRef.current
    const orb     = orbRef.current
    const glow    = glowRef.current
    const content = contentRef.current
    const ownedSTs: ScrollTrigger[] = []

    const tweens = [
      orb     && gsap.to(orb,     { y: 120, ease: 'none', scrollTrigger: { trigger: section!, start: 'top top', end: 'bottom top', scrub: 1 } }),
      glow    && gsap.to(glow,    { y: -60, ease: 'none', scrollTrigger: { trigger: section!, start: 'top top', end: 'bottom top', scrub: 1.5 } }),
      content && gsap.to(content, { y: 150, opacity: 0, scale: 0.95, ease: 'none', scrollTrigger: { trigger: section!, start: 'top top', end: 'bottom top', scrub: true } }),
    ].filter(Boolean)

    tweens.forEach((t) => {
      const st = (t as gsap.core.Tween).scrollTrigger
      if (st) ownedSTs.push(st)
    })

    return () => {
      tweens.forEach((t) => t && (t as gsap.core.Tween).kill())
      ownedSTs.forEach((st) => st.kill())
    }
  }, [])

  // ── Stats strip reveal on scroll ──────────────────────────────────────────
  useEffect(() => {
    const stats = statsRef.current
    if (!stats) return

    const items = stats.querySelectorAll('[data-stat]')
    const tween = gsap.fromTo(items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: stats,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    return () => { tween.kill() }
  }, [])

  return (
    <section ref={sectionRef} className={styles.hero} aria-label="Hero — Introduction">
      <div ref={glowRef} className={styles.ambientGlow} aria-hidden="true" />

      <div ref={orbRef} className={styles.orb} aria-hidden="true">
        <div className={styles.orbInner} />
        <div className={styles.orbRing} />
      </div>

      <div ref={contentRef} className={`container ${styles.content}`}>
        <motion.p
          className={`text-label ${styles.label}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] }}
        >
          Mechanical Engineer
        </motion.p>

        <h1 className={styles.headline} aria-label="I AM AMAN BANGRE.">
          <motion.span
            className={styles.headlineWords}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            aria-hidden="true"
          >
            {headlineWords.map((word) => (
              <span key={word} className={styles.wordWrapper}>
                <motion.span className={`text-display ${styles.word}`} variants={wordVariants}>
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.span>
        </h1>

        <motion.div
          className={styles.bottom}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] }}
        >
          <p className={styles.copy}>
            I want to build things that make humanity’s future a little better.
          </p>
          <div className={styles.ctas}>
            <MagneticButton strength={0.3} className={styles.ctaPrimary}>
              <Link href="/work" className={styles.ctaLink}>
                View Work
                <span className={styles.ctaArrow} aria-hidden="true">↗</span>
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.2} className={styles.ctaSecondary}>
              <Link href="/about" className={styles.ctaLinkSecondary}>
                Our Studio
              </Link>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        aria-label="Scroll to explore"
      >
        <div className={styles.scrollLine} aria-hidden="true" />
        <span className={`text-label ${styles.scrollLabel}`}>Scroll</span>
      </motion.div>

      {/* Stats strip — scroll-revealed by GSAP */}
      <div ref={statsRef} className={`container ${styles.stats}`}>
        {[
          { value: '3+', label: 'Projects' },
          { value: '∞',  label: 'Ideas' },
          { value: '20', label: 'Years age' },
        ].map(({ value, label }) => (
          <div key={label} className={styles.stat} data-stat>
            <span className={`text-h2 ${styles.statValue} ${value === '∞' ? styles.infinity : ''}`}>{value}</span>
            <span className="text-label text-muted">{label}</span>
          </div>
        ))}
      </div>    </section>
  )
}
