import { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Suspense } from 'react'
import OptimizedCanvas from '../components/OptimizedCanvas'
import { MagneticButton } from '../components/MagneticButton'
import ConstellationBackground from '../components/ConstellationBackground'
import FooterSky from '../components/FooterSky'
import CreativeLogo from '../components/CreativeLogo'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Contact({ isMobile, isTablet }) {
  const [status, setStatus] = useState(null) // null, 'sending', 'success', 'error'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    const formData = new FormData(e.target)
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/thecreativeofficedrive@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setStatus('success')
        e.target.reset()
        setTimeout(() => setStatus(null), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus(null), 5000)
      }
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus(null), 5000)
    }
  }
  return (
    <section id="contact" className="section-spacing relative bg-black overflow-hidden border-t border-white/5">
      {/* Subtle Constellation Background */}
      <ConstellationBackground isMobile={isMobile} />

      <div className="fluid-container flex flex-col items-center relative z-10">
        <div className="text-center mb-12 md:mb-20 flex flex-col items-center gap-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-fluid-tiny font-bold uppercase tracking-[0.4em] md:tracking-[0.8em] text-white/30"
          >
            The Final Step
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-fluid-h2 font-black text-white uppercase tracking-tighter leading-none"
          >
            Start Your <span className="opacity-20">Project</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--gap-fluid)] lg:gap-20 w-full mb-20 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="glass-panel p-6 sm:p-8 md:p-12 rounded-[1.5rem] md:rounded-[2.5rem] border border-white/10 flex flex-col gap-8 md:gap-10"
          >
            <form 
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 md:gap-8"
            >
              <input type="hidden" name="_subject" value="New Project Inquiry!" />
              <input type="hidden" name="_template" value="table" />
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col gap-2 md:gap-3"
              >
                <label className="text-fluid-tiny uppercase tracking-[0.2em] font-bold text-white/40">Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  className="bg-white/5 border border-white/5 p-4 md:p-5 rounded-xl md:rounded-2xl outline-none focus:border-white/20 transition-all text-white placeholder:text-white/10" 
                  placeholder="Full Name" 
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col gap-2 md:gap-3"
              >
                <label className="text-fluid-tiny uppercase tracking-[0.2em] font-bold text-white/40">Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  className="bg-white/5 border border-white/5 p-4 md:p-5 rounded-xl md:rounded-2xl outline-none focus:border-white/20 transition-all text-white placeholder:text-white/10" 
                  placeholder="hello@company.com" 
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col gap-2 md:gap-3"
              >
                <label className="text-fluid-tiny uppercase tracking-[0.2em] font-bold text-white/40">Project Details</label>
                <textarea 
                  name="message"
                  required
                  rows="4" 
                  className="bg-white/5 border border-white/5 p-4 md:p-5 rounded-xl md:rounded-2xl outline-none focus:border-white/20 transition-all text-white placeholder:text-white/10 resize-none" 
                  placeholder="Tell us about your vision..."
                ></textarea>
              </motion.div>
              <MagneticButton 
                type="submit"
                disabled={status === 'sending'}
                className={`h-14 md:h-16 font-bold uppercase tracking-widest rounded-xl transition-all text-xs md:text-sm ${
                  status === 'success' 
                  ? 'bg-green-500 text-white' 
                  : status === 'error'
                  ? 'bg-red-500 text-white'
                  : 'bg-white text-black hover:scale-[1.02]'
                }`}
              >
                {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : status === 'error' ? 'Try Again' : 'Send Message'}
              </MagneticButton>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center text-green-400 text-sm font-bold uppercase tracking-widest"
                  >
                    Thank you! We'll be in touch soon.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col justify-between p-2 gap-12"
          >
            <div className="flex flex-col gap-8 md:gap-12">
              <div className="flex flex-col gap-3 md:gap-4">
                <p className="text-fluid-tiny uppercase tracking-[0.4em] text-agency-grey font-bold">Inquiries</p>
                <a href="mailto:thecreativeofficedrive@gmail.com" className="text-fluid-h3 font-light text-agency-white hover:text-agency-grey transition-colors break-words">
                  thecreativeofficedrive<br className="md:hidden" />@gmail.com
                </a>
              </div>
              <div className="flex flex-col gap-3 md:gap-4">
                <p className="text-fluid-tiny uppercase tracking-[0.4em] text-agency-grey font-bold">Location</p>
                <p className="text-fluid-h3 font-light text-agency-white">Global | Remote</p>
              </div>
            </div>

          </motion.div>
        </div>

        <Footer isMobile={isMobile} />
      </div>
    </section>
  )
}

gsap.registerPlugin(ScrollTrigger)

function Footer({ isMobile, isTablet }) {
  const footerRef = useRef(null)
  const logoRef = useRef(null)
  
  // Custom Smooth Scrolling helper scoped for footer quick links
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(footerRef.current,
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
          }
        }
      )

      gsap.fromTo(logoRef.current,
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
          }
        }
      )
    }, footerRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer 
      ref={footerRef}
      className={`w-full relative overflow-hidden mt-12 bg-gradient-to-b from-[#0a0a0a] to-[#050505] border-t border-[rgba(255,255,255,0.1)] rounded-t-[1.5rem] md:rounded-t-[3rem] ${isMobile ? 'px-6 pt-[50px] pb-6' : 'px-10 pt-[60px] pb-8'}`}
    >
      <style>{`
        .footer-link {
          position: relative;
          color: rgba(255,255,255,0.7);
          transition: color 0.3s ease;
          display: inline-block;
          font-size: var(--text-body);
          font-weight: 500;
          cursor: pointer;
        }
        .footer-link:hover {
          color: #ffffff;
        }
        .footer-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -4px;
          left: 0;
          background-color: #ffffff;
          transition: width 0.3s ease;
        }
        .footer-link:hover::after {
          width: 100%;
        }
        @keyframes floatFooterLogo {
          0%, 100% { transform: translateY(-3px); }
          50% { transform: translateY(3px); }
        }
      `}</style>

      {/* Three.js Particle Sky for Footer (Preserved) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <OptimizedCanvas 
          camera={{ position: [0, 0, 10] }}
          dpr={[1, isMobile ? 1 : 1.2]}
        >
          <FooterSky isMobile={isMobile} />
        </OptimizedCanvas>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col justify-between">
        
        {/* Top 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20 mb-[60px]">
          
          {/* Column 1: Agency Name & Tagline */}
          <div className="flex flex-col gap-4 items-center text-center sm:items-start sm:text-left">
            
            {/* Logo */}
            <div 
              ref={logoRef}
              className="mb-[16px] flex items-center justify-center sm:justify-start opacity-0"
              style={{ height: "clamp(35px, 5vw, 60px)" }}
            >
              {/* Continuous Idle Float Wrapper */}
              <div className="h-full" style={{ animation: 'floatFooterLogo 6s ease-in-out infinite' }}>
                <div 
                  className="h-full flex items-center justify-center hover:scale-[1.05] transition-transform duration-300 ease-out origin-center sm:origin-left rounded-3xl"
                  style={{ boxShadow: '0 0 20px rgba(255,255,255,0.08)' }}
                >
                  <CreativeLogo />
                </div>
              </div>
            </div>

            {/* Tagline */}
            <p 
              className="text-[rgba(255,255,255,0.7)] leading-[1.6]"
              style={{ fontSize: "var(--text-body)" }}
            >
              Crafting Brands.<br />
              Designing Impact.<br />
              Creating Growth.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-2 opacity-80">Quick Links</h4>
            <div className="flex flex-col gap-4 items-start">
              {['home', 'about', 'services', 'process', 'contact'].map((link) => (
                <span 
                  key={link} 
                  onClick={() => scrollTo(link)}
                  className="footer-link capitalize"
                >
                  {link}
                </span>
              ))}
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-2 opacity-80">Contact</h4>
            <div className="flex flex-col gap-4">
              <a 
                href="mailto:thecreativeofficedrive@gmail.com" 
                className="footer-link"
              >
                thecreativeofficedrive@gmail.com
              </a>
              <a 
                href="https://www.instagram.com/THECREATIVEOFFICEDRIVE" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-link"
              >
                @THECREATIVEOFFICEDRIVE
              </a>
              <p 
                className="text-[rgba(255,255,255,0.5)] mt-2"
                style={{ fontSize: "clamp(0.9rem, 1vw, 1rem)" }}
              >
                Let's build something amazing together.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Line */}
        <div className="w-full pt-8 border-t border-[rgba(255,255,255,0.05)] text-center mt-[40px]">
          <p className="text-[rgba(255,255,255,0.6)] text-[0.9rem]">
            The Creative Office © {new Date().getFullYear()}<br className="md:hidden mt-2"/>  <span className="hidden md:inline"> | </span> Crafting Brands. Designing Impact. Creating Growth.
          </p>
        </div>

      </div>
    </footer>
  )
}