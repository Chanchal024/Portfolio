import { useState } from 'react'
import { TorusOutline } from './TorusOutline'

/**
 * NavItem — desktop navigation link.
 * Uses onNavigate(sectionId) for smooth in-page scrolling
 * instead of a real href, so the page never reloads or opens a new tab.
 */
export const NavItem = ({ sectionId, onNavigate, children }) => {
    const [isHovered, setIsHovered] = useState(false)

    const handleClick = (e) => {
        e.preventDefault()
        if (onNavigate) onNavigate(sectionId)
    }

    return (
        <a
            href={`#${sectionId}`}
            onClick={handleClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative text-xs md:text-sm font-syncopate tracking-[0.1em] md:tracking-[0.2em] pointer-events-auto text-white/70 hover:text-white transition-colors duration-300 py-2 px-2 md:px-4 group flex items-center justify-center"
        >
            <span className="relative z-10 hover-vibrate-nav">{children}</span>

            {/* Underline Animation */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/50 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

            {/* Subtle torus ring accent */}
            <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-500`}>
                <TorusOutline
                    size="w-[80px] h-[80px] md:w-[120px] md:h-[120px]"
                    speed={isHovered ? "animate-orbit-fast" : "animate-orbit"}
                    opacity={isHovered ? "opacity-35" : "opacity-15"}
                />
            </div>
        </a>
    )
}
