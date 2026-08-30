'use client'
import { ImageScene } from './ImageScene'

export default function FireScene() {
  return (
    <ImageScene
      imagePath="/scenes/fire.png"
      bloomIntensity={1.2}
      bloomThreshold={0.07}
      distortion={0.052}
      glowStrength={1.1}
      breathStrength={1.7}
      opacity={0.19}
      offsetY={0.15}
    />
  )
}
