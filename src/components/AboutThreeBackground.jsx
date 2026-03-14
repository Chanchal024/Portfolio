import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function Meteors({ scroll, isMobile }) {
    const points = useRef()
    const count = isMobile ? 20 : 60

    const particles = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const vel = new Float32Array(count)
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 60
            pos[i * 3 + 1] = (Math.random() - 0.5) * 40
            pos[i * 3 + 2] = (Math.random() - 0.5) * 20
            vel[i] = Math.random() * 0.15 + 0.05
        }
        return { pos, vel }
    }, [count])

    useFrame((state, delta) => {
        const positions = points.current.geometry.attributes.position.array
        for (let i = 0; i < count; i++) {
            // Meteors move faster while scrolling
            const speedMultiplier = 1 + scroll.current * 4
            positions[i * 3] += (particles.vel[i] * speedMultiplier) * delta * 50

            // Wrap around
            if (positions[i * 3] > 30) {
                positions[i * 3] = -30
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
                size={0.15}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                opacity={0.8}
            />
        </Points>
    )
}

function OceanStars({ scroll, isMobile }) {
    const points = useRef()
    const count = isMobile ? 1000 : 3000

    // We store initial positions to apply waves relative to them
    const { positions, initialY } = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const iy = new Float32Array(count)
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 60
            pos[i * 3 + 1] = (Math.random() - 0.5) * 30
            pos[i * 3 + 2] = (Math.random() - 0.5) * 20
            iy[i] = pos[i * 3 + 1]
        }
        return { positions: pos, initialY: iy }
    }, [count])

    useFrame((state) => {
        const t = state.clock.elapsedTime
        const currentPos = points.current.geometry.attributes.position.array

        // Increase amplitude during scroll/transitions
        const waveAmp = 0.5 + scroll.current * 1.5
        const waveFreq = 0.3

        for (let i = 0; i < count; i++) {
            const x = currentPos[i * 3]
            const z = currentPos[i * 3 + 2]

            // Ocean wave motion
            currentPos[i * 3 + 1] = initialY[i] + Math.sin(t * waveFreq + x * 0.1 + z * 0.1) * waveAmp
        }
        points.current.geometry.attributes.position.needsUpdate = true

        // Background slightly zooms in as stages progress
        // Assume scroll.current goes 0 to 1
        state.camera.position.z = THREE.MathUtils.lerp(25, 18, scroll.current)
    })

    return (
        <Points ref={points} positions={positions} stride={3}>
            <PointMaterial
                transparent
                color="#ffffff"
                size={0.04}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.3}
                blending={THREE.AdditiveBlending}
            />
        </Points>
    )
}

export default function AboutThreeBackground({ scroll, isMobile }) {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none bg-black">
            <Canvas 
                camera={{ position: [0, 0, 25], fov: 45 }}
                dpr={[1, isMobile ? 1 : 1.5]}
            >
                <ambientLight intensity={0.5} />
                <Meteors scroll={scroll} isMobile={isMobile} />
                <OceanStars scroll={scroll} isMobile={isMobile} />
            </Canvas>
            {/* Noise texture overlay */}
            <div className="absolute inset-0 mix-blend-overlay opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    )
}
