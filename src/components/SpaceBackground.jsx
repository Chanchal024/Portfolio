import { useRef, useMemo, useCallback, Component } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ── Star Field Particles ─────────────────────────────────────── */
function StarField({ scrollProgress, isMobile }) {
    const pointsRef = useRef()
    const count = isMobile ? 800 : 2200

    const [positions, speeds] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        const sp = new Float32Array(count)
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 60
            pos[i * 3 + 1] = (Math.random() - 0.5) * 40
            pos[i * 3 + 2] = (Math.random() - 0.5) * 50
            sp[i] = Math.random() * 0.3 + 0.1
        }
        return [pos, sp]
    }, [])

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
        return geo
    }, [positions])

    useFrame(({ clock }) => {
        if (!pointsRef.current) return
        const t = clock.elapsedTime
        const posAttr = pointsRef.current.geometry.attributes.position
        const arr = posAttr.array

        for (let i = 0; i < count; i++) {
            arr[i * 3 + 1] += Math.sin(t * speeds[i] + i * 0.5) * 0.002
            arr[i * 3] += Math.cos(t * speeds[i] * 0.7 + i * 0.3) * 0.001
        }
        posAttr.needsUpdate = true

        const scroll = scrollProgress?.current || 0
        pointsRef.current.rotation.y = scroll * 0.15
        pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.02
    })

    const starTexture = useMemo(() => {
        const canvas = document.createElement('canvas')
        canvas.width = 64
        canvas.height = 64
        const ctx = canvas.getContext('2d')
        const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
        g.addColorStop(0, 'rgba(255,255,255,1)')
        g.addColorStop(0.2, 'rgba(255,255,255,0.8)')
        g.addColorStop(0.5, 'rgba(255,255,255,0.2)')
        g.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, 64, 64)
        return new THREE.CanvasTexture(canvas)
    }, [])

    const material = useMemo(() => {
        return new THREE.PointsMaterial({
            map: starTexture,
            size: 0.12,
            sizeAttenuation: true,
            transparent: true,
            opacity: 0.7,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            color: new THREE.Color('#ffffff'),
        })
    }, [starTexture])

    return <points ref={pointsRef} geometry={geometry} material={material} />
}

/* ── Meteor / Shooting Stars (imperative approach) ────────────── */
function Meteors({ scrollProgress, isMobile }) {
    const groupRef = useRef()
    const meteorCount = isMobile ? 4 : 8

    const state = useMemo(() => {
        const meteors = Array.from({ length: meteorCount }, () => ({
            active: false,
            position: new THREE.Vector3(),
            velocity: new THREE.Vector3(),
            life: 0,
            maxLife: 0,
            trail: [],
        }))

        const lines = meteors.map(() => {
            const geo = new THREE.BufferGeometry()
            // Pre-allocate buffer for trail points
            const positions = new Float32Array(12 * 3)
            geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
            geo.setDrawRange(0, 0)

            const mat = new THREE.LineBasicMaterial({
                color: 0xffffff,
                transparent: true,
                opacity: 0.4,
                blending: THREE.AdditiveBlending,
            })
            const line = new THREE.Line(geo, mat)
            line.visible = false
            line.frustumCulled = false
            return line
        })

        return { meteors, lines }
    }, [])

    const setGroup = useCallback(
        (node) => {
            groupRef.current = node
            if (node) {
                state.lines.forEach((l) => {
                    if (!node.children.includes(l)) node.add(l)
                })
            }
        },
        [state.lines]
    )

    useFrame(({ clock }) => {
        const scroll = scrollProgress?.current || 0
        const spawnRate = 0.015 + scroll * 0.02
        const speedMult = 1 + scroll * 0.5

        state.meteors.forEach((m, i) => {
            if (!m.active) {
                if (Math.random() < spawnRate) {
                    m.active = true
                    m.life = 0
                    m.maxLife = 40 + Math.random() * 60
                    const side = Math.random()
                    if (side < 0.5) {
                        m.position.set(
                            (Math.random() - 0.5) * 40,
                            15 + Math.random() * 10,
                            (Math.random() - 0.5) * 20
                        )
                        m.velocity.set(
                            (Math.random() - 0.5) * 0.3 * speedMult,
                            -(0.2 + Math.random() * 0.3) * speedMult,
                            (Math.random() - 0.5) * 0.1
                        )
                    } else {
                        m.position.set(
                            -25 + Math.random() * 5,
                            (Math.random() - 0.5) * 20,
                            (Math.random() - 0.5) * 20
                        )
                        m.velocity.set(
                            (0.3 + Math.random() * 0.2) * speedMult,
                            -(0.1 + Math.random() * 0.15) * speedMult,
                            (Math.random() - 0.5) * 0.05
                        )
                    }
                    m.trail = []
                }
                return
            }

            m.position.add(m.velocity)
            m.life++
            m.trail.push(m.position.clone())
            if (m.trail.length > 12) m.trail.shift()

            if (m.life > m.maxLife) {
                m.active = false
            }

            const line = state.lines[i]
            if (line && m.active && m.trail.length >= 2) {
                const posArr = line.geometry.attributes.position.array
                for (let j = 0; j < m.trail.length; j++) {
                    posArr[j * 3] = m.trail[j].x
                    posArr[j * 3 + 1] = m.trail[j].y
                    posArr[j * 3 + 2] = m.trail[j].z
                }
                line.geometry.attributes.position.needsUpdate = true
                line.geometry.setDrawRange(0, m.trail.length)
                line.material.opacity = Math.min(1, 1 - m.life / m.maxLife) * 0.6
                line.visible = true
            } else if (line) {
                line.visible = false
            }
        })
    })

    return <group ref={setGroup} />
}

/* ── Deep Space Dust ──────────────────────────────────────────── */
function SpaceDust({ scrollProgress, isMobile }) {
    const ref = useRef()
    const count = isMobile ? 200 : 600

    const geometry = useMemo(() => {
        const pos = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 80
            pos[i * 3 + 1] = (Math.random() - 0.5) * 50
            pos[i * 3 + 2] = (Math.random() - 0.5) * 60
        }
        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
        return geo
    }, [])

    const material = useMemo(() => {
        return new THREE.PointsMaterial({
            size: 0.04,
            sizeAttenuation: true,
            transparent: true,
            opacity: 0.25,
            color: new THREE.Color('#888888'),
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        })
    }, [])

    useFrame(({ clock }) => {
        if (!ref.current) return
        const t = clock.elapsedTime
        const scroll = scrollProgress?.current || 0
        ref.current.rotation.y = t * 0.008 + scroll * 0.1
        ref.current.rotation.x = Math.sin(t * 0.03) * 0.01
    })

    return <points ref={ref} geometry={geometry} material={material} />
}

/* ── Scene Root ───────────────────────────────────────────────── */
function SceneContent({ scrollProgress, isMobile }) {
    return (
        <>
            <color attach="background" args={['#020202']} />
            <fogExp2 attach="fog" args={['#020202', 0.025]} />
            <StarField scrollProgress={scrollProgress} isMobile={isMobile} />
            <Meteors scrollProgress={scrollProgress} isMobile={isMobile} />
            <SpaceDust scrollProgress={scrollProgress} isMobile={isMobile} />
        </>
    )
}

/* ── Error Boundary for WebGL ─────────────────────────────────── */
class WebGLErrorBoundary extends Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false }
    }
    static getDerivedStateFromError() {
        return { hasError: true }
    }
    render() {
        if (this.state.hasError) {
            return (
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: '#020202',
                    }}
                />
            )
        }
        return this.props.children
    }
}

/* ── Exported Component ───────────────────────────────────────── */
export default function SpaceBackground({ scrollProgress, isMobile }) {
    return (
        <div className="about-space-bg absolute inset-0">
            <WebGLErrorBoundary>
                <Canvas
                    camera={{ position: [0, 0, 25], fov: 50, near: 0.1, far: 200 }}
                    dpr={[1, isMobile ? 1 : 1.5]}
                    gl={{
                        alpha: false,
                        antialias: false,
                        powerPreference: 'high-performance',
                    }}
                    onCreated={({ gl }) => {
                        const canvas = gl.domElement
                        canvas.addEventListener('webglcontextlost', (e) => {
                            e.preventDefault()
                        })
                    }}
                >
                    <SceneContent scrollProgress={scrollProgress} isMobile={isMobile} />
                </Canvas>
            </WebGLErrorBoundary>
        </div>
    )
}