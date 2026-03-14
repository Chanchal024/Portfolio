import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function FloatingObject() {
    const meshRef = useRef()
    const count = 2000

    const [positions, scales] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const sca = new Float32Array(count)
        for (let i = 0; i < count; i++) {
            // Distribution on a sphere surface with slight depth
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(Math.random() * 2 - 1)
            const r = 3 + Math.random() * 0.5

            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
            pos[i * 3 + 2] = r * Math.cos(phi)

            sca[i] = Math.random() * 0.5 + 0.5
        }
        return [pos, sca]
    }, [])

    useFrame((state) => {
        const time = state.clock.elapsedTime
        if (meshRef.current) {
            meshRef.current.rotation.y = time * 0.2
            meshRef.current.rotation.z = time * 0.1

            // Pulsating effect
            const s = 1 + Math.sin(time) * 0.05
            meshRef.current.scale.set(s, s, s)
        }
    })

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
                <bufferAttribute attach="attributes-aScale" count={count} array={scales} itemSize={1} />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                color="#ffffff"
                transparent
                opacity={0.6}
                blending={THREE.AdditiveBlending}
                sizeAttenuation={true}
            />
        </points>
    )
}
