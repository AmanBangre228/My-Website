'use client'
import { ImageScene } from './ImageScene'

export default function WaveScene() {
  return (
    <ImageScene
      imagePath="/scenes/wave.png"
      bloomIntensity={0.9}
      bloomThreshold={0.10}
      distortion={0.045}
      glowStrength={0.9}
      breathStrength={1.5}
      opacity={0.18}
      offsetY={-0.2}
    />
  )
}
