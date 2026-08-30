'use client'
import { ImageScene } from './ImageScene'

export default function BlossomScene() {
  return (
    <ImageScene
      imagePath="/scenes/blossom.png"
      bloomIntensity={1.1}
      bloomThreshold={0.08}
      distortion={0.028}
      glowStrength={1.0}
      breathStrength={1.0}
      opacity={0.16}
    />
  )
}
