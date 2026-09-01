// ─────────────────────────────────────────────────────────────────────────────
// SceneWrapper — shared Canvas + Bloom post-processing shell
// Every page-specific scene is rendered inside this wrapper.
// Canvas sits at z-index:-1 by default, pointer-events:none so it never blocks UI.
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { Suspense } from 'react'

interface SceneWrapperProps {
  children: React.ReactNode
  bloomIntensity?: number
  bloomThreshold?: number
  bloomRadius?: number
  cameraZ?: number
  /** z-index for the fixed canvas div — default -1, pass -10 to go behind everything */
  zIndex?: number
}

export function SceneWrapper({
  children,
  bloomIntensity = 1.5,
  bloomThreshold = 0.1,
  bloomRadius = 0.8,
  cameraZ = 8,
  zIndex = -1,
}: SceneWrapperProps) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, cameraZ], fov: 60 }}
        style={{ background: 'transparent' }}
        frameloop="always"
      >
        <Suspense fallback={null}>
          {children}
          <EffectComposer>
            <Bloom
              intensity={bloomIntensity}
              luminanceThreshold={bloomThreshold}
              luminanceSmoothing={0.9}
              radius={bloomRadius}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
