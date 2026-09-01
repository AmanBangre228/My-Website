// ─────────────────────────────────────────────────────────────────────────────
// ParticleField — Shape-based GPU particle system
//
// Each page gets a unique particle shape, all perfectly centered at (0,0,0):
//   tree    → Home     — oak tree silhouette with trunk + round canopy
//   flower  → About    — 7-petal flower with center disk
//   waves   → Work     — sinusoidal ocean surface
//   fire    → Contact  — rising cone / flame shape
//
// On scroll: particles gently disperse outward from their home shape.
// Mouse: particles are attracted toward the cursor (fluid magnetic pull).
// Canvas z-index: -10 — sits behind every other element on the page.
// ─────────────────────────────────────────────────────────────────────────────
'use client'

import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { SceneWrapper } from './SceneWrapper'

// ─── Constants ────────────────────────────────────────────────────────────────
const COUNT        = 6000
const RETURN       = 0.022   // spring back to home position
const DAMPING      = 0.88    // velocity damping
const MOUSE_R      = 2.0     // mouse influence radius (world units)
const MOUSE_F      = 0.012   // mouse attraction force

export type ParticleShape = 'tree' | 'flower' | 'waves' | 'fire'

// ─── Shape generators (all centered at world origin) ─────────────────────────

function treePositions(n: number): Float32Array {
  const p = new Float32Array(n * 3)
  const trunkN  = Math.floor(n * 0.12)
  const branchN = Math.floor(n * 0.16)
  const canopyN = n - trunkN - branchN
  let i = 0

  // Trunk — thin vertical pillar from bottom to center
  for (let k = 0; k < trunkN; k++, i++) {
    const t = Math.random()
    p[i*3]   = (Math.random() - 0.5) * 0.10
    p[i*3+1] = -2.5 + t * 2.3
    p[i*3+2] = (Math.random() - 0.5) * 0.10
  }

  // Branches — 5 arms radiating outward from mid-trunk
  const angles = [0, 1.26, 2.51, 3.77, 5.03]
  const perB   = Math.floor(branchN / 5)
  for (let b = 0; b < 5; b++) {
    const ang   = angles[b]
    const yBase = -0.6 + b * 0.28
    for (let k = 0; k < perB; k++, i++) {
      const t    = Math.pow(Math.random(), 0.8)
      const len  = t * 0.9
      const jit  = (Math.random() - 0.5) * 0.12
      p[i*3]   = Math.cos(ang) * len + jit
      p[i*3+1] = yBase + t * 0.5 + jit * 0.4
      p[i*3+2] = Math.sin(ang) * len * 0.4 + jit
    }
  }

  // Canopy — oblate spheroid crown centered at (0, 1.0)
  for (; i < n; i++) {
    const u     = Math.random()
    const v     = Math.random()
    const theta = u * Math.PI * 2
    const phi   = Math.acos(1 - 2 * v)
    const r     = Math.pow(Math.random(), 0.4) * 1.55
    p[i*3]   = r * 1.25 * Math.sin(phi) * Math.cos(theta)
    p[i*3+1] = 1.0 + r * 0.85 * Math.cos(phi)
    p[i*3+2] = r * 0.5 * Math.sin(phi) * Math.sin(theta)  // shallower in Z
  }

  return p
}

function flowerPositions(n: number): Float32Array {
  const p        = new Float32Array(n * 3)
  const PETALS   = 7
  const centerN  = Math.floor(n * 0.14)
  const petalN   = n - centerN
  const perPetal = Math.floor(petalN / PETALS)
  let i = 0

  // Center disk — small dense circle
  for (let k = 0; k < centerN; k++, i++) {
    const r = Math.sqrt(Math.random()) * 0.42
    const a = Math.random() * Math.PI * 2
    p[i*3]   = Math.cos(a) * r
    p[i*3+1] = (Math.random() - 0.5) * 0.06
    p[i*3+2] = Math.sin(a) * r
  }

  // Petals — each is a tapered ellipse rotated around Y axis
  for (let pet = 0; pet < PETALS; pet++) {
    const baseAngle = (pet / PETALS) * Math.PI * 2
    for (let k = 0; k < perPetal && i < n; k++, i++) {
      const t        = Math.random()            // 0 (base) → 1 (tip)
      const halfW    = Math.sin(t * Math.PI) * 0.32  // tapers at both ends
      const local_x  = 0.42 + t * 1.35         // extend outward from center edge
      const local_z  = (Math.random() - 0.5) * halfW * 2
      // slight curl: lift tip and center
      const curl     = Math.sin(t * Math.PI) * 0.08

      p[i*3]   = local_x * Math.cos(baseAngle) - local_z * Math.sin(baseAngle)
      p[i*3+1] = curl + (Math.random() - 0.5) * 0.04
      p[i*3+2] = local_x * Math.sin(baseAngle) + local_z * Math.cos(baseAngle)
    }
  }

  return p
}

function wavePositions(n: number): Float32Array {
  const p = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const x = (Math.random() - 0.5) * 8.0
    const z = (Math.random() - 0.5) * 5.0

    // 4 overlapping sine waves — centered at y=0
    const y =
      Math.sin(x * 1.1 + z * 0.4)  * 0.55 +
      Math.sin(x * 2.3 - z * 0.9)  * 0.22 +
      Math.sin(x * 0.6 + z * 1.5)  * 0.32 +
      Math.sin(z * 1.8 - x * 0.3)  * 0.18

    // Center the average y at 0 (sum of waves averages ≈ 0)
    p[i*3]   = x
    p[i*3+1] = y * 0.6  // scale down so it fits viewport nicely
    p[i*3+2] = z
  }
  return p
}

function firePositions(n: number): Float32Array {
  const p = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    // More particles at base (use pow to bias toward t=0)
    const t     = Math.pow(Math.random(), 1.8)   // 0=base 1=tip
    const y     = t * 3.8 - 1.4                  // -1.4 to 2.4
    // Radius shrinks as we go up — fire cone
    const maxR  = (1.0 - t) * (1.1 + Math.sin(t * Math.PI * 2.5) * 0.08)
    const r     = Math.sqrt(Math.random()) * maxR
    const angle = Math.random() * Math.PI * 2
    // Slight organic lean / flicker offset baked in
    const lean  = Math.sin(t * Math.PI) * 0.12

    p[i*3]   = Math.cos(angle) * r + lean
    p[i*3+1] = y
    p[i*3+2] = Math.sin(angle) * r * 0.55  // flatten in Z so it reads as 2D flame
  }
  return p
}

function getPositions(shape: ParticleShape): Float32Array {
  switch (shape) {
    case 'tree':   return treePositions(COUNT)
    case 'flower': return flowerPositions(COUNT)
    case 'waves':  return wavePositions(COUNT)
    case 'fire':   return firePositions(COUNT)
    default:       return treePositions(COUNT)  // safe fallback
  }
}

// ─── GLSL ─────────────────────────────────────────────────────────────────────

const vertexShader = /* glsl */ `
  attribute vec3  aHome;
  attribute float aSize;
  attribute float aPhase;
  attribute float aColorMix;

  uniform float uTime;
  uniform float uScroll;
  uniform vec3  uMouse;

  varying float vAlpha;
  varying float vColorMix;
  varying float vMouseDist;

  void main() {
    vec3 pos = position;

    // Twinkle
    float twinkle = 0.75 + 0.25 * sin(uTime * 1.8 + aPhase * 6.283);

    // Mouse attraction — offset current pos toward mouse
    vec3  toMouse = uMouse - pos;
    float mdist   = length(toMouse);
    float falloff = 1.0 - smoothstep(0.0, 2.0, mdist);
    pos += normalize(toMouse + 0.001) * falloff * 0.18;

    // Scroll disperse — push away from origin along home vector
    vec3 disperseDir = normalize(aHome + vec3(0.0001));
    pos = mix(pos, aHome + disperseDir * 4.0, uScroll * uScroll * 0.9);

    vAlpha       = twinkle * (0.55 + 0.45 * (1.0 - uScroll * 0.5));
    vColorMix    = aColorMix;
    vMouseDist   = mdist;

    vec4 mvPos    = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize  = clamp((aSize * twinkle * 280.0) / -mvPos.z, 1.0, 5.0);
    gl_Position   = projectionMatrix * mvPos;
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorMouse;

  varying float vAlpha;
  varying float vColorMix;
  varying float vMouseDist;

  void main() {
    vec2  uv   = gl_PointCoord - 0.5;
    float d    = length(uv);
    if (d > 0.5) discard;

    float alpha = pow((1.0 - d * 2.0) * vAlpha, 1.5);
    vec3  col   = mix(uColorA, uColorB, vColorMix);
    float near  = 1.0 - smoothstep(0.0, 1.2, vMouseDist);
    col         = mix(col, uColorMouse, near * 0.55);

    gl_FragColor = vec4(col, alpha * 0.80);
  }
`

// ─── Particle mesh ────────────────────────────────────────────────────────────

interface ParticleMeshProps {
  shape:  ParticleShape
  colA:   THREE.Color
  colB:   THREE.Color
  colM:   THREE.Color
}

function ParticleMesh({ shape, colA, colB, colM }: ParticleMeshProps) {
  const meshRef = useRef<THREE.Points>(null)
  const matRef  = useRef<THREE.ShaderMaterial>(null)
  const { pointer, viewport } = useThree()

  // Stable home positions — stored in a ref so useFrame always has the latest stable value
  const homeRef = useRef<Float32Array>(new Float32Array(COUNT * 3))
  const home    = useMemo(() => {
    const p = getPositions(shape)
    homeRef.current = p
    return p
  }, [shape])

  // Working position buffer (starts as copy of home, physics updates it)
  const positions  = useMemo(() => new Float32Array(home), [home])
  const velocities = useMemo(() => new Float32Array(COUNT * 3), [])

  // Per-particle randoms
  const { sizes, phases, colorMix } = useMemo(() => {
    const sizes    = new Float32Array(COUNT)
    const phases   = new Float32Array(COUNT)
    const colorMix = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      sizes[i]    = 0.018 + Math.random() * 0.022
      phases[i]   = Math.random() * Math.PI * 2
      colorMix[i] = Math.random()
    }
    return { sizes, phases, colorMix }
  }, [])

  const uniforms = useMemo(() => ({
    uTime:       { value: 0 },
    uScroll:     { value: 0 },
    uMouse:      { value: new THREE.Vector3(9999, 9999, 0) },
    uColorA:     { value: colA },
    uColorB:     { value: colB },
    uColorMouse: { value: colM },
  }), [colA, colB, colM])

  // Track scroll
  const scrollRef = useRef(0)
  useEffect(() => {
    const fn = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? window.scrollY / max : 0
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useFrame(({ clock }) => {
    if (!matRef.current || !meshRef.current) return
    const t   = clock.elapsedTime
    const scroll = scrollRef.current

    matRef.current.uniforms.uTime.value   = t
    matRef.current.uniforms.uScroll.value = scroll

    // Mouse in world coords (NDC → viewport)
    const mx = pointer.x * (viewport.width  / 2)
    const my = pointer.y * (viewport.height / 2)
    matRef.current.uniforms.uMouse.value.set(mx, my, 0)

    // CPU spring physics
    const posAttr = (meshRef.current.geometry.getAttribute('position') as THREE.BufferAttribute)
    const pos  = posAttr.array as Float32Array
    const home = homeRef.current
    if (!home || home.length < COUNT * 3) return

    for (let i = 0; i < COUNT; i++) {
      const ix = i * 3, iy = ix + 1, iz = ix + 2
      let px = pos[ix], py = pos[iy], pz = pos[iz]
      let vx = velocities[ix], vy = velocities[iy], vz = velocities[iz]
      const hx = home[ix], hy = home[iy], hz = home[iz]

      // Spring return to home
      vx += (hx - px) * RETURN
      vy += (hy - py) * RETURN
      vz += (hz - pz) * RETURN

      // Mouse attraction
      const dx = mx - px, dy = my - py
      const d  = Math.sqrt(dx * dx + dy * dy) + 0.01
      if (d < MOUSE_R) {
        const f = (1 - d / MOUSE_R) * MOUSE_F
        vx += (dx / d) * f
        vy += (dy / d) * f
      }

      // Organic drift — very gentle per-particle sine nudge
      const ph = phases[i]
      vx += Math.sin(t * 0.3 + ph)       * 0.00035
      vy += Math.cos(t * 0.25 + ph * 1.3) * 0.00035
      vz += Math.sin(t * 0.2  + ph * 0.7) * 0.00025

      // Damping + integrate
      vx *= DAMPING; vy *= DAMPING; vz *= DAMPING
      px += vx;     py += vy;     pz += vz

      pos[ix] = px; pos[iy] = py; pos[iz] = pz
      velocities[ix] = vx; velocities[iy] = vy; velocities[iz] = vz
    }

    posAttr.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aHome"    args={[home,      3]} />
        <bufferAttribute attach="attributes-aSize"    args={[sizes,     1]} />
        <bufferAttribute attach="attributes-aPhase"   args={[phases,    1]} />
        <bufferAttribute attach="attributes-aColorMix" args={[colorMix, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// ─── Public component ─────────────────────────────────────────────────────────

export interface ParticleFieldProps {
  shape:          ParticleShape
  primaryColor?:  string
  accentColor?:   string
  mouseColor?:    string
  bloomIntensity?: number
}

export function ParticleField({
  shape,
  primaryColor  = '#C8FF00',
  accentColor   = '#ffffff',
  mouseColor    = '#C8FF00',
  bloomIntensity = 1.2,
}: ParticleFieldProps) {
  const colA = useMemo(() => new THREE.Color(primaryColor), [primaryColor])
  const colB = useMemo(() => new THREE.Color(accentColor),  [accentColor])
  const colM = useMemo(() => new THREE.Color(mouseColor),   [mouseColor])

  return (
    <SceneWrapper
      bloomIntensity={bloomIntensity}
      bloomThreshold={0.05}
      bloomRadius={0.9}
      cameraZ={7}
      zIndex={-9999}
    >
      <ParticleMesh shape={shape} colA={colA} colB={colB} colM={colM} />
    </SceneWrapper>
  )
}
