import React, { useEffect, useRef } from 'react';

/**
 * ConstellationBackground
 * A high-performance canvas-based particle system with constellation lines.
 * Optimized for per-section usage with cursor interactions.
 */
export default function ConstellationBackground({ isMobile, isTablet }) {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const particles = useRef([]);
    const mouse = useRef({ x: 0, y: 0, active: false });

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;
        const ctx = canvas.getContext('2d');

        // Scaling logic: Desktop 400, Tablet 60% (240), Mobile 30% (120)
        let count = 400;
        if (isMobile) count = 120;
        else if (isTablet) count = 240;

        const connectionDist = isMobile ? 120 : 160;
        const mouseRadius = isMobile ? 180 : 250;

        const handleResize = () => {
            const rect = container.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
        };

        const handleMouseMove = (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
                mouse.current.x = x;
                mouse.current.y = y;
                mouse.current.active = true;
            } else {
                mouse.current.active = false;
            }
        };

        const createParticles = () => {
            const pArr = [];
            for (let i = 0; i < count; i++) {
                pArr.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.15,
                    vy: (Math.random() - 0.5) * 0.15,
                    size: Math.random() * 1.5 + 0.5,
                    opacity: Math.random() * 0.4 + 0.2,
                    glow: 0
                });
            }
            particles.current = pArr;
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const pCount = particles.current.length;
            for (let i = 0; i < pCount; i++) {
                const p = particles.current[i];

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                if (mouse.current.active && !isMobile) {
                    const dx = p.x - mouse.current.x;
                    const dy = p.y - mouse.current.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < mouseRadius) {
                        const force = (mouseRadius - dist) / mouseRadius;
                        const angle = Math.atan2(dy, dx);
                        p.x += Math.cos(angle) * force * 1.8;
                        p.y += Math.sin(angle) * force * 1.8;
                        p.glow = force;
                    } else {
                        p.glow *= 0.96;
                    }
                } else {
                    p.glow *= 0.92;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

                const alpha = Math.min(1, p.opacity + p.glow * 0.6);
                ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;

                // Skip shadows on mobile for performance
                if (p.glow > 0.05 && !isMobile) {
                    ctx.shadowColor = '#FFFFFF';
                    ctx.shadowBlur = 12 * p.glow;
                } else {
                    ctx.shadowBlur = 0;
                }
                ctx.fill();

                for (let j = i + 1; j < pCount; j++) {
                    const p2 = particles.current[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDist) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);

                        const baseAlpha = (1 - dist / connectionDist) * 0.15;
                        const interactionAlpha = isMobile ? 0 : (p.glow + p2.glow) * 0.1;

                        ctx.strokeStyle = `rgba(255, 255, 255, ${baseAlpha + interactionAlpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
                ctx.shadowBlur = 0;
            }

            requestAnimationFrame(animate);
        };

        handleResize();
        createParticles();
        const animId = requestAnimationFrame(animate);

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animId);
        };
    }, [isMobile, isTablet]);

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 pointer-events-none z-0"
            aria-hidden="true"
            style={{ willChange: 'transform', transform: 'translateZ(0)' }}
        >
            <canvas ref={canvasRef} className="block w-full h-full" />
        </div>
    );
}
