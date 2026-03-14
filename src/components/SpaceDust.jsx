import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uScroll;
  
  attribute float aScale;
  attribute vec3 aRandom;
  attribute float aLayer;

  varying float vAlpha;

  void main() {
    vec3 pos = position;
    
    // Slow drifting motion
    pos.x += sin(uTime * 0.1 + aRandom.x) * 2.0;
    pos.y += cos(uTime * 0.15 + aRandom.y) * 2.0;
    pos.z += sin(uTime * 0.05 + aRandom.z) * 1.0;
    
    // Scroll drift upward
    pos.y += uScroll * 15.0 * aLayer;
    
    vec4 modelPosition = modelMatrix * vec4(pos, 1.0);
    
    // Subtle Mouse push
    float dist = distance(modelPosition.xy, uMouse * 20.0);
    float push = smoothstep(8.0, 0.0, dist) * 0.5;
    modelPosition.xy += normalize(modelPosition.xy - uMouse * 20.0) * push;

    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    
    gl_PointSize = (15.0 * aScale) * (1.0 / -viewPosition.z) * uPixelRatio;
    
    // Depth fade and overall transparency
    vAlpha = smoothstep(-20.0, 10.0, pos.z) * 0.4;
  }
`

const fragmentShader = `
  varying float vAlpha;
  
  void main() {
    float strength = distance(gl_PointCoord, vec2(0.5));
    strength = 1.0 - strength;
    strength = pow(strength, 3.0);
    
    gl_FragColor = vec4(1.0, 1.0, 1.0, strength * vAlpha);
  }
`

export default function SpaceDust({ isMobile, isTablet }) {
    const pointsRef = useRef()
    const { viewport } = useThree()

    const count = useMemo(() => {
        if (isMobile) return 300
        if (isTablet) return 600
        return 1000
    }, [isMobile, isTablet])

    const [positions, scales, randoms, layers] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const sca = new Float32Array(count)
        const rand = new Float32Array(count * 3)
        const lay = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 50
            pos[i * 3 + 1] = (Math.random() - 0.5) * 50
            pos[i * 3 + 2] = (Math.random() - 0.5) * 20

            sca[i] = Math.random() * 0.5 + 0.2
            rand[i * 3] = Math.random() * 10
            rand[i * 3 + 1] = Math.random() * 10
            rand[i * 3 + 2] = Math.random() * 10

            lay[i] = Math.random()
        }
        return [pos, sca, rand, lay]
    }, [count])

    const uniforms = useMemo(() => ({
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, isMobile ? 1 : 1.5) },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 }
    }), [isMobile])

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.material.uniforms.uTime.value = state.clock.elapsedTime
            pointsRef.current.material.uniforms.uMouse.value.lerp(state.mouse, isMobile ? 0.1 : 0.05)
            pointsRef.current.material.uniforms.uScroll.value = window.scrollY / 1000
        }
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
                <bufferAttribute attach="attributes-aScale" count={count} array={scales} itemSize={1} />
                <bufferAttribute attach="attributes-aRandom" count={count} array={randoms} itemSize={3} />
                <bufferAttribute attach="attributes-aLayer" count={count} array={layers} itemSize={1} />
            </bufferGeometry>
            <shaderMaterial
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
            />
        </points>
    )
}


