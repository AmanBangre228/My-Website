'use client'
import { ImageScene } from './ImageScene'

export default function TreeScene() {
  return (
    <ImageScene
      imagePath="/scenes/tree.png"
      bloomIntensity={0.9}
      bloomThreshold={0.10}
      distortion={0.035}
      glowStrength={1.0}
      breathStrength={1.2}
      opacity={0.18}
    />
  )
}
