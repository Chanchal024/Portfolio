import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function CursorSpotlight({ visible = true }) {
    const spotlightRef = useRef(null)
    const [isHoveringInteractive, setIsHoveringInteractive] = useState(false)

    useEffect(() => {
        const spotlight = spotlightRef.current
        if (!spotlight) return

        const onMouseMove = (e) => {
            gsap.to(spotlight, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.8,
                ease: 'power2.out',
            })
        }

        const onMouseEnterInteractive = () => setIsHoveringInteractive(true)
        const onMouseLeaveInteractive = () => setIsHoveringInteractive(false)

        window.addEventListener('mousemove', onMouseMove)

        // Select interactive elements
        const interactives = document.querySelectorAll('button, a, .interactive-card')
        interactives.forEach((el) => {
            el.addEventListener('mouseenter', onMouseEnterInteractive)
            el.addEventListener('mouseleave', onMouseLeaveInteractive)
        })

        return () => {
            window.removeEventListener('mousemove', onMouseMove)
            interactives.forEach((el) => {
                el.removeEventListener('mouseenter', onMouseEnterInteractive)
                el.removeEventListener('mouseleave', onMouseLeaveInteractive)
            })
        }
    }, [])

    return (
        <div
            ref={spotlightRef}
            className="fixed top-0 left-0 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity duration-1000"
            style={{
                zIndex: 1,
                opacity: visible ? 1 : 0,
                willChange: 'transform',
                transform: 'translateZ(0)',
                background: `radial-gradient(circle at center, 
          rgba(255, 255, 255, ${isHoveringInteractive ? 0.12 : 0.08}) 0%, 
          rgba(255, 255, 255, 0.03) 40%, 
          transparent 70%)`,
            }}
        />
    )
}
