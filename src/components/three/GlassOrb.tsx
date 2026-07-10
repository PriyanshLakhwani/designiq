import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Float } from '@react-three/drei'
import type { Mesh } from 'three'

interface OrbCoreProps {
  active: boolean
}

function OrbCore({ active }: OrbCoreProps) {
  const meshRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.y = t * 0.15
    meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.1
  })

  return (
    <Float speed={active ? 2.4 : 1.2} rotationIntensity={0.4} floatIntensity={active ? 1.4 : 0.7}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.4, 128, 128]} />
        <MeshDistortMaterial
          color="#5B5FFF"
          attach="material"
          distort={active ? 0.45 : 0.25}
          speed={active ? 3.5 : 1.5}
          roughness={0.05}
          metalness={0.2}
          transmission={0.9}
          thickness={1.2}
          ior={1.3}
          clearcoat={1}
          envMapIntensity={1.2}
        />
      </mesh>
    </Float>
  )
}

export interface GlassOrbProps {
  active?: boolean
  className?: string
}

/**
 * The signature 3D element: a floating glass AI orb. Lighting is fully
 * procedural (ambient + point + spot lights) — deliberately NOT using
 * drei's <Environment>, which fetches an HDR image from a third-party CDN
 * at runtime. That network dependency had no error boundary anywhere in
 * the app to catch a failed/slow fetch, so a rejected environment-map
 * promise took the entire React tree down to a blank screen. Procedural
 * lighting has zero network dependency and can never fail this way.
 */
export function GlassOrb({ active = false, className }: GlassOrbProps) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.75]}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 3, 3]} intensity={45} color="#8B7DFF" />
        <pointLight position={[-3, -2, 2]} intensity={20} color="#5B5FFF" />
        <spotLight position={[0, 4, 5]} intensity={30} angle={0.4} penumbra={1} />
        <OrbCore active={active} />
      </Canvas>
    </div>
  )
}
