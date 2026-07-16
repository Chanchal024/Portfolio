import { useFrame } from '@react-three/fiber'
import { useRef, Suspense } from 'react'
import * as THREE from 'three'
import GalaxyParticles from './GalaxyParticles'
import WaterSurface from './WaterSurface'
import CursorTrail from './CursorTrail'
import { Stars, Sparkles } from '@react-three/drei'

export default function GalaxyScene({ isMobile }) {
    const groupRef = useRef()
    const orbitGroupRef = useRef()
    const cameraTargetRef = useRef(new THREE.Vector3(0, 0, 0))
    const vecRef = useRef(new THREE.Vector3())

    useFrame((state) => {
        const t = state.clock.elapsedTime
        const scroll = Math.min(window.scrollY / window.innerHeight, 1.0)

        // Cinematic Camera: Slow Elegant Drift + Mouse Parallax
        const driftX = Math.sin(t * 0.05) * 1.2
        const driftY = (2 - scroll * 4) + Math.cos(t * 0.07) * 0.4
        const driftZ = (isMobile ? 32 : 22 - scroll * 10) + Math.sin(t * 0.04) * 2

        const mouseX = state.mouse.x * 2
        const mouseY = -state.mouse.y * 1.5

        const cameraTarget = cameraTargetRef.current
        const vec = vecRef.current

        vec.set(driftX + mouseX, driftY + mouseY, driftZ)
        state.camera.position.lerp(vec, 0.01) // Ultra-smooth interpolation
        state.camera.lookAt(cameraTarget)

        if (groupRef.current) {
            groupRef.current.rotation.y = t * 0.002 + scroll * 0.02
        }

        if (orbitGroupRef.current) {
            orbitGroupRef.current.rotation.z = t * 0.015
            orbitGroupRef.current.rotation.x = t * 0.008
        }
    })

    return (
        <group ref={groupRef}>
            <ambientLight intensity={0.15} />
            <pointLight position={[10, 10, 10]} intensity={1.2} color="#ffffff" />

            {/* Cinematic Background Depth (Extra static layer) */}
            <Stars radius={150} depth={50} count={isMobile ? 500 : 1000} factor={2} saturation={0} fade speed={0.1} />
            <Sparkles count={isMobile ? 20 : 50} size={1.5} scale={30} speed={0.15} color="#ffffff" opacity={0.1} />

            {/* Cursor Energy Trail */}
            <CursorTrail />

            {/* NEW: Circular Orbital Star System (Main focus) */}
            <Suspense fallback={null}>
                <GalaxyParticles isMobile={isMobile} />
            </Suspense>

            {/* Orbiting Planetary Tech Rings (Subtle) */}
            <group ref={orbitGroupRef} position={[0, 0, -5]}>
                <mesh rotation={[Math.PI / 2.5, 0.4, 0]}>
                    <torusGeometry args={[16, 0.004, 16, 180]} />
                    <meshBasicMaterial color="#FFFFFF" transparent opacity={0.1} />
                </mesh>
                <mesh rotation={[Math.PI / 1.8, -0.6, 0.5]}>
                    <torusGeometry args={[14, 0.003, 16, 160]} />
                    <meshBasicMaterial color="#FFFFFF" transparent opacity={0.05} />
                </mesh>
            </group>

            {/* Cinematic Fog for Pure Depth */}
            <fog attach="fog" args={['#050505', 10, 50]} />
        </group>
    )
}

