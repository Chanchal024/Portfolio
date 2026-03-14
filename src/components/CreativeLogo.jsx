/**
 * CreativeLogo.jsx — Premium DOM-based wordmark with GSAP vibration hover
 *
 * NO explosions · NO physics · NO particles · NO fragments
 *
 * Hover phases:
 *   mouseenter → micro-vibration (rapid jitter + scale pulse) → settle
 *   mouseleave → smooth spring-back to baseline
 *
 * Typography:
 *   "THE"      — small light prefix, top-left of CREATIVE
 *   "CREATIVE" — dominant, Bebas Neue, largest element
 *   "OFFICE"   — vertical right side, reading bottom-to-top
 */
import { useRef, useCallback } from 'react'
import gsap from 'gsap'

export default function CreativeLogo() {
    const wrapRef = useRef(null)
    const creativeRef = useRef(null)
    const tlRef = useRef(null)
    const isHovering = useRef(false)

    const onEnter = useCallback(() => {
        if (isHovering.current) return
        isHovering.current = true
        tlRef.current?.kill()

        const letters = creativeRef.current?.querySelectorAll('.logo-letter') ?? []

        const tl = gsap.timeline()
        tlRef.current = tl

        /* ── Phase 1: rapid micro-jitter (0.28s) */
        tl.to(letters, {
            x: () => (Math.random() - 0.5) * 5,
            y: () => (Math.random() - 0.5) * 3.5,
            duration: 0.045,
            ease: 'none',
            stagger: { each: 0.008, from: 'random' },
            repeat: 5,
            yoyo: true,
        })

        /* ── Phase 2: scale pulse on the whole word */
        tl.to(creativeRef.current, {
            scale: 1.04,
            duration: 0.15,
            ease: 'power2.out',
        }, 0.1)

        /* ── Phase 3: slight glow lift + settle */
        tl.to(creativeRef.current, {
            scale: 1,
            duration: 0.25,
            ease: 'elastic.out(1, 0.5)',
        }, '+=0.05')

        /* ── Return letters to 0 */
        tl.to(letters, {
            x: 0, y: 0,
            duration: 0.3,
            ease: 'power3.out',
            stagger: { each: 0.015, from: 'center' },
        }, '-=0.25')
    }, [])

    const onLeave = useCallback(() => {
        isHovering.current = false
        tlRef.current?.kill()

        const letters = creativeRef.current?.querySelectorAll('.logo-letter') ?? []

        gsap.to(letters, {
            x: 0, y: 0,
            duration: 0.4,
            ease: 'power3.out',
            stagger: { each: 0.01, from: 'center' },
        })
        gsap.to(creativeRef.current, {
            scale: 1,
            duration: 0.35,
            ease: 'power3.out',
        })
    }, [])

    /* Mobile: tap to trigger once */
    const onTap = useCallback(() => {
        onEnter()
        setTimeout(onLeave, 600)
    }, [onEnter, onLeave])

    const LETTERS = 'CREATIVE'.split('')

    return (
        <div
            ref={wrapRef}
            id="creative-logo-wrap"
            className="creative-logo-container"
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            onClick={onTap}
            role="img"
            aria-label="The CREATIVE Office"
        >
            {/* "The" — small prefix */}
            <span className="logo-the" aria-hidden="true">The</span>

            {/* "CREATIVE" — dominant word, letter-split for GSAP */}
            <span
                ref={creativeRef}
                id="logo-creative-group"
                className="logo-creative-group"
                aria-label="CREATIVE"
                style={{ fontSize: 0 }}
            >{LETTERS.map((char, i) => (
                <span
                    key={i}
                    className="logo-letter"
                    data-char={char}
                    style={{
                        display: 'inline-block',
                        transformOrigin: 'center bottom',
                        fontFeatureSettings: '"kern" 1',
                        textRendering: 'optimizeLegibility',
                    }}
                    aria-hidden={i > 0}
                >{char}</span>
            ))}</span>

            {/* "Office" — vertical right */}
            <span className="logo-office" aria-hidden="true">Office</span>
        </div>
    )
}
