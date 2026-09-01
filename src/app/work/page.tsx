// ─────────────────────────────────────────────────────────────────────────────
// Work Page (/work) — Theme: BLUE — Stage 3: scroll reveals on hero + filters
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next'
import { ThemeController } from '@/components/ui/ThemeController'
import { ProjectCard }     from '@/components/sections/ProjectCard'
import { Reveal }          from '@/components/ui/Reveal'
import { ScrollSection }   from '@/components/ui/ScrollSection'
import { BuildCTA }        from '@/components/ui/BuildCTA'
import { ParticleFieldClient } from '@/components/canvas/ClientScenes'
import { projects }        from '@/data/projects'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Explore selected projects by VOID Studio — digital experiences, WebGL experiments, brand identities, and interactive installations.',
}

export default function WorkPage() {
  return (
    <>
      {/* GPU particle field — WAVES shape, cyan theme */}
      <ParticleFieldClient
        shape="waves"
        primaryColor="#00C2FF"
        accentColor="#aaeeff"
        mouseColor="#00C2FF"
        bloomIntensity={1.3}
      />

      <ThemeController theme="blue" />

      {/* Page hero */}
      <section className={styles.hero} aria-labelledby="work-page-heading">
        <div className={`container ${styles.heroInner}`}>
          <Reveal y={20} once>
            <p className={`text-label ${styles.label}`}>Selected Work</p>
          </Reveal>
          <h1 id="work-page-heading" className={`text-display ${styles.headline}`}>
            <Reveal y={80} delay={0.05} once as="span" className={styles.displayLine}>My</Reveal>
            <Reveal y={80} delay={0.15} once as="span" className={styles.displayLine}>Projects.</Reveal>
          </h1>
          <Reveal y={20} delay={0.25} once>
            <p className={styles.sub}>
              Built with curiosity. Driven by possibility.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter row */}
      <Reveal className={`container ${styles.filters}`} y={16} delay={0.1} as="div">
        {['All', 'Engineering', 'Innovation', 'Space', 'Sustainability', 'Technology'].map((cat, i) => (
          <button
            key={cat}
            className={`text-label ${styles.filter} ${i === 0 ? styles.filterActive : ''}`}
            data-cursor="expand"
            aria-pressed={i === 0}
          >
            {cat}
          </button>
        ))}
      </Reveal>

      {/* Scroll-driven text strip */}
      <ScrollSection
        text="Projects · Work · Engineering · Innovation · Ideas · Building ·"
        direction="left"
        color="#00C2FF"
      />

      {/* Ongoing & Completed section */}
      <div className="container" style={{ marginTop: '4rem', marginBottom: '2rem' }}>
        <Reveal y={20}>
          <h2 className="text-h2">Ongoing & Completed</h2>
        </Reveal>
      </div>
      <section className={`container ${styles.grid}`} aria-label="Ongoing and completed projects">
        {projects.slice(0, 3).map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </section>

      {/* Upcoming section */}
      <div className="container" style={{ marginTop: '8rem', marginBottom: '2rem' }}>
        <Reveal y={20}>
          <h2 className="text-h2">Upcoming</h2>
        </Reveal>
      </div>
      <section className={`container ${styles.grid}`} aria-label="Upcoming projects">
        {projects.slice(3).map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i + 3} />
        ))}
      </section>

      {/* Build CTA — links to /contact */}
      <BuildCTA />
    </>
  )
}
