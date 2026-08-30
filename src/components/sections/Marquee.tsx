// ─────────────────────────────────────────────────────────────────────────────
// Marquee — CSS-only infinite horizontal scrolling text strip
// Used as a visual rhythm divider between sections
// ─────────────────────────────────────────────────────────────────────────────
import styles from './Marquee.module.css'

interface MarqueeProps {
  items?: string[]
  speed?: 'slow' | 'normal' | 'fast'
}

const defaultItems = [
  'Innovation',
  'Sustainable Technology',
  'Space',
  'Engineering',
  'Humanity',
  'Exploration',
  'Future',
  'Creation',
  'Discovery',
  'Progress',
]

export function Marquee({ items = defaultItems, speed = 'normal' }: MarqueeProps) {
  // Duplicate items for seamless loop
  const track = [...items, ...items]

  return (
    <div className={styles.wrapper} aria-hidden="true">
      <div className={`${styles.track} ${styles[speed]}`}>
        {track.map((item, i) => (
          <span key={i} className={styles.item}>
            <span className="text-label">{item}</span>
            <span className={styles.dot} />
          </span>
        ))}
      </div>
    </div>
  )
}
