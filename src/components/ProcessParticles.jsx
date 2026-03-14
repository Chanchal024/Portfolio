import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

export default function ProcessParticles({ count = 1000 }) {
    const pointsRef = useRef()

    const [positions, scales] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const sca = new Float32Array(count)
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 60
            pos[i * 3 + 1] = (Math.random() - 0.5) * 40
            pos[i * 3 + 2] = (Math.random() - 0.5) * 20
            sca[i] = Math.random()
        }
        return [pos, sca]
    }, [count])

    useFrame((state) => {
        const time = state.clock.elapsedTime
        if (pointsRef.current) {
            pointsRef.current.rotation.y = time * 0.05
            pointsRef.current.rotation.x = time * 0.03
        }
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial
                size={0.08}
                color="#ffffff"
                transparent
                opacity={0.15}
                blending={THREE.AdditiveBlending}
                sizeAttenuation={true}
            />
        </points>
    )
}
