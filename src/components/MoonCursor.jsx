import { useFrame, useThree } from '@react-three/fiber'
import { useRef, useEffect } from 'react'
import * as THREE from 'three'

/**
 * MoonCursor
 *
 * Tracks the mouse via a window-level `mousemove` listener so it works
 * regardless of which DOM element intercepts pointer events.
 *
 * Raw clientX/Y are converted to NDC (-1…+1) each frame, then unprojected
 * onto the plane z=12 (between camera z=20 and galaxy z=0) so the moon
 * floats in front of the particles.
 */
export default function MoonCursor() {
    const moonRef = useRef()
    const mouse = useRef({ x: 0, y: 0 })          // raw NDC, updated from window
    const target = useRef(new THREE.Vector3())       // world-space target, reused per frame
    const raycaster = useRef(new THREE.Raycaster())
    const plane = useRef(new THREE.Plane(new THREE.Vector3(0, 0, 1), -12)) // z=12 plane
    const hitRef = useRef(new THREE.Vector3())

    const { camera, size } = useThree()

    /* ── Listen on window so z-index stacking never blocks us ── */
    useEffect(() => {
        const onMove = (e) => {
            // Convert to NDC: x ∈ [-1, 1], y ∈ [-1, 1] (WebGL y is flipped)
            mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
            mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
        }
        window.addEventListener('mousemove', onMove, { passive: true })
        return () => window.removeEventListener('mousemove', onMove)
    }, [])

    useFrame(() => {
        if (!moonRef.current) return

        // Cast ray from camera through the NDC mouse position
        raycaster.current.setFromCamera(mouse.current, camera)

        // Find intersection with the z=12 plane
        const hit = hitRef.current
        raycaster.current.ray.intersectPlane(plane.current, hit)

        if (hit) {
            target.current.copy(hit)
        }

        // Silky lerp toward target
        moonRef.current.position.lerp(target.current, 0.06)

        // Gentle self-rotation for premium feel
        moonRef.current.rotation.x += 0.002
        moonRef.current.rotation.y += 0.003
    })

    return (
        <mesh ref={moonRef}>
            <sphereGeometry args={[0.5, 64, 64]} />
            <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.2}
                roughness={0.1}
                metalness={0.8}
            />
            {/* Subtle glow light attached to the moon sphere */}
            <pointLight intensity={0.5} distance={10} color="#ffffff" />
        </mesh>
    )
}
