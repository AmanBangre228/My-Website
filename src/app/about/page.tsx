// ─────────────────────────────────────────────────────────────────────────────
// About Page (/about) — Theme: PINK — Stage 3: full scroll reveals
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next'
import { ThemeController } from '@/components/ui/ThemeController'
import { Reveal } from '@/components/ui/Reveal'
import { ScrollSection } from '@/components/ui/ScrollSection'
import { ScrollParallax } from '@/components/ui/ScrollParallax'
import { BuildCTA } from '@/components/ui/BuildCTA'
import { ParticleFieldClient } from '@/components/canvas/ClientScenes'
import styles from './page.module.css'


export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about VOID Studio — an independent creative studio building digital worlds since 2019.',
}

export default function AboutPage() {
  return (
    <>
      {/* GPU particle field — FLOWER shape, pink theme */}
      <ParticleFieldClient
        shape="flower"
        primaryColor="#FF2D78"
        accentColor="#ffaac8"
        mouseColor="#FF2D78"
        bloomIntensity={1.3}
      />

      <ThemeController theme="pink" />

      {/* Page hero */}
      <section className={styles.hero} aria-labelledby="about-page-heading">
        <div className={`container ${styles.heroInner}`}>
          <Reveal y={20} once>
            <p className={`text-label ${styles.label}`}>About Aman</p>
          </Reveal>
          <ScrollParallax speed={0.4} yOffset={80}>
            <h1 id="about-page-heading" className={`text-display ${styles.headline}`}>
              {/* Each word wrapped in Reveal for staggered entrance */}
              <Reveal y={80} delay={0.05} once as="span" className={styles.displayLine}>
                I Build
              </Reveal>
              <Reveal y={80} delay={0.15} once as="span" className={styles.displayLine}>
                What I Believe In.
              </Reveal>
            </h1>
          </ScrollParallax>
        </div>
      </section>

      {/* Scroll-driven text strip */}
      <ScrollSection
        text="Innovation · Engineering · Space · Sustainability · Future · Ideas ·"
        direction="left"
        color="#FF2D78"
      />

      {/* Studio story */}
      <section className={`container ${styles.story}`} aria-label="Studio story">
        <div className={styles.storyGrid}>
          <Reveal className={styles.storyLeft} y={20} delay={0.05}>
            <p className={`text-label ${styles.storyLabel}`}>My Story</p>
          </Reveal>
          <div className={styles.storyRight}>
            <ScrollParallax speed={0.2} yOffset={40}>
              <Reveal y={40}>
                <p className={`text-h3 ${styles.storyPull}`}>
                  I’ve always been drawn to things that don’t exist yet.
                </p>
              </Reveal>
            </ScrollParallax>
            <Reveal y={30} delay={0.1}>
              <p className={`text-body-lg ${styles.storyBody}`}>
                I’m interested in understanding how things work, imagining how they could work differently, and eventually trying to build them. My interests move between engineering, space, sustainability, technology, and whatever else sparks curiosity.
              </p>
            </Reveal>
            <Reveal y={30} delay={0.18}>
              <p className={`text-body-lg ${styles.storyBody}`}>
                I don’t have everything figured out. I’m still learning, experimenting, failing, and building. But the direction is simple — create things that matter, explore what’s possible, and leave something good behind.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Scroll-driven text strip — opposite direction */}
      <ScrollSection
        text="Curious · Creative · Builder · Thinker · Explorer · Maker ·"
        direction="right"
        color="rgba(247, 247, 242, 0.15)"
      />

      {/* Values */}
      <section className={`container ${styles.values}`} aria-labelledby="values-heading">
        <Reveal y={20}>
          <p className={`text-label ${styles.valuesLabel}`} id="values-heading">What I believe</p>
        </Reveal>
        <div className={styles.valuesGrid}>
          {[
            { title: 'Build with purpose',      body: "I don't want to build things just because I can. I want them to have a reason to exist." },
            { title: 'Stay curious',   body: "There is always something more to understand, explore, question, and discover." },
            { title: 'Make it different', body: "The best ideas don't always follow the usual path. I want to approach problems from a different angle." },
            { title: 'Keep humanity in it',   body: "Technology should make the world smarter and better without making it less human." },
          ].map(({ title, body }, i) => (
            <Reveal key={title} y={40} delay={i * 0.08}>
              <div className={styles.value}>
                <span className={`text-label ${styles.valueNum}`}>0{i + 1}</span>
                <h3 className={`text-h3 ${styles.valueTitle}`}>{title}</h3>
                <p className={`text-body ${styles.valueBody}`}>{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Build CTA — links to /contact */}
      <BuildCTA />
    </>
  )
}
