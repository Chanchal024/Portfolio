import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { playPremiumClick } from '../utils/audio'

export const MagneticButton = ({ children, onClick, className = '' }) => {
    const buttonRef = useRef(null)
    const [pos, setPos] = useState({ x: 0, y: 0 })
    const [isHovered, setIsHovered] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [ripples, setRipples] = useState([])

    useEffect(() => {
        const check = () => setIsMobile(
            window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches
        )
        check()
        window.addEventListener('resize', check)
        return () => window.removeEventListener('resize', check)
    }, [])

    const handleMouseMove = (e) => {
        if (isMobile || !buttonRef.current) return
        const { left, top, width, height } = buttonRef.current.getBoundingClientRect()
        setPos({
            x: (e.clientX - (left + width / 2)) * 0.35,
            y: (e.clientY - (top + height / 2)) * 0.35,
        })
    }

    const handleMouseLeave = () => {
        setIsHovered(false)
        setPos({ x: 0, y: 0 })
    }

    const handleClick = (e) => {
        playPremiumClick()

        // Ripple effect logic
        const rect = buttonRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const newRipple = { x, y, id: Date.now() }
        setRipples(prev => [...prev, newRipple])

        if (onClick) onClick(e)

        // Remove ripple after animation
        setTimeout(() => {
            setRipples(prev => prev.filter(r => r.id !== newRipple.id))
        }, 1000)
    }

    return (
        <button
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            style={{
                transform: isMobile ? 'none' : `translate(${pos.x}px, ${pos.y}px)`,
                transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)'
            }}
            className={`relative group overflow-hidden pointer-events-auto ${className}`}
        >
            {/* Glowing Border Animation */}
            <div className={`absolute inset-0 border border-white/20 rounded-full transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-20'}`}></div>
            <div className={`absolute inset-0 border border-white/40 blur-sm rounded-full transition-opacity duration-500 ${isHovered ? 'opacity-50' : 'opacity-0'}`}></div>

            {/* Ripple Click Effects */}
            <AnimatePresence>
                {ripples.map(ripple => (
                    <motion.span
                        key={ripple.id}
                        initial={{ scale: 0, opacity: 0.5 }}
                        animate={{ scale: 4, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{
                            position: 'absolute',
                            left: ripple.x,
                            top: ripple.y,
                            transform: 'translate(-50%, -50%)',
                            width: '50px',
                            height: '50px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(255, 255, 255, 0.3)',
                            pointerEvents: 'none',
                            zIndex: 1
                        }}
                    />
                ))}
            </AnimatePresence>

            <span className="relative z-10 flex items-center justify-center pointer-events-none">
                {children}
            </span>
        </button>
    )
}
