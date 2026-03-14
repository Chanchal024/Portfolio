import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

export default function MeteorSystem({ scroll }) {
    const points = useRef()
    const count = 40

    const particles = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const vel = new Float32Array(count)
        const sizes = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 50
            pos[i * 3 + 1] = (Math.random() - 0.5) * 40
            pos[i * 3 + 2] = (Math.random() - 0.5) * 20
            vel[i] = Math.random() * 0.1 + 0.02
            sizes[i] = Math.random() * 2 + 1
        }
        return { pos, vel, sizes }
    }, [count])

    useFrame((state, delta) => {
        if (!points.current) return
        const positions = points.current.geometry.attributes.position.array

        // Activity increases with scroll stage
        // scroll.current is 0-1. Stage 2 (0.2) starts movement.
        const activity = Math.max(0, (scroll.current - 0.15) * 5)

        for (let i = 0; i < count; i++) {
            const speedMultiplier = 1 + activity * 10
            positions[i * 3] += (particles.vel[i] * speedMultiplier) * delta * 60

            // Horizontal wrap
            if (positions[i * 3] > 25) {
                positions[i * 3] = -25
                positions[i * 3 + 1] = (Math.random() - 0.5) * 40
            }
        }
        points.current.geometry.attributes.position.needsUpdate = true
    })

    return (
        <Points ref={points} positions={particles.pos} stride={3}>
            <PointMaterial
                transparent
                color="#ffffff"
                size={0.12}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                opacity={0.6}
            />
        </Points>
    )
}
