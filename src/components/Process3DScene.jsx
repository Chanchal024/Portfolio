import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Html, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const steps = [
    {
        id: 0,
        num: "01",
        title: "Discovery",
        desc: "Immersion into your brand's DNA, market research, and deep audience analysis.",
        icon: "◈"
    },
    {
        id: 1,
        num: "02",
        title: "Strategy",
        desc: "Architecting a unique roadmap for conversion-focused digital dominance.",
        icon: "▲"
    },
    {
        id: 2,
        num: "03",
        title: "Execution",
        desc: "Precision engineering of high-end visuals and elite technical infrastructure.",
        icon: "◆"
    },
    {
        id: 4,
        num: "04",
        title: "Growth",
        desc: "Data-driven scaling, performance loops, and market expansion strategies.",
        icon: "▼"
    }
]

export default function Process3DScene({ scrollProgress }) {
    return (
        <group>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />

            <Sparkles count={40} scale={15} size={2} speed={0.2} opacity={0.2} color="#ffffff" />

            {steps.map((step, i) => (
                <ProcessCard
                    key={i}
                    {...step}
                    index={i}
                    scrollProgress={scrollProgress}
                />
            ))}
        </group>
    )
}

function ProcessCard({ num, title, desc, icon, index, scrollProgress }) {
    const meshRef = useRef()
    const contentRef = useRef()
    const materialRef = useRef()

    // Each step is active for 0.25 of the 1.0 scroll progress
    const stepStart = index * 0.25
    const stepEnd = (index + 1) * 0.25

    useFrame((state) => {
        if (!meshRef.current || !materialRef.current) return

        const localProgress = Math.max(0, Math.min(1, (scrollProgress - stepStart) / 0.25))

        // --- SPECIFIC STEP TRANSFORMATIONS ---
        let targetY = 0
        let targetZ = 0
        let targetOpacity = 0
        let targetScale = 0
        let targetRotationX = 0
        let targetRotationY = 0
        let targetGlow = 0.03

        if (scrollProgress < stepStart) {
            // Below the current step (Entrance prep)
            targetY = -15
            targetZ = -10
            targetOpacity = 0
            targetScale = 0.5
            targetRotationX = Math.PI / 3
        } else if (scrollProgress >= stepStart && scrollProgress <= stepEnd) {
            // ACTIVE STEP
            targetY = 0
            targetOpacity = 1
            targetScale = index === 3 ? 1.15 : 1 // Step 4 expands slightly
            targetZ = index === 2 ? 2 : 0 // Step 3 slides forward
            targetRotationX = 0

            // Step 2 rotates as it replaces step 1
            if (index === 1) {
                targetRotationY = Math.sin(localProgress * Math.PI) * 0.5
            }

            // Step 4 glows
            if (index === 3) {
                targetGlow = 0.15 + Math.sin(state.clock.elapsedTime * 2) * 0.05
            }
        } else {
            // Past the current step (Exit)
            targetY = 15
            targetZ = -10
            targetOpacity = 0
            targetScale = 0.5
            targetRotationX = -Math.PI / 3
        }

        // --- INTERPOLATION ---
        meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.08)
        meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, 0.08)
        meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.08)
        meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetScale, 0.08)
        meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, targetScale, 0.08)
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.08)
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotationY, 0.08)

        materialRef.current.opacity = THREE.MathUtils.lerp(materialRef.current.opacity, targetGlow, 0.1)

        if (contentRef.current) {
            contentRef.current.style.opacity = THREE.MathUtils.lerp(parseFloat(contentRef.current.style.opacity || 0), targetOpacity, 0.1)
        }
    })

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={meshRef} position={[0, -20, -10]}>
                <boxGeometry args={[7, 9, 0.1]} />
                <MeshDistortMaterial
                    ref={materialRef}
                    color="#ffffff"
                    transparent
                    opacity={0.03}
                    distort={0.05}
                    speed={2}
                    metalness={0.9}
                    roughness={0.05}
                />

                {/* Visual Glass Edges */}
                <lineSegments>
                    <edgesGeometry args={[new THREE.BoxGeometry(7, 9, 0.1)]} />
                    <lineBasicMaterial color="#ffffff" transparent opacity={0.15} />
                </lineSegments>

                <Html
                    ref={contentRef}
                    transform
                    distanceFactor={10}
                    position={[0, 0, 0.1]}
                    className="pointer-events-none select-none"
                    style={{ opacity: 0, transition: 'opacity 0.5s ease-out' }}
                >
                    <div className="w-[450px] p-12 glass-panel rounded-[2rem] border border-white/10 flex flex-col gap-8 text-white">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xl font-mono text-white/40 tracking-[0.5em]">{num}</span>
                            <span className="text-4xl filter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] group-hover:rotate-45 transition-transform duration-700">{icon}</span>
                        </div>
                        <h3 className="text-6xl font-black uppercase tracking-tighter leading-none">{title}</h3>
                        <p className="text-xl text-white/50 font-light leading-relaxed pr-10">{desc}</p>
                    </div>
                </Html>
            </mesh>
        </Float>
    )
}
