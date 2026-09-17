// ─────────────────────────────────────────────────────────────────────────────
// ProjectCard — Upgraded with real image support, richer visuals
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import type { Project } from '@/types'
import styles from './ProjectCard.module.css'

const themeColors: Record<string, string> = {
  lime:   '#C8FF00',
  pink:   '#FF2D78',
  blue:   '#00C2FF',
  purple: '#A855F7',
  yellow: '#ff7b00',
  red:    '#FF3333',
  cyan:   '#00FFC8',
}

interface ProjectCardProps {
  project: Project
  index: number
  variant?: 'large' | 'default'
}

export function ProjectCard({ project, index, variant = 'default' }: ProjectCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [ 4, -4])
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-4,  4])

  const onMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width  - 0.5
    const ny = (e.clientY - rect.top)  / rect.height - 0.5
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const onMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const accent = themeColors[project.theme] ?? '#C8FF00'

  return (
    <motion.a
      ref={cardRef}
      href={`/work#${project.id}`}
      className={`${styles.card} ${styles[variant]}`}
      data-cursor="expand"
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        '--accent': accent,
      } as React.CSSProperties}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Visual area */}
      <div className={styles.visual}>
        {project.image ? (
          <>
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              fill
              className={styles.visualImage}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
            />
            {/* Overlay gradient for readability */}
            <div className={styles.visualOverlay} />
          </>
        ) : (
          <>
            <div className={styles.visualBg} />
            {/* Upcoming project pattern */}
            <div className={styles.upcomingPattern} aria-hidden="true">
              <span className={styles.upcomingLabel}>Coming Soon</span>
            </div>
          </>
        )}
        <div className={styles.visualGlow} />

        {/* Category tag */}
        <span className={`text-label ${styles.categoryTag}`}>
          {project.category}
        </span>

        {/* View arrow — appears on hover */}
        <div className={styles.viewArrow} aria-hidden="true">↗</div>
      </div>

      {/* Meta bar */}
      <div className={styles.meta}>
        <div className={styles.metaLeft}>
          <span className={`text-label ${styles.number}`}>{project.number}</span>
          <h3 className={`text-h3 ${styles.title}`}>{project.title}</h3>
        </div>
        <span className={`text-label ${styles.year}`}>{project.year}</span>
      </div>

      {/* Tags — revealed on hover */}
      <div className={styles.tags}>
        {project.tags.map((tag) => (
          <span key={tag} className={`text-label ${styles.tag}`}>{tag}</span>
        ))}
      </div>

      {/* Hover accent line */}
      <div className={styles.accentLine} aria-hidden="true" />
    </motion.a>
  )
}
