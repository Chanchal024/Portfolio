import { useEffect } from 'react'
import LocomotiveScroll from 'locomotive-scroll'

export default function SmoothScroll() {
    useEffect(() => {
        const scroll = new LocomotiveScroll({
            lenisOptions: {
                wrapper: window,
                content: document.documentElement,
                lerp: 0.1, // Adjusted for a silkier transition
                duration: 1.5, // Increased duration for more graceful momentum
                orientation: 'vertical',
                gestureOrientation: 'vertical',
                smoothWheel: true,
                smoothTouch: false,
                wheelMultiplier: 1.1, // Slightly higher for more responsive movement
                touchMultiplier: 2,
                normalizeWheel: true,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            },
        })

        return () => {
            scroll?.destroy()
        }
    }, [])

    return null
}
