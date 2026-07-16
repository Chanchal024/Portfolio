import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ConstellationBackground from '../components/ConstellationBackground'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  { id: "01", title: "Brand Research & Perception" },
  { id: "02", title: "Strategy & Content Planning" },
  { id: "03", title: "Premium Creative Execution" },
  { id: "04", title: "Consistent Posting & Optimization" },
  { id: "05", title: "Growth Tracking & Scaling" },
]

export default function Process({ isMobile, isTablet }) {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])
  const timelineRef = useRef(null)
  const nodesRef = useRef([])

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Initial State
      gsap.set(cardsRef.current, { opacity: 0, y: 100, scale: 0.95 })
      gsap.set(nodesRef.current, { scale: 0.5, opacity: 0.3, backgroundColor: 'rgba(255,255,255,0.2)' })

      // 2. Master Scroll Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 20%",
          toggleActions: "play none none none"
        }
      })

      // 3. Perfect Sequential Reveal
      steps.forEach((_, i) => {
        const card = cardsRef.current[i];
        const node = nodesRef.current[i];
        const isLeft = i % 2 === 0;

        tl.to(node, {
          scale: 1,
          opacity: 1,
          backgroundColor: '#fff',
          boxShadow: '0 0 15px rgba(255,255,255,0.8)',
          duration: 0.4
        }, i * 0.3)

        tl.to(card, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'power4.out'
        }, i * 0.3 + 0.1)
      })

      // 4. Timeline Line Perfect Fill
      gsap.fromTo(timelineRef.current,
        { scaleY: 0 },
        { 
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 25%",
            scrub: 1.5 // Added scrub for perfect sync with scroll
          },
          scaleY: 1,
          transformOrigin: "top",
          ease: "none"
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative z-[2] bg-transparent overflow-hidden py-24 md:py-32 flex flex-col items-center border-b border-white/5"
    >
      <style>{`
        .process-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 18px;
          padding: clamp(1.5rem, 5vw, 2.25rem);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          width: 100%;
          position: relative;
          z-index: 10;
          animation: subtleFloat 6s ease-in-out infinite;
          will-change: transform, opacity, box-shadow;
        }

        @keyframes subtleFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -4px, 0); }
        }

        .process-card:hover {
          transform: translate3d(0, -10px, 0) scale(1.01) !important;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8), 0 0 50px rgba(255, 255, 255, 0.02);
          border-color: rgba(255, 255, 255, 0.2) !important;
        }

        .timeline-node {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          position: relative;
          z-index: 20;
          border: 2px solid rgba(255,255,255,0.1);
        }

        .timeline-line {
          width: 2px;
          background: linear-gradient(to bottom, rgba(255,255,255,0.3), rgba(255,255,255,0.1));
          height: 100%;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          top: 0;
          z-index: 0;
        }

        @media (max-width: 1023px) {
          .timeline-line { left: 40px; transform: none; }
          .timeline-node-container { left: 40px !important; transform: translateX(-50%) !important; }
        }
        @media (max-width: 767px) {
          .timeline-line { display: none; }
          .timeline-node-container { display: none; }
        }
        
        @keyframes subtleVibrate {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translateX(-1px); }
          66% { transform: translateX(1px); }
        }
        .vibrate-heading {
          display: inline-block;
          will-change: transform;
          transform: translateZ(0);
        }
        .vibrate-heading:hover {
          animation: subtleVibrate 0.08s linear 5;
        }
      `}</style>

      <ConstellationBackground isMobile={isMobile} isTablet={isTablet} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="w-full text-center mb-[var(--gap-fluid)] lg:mb-32">
          <h2 
            className="text-white font-[700] tracking-[1px] vibrate-heading uppercase"
            style={{ fontSize: "var(--text-h2)", lineHeight: "1.1" }}
          >
            Our Creative Process
          </h2>
        </div>

        {/* Timeline Layout Container */}
        <div className="relative">
          
          {/* Vertical central line (Desktop/Tablet) */}
          <div ref={timelineRef} className="timeline-line hidden md:block"></div>

          {/* Steps */}
          <div className="flex flex-col gap-16 md:gap-32 relative">
            {steps.map((step, i) => (
              <div 
                key={i} 
                className={`flex flex-col lg:flex-row items-center w-full relative ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                
                {/* Timeline Node */}
                <div 
                  className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center timeline-node-container"
                  style={{ top: '50%' }}
                >
                  <div ref={el => nodesRef.current[i] = el} className="timeline-node"></div>
                </div>

                {/* Left/Right Card Side */}
                <div 
                  ref={el => cardsRef.current[i] = el}
                  className={`w-full lg:w-[45%] ${
                    i % 2 === 0 ? 'lg:text-right lg:pr-20' : 'lg:text-left lg:pl-20'
                  } pl-10 sm:pl-12 md:pl-16 lg:pl-0`}
                >
                  {/* Tablet/Mobile Node Decor */}
                  <div className="lg:hidden absolute left-0 md:left-10 top-1/2 -translate-y-1/2">
                    <div className="timeline-node" style={{ opacity: 1, scale: 1, backgroundColor: '#fff' }}></div>
                  </div>

                  <div className="process-card group text-left">
                    {/* Step Number */}
                    <span 
                      className="font-bold mb-4 block"
                      style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "rgba(255, 255, 255, 0.15)" }}
                    >
                      {step.id}
                    </span>

                    {/* Content */}
                    <h3 className="text-white font-[600] text-xl sm:text-2xl md:text-3xl mb-4 group-hover:text-white transition-colors">
                      {step.title}
                    </h3>
                  </div>
                </div>

                {/* Empty side on desktop for spacing */}
                <div className="hidden lg:block lg:w-[45%]"></div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}