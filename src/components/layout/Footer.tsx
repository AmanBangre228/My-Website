// ─────────────────────────────────────────────────────────────────────────────
// Footer — Minimal footer with scroll-triggered reveals + stagger animations
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Footer.module.css'

gsap.registerPlugin(ScrollTrigger)

const footerLinks = [
  { href: '/',        label: 'Home' },
  { href: '/about',   label: 'About' },
  { href: '/work',    label: 'Work' },
  { href: '/contact', label: 'Contact' },
]

const socialLinks = [
  { href: 'https://www.linkedin.com/in/aman-bangre-11209828a', label: 'LinkedIn' },
  { href: 'https://github.com/AmanBangre228',                  label: 'GitHub' },
  { href: 'https://www.instagram.com/aman_bangre_?igsi=a3RzYmdnanpsYm5s', label: 'Instagram' },
]

export function Footer() {
  const linksRef    = useRef<HTMLDivElement>(null)
  const lineRef     = useRef<HTMLDivElement>(null)

  // Stagger reveal on nav + social links
  useEffect(() => {
    const container = linksRef.current
    if (!container) return
    const items = container.querySelectorAll('a')
    const tween = gsap.fromTo(items,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: container, start: 'top 95%', toggleActions: 'play none none reverse' },
      }
    )
    return () => { tween.kill() }
  }, [])

  // Expand the top border line left→right
  useEffect(() => {
    const line = lineRef.current
    if (!line) return
    const tween = gsap.fromTo(line,
      { scaleX: 0, transformOrigin: 'left' },
      {
        scaleX: 1,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: { trigger: line, start: 'top 98%', toggleActions: 'play none none reverse' },
      }
    )
    return () => { tween.kill() }
  }, [])

  return (
    <footer className={styles.footer} role="contentinfo">
      {/* Animated divider line */}
      <div className="container">
        <div ref={lineRef} className={styles.divider} />
      </div>

      {/* Bottom bar */}
      <div ref={linksRef} className={`container ${styles.bottom}`}>
        {/* Left: logo + tagline */}
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            Aman Bangre<span className={styles.logoDot} />
          </Link>
          <p className={`text-label ${styles.brandDescription}`}>
            Curious Mind — Building for a better future
          </p>
        </div>

        {/* Center: nav links */}
        <nav className={styles.links} aria-label="Footer navigation">
          {footerLinks.map(({ href, label }) => (
            <Link key={href} href={href} className={`text-label ${styles.link}`}>
              {label}
            </Link>
          ))}
        </nav>

        {/* Right: social */}
        <div className={styles.social}>
          {socialLinks.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-label ${styles.socialLink}`}
              aria-label={`${label} (opens in new tab)`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className={`container ${styles.copyright}`}>
        <p className="text-caption">© {new Date().getFullYear()} Aman Bangre. All rights reserved.</p>
        <p className="text-caption">Crafted with intention.</p>
      </div>
    </footer>
  )
}
