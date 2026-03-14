import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function BackgroundParticles({ count = 1000 }) {
    const pointsRef = useRef()
    const [positions, scales] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const sca = new Float32Array(count)
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 50
            pos[i * 3 + 1] = (Math.random() - 0.5) * 50
            pos[i * 3 + 2] = (Math.random() - 0.5) * 20
            sca[i] = Math.random()
        }
        return [pos, sca]
    }, [count])

    useFrame((state) => {
        const time = state.clock.elapsedTime
        if (pointsRef.current) {
            pointsRef.current.rotation.y = time * 0.05
            pointsRef.current.position.y = Math.sin(time * 0.2) * 2
        }
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial
                size={0.1}
                color="#ffffff"
                transparent
                opacity={0.1}
                blending={THREE.AdditiveBlending}
                sizeAttenuation={true}
            />
        </points>
    )
}
