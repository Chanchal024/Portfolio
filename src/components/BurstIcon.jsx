import { useRef, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function BurstIcon({ children }) {
    const [isHovered, setIsHovered] = useState(false)

    return (
        <div
            className="relative w-16 h-16 flex items-center justify-center cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="absolute inset-0 z-0 pointer-events-none">
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <Suspense fallback={null}>
                        <Particles active={isHovered} />
                    </Suspense>
                </Canvas>
            </div>
            <div className={`relative z-10 transition-colors duration-500 ${isHovered ? 'text-black' : 'text-white'}`}>
                {children}
            </div>
            <div className={`absolute inset-0 bg-white rounded-2xl transition-transform duration-500 ${isHovered ? 'scale-100' : 'scale-0'}`}></div>
            <div className={`absolute inset-0 border border-white/10 rounded-2xl transition-opacity duration-500 ${isHovered ? 'opacity-0' : 'opacity-100'}`}></div>
        </div>
    )
}

function Particles({ active }) {
    const pointsRef = useRef()
    const count = 40

    const [positions, velocities] = useRef([new Float32Array(count * 3), new Float32Array(count * 3)]).current

    useFrame((state) => {
        if (!pointsRef.current) return
        const pos = pointsRef.current.geometry.attributes.position.array

        if (active) {
            for (let i = 0; i < count; i++) {
                const i3 = i * 3
                // If particles are still near center, give them velocity
                if (Math.abs(pos[i3]) < 0.1) {
                    const angle = Math.random() * Math.PI * 2
                    const speed = Math.random() * 0.1 + 0.05
                    velocities[i3] = Math.cos(angle) * speed
                    velocities[i3 + 1] = Math.sin(angle) * speed
                    velocities[i3 + 2] = (Math.random() - 0.5) * 0.1
                }

                pos[i3] += velocities[i3]
                pos[i3 + 1] += velocities[i3 + 1]
                pos[i3 + 2] += velocities[i3 + 2]

                // Fade out
                velocities[i3] *= 0.95
                velocities[i3 + 1] *= 0.95
                velocities[i3 + 2] *= 0.95
            }
        } else {
            // Reset particles to center
            for (let i = 0; i < count; i++) {
                const i3 = i * 3
                pos[i3] = 0
                pos[i3 + 1] = 0
                pos[i3 + 2] = 0
                velocities[i3] = 0
                velocities[i3 + 1] = 0
                velocities[i3 + 2] = 0
            }
        }
        pointsRef.current.geometry.attributes.position.needsUpdate = true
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
                opacity={0.8}
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}
