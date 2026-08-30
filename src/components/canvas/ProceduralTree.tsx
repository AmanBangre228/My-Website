'use client'

import { useMemo, useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { SceneWrapper } from './SceneWrapper'

// ── L-System Tree Generator ───────────────────────────────────────────────────

function generateTreeGeometry(
  iterations: number = 5,
  baseLength: number = 2.0,
  baseRadius: number = 0.2,
  lengthDecay: number = 0.75,
  radiusDecay: number = 0.65,
  angleSpread: number = 0.6
) {
  const positions: number[] = []
  const normals: number[] = []
  const indices: number[] = []
  const branchLengths: number[] = [] // Distance from root (0.0 to 1.0)
  
  let vertexCount = 0
  let maxTotalLength = 0

  // Calculate max possible length to normalize later
  let currentL = baseLength
  for (let i = 0; i < iterations; i++) {
    maxTotalLength += currentL
    currentL *= lengthDecay
  }

  const radialSegments = 5

  function addCylinder(
    startPoint: THREE.Vector3,
    endPoint: THREE.Vector3,
    radiusStart: number,
    radiusEnd: number,
    distStart: number,
    distEnd: number
  ) {
    const direction = new THREE.Vector3().subVectors(endPoint, startPoint)
    const height = direction.length()
    const axis = new THREE.Vector3(0, 1, 0)
    const quaternion = new THREE.Quaternion().setFromUnitVectors(axis, direction.clone().normalize())

    for (let i = 0; i <= 1; i++) {
      const v = i // 0 = start, 1 = end
      const radius = v === 0 ? radiusStart : radiusEnd
      const point = v === 0 ? startPoint : endPoint
      const dist = v === 0 ? distStart : distEnd

      for (let j = 0; j <= radialSegments; j++) {
        const u = j / radialSegments
        const theta = u * Math.PI * 2

        const sinTheta = Math.sin(theta)
        const cosTheta = Math.cos(theta)

        const vertex = new THREE.Vector3(sinTheta * radius, 0, cosTheta * radius)
        vertex.applyQuaternion(quaternion)
        vertex.add(point)

        const normal = new THREE.Vector3(sinTheta, 0, cosTheta)
        normal.applyQuaternion(quaternion).normalize()

        positions.push(vertex.x, vertex.y, vertex.z)
        normals.push(normal.x, normal.y, normal.z)
        branchLengths.push(dist / maxTotalLength)
      }
    }

    const rowStart = vertexCount
    const rowEnd = vertexCount + radialSegments + 1

    for (let j = 0; j < radialSegments; j++) {
      const a = rowStart + j
      const b = rowEnd + j
      const c = rowEnd + j + 1
      const d = rowStart + j + 1

      indices.push(a, b, d)
      indices.push(b, c, d)
    }

    vertexCount += (radialSegments + 1) * 2
  }

  function branch(
    start: THREE.Vector3,
    dir: THREE.Vector3,
    length: number,
    radius: number,
    iteration: number,
    currentDist: number
  ) {
    const end = start.clone().add(dir.clone().multiplyScalar(length))
    const nextDist = currentDist + length
    const nextRadius = radius * radiusDecay

    addCylinder(start, end, radius, nextRadius, currentDist, nextDist)

    if (iteration > 0) {
      const numBranches = iteration === iterations ? 3 : 2
      for (let i = 0; i < numBranches; i++) {
        const angle1 = (Math.random() - 0.5) * angleSpread * 2
        const angle2 = (Math.random() - 0.5) * angleSpread * 2
        
        // Tilt direction outwards
        const axis1 = new THREE.Vector3(1, 0, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0), dir))
        const axis2 = new THREE.Vector3(0, 0, 1).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0), dir))
        
        let newDir = dir.clone()
        newDir.applyAxisAngle(axis1, angle1)
        newDir.applyAxisAngle(axis2, angle2)
        
        // Add some upward bias
        newDir.y += 0.5
        newDir.normalize()

        branch(end, newDir, length * lengthDecay, nextRadius, iteration - 1, nextDist)
      }
    }
  }

  branch(new THREE.Vector3(0, -3, 0), new THREE.Vector3(0, 1, 0), baseLength, baseRadius, iterations, 0)

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  geometry.setAttribute('aBranchLength', new THREE.Float32BufferAttribute(branchLengths, 1))
  geometry.setIndex(indices)
  
  return geometry
}

// ── Shaders ───────────────────────────────────────────────────────────────────

const vertexShader = `
  varying float vBranchLength;
  varying vec3 vPosition;
  attribute float aBranchLength;

  void main() {
    vBranchLength = aBranchLength;
    vPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uPointer; // NDC coordinates (-1 to 1)
  uniform vec2 uResolution;
  uniform vec3 uCameraPos;
  
  varying float vBranchLength;
  varying vec3 vPosition;

  // 3D Simplex Noise
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
  float snoise(vec3 v){ 
    const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy) );
    vec3 x0 = v - i + dot(i, C.xxx) ;
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min( g.xyz, l.zxy );
    vec3 i2 = max( g.xyz, l.zxy );
    vec3 x1 = x0 - i1 + 1.0 * C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
    i = mod(i, 289.0 ); 
    vec4 p = permute( permute( permute( 
               i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
             + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
             + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
    float n_ = 1.0/7.0; // N=7
    vec3  ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_ );
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4( x.xy, y.xy );
    vec4 b1 = vec4( x.zw, y.zw );
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                  dot(p2,x2), dot(p3,x3) ) );
  }

  void main() {
    // 1. Plasma Noise (Flows up the branches)
    float noiseVal = snoise(vec3(vPosition.x * 2.0, vPosition.y * 2.0 - uTime * 2.0, vPosition.z * 2.0));
    float plasma = smoothstep(0.0, 0.8, noiseVal) * 1.5;

    // 2. Color Gradient (Root to Tip: Green -> Cyan -> Purple)
    vec3 colorRoot = vec3(0.0, 1.0, 0.3);   // Neon Green
    vec3 colorMid  = vec3(0.0, 0.8, 1.0);   // Cyan
    vec3 colorTip  = vec3(0.8, 0.0, 1.0);   // Purple
    
    vec3 baseColor = mix(
      mix(colorRoot, colorMid, smoothstep(0.0, 0.5, vBranchLength)),
      colorTip, smoothstep(0.5, 1.0, vBranchLength)
    );

    // 3. Pointer Interaction (Screen space distance to pointer)
    // Convert 3D position to screen space manually
    // Actually, simple 3D distance is more robust since we have camera pos.
    // Wait, uPointer is a 2D screen coordinate, doing 3D intersection in shader is hard.
    // Instead, just pass a dummy value or we can do a simple 2D distance.
    vec2 screenPos = gl_FragCoord.xy / uResolution;
    // Map uPointer (-1 to 1) to (0 to 1)
    vec2 ptrPos = uPointer * 0.5 + 0.5;
    // Correct aspect ratio
    float aspect = uResolution.x / uResolution.y;
    screenPos.x *= aspect;
    ptrPos.x *= aspect;

    float dist = distance(screenPos, ptrPos);
    
    // Smooth interaction radius
    float interaction = smoothstep(0.15, 0.0, dist);
    
    // Combine everything
    vec3 finalColor = baseColor * (0.2 + plasma) + baseColor * interaction * 4.0;
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`

// ── Tree Component ────────────────────────────────────────────────────────────

function TreeMesh() {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const { pointer, size, camera } = useThree()
  
  const geometry = useMemo(() => generateTreeGeometry(5, 2.5, 0.28, 0.78, 0.6, 0.5), [])

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.elapsedTime
      materialRef.current.uniforms.uPointer.value.copy(pointer)
      materialRef.current.uniforms.uResolution.value.set(size.width, size.height)
      materialRef.current.uniforms.uCameraPos.value.copy(camera.position)
    }
    
    if (meshRef.current) {
      // Slow breathing rotation
      meshRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.2) * 0.2
    }
  })

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -2, 0]}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2() },
          uResolution: { value: new THREE.Vector2() },
          uCameraPos: { value: new THREE.Vector3() }
        }}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}

// ── Wrapper Component ─────────────────────────────────────────────────────────

export function ProceduralTree() {
  return (
    <SceneWrapper
      bloomIntensity={2.5}
      bloomThreshold={0.1}
      bloomRadius={0.8}
      cameraZ={12}
    >
      <TreeMesh />
    </SceneWrapper>
  )
}
