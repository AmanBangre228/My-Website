// ─────────────────────────────────────────────────────────────────────────────
// Shared TypeScript types for the entire application
// ─────────────────────────────────────────────────────────────────────────────

/** The available color theme names — one per major section */
export type ThemeName =
  | 'lime'
  | 'pink'
  | 'blue'
  | 'purple'
  | 'yellow'
  | 'red'
  | 'cyan'

/** A single project entry used across work/portfolio sections */
export interface Project {
  id: string
  number: string        // e.g. "01"
  title: string
  category: string
  year: string
  description: string
  theme: ThemeName
  tags: string[]
  image?: string        // path to project image in /public
  imageAlt?: string     // accessible alt text for the image
}

/** Props for components that accept a className override */
export interface WithClassName {
  className?: string
}

/** Props for components that accept React children */
export interface WithChildren {
  children: React.ReactNode
}
