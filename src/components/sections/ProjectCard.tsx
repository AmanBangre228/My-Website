// ─────────────────────────────────────────────────────────────────────────────
// ProjectCard — Highly interactive card for the work/portfolio section
//
// Features:
//  • Project number, title, category, year, tags
//  • Color accent per project (matches the project's theme)
//  • Hover: image scale, color bleed, cursor expand, metadata reveal
//  • No external images needed for Stage 2 — uses CSS gradient visuals
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import type { Project } from '@/types'
import styles from './ProjectCard.module.css'

// Map theme name to CSS variable override for accent color on cards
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

  // Mouse-position based card tilt via Framer Motion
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
      {/* Visual area — CSS gradient placeholder */}
      <div className={styles.visual}>
        <div className={styles.visualBg} />
        <div className={styles.visualGlow} />
        {/* Category tag inside image area */}
        <span className={`text-label ${styles.categoryTag}`}>
          {project.category}
        </span>
      </div>

      {/* Meta bar */}
      <div className={styles.meta}>
        {/* Left: number + title */}
        <div className={styles.metaLeft}>
          <span className={`text-label ${styles.number}`}>{project.number}</span>
          <h3 className={`text-h3 ${styles.title}`}>{project.title}</h3>
        </div>

        {/* Right: year */}
        <span className={`text-label ${styles.year}`}>{project.year}</span>
      </div>

      {/* Tags — revealed on hover */}
      <div className={styles.tags}>
        {project.tags.map((tag) => (
          <span key={tag} className={`text-label ${styles.tag}`}>{tag}</span>
        ))}
      </div>

      {/* Hover line accent */}
      <div className={styles.accentLine} aria-hidden="true" />
    </motion.a>
  )
}
