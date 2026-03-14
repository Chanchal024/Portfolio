import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const vertexShader = `
  uniform float uTime;
  uniform float uScroll;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  
  attribute float aScale;
  attribute vec3 aOrbit; // x: radius, y: speed, z: angleOffset
  attribute float aLayer; // 0.0 (Far), 0.5 (Mid), 1.0 (Near)
  
  varying float vAlpha;
  varying float vHighlight;

  void main() {
    // Spiral Galaxy Math
    float radius = aOrbit.x;
    
    // Zoom and Acceleration based on scroll
    float scrollFactor = 1.0 + uScroll * 2.0;
    float time = (uTime * aOrbit.y) * scrollFactor;
    
    // Position on a spiral: angle increases with radius
    float spiralOffset = radius * 0.12; 
    float angle = time + aOrbit.z + spiralOffset;
    
    vec3 orbitPos;
    orbitPos.x = cos(angle) * radius;
    orbitPos.z = sin(angle) * radius;
    
    // Depth-based floating
    orbitPos.y = sin(uTime * 0.3 + aOrbit.z) * (2.0 - aLayer * 1.5);
    
    // Scroll Zoom: Pull everything closer
    orbitPos.z -= uScroll * 15.0;

    // Cursor Interaction
    vec4 modelPosition = modelMatrix * vec4(orbitPos, 1.0);
    
    // Mouse Parallax (Layered)
    modelPosition.xz += uMouse * (aLayer * 5.0 + 2.0);
    
    // Ripple and Push
    float dist = distance(modelPosition.xz, uMouse * 35.0);
    float ripple = sin(dist * 0.5 - uTime * 4.0);
    float activeGlow = smoothstep(12.0, 0.0, dist);
    
    modelPosition.xz += normalize(modelPosition.xz - (uMouse * 35.0)) * activeGlow * ripple * 1.5;
    modelPosition.y += activeGlow * ripple * 1.0;

    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    
    // Pro-level High Intensity Size
    float size = aScale * mix(0.7, 2.0, aLayer);
    gl_PointSize = size * (65.0 / -viewPosition.z) * uPixelRatio;
    
    // Brighten near cursor
    vHighlight = activeGlow * 0.5;
    
    // Smooth fade into background
    vAlpha = smoothstep(-25.0, 15.0, modelPosition.z) * (0.8 + vHighlight);
  }
`

const fragmentShader = `
  varying float vAlpha;
  varying float vHighlight;
  
  void main() {
    float strength = distance(gl_PointCoord, vec2(0.5));
    strength = 1.0 - strength;
    strength = pow(strength, 4.0);
    
    vec3 color = vec3(1.0);
    // Subtle glow boost
    color += vHighlight;
    
    gl_FragColor = vec4(color, strength * vAlpha);
  }
`

export default function GalaxyParticles({ isMobile, isTablet }) {
    const materialRef = useRef()
    
    // desktop: 15000, tablet: 40% reduction (9000), mobile: 70% reduction (4500)
    const count = useMemo(() => {
        if (isMobile) return 4500
        if (isTablet) return 9000
        return 15000
    }, [isMobile, isTablet])

    const [positions, orbitData, layers, scales] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const orbit = new Float32Array(count * 3)
        const lay = new Float32Array(count)
        const sca = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            pos[i * 3] = 0
            pos[i * 3 + 1] = 0
            pos[i * 3 + 2] = 0

            // aOrbit: x=radius, y=speed, z=angleOffset
            orbit[i * 3] = 2 + Math.random() * 25 // Radius
            orbit[i * 3 + 1] = 0.02 + Math.random() * 0.08 // Speed
            orbit[i * 3 + 2] = Math.random() * Math.PI * 2 // Initial Angle

            // Layers: 0, 0.5, 1.0
            const layerVal = Math.floor(Math.random() * 3) / 2
            lay[i] = layerVal

            sca[i] = Math.random() * 0.8 + 0.2
        }

        return [pos, orbit, lay, sca]
    }, [count])

    useFrame((state) => {
        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
            materialRef.current.uniforms.uScroll.value = Math.min(window.scrollY / window.innerHeight, 1.0)
            materialRef.current.uniforms.uMouse.value.lerp(state.mouse, isMobile ? 0.1 : 0.04) 
        }
    })

    return (
        <points>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
                <bufferAttribute attach="attributes-aOrbit" count={count} array={orbitData} itemSize={3} />
                <bufferAttribute attach="attributes-aLayer" count={count} array={layers} itemSize={1} />
                <bufferAttribute attach="attributes-aScale" count={count} array={scales} itemSize={1} />
            </bufferGeometry>
            <shaderMaterial
                ref={materialRef}
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                uniforms={{
                    uTime: { value: 0 },
                    uScroll: { value: 0 },
                    uPixelRatio: { value: Math.min(window.devicePixelRatio, isMobile ? 1 : 2) },
                    uMouse: { value: new THREE.Vector2(0, 0) }
                }}
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
            />
        </points>
    )
}


