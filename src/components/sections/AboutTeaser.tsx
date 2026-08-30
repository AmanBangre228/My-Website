// ─────────────────────────────────────────────────────────────────────────────
// AboutTeaser — Stage 3: GSAP scroll-driven horizontal line reveal on
// each capability item, plus Reveal wrappers on headline and copy.
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Reveal } from '@/components/ui/Reveal'
import styles from './AboutTeaser.module.css'

gsap.registerPlugin(ScrollTrigger)

const capabilities = [
  'Innovation',
  'Space & Exploration',
  'Sustainable Technology',
  'Engineering',
  'Future Systems',
  'Ideas Worth Building',
]

export function AboutTeaser() {
  const listRef = useRef<HTMLDivElement>(null)

  // Stagger-reveal the capability items on scroll
  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const items = list.querySelectorAll('[data-cap-item]')
    const tween = gsap.fromTo(
      items,
      { opacity: 0, x: -24 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.07,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: list,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    )
    return () => { tween.kill() }
  }, [])

  return (
    <section className={styles.section} aria-labelledby="about-heading">
      <div className={`container ${styles.inner}`}>
        <span className={styles.bgText} aria-hidden="true">Aman Bangre</span>

        <div className={styles.content}>
          <Reveal y={30}>
            <p className={`text-label ${styles.label}`}>About Aman</p>
          </Reveal>

          <Reveal y={50} delay={0.1}>
            <h2 id="about-heading" className={`text-h1 ${styles.headline}`}>
              I am curious about <span style={{ color: '#C8FF00' }}>what could be.</span>
            </h2>
          </Reveal>

          <Reveal y={30} delay={0.2}>
            <p className={`text-body-lg ${styles.copy}`}>
              I am a mechanical engineering student who likes to explore ideas, build things, and understand how they work. From engineering and simulation to space, sustainability, and technology, the goal is simple — keep learning, keep creating, and build something that matters.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <MagneticButton className={styles.cta}>
              <Link href="/about" className={styles.ctaLink} data-cursor="expand">
                <span>More about me</span>
                <span className={styles.arrow} aria-hidden="true">→</span>
              </Link>
            </MagneticButton>
          </Reveal>
        </div>

        {/* Capabilities list — stagger animated by GSAP */}
        <div ref={listRef} className={styles.capabilities}>
          <p className={`text-label ${styles.capLabel}`}>What I explore</p>
          {capabilities.map((cap, i) => (
            <div key={cap} className={styles.capItem} data-cap-item>
              <span className={`text-label ${styles.capNum}`}>0{i + 1}</span>
              <span className={`text-body ${styles.capName}`}>{cap}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
