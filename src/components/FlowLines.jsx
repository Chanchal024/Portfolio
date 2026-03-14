import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function FlowLines() {
    const linesRef = useRef()
    const count = 20

    const lines = useMemo(() => {
        const result = []
        for (let i = 0; i < count; i++) {
            const points = []
            const y = (Math.random() - 0.5) * 20
            const z = (Math.random() - 0.5) * 10
            for (let j = 0; j < 10; j++) {
                points.push(new THREE.Vector3((j - 5) * 10, y + Math.sin(j + i) * 2, z))
            }
            result.push(new THREE.CatmullRomCurve3(points))
        }
        return result
    }, [])

    useFrame((state) => {
        const time = state.clock.elapsedTime
        if (linesRef.current) {
            linesRef.current.children.forEach((line, i) => {
                line.position.x = ((time * 2 + i * 5) % 100) - 50
                line.material.opacity = Math.sin(time + i) * 0.1 + 0.1
            })
        }
    })

    return (
        <group ref={linesRef}>
            {lines.map((curve, i) => (
                <mesh key={i}>
                    <tubeGeometry args={[curve, 64, 0.02, 8, false]} />
                    <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
                </mesh>
            ))}
        </group>
    )
}
