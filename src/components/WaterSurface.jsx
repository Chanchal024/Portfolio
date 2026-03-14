import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  
  varying vec2 vUv;
  varying float vElevation;
  varying float vRipple;

  // Simple noise function for waves
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vUv = uv;
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    
    // Multi-layered waves
    float elevation = sin(modelPosition.x * 0.15 + uTime * 0.5) * 0.8;
    elevation += sin(modelPosition.z * 0.2 + uTime * 0.4) * 0.5;
    elevation += sin(modelPosition.x * 0.5 - uTime * 1.2) * 0.1;
    
    // Ripple effect
    float dist = distance(modelPosition.xz, uMouse * 80.0);
    float ripple = sin(dist * 0.5 - uTime * 4.0) * smoothstep(25.0, 0.0, dist);
    elevation += ripple * 2.5;
    
    modelPosition.y += elevation;
    
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    
    vElevation = elevation;
    vRipple = ripple;
  }
`

const fragmentShader = `
  uniform float uTime;
  uniform float uScroll;
  
  varying vec2 vUv;
  varying float vElevation;
  varying float vRipple;
  
  void main() {
    // Dark deep water base
    vec3 color = vec3(0.02, 0.02, 0.03);
    
    // Highlights on wave peaks
    float highlight = smoothstep(0.5, 2.5, vElevation);
    color += highlight * 0.15;
    
    // Ripple glow
    color += max(0.0, vRipple) * 0.4;
    
    // Atmospheric fog effect based on depth
    float depth = gl_FragCoord.z / gl_FragCoord.w;
    float fog = smoothstep(20.0, 55.0, depth);
    color = mix(color, vec3(0.02, 0.02, 0.02), fog);
    
    gl_FragColor = vec4(color, 1.0);
  }
`

export default function WaterSurface() {
  const meshRef = useRef()
  const { viewport } = useThree()

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) }
  }), [])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.uTime.value = state.clock.elapsedTime
      meshRef.current.material.uniforms.uScroll.value = Math.min(window.scrollY / window.innerHeight, 1.0)
      meshRef.current.material.uniforms.uMouse.value.lerp(state.mouse, 0.05)
    }
  })

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -6, 0]}
    >
      <planeGeometry args={[180, 180, 128, 128]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
      />
    </mesh>
  )
}
