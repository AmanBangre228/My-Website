// ─────────────────────────────────────────────────────────────────────────────
// Contact Page (/contact) — Theme: YELLOW
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next'
import { ThemeController } from '@/components/ui/ThemeController'
import { ContactForm } from './ContactForm'
import { Reveal } from '@/components/ui/Reveal'
import { ScrollSection } from '@/components/ui/ScrollSection'
import { ParticleFieldClient } from '@/components/canvas/ClientScenes'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a project with VOID Studio. We work with brands who believe the web is a medium, not a billboard.',
}

export default function ContactPage() {
  return (
    <>
      {/* GPU particle field — FIRE shape, orange theme */}
      <ParticleFieldClient
        shape="fire"
        primaryColor="#ff7b00"
        accentColor="#ffdd55"
        mouseColor="#ffcc00"
        bloomIntensity={1.4}
      />

      <ThemeController theme="yellow" />

      {/* Page hero */}
      <section className={styles.hero} aria-labelledby="contact-page-heading">
        <div className={`container ${styles.heroInner}`}>
          <Reveal y={20} once>
            <p className={`text-label ${styles.label}`}>Get in touch</p>
          </Reveal>
          <h1 id="contact-page-heading" className={`text-display ${styles.headline}`}>
            <Reveal y={80} delay={0.05} once as="span" className={styles.displayLine}>
              Let's talk.
            </Reveal>
          </h1>
        </div>
      </section>

      {/* Scroll-driven text strip */}
      <ScrollSection
        text="Let's Talk · Get In Touch · Say Hello · Start Something ·"
        direction="left"
        color="#ff7b00"
      />

      {/* Contact content */}
      <section className={`container ${styles.content}`}>
        {/* Left: form */}
        <div className={styles.formSide}>
          <Reveal y={20} delay={0.2}>
            <p className={`text-body-lg ${styles.intro}`}>
              Tell me what you’re building, thinking about, or simply curious about.
              I’m always open to interesting ideas and conversations.
            </p>
          </Reveal>

          <Reveal y={40} delay={0.3}>
            <ContactForm />
          </Reveal>
        </div>

        {/* Right: info */}
        <div className={styles.infoSide}>
          <Reveal y={20} delay={0.4}>
            <div className={styles.infoBlock}>
              <p className={`text-label ${styles.infoLabel}`}>Email</p>
              <a href="mailto:amanvbangre@gmail.com" className={`text-h3 ${styles.infoLink}`}>
                amanvbangre@gmail.com
              </a>
            </div>
          </Reveal>

          <Reveal y={20} delay={0.45}>
            <div className={styles.infoBlock}>
              <p className={`text-label ${styles.infoLabel}`}>Based in</p>
              <p className={`text-body-lg ${styles.infoText}`}>
                India<br />
                Open to ideas from anywhere.
              </p>
            </div>
          </Reveal>

          <Reveal y={20} delay={0.5}>
            <div className={styles.infoBlock}>
              <p className={`text-label ${styles.infoLabel}`}>Phone</p>
              <a href="tel:+919403248529" className={`text-h3 ${styles.infoLink}`}>
                +91 9403248529
              </a>
            </div>
          </Reveal>

          <Reveal y={20} delay={0.55}>
            <div className={styles.infoBlock}>
              <p className={`text-label ${styles.infoLabel}`}>Find me</p>
              <div className={styles.socials}>
                <a href="https://www.linkedin.com/in/aman-bangre-11209828a" target="_blank" rel="noopener noreferrer" className={`text-label ${styles.socialLink}`}>LinkedIn</a>
                <a href="https://github.com/AmanBangre228" target="_blank" rel="noopener noreferrer" className={`text-label ${styles.socialLink}`}>GitHub</a>
                <a href="https://www.instagram.com/aman_bangre_?igsi=a3RzYmdnanpsYm5s" target="_blank" rel="noopener noreferrer" className={`text-label ${styles.socialLink}`}>Instagram</a>
              </div>
            </div>
          </Reveal>

          <Reveal y={20} delay={0.6}>
            <div className={styles.infoBlock}>
              <p className={`text-label ${styles.infoLabel}`}>Availability</p>
              <p className={`text-body ${styles.available}`}>
                <span className={styles.availableDot} aria-hidden="true" />
                Always building. Always curious.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
