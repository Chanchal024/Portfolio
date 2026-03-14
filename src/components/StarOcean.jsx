import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function StarOcean({ scroll }) {
    const meshRef = useRef()
    const count = 50 // grid density
    const separation = 1.2

    const { positions, initialY } = useMemo(() => {
        const pos = new Float32Array(count * count * 3)
        const iy = new Float32Array(count * count)
        for (let x = 0; x < count; x++) {
            for (let z = 0; z < count; z++) {
                const i = x * count + z
                pos[i * 3] = (x - count / 2) * separation
                pos[i * 3 + 1] = (Math.random() - 0.5) * 2 // slight noise
                pos[i * 3 + 2] = (z - count / 2) * separation
                iy[i] = pos[i * 3 + 1]
            }
        }
        return { positions: pos, initialY: iy }
    }, [count])

    const pointsRef = useRef()

    useFrame((state) => {
        const t = state.clock.elapsedTime
        const currentPos = pointsRef.current.geometry.attributes.position.array

        // Intensity increases with stage progress
        const intensity = 0.5 + Math.pow(scroll.current, 2) * 2

        for (let i = 0; i < count * count; i++) {
            const x = currentPos[i * 3]
            const z = currentPos[i * 3 + 2]

            // Wave shader-like math
            const wave = Math.sin(t * 0.5 + x * 0.2 + z * 0.2) * intensity
            const ripple = Math.cos(t * 0.8 + x * 0.1 - z * 0.1) * (intensity * 0.5)

            currentPos[i * 3 + 1] = initialY[i] + wave + ripple
        }
        pointsRef.current.geometry.attributes.position.needsUpdate = true
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={positions.length / 3}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                color="#ffffff"
                transparent
                opacity={0.2}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}
