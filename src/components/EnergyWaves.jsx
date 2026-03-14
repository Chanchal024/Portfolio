import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function EnergyWaves() {
    const meshRef = useRef()
    const count = 1000

    const [positions, scales] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const sca = new Float32Array(count)
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2
            const radius = 5 + Math.random() * 15
            pos[i * 3] = Math.cos(angle) * radius
            pos[i * 3 + 1] = Math.sin(angle) * radius
            pos[i * 3 + 2] = (Math.random() - 0.5) * 5
            sca[i] = Math.random()
        }
        return [pos, sca]
    }, [])

    useFrame((state) => {
        const time = state.clock.elapsedTime
        if (meshRef.current) {
            meshRef.current.rotation.z = time * 0.1
            // Waves effect
            const positionsArr = meshRef.current.geometry.attributes.position.array
            for (let i = 0; i < count; i++) {
                const i3 = i * 3
                const x = positionsArr[i3]
                const y = positionsArr[i3 + 1]
                const dist = Math.sqrt(x * x + y * y)
                // Move along Z based on distance and time
                positionsArr[i3 + 2] = Math.sin(dist * 0.5 - time * 2) * 2
            }
            meshRef.current.geometry.attributes.position.needsUpdate = true
        }
    })

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial
                size={0.15}
                color="#ffffff"
                transparent
                opacity={0.15}
                blending={THREE.AdditiveBlending}
                sizeAttenuation={true}
            />
        </points>
    )
}
