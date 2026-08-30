'use client'
// ─────────────────────────────────────────────────────────────────────────────
// VideoBackground — fullscreen video background
// • position:fixed, z-index:-1, pointer-events:none
// • object-fit:cover → perfect fill on any screen/ratio (no stretching)
// • Dark radial gradient overlay → text always readable
// • CSS breathing animation → scale 1.0→1.06→1.0 (object-fit absorbs overflow)
// • prefers-reduced-motion → breathing disabled for accessibility
// ─────────────────────────────────────────────────────────────────────────────

import styles from './VideoBackground.module.css'

interface VideoBackgroundProps {
  src: string
  accentColor?: string   // subtle tint e.g. 'rgba(0,255,80,0.04)'
  overlayStrength?: number  // 0–1, default 0.65
}

export function VideoBackground({
  src,
  accentColor = 'transparent',
  overlayStrength = 0.65,
}: VideoBackgroundProps) {
  return (
    <div className={styles.wrapper} aria-hidden="true">
      <video
        className={styles.video}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        disablePictureInPicture
      />
      {/* Dark overlay — radial: lighter center lets neon breathe, dark edges for text */}
      <div
        className={styles.overlay}
        style={{
          background: `
            radial-gradient(
              ellipse 80% 70% at 50% 50%,
              rgba(5,5,5,${overlayStrength * 0.5}) 0%,
              rgba(5,5,5,${overlayStrength}) 100%
            ),
            linear-gradient(
              to bottom,
              rgba(5,5,5,0.55) 0%,
              transparent 20%,
              transparent 80%,
              rgba(5,5,5,0.55) 100%
            )
          `,
        }}
      />
      {/* Subtle accent colour tint matching page theme */}
      {accentColor !== 'transparent' && (
        <div
          className={styles.accent}
          style={{ background: accentColor }}
        />
      )}
    </div>
  )
}
