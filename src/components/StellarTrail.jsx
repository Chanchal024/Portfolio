import React, { useEffect, useRef } from 'react';

export default function StellarTrail({ active = true, isMobile, isTablet }) {
    const canvasRef = useRef(null);
    const particles = useRef([]);
    const mouse = useRef({ x: 0, y: 0, lastX: 0, lastY: 0, active: false });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const handleMouseMove = (e) => {
            mouse.current.lastX = mouse.current.x;
            mouse.current.lastY = mouse.current.y;
            mouse.current.x = e.clientX;
            mouse.current.y = e.clientY;
            mouse.current.active = true;

            if (!active) return;

            // Scale: 60 (Desktop), 36 (Tablet), 18 (Mobile)
            let maxParticles = 60;
            if (isMobile) maxParticles = 18;
            else if (isTablet) maxParticles = 36;

            if (particles.current.length >= maxParticles) return;

            const dist = Math.hypot(mouse.current.x - mouse.current.lastX, mouse.current.y - mouse.current.lastY);
            const count = Math.min(Math.floor(dist / 4), 4); 

            for (let i = 0; i < count; i++) {
                particles.current.push(createParticle(mouse.current.x, mouse.current.y));
            }
        };

        const createParticle = (x, y) => ({
            x,
            y,
            size: Math.random() * 2 + 1,
            vx: (Math.random() - 0.5) * 1.5,
            vy: (Math.random() - 0.5) * 1.5,
            life: 1.0,
            decay: isMobile ? 0.04 : 0.01 + Math.random() * 0.02, // faster decay on mobile
            glow: Math.random() * 10 + 5
        });

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            if (active) {
                for (let i = particles.current.length - 1; i >= 0; i--) {
                    const p = particles.current[i];
                    p.x += p.vx;
                    p.y += p.vy;
                    p.life -= p.decay;

                    if (p.life <= 0) {
                        particles.current.splice(i, 1);
                        continue;
                    }

                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, 255, 255, ${p.life * 0.6})`;
                    
                    if (!isMobile) {
                        ctx.shadowBlur = p.glow * p.life;
                        ctx.shadowColor = 'white';
                    } else {
                        ctx.shadowBlur = 0;
                    }
                    
                    ctx.fill();
                }
            } else {
                particles.current = []; 
            }

            requestAnimationFrame(animate);
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);
        handleResize();
        const animId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animId);
        };
    }, [active, isMobile, isTablet]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 100, opacity: active ? 1 : 0, transition: 'opacity 0.5s ease' }}
        />
    );
}

