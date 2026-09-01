'use client'
// ─────────────────────────────────────────────────────────────────────────────
// Client-side scene loaders — each scene is dynamically imported with ssr:false
// inside this 'use client' module, so Server Component pages can import them safely.
// ─────────────────────────────────────────────────────────────────────────────
import dynamic from 'next/dynamic'

export const TreeSceneClient = dynamic(
  () => import('./ProceduralTree').then(mod => mod.ProceduralTree),
  { ssr: false }
)

export const BlossomSceneClient = dynamic(
  () => import('./BlossomScene'),
  { ssr: false }
)

export const WaveSceneClient = dynamic(
  () => import('./WaveScene'),
  { ssr: false }
)

export const FireSceneClient = dynamic(
  () => import('./FireScene'),
  { ssr: false }
)

export const ParticleFieldClient = dynamic(
  () => import('./ParticleField').then(mod => mod.ParticleField),
  { ssr: false }
)
