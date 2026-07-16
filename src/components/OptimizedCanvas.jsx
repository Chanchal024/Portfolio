import { Canvas } from '@react-three/fiber'
import { useRef, useState, useEffect } from 'react'

export default function OptimizedCanvas({ children, forcePause = false, ...props }) {
  const containerRef = useRef(null)
  const [isInView, setIsInView] = useState(true) // Default to true so it works before observer fires or if unsupported

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return
    }

    // Respect user's preferences for reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) {
      setIsInView(false)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      {
        rootMargin: '250px', // Start rendering 250px before entering viewport
        threshold: 0.01
      }
    )

    const el = containerRef.current
    if (el) {
      observer.observe(el)
    }

    return () => {
      if (el) {
        observer.unobserve(el)
      }
      observer.disconnect()
    }
  }, [])

  // Force loop to pause if requested, otherwise check observer view state
  const currentLoopMode = (isInView && !forcePause) ? (props.frameloop || 'always') : 'never'

  return (
    <div ref={containerRef} className="w-full h-full">
      <Canvas {...props} frameloop={currentLoopMode}>
        {children}
      </Canvas>
    </div>
  )
}
