// ─────────────────────────────────────────────────────────────────────────────
// Navigation — Fixed minimal nav with theme-reactive colors and magnetic links
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { useTheme } from '@/components/providers/ThemeProvider'
import styles from './Navigation.module.css'

const navLinks = [
  { href: '/',        label: 'Home',    theme: 'lime'   as const },
  { href: '/about',   label: 'About',   theme: 'pink'   as const },
  { href: '/work',    label: 'Work',    theme: 'blue'   as const },
  { href: '/contact', label: 'Contact', theme: 'yellow' as const },
]

export function Navigation() {
  const pathname = usePathname()
  const { setTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Detect scroll to add background blur on nav
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        role="banner"
      >
        <div className={`container ${styles.inner}`}>
          {/* Logo / Studio Name */}
          <MagneticButton strength={0.2}>
            <Link
              href="/"
              className={styles.logo}
              aria-label="Aman Bangre — Home"
              onClick={() => setTheme('lime')}
            >
              <span className={styles.logoText}>Aman Bangre</span>
              <span className={styles.logoDot} aria-hidden="true" />
            </Link>
          </MagneticButton>

          {/* Desktop nav links */}
          <nav className={styles.links} aria-label="Main navigation">
            {navLinks.map(({ href, label, theme }) => {
              const isActive = pathname === href
              return (
                <MagneticButton key={href} strength={0.25}>
                  <Link
                    href={href}
                    className={`${styles.link} ${isActive ? styles.active : ''} text-label`}
                    onClick={() => setTheme(theme)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {label}
                    <span className={styles.linkUnderline} aria-hidden="true" />
                  </Link>
                </MagneticButton>
              )
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            data-cursor="expand"
          >
            <span className={`${styles.bar} ${menuOpen ? styles.barTop : ''}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.barHide : ''}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.barBottom : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-label="Mobile navigation"
            aria-modal="true"
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className={styles.mobileLinks} aria-label="Mobile navigation">
              {navLinks.map(({ href, label, theme }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={href}
                    className={styles.mobileLink}
                    onClick={() => { setTheme(theme); setMenuOpen(false) }}
                  >
                    <span className={`text-label ${styles.mobileLinkNum}`}>0{i + 1}</span>
                    <span className={`text-h2 ${styles.mobileLinkLabel}`}>{label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className={styles.mobileFooter}>
              <p className="text-caption">© 2024 Aman Bangre</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
