// ─────────────────────────────────────────────────────────────────────────────
// ImageScene — Shader-driven alive image background
// Fixes:
//  1. Viewport cover: plane = viewport × 1.3 overscan (handles breathing gaps)
//  2. Animation: strong UV ripple + vertex displacement (unmistakably alive)
//  3. Opacity: 0.15–0.20 so text is clearly readable
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { SceneWrapper } from './SceneWrapper'

// ── Vertex shader ────────────────────────────────────────────────────
const vertexShader = `
  uniform float uTime;
  uniform float uBreathStrength;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // 2-frequency breathing (was 4 — reduced for GPU perf)
    float wave =
      sin(pos.x * 1.2 + uTime * 0.55) * 0.22 +
      sin(pos.y * 1.8 + uTime * 0.45) * 0.22;

    pos.z += wave * uBreathStrength;
    pos.y += sin(uTime * 0.38) * 0.12 * uBreathStrength;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

// ── Fragment shader ────────────────────────────────────────────────────
const fragmentShader = `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uDistortion;
  uniform float uGlowStrength;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;

    // 3-layer UV distortion (was 6 — reduced for GPU perf)
    float d = uDistortion;
    uv.x += sin(uv.y * 5.5 + uTime * 0.85) * d;
    uv.y += sin(uv.x * 4.5 + uTime * 0.70) * d;
    uv.x += sin(uv.y * 3.0 + uTime * 1.10) * d * 0.5;

    uv = clamp(uv, 0.001, 0.999);

    vec4 color = texture2D(uTexture, uv);

    // Subtle glow pulse
    float brightness = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    float pulse = sin(uTime * 1.1) * 0.15 + 1.0;
    color.rgb += color.rgb * brightness * pulse * uGlowStrength;

    gl_FragColor = vec4(color.rgb, uOpacity);
  }
`

// ── Image plane ───────────────────────────────────────────────────────────────
interface ImagePlaneProps {
  imagePath: string
  distortion: number
  glowStrength: number
  breathStrength: number
  opacity: number
  offsetX: number
  offsetY: number
}

function ImagePlane({
  imagePath,
  distortion,
  glowStrength,
  breathStrength,
  opacity,
  offsetX,
  offsetY,
}: ImagePlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const { pointer, viewport } = useThree()
  const texture = useTexture(imagePath)

  // Cover the full viewport + 30% overscan so breathing never exposes edges
  const [planeW, planeH] = useMemo(() => {
    return [viewport.width * 1.3, viewport.height * 1.3]
  }, [viewport.width, viewport.height])

  const uniforms = useMemo(
    () => ({
      uTexture:        { value: texture },
      uTime:           { value: 0 },
      uDistortion:     { value: distortion },
      uGlowStrength:   { value: glowStrength },
      uBreathStrength: { value: breathStrength },
      uOpacity:        { value: opacity },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [texture]
  )

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.elapsedTime
    uniforms.uTime.value           = t
    uniforms.uDistortion.value     = distortion
    uniforms.uGlowStrength.value   = glowStrength
    uniforms.uBreathStrength.value = breathStrength
    uniforms.uOpacity.value        = opacity

    // Smooth mouse parallax
    meshRef.current.rotation.x += (pointer.y * 0.025 - meshRef.current.rotation.x) * 0.04
    meshRef.current.rotation.y += (pointer.x * 0.035 - meshRef.current.rotation.y) * 0.04
  })

  return (
    <mesh ref={meshRef} position={[offsetX, offsetY, 0]}>
      <planeGeometry args={[planeW, planeH, 32, 20]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
        side={THREE.FrontSide}
      />
    </mesh>
  )
}

// ── Exported component ────────────────────────────────────────────────────────
export interface ImageSceneProps {
  imagePath: string
  bloomIntensity?: number
  bloomThreshold?: number
  distortion?: number
  glowStrength?: number
  breathStrength?: number
  opacity?: number
  offsetX?: number
  offsetY?: number
  cameraZ?: number
}

export function ImageScene({
  imagePath,
  bloomIntensity = 0.9,
  bloomThreshold = 0.10,
  distortion = 0.038,
  glowStrength = 0.9,
  breathStrength = 1.2,
  opacity = 0.17,
  offsetX = 0,
  offsetY = 0,
  cameraZ = 7,
}: ImageSceneProps) {
  return (
    <SceneWrapper
      bloomIntensity={bloomIntensity}
      bloomThreshold={bloomThreshold}
      bloomRadius={0.7}
      cameraZ={cameraZ}
    >
      <ImagePlane
        imagePath={imagePath}
        distortion={distortion}
        glowStrength={glowStrength}
        breathStrength={breathStrength}
        opacity={opacity}
        offsetX={offsetX}
        offsetY={offsetY}
      />
    </SceneWrapper>
  )
}
