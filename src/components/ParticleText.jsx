import { useRef, useMemo, useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry'
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler'
import gsap from 'gsap'

export default function ParticleText({ text = "THE CREATIVE OFFICE", count = 12000 }) {
    const pointsRef = useRef()
    const [font, setFont] = useState(null)
    const { viewport } = useThree()

    // State for animation: true = text form, false = dispersed
    const [isTextForm, setIsTextForm] = useState(false)

    useEffect(() => {
        const loader = new FontLoader()
        // Using a hosted font for simplicity
        loader.load('https://threejs.org/examples/fonts/helvetiker_bold.typeface.json', (loadedFont) => {
            setFont(loadedFont)
        })
    }, [])

    const [positions, targetPositions, randomPositions] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const targets = new Float32Array(count * 3)
        const randoms = new Float32Array(count * 3)

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 40
            const y = (Math.random() - 0.5) * 40
            const z = (Math.random() - 0.5) * 40
            pos[i * 3] = x
            pos[i * 3 + 1] = y
            pos[i * 3 + 2] = z
            randoms[i * 3] = x
            randoms[i * 3 + 1] = y
            randoms[i * 3 + 2] = z
        }

        return [pos, targets, randoms]
    }, [count])

    useEffect(() => {
        if (!font) return

        const geometry = new TextGeometry(text, {
            font: font,
            size: viewport.width > 10 ? 2 : 1.2,
            height: 0.2,
            curveSegments: 12,
            bevelEnabled: false
        })
        geometry.center()

        const material = new THREE.MeshBasicMaterial()
        const mesh = new THREE.Mesh(geometry, material)

        const sampler = new MeshSurfaceSampler(mesh).build()
        const tempPosition = new THREE.Vector3()

        for (let i = 0; i < count; i++) {
            sampler.sample(tempPosition)
            targetPositions[i * 3] = tempPosition.x
            targetPositions[i * 3 + 1] = tempPosition.y
            targetPositions[i * 3 + 2] = tempPosition.z
        }

        // Initial animation after font loaded
        setTimeout(() => setIsTextForm(true), 1000)

        // Interval to disperse and reform
        const interval = setInterval(() => {
            setIsTextForm(prev => !prev)
        }, 8000)

        return () => clearInterval(interval)
    }, [font, text, count, viewport.width])

    useFrame((state) => {
        const time = state.clock.elapsedTime
        if (!pointsRef.current) return

        const positionsAttr = pointsRef.current.geometry.attributes.position
        const lerpSpeed = 0.05

        for (let i = 0; i < count; i++) {
            const i3 = i * 3
            const targetX = isTextForm ? targetPositions[i3] : randomPositions[i3]
            const targetY = isTextForm ? targetPositions[i3 + 1] : randomPositions[i3 + 1]
            const targetZ = isTextForm ? targetPositions[i3 + 2] : randomPositions[i3 + 2]

            // Manual lerping for smooth transition
            positionsAttr.array[i3] += (targetX - positionsAttr.array[i3]) * lerpSpeed
            positionsAttr.array[i3 + 1] += (targetY - positionsAttr.array[i3 + 1]) * lerpSpeed
            positionsAttr.array[i3 + 2] += (targetZ - positionsAttr.array[i3 + 2]) * lerpSpeed

            // Add subtle vibration/drift
            positionsAttr.array[i3] += Math.sin(time * 2 + i) * 0.005
            positionsAttr.array[i3 + 1] += Math.cos(time * 2 + i) * 0.005
        }

        positionsAttr.needsUpdate = true
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={viewport.width > 10 ? 0.06 : 0.04}
                color="#ffffff"
                transparent
                opacity={0.9}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                sizeAttenuation={true}
            />
        </points>
    )
}
