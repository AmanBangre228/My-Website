// ─────────────────────────────────────────────────────────────────────────────
// FeaturedWork — Stage 3: section header + cards all scroll-revealed
// ─────────────────────────────────────────────────────────────────────────────
import Link from 'next/link'
import { ProjectCard } from './ProjectCard'
import { featuredProjects } from '@/data/projects'
import { Reveal } from '@/components/ui/Reveal'
import styles from './FeaturedWork.module.css'

export function FeaturedWork() {
  return (
    <section className={styles.section} id="work" aria-labelledby="work-heading">
      {/* Section header — revealed from below */}
      <div className={`container ${styles.header}`}>
        <Reveal className={styles.headerLeft} y={40}>
          <p className={`text-label ${styles.sectionLabel}`}>Selected Work</p>
          <h2 id="work-heading" className="text-h2">
            Ideas built to explore<br />
            <span className={styles.accent}>what’s possible.</span>
          </h2>
        </Reveal>

        <Reveal className={styles.headerRight} y={30} delay={0.15}>
          <p className="text-body text-muted" style={{ maxWidth: '320px' }}>
            From engineering simulations to innovative systems — each project is an attempt to understand, create, and build something different.
          </p>
          <Link href="/work" className={styles.viewAll} data-cursor="expand">
            View all projects
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>

      {/* Project grid — cards stagger in via ProjectCard's own whileInView */}
      <div className={`container ${styles.grid}`}>
        <div className={styles.gridLarge}>
          <ProjectCard project={featuredProjects[0]} index={0} variant="large" />
        </div>
        <div className={styles.gridSmall}>
          {featuredProjects.slice(1).map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
