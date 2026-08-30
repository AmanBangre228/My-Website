// ─────────────────────────────────────────────────────────────────────────────
// Footer — Minimal footer with theme color and studio info
// ─────────────────────────────────────────────────────────────────────────────
import Link from 'next/link'
import styles from './Footer.module.css'

const footerLinks = [
  { href: '/',        label: 'Home' },
  { href: '/about',   label: 'About' },
  { href: '/work',    label: 'Work' },
  { href: '/contact', label: 'Contact' },
]

const socialLinks = [
  { href: 'https://www.linkedin.com/in/aman-bangre-11209828a', label: 'LinkedIn' },
  { href: 'https://github.com/AmanBangre228',   label: 'GitHub' },
  { href: 'https://www.instagram.com/aman_bangre_?igsi=a3RzYmdnanpsYm5s', label: 'Instagram' },
]

export function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      {/* CTA band */}
      <div className={`container ${styles.cta}`}>
        <div className={styles.ctaText}>
          <p className={`text-label ${styles.ctaLabel}`}>Start a project</p>
          <h2 className={`text-h1 ${styles.ctaHeadline}`}>
            Let's build something<br />
            <span className={styles.ctaAccent}>extraordinary.</span>
          </h2>
        </div>
        <Link href="/contact" className={styles.ctaButton} data-cursor="expand">
          Get in touch
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      {/* Bottom bar */}
      <div className={`container ${styles.bottom}`}>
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
