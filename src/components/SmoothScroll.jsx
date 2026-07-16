import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function SmoothScroll() {
  useEffect(() => {
    // Respect prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) {
      return
    }

    // 1. Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Silky smooth easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      smoothTouch: false, // Let mobile touch scroll naturally for native high-refresh feel
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    })

    // Expose Lenis globally so other components can trigger smooth scroll
    window.lenis = lenis

    // 2. Synchronize Lenis scroll with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // 3. Connect GSAP ticker to Lenis requestAnimationFrame loop
    const updateTicker = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateTicker)
    gsap.ticker.lagSmoothing(0)

    // 4. Update on resize
    const onResize = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', onResize)

    // 5. Clean up on unmount
    return () => {
      lenis.destroy()
      gsap.ticker.remove(updateTicker)
      window.removeEventListener('resize', onResize)
      window.lenis = null
    }
  }, [])

  return null
}
