import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const vertexShader = `
  attribute float aScale;
  varying float vAlpha;
  
  void main() {
    vAlpha = aScale; // Using aScale as alpha for simplicity in this component
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    
    gl_PointSize = 40.0 * aScale * (1.0 / -viewPosition.z);
  }
`

const fragmentShader = `
  varying float vAlpha;
  
  void main() {
    float strength = distance(gl_PointCoord, vec2(0.5));
    strength = 1.0 - strength;
    strength = pow(strength, 5.0); // Sharper falloff for dust particles
    
    gl_FragColor = vec4(1.0, 1.0, 1.0, strength * vAlpha * 0.4); // Softer dust feel
  }
`

export default function CursorTrail() {
    const pointsRef = useRef()
    const count = 40
    const vectorRef = useRef(new THREE.Vector3())
    const currentMousePosRef = useRef(new THREE.Vector3())

    const particles = useMemo(() => {
        const temp = []
        for (let i = 0; i < count; i++) {
            temp.push({
                pos: new THREE.Vector3(0, 0, 0),
                alpha: 0
            })
        }
        return temp
    }, [count])

    const [positions, scales] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const sca = new Float32Array(count)
        return [pos, sca]
    }, [count])

    useFrame((state) => {
        const { mouse, camera } = state

        // Convert mouse NDC to world space on a plane
        const vector = vectorRef.current.set(mouse.x, mouse.y, 0.5)
        vector.unproject(camera)
        const dir = vector.sub(camera.position).normalize()
        const distance = -camera.position.z / dir.z
        const currentMousePos = currentMousePosRef.current.copy(camera.position).add(dir.multiplyScalar(distance))

        // Particles follow the chain
        particles[0].pos.lerp(currentMousePos, 0.3)
        particles[0].alpha = 1.0

        for (let i = 1; i < count; i++) {
            particles[i].pos.lerp(particles[i - 1].pos, 0.2)
            particles[i].alpha = Math.max(0, particles[i - 1].alpha - 0.025)
        }

        if (pointsRef.current) {
            const posAttr = pointsRef.current.geometry.attributes.position
            const scaAttr = pointsRef.current.geometry.attributes.aScale
            for (let i = 0; i < count; i++) {
                posAttr.setXYZ(i, particles[i].pos.x, particles[i].pos.y, particles[i].pos.z)
                scaAttr.setX(i, particles[i].alpha)
            }
            posAttr.needsUpdate = true
            scaAttr.needsUpdate = true
        }
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
                <bufferAttribute attach="attributes-aScale" count={count} array={scales} itemSize={1} />
            </bufferGeometry>
            <shaderMaterial
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
            />
        </points>
    )
}
