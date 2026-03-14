import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const clientData = [
  { name: 'ABSTERAS', logo: '/clients/client1.jpeg' },
  { name: 'LUXURY HOME INTERIO', logo: '/clients/client2.jpeg' },
  { name: 'CHECKO', logo: '/clients/client3.jpeg' },
  { name: 'AMOUR LIVING', logo: '/clients/client4.jpeg' },
];

export default function Client({ isMobile }) {
  const scrollRef = useRef(null);
  const containerRef = useRef(null);
  const timeline = useRef(null);

  useEffect(() => {
    // We double the data to create a seamless loop
    // But since we are using innerHTML manipulation for speed/simplicity in this specific pattern:
    const scrollWidth = scrollRef.current.scrollWidth;
    const scrollContent = scrollRef.current.innerHTML;
    
    // Duplicate content for seamless loop
    scrollRef.current.innerHTML += scrollContent;

    timeline.current = gsap.to(scrollRef.current, {
      x: `-${scrollWidth}`,
      duration: isMobile ? 18 : 30, // Slow and smooth
      ease: 'none',
      repeat: -1,
    });

    return () => {
      if (timeline.current) timeline.current.kill();
    };
  }, [isMobile]);

  const handleMouseEnter = () => {
    if (timeline.current) timeline.current.pause();
  };

  const handleMouseLeave = () => {
    if (timeline.current) timeline.current.play();
  };

  return (
    <section 
      id="clients" 
      className="relative w-full bg-[#050505] py-24 md:py-32 overflow-hidden border-y border-white/[0.03]"
    >
      <div 
        ref={containerRef}
        className="relative w-full flex items-center group/section"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Left Edge Fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-64 z-10 bg-gradient-to-r from-[#050505] to-transparent pointer-events-none" />
        
        {/* Infinite Scroll Container (Railway Strip) */}
        <div 
          ref={scrollRef}
          className="flex items-center gap-24 md:gap-32 lg:gap-48 whitespace-nowrap will-change-transform"
        >
          {clientData.map((client, i) => (
            <div 
              key={i}
              className="flex items-center gap-[10px] md:gap-[12px] opacity-70 hover:opacity-100 hover:scale-105 transition-all duration-[400ms] ease-out cursor-default flex-shrink-0"
            >
              {/* Brand Logo */}
              <div className="flex items-center justify-center">
                <img 
                  src={client.logo} 
                  alt={`${client.name} Logo`}
                  className="h-[30px] sm:h-[40px] md:h-[50px] w-auto object-contain grayscale brightness-[1.2]"
                />
              </div>
              
              {/* Brand Name */}
              <span className="text-white/90 text-sm sm:text-lg md:text-xl lg:text-2xl font-semibold tracking-wider uppercase">
                {client.name}
              </span>
            </div>
          ))}
          {/* Duplicated automatically via useEffect for seamless loop */}
        </div>

        {/* Right Edge Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-64 z-10 bg-gradient-to-l from-[#050505] to-transparent pointer-events-none" />
      </div>
    </section>
  );
}