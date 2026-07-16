import { Suspense, useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Loader } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

import GalaxyScene from './components/GalaxyScene'
import MoonCursor from './components/MoonCursor'
import { MagneticButton } from './components/MagneticButton'
import CreativeLogo from './components/CreativeLogo'
import SmoothScroll from './components/SmoothScroll'
import CustomCursor from './components/CustomCursor'
import SpaceDust from './components/SpaceDust'
import StellarTrail from './components/StellarTrail'
import OptimizedCanvas from './components/OptimizedCanvas'


/* ── Section imports ─────────────────────────────────────── */
import About from './sections/About'
import Services from './sections/Services'
import Process from './sections/Process'
import Client from './sections/Client'
import Contact from './sections/Contact'


/* ─── Smooth-scroll helper ─────────────────────────────────────── */
const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  if (window.lenis) {
    window.lenis.scrollTo(el, { duration: 1.5 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

/* ─── Hamburger icon ─────────────────────────────────────── */
function HamburgerIcon({ open }) {
  return (
    <div className="hamburger-icon flex flex-col gap-1.5 w-6" aria-hidden="true">
      <span className={`h-0.5 bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-[8px]' : ''}`} />
      <span className={`h-0.5 bg-white transition-all duration-300 ${open ? 'opacity-0 scale-x-0' : ''}`} />
      <span className={`h-0.5 bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-[8px]' : ''}`} />
    </div>
  )
}

/* ─── Main ───────────────────────────────────────────────── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  const [headerScrolled, setHeaderScrolled] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(true)
  const [isPastHero, setIsPastHero] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768)
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY

      setIsPastHero(currentScroll > window.innerHeight * 0.1)
      setHeaderScrolled(currentScroll > 100)

      if (currentScroll > lastScrollY.current && currentScroll > 200) {
        setHeaderVisible(false)
      } else {
        setHeaderVisible(true)
      }
      lastScrollY.current = currentScroll
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  /* GSAP Scroll Animations with MatchMedia for Responsive behavior */
  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 1024px)",
      isMobile: "(max-width: 1023px)"
    }, (context) => {
      let { isDesktop } = context.conditions;

      // Ocean sinks and scales
      gsap.to('.hero-bg', {
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 2.5,
        },
        y: isDesktop ? 1200 : 600,
        opacity: 0,
        scale: isDesktop ? 1.4 : 1.1,
      });

      // Hero content animations
      gsap.to('.hero-content', {
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 2,
        },
        opacity: 0,
        y: isDesktop ? -500 : -200,
        scale: isDesktop ? 0.7 : 0.9,
      });

      // Heading Entrance (Staggered words)
      gsap.fromTo('.hero-word',
        { opacity: 0, y: isDesktop ? 60 : 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          stagger: 0.15,
          ease: 'power4.out',
          delay: 2.5
        }
      );

      // Reveal Subheading, Buttons, and Scroll Indicator
      gsap.fromTo('.hero-subheading, .hero-ctas, .hero-scroll',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          stagger: 0.2,
          ease: 'power4.out',
          delay: 3.5
        }
      );

      // Section Transitions (Simplified for Mobile)
      ['#about', '#services', '#process', '#contact'].forEach(id => {
        gsap.fromTo(id,
          { opacity: 0, y: isDesktop ? 150 : 50 },
          {
            scrollTrigger: {
              trigger: id,
              start: 'top bottom',
              end: 'top 80%',
              scrub: isDesktop ? 1 : false,
              toggleActions: isDesktop ? "none" : "play none none none"
            },
            opacity: 1,
            y: 0,
            ease: 'power2.out'
          }
        )
      })

      return () => { }; 
    });

    return () => mm.revert();
  }, [])

  const [clickSound] = useState(() => new Audio('/freesound_community-camera-click-01-36277.mp3'))
  
  const playClick = () => {
    clickSound.currentTime = 0
    clickSound.play().catch(e => console.log("Audio play blocked until interaction"))
  }

  const toggleMenu = () => {
    playClick()
    setMenuOpen(v => !v)
  }

  const navLinks = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'services', label: 'SERVICES' },
    { id: 'process', label: 'PROCESS' },
    { id: 'contact', label: 'CONTACT' },
  ]

  const handleNavClick = (id) => {
    playClick()
    setMenuOpen(false)
    scrollTo(id)
  }

  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden" data-scroll-container>
      <SmoothScroll />
      <CustomCursor />

      {/* ═══ Three.js Hero Background ════ */}
      <div className="hero-bg fixed inset-0 z-0 pointer-events-none">
        <OptimizedCanvas
          camera={{ position: [0, 5, 25], fov: 45 }}
          dpr={[1, isMobile ? 1 : 1.5]}
          gl={{ antialias: !isMobile, alpha: true }}
          forcePause={isPastHero}
        >
          <Suspense fallback={null}>
            <GalaxyScene isMobile={isMobile} isTablet={isTablet} />
            {!isMobile && <MoonCursor />}
          </Suspense>
        </OptimizedCanvas>
      </div>

      {/* ═══ Global Space Dust Background (Post-Hero) ════ */}
      <div
        className="space-dust-bg fixed inset-0 z-[-1] pointer-events-none transition-opacity duration-1000"
        style={{ opacity: isPastHero ? 1 : 0 }}
      >
        <OptimizedCanvas
          camera={{ position: [0, 0, 20], fov: 45 }}
          dpr={[1, isMobile ? 1 : 1.2]}
          gl={{ antialias: false, alpha: true }}
          forcePause={!isPastHero}
        >
          <Suspense fallback={null}>
            <SpaceDust isMobile={isMobile} isTablet={isTablet} />
          </Suspense>
        </OptimizedCanvas>
      </div>

      {/* ═══ Star Trail (Post-Hero) ════ */}
      <StellarTrail active={isPastHero} isMobile={isMobile} isTablet={isTablet} />

      {/* ═══ Header ═══════ */}
      <header
        className={`site-header fixed top-0 w-full z-[100] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${headerScrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-4'
          : 'py-6 lg:py-10'
          } ${headerVisible || menuOpen ? 'translate-y-0' : '-translate-y-full'}`}
        role="banner"
      >
        <div className="fluid-container flex justify-between items-center h-16 md:h-20 lg:h-24">
          <div className="cursor-pointer" onClick={() => handleNavClick('home')}>
            <CreativeLogo />
          </div>

          <nav className="hidden lg:flex gap-12">
            {navLinks.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-white/40 hover:text-white transition-colors uppercase py-4 premium-underline"
              >
                {label}
              </button>
            ))}
          </nav>

          <button
            onClick={toggleMenu}
            className="lg:hidden w-12 h-12 flex items-center justify-center -mr-2 relative z-[101] bg-white/5 rounded-full overflow-hidden"
            aria-label="Toggle Menu"
          >
            <HamburgerIcon open={menuOpen} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[90] bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center gap-6 md:gap-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${menuOpen
        ? 'opacity-100 pointer-events-auto translate-y-0'
        : 'opacity-0 pointer-events-none translate-y-full'
        }`}>
        <div className="flex flex-col items-center gap-4">
          {navLinks.map(({ id, label }, i) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className={`text-fluid-h2 font-black tracking-tighter text-white/50 hover:text-white transition-all uppercase transform py-2 min-h-[48px] ${menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <main className="relative z-10 overflow-hidden">
        {/* HERO SECTION */}
        <section id="home" className="h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-agency-black pointer-events-none opacity-60"></div>

          <div className="hero-content fluid-container z-10 flex flex-col items-center gap-12 md:gap-16">
            <div className="flex flex-col items-center w-full">
              <div className="max-w-[1000px] mx-auto w-full px-6 flex flex-col items-center justify-center text-center">
                <h1 className="hero-heading uppercase text-white leading-[1.1] md:leading-[1.05] md:whitespace-nowrap" style={{ fontSize: 'clamp(1.65rem, 9vw, 3.5rem)' }}>
                  <span className="hero-word inline-block opacity-0 translate-y-8">WeDon’t</span>{' '}
                  <span className="hero-word inline-block opacity-0 translate-y-8">Just</span>{' '}
                  <span className="hero-word inline-block opacity-0 translate-y-8">Market</span>{' '}
                  <span className="hero-word inline-block opacity-0 translate-y-8">Brands.</span><br className="hidden md:block" />
                  <span className="hero-word inline-block opacity-0 translate-y-8">WeBuild</span>{' '}
                  <span className="hero-word inline-block opacity-0 translate-y-8">Their</span>{' '}
                  <span className="hero-word inline-block opacity-0 translate-y-8">Identity.</span>
                </h1>
              </div>
              <p className="hero-subheading uppercase opacity-0">
                From Idea to Impact — We Handle Everything
              </p>
            </div>

            <div className="hero-ctas flex flex-col sm:flex-row gap-4 md:gap-8 items-center opacity-0 w-full sm:w-auto">
              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="w-full sm:w-auto h-14 md:h-16 lg:h-20 px-10 md:px-16 rounded-full bg-white text-black font-black uppercase text-[10px] md:text-xs tracking-[0.3em] shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] transition-all duration-500"
              >
                Start Your Project
              </MagneticButton>
              <MagneticButton
                onClick={() => scrollTo('services')}
                className="w-full sm:w-auto h-14 md:h-16 lg:h-20 px-10 md:px-16 rounded-full border border-white/20 text-white font-black uppercase text-[10px] md:text-xs tracking-[0.3em] hover:bg-white/5 transition-all duration-500"
              >
                Our Services
              </MagneticButton>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="hero-scroll absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 md:gap-6 opacity-0">
            <span className="text-[10px] uppercase tracking-[0.8em] text-white/30">Scroll</span>
            <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-white to-transparent opacity-50"></div>
          </div>
        </section>

        <About isMobile={isMobile} isTablet={isTablet} />
        <Services isMobile={isMobile} isTablet={isTablet} />
        <Process isMobile={isMobile} isTablet={isTablet} />
        <Client isMobile={isMobile} />
        <Contact isMobile={isMobile} isTablet={isTablet} />
      </main>

      <Loader />
    </div>
  )
}