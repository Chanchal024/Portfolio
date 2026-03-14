import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from 'framer-motion';
import SpaceBackground from '../components/SpaceBackground';

export default function UVP({ isMobile }) {
  return (
    <section
      id="uvp-section"
      className="relative min-h-screen w-full bg-black text-white py-20 lg:py-0 flex items-center overflow-hidden"
      aria-label="Unique Value Proposition"
    >
      {/* Three.js background */}
      <SpaceBackground isMobile={isMobile} />

      <div className="max-w-7xl mx-auto px-6 lg:px-24 flex flex-col lg:flex-row gap-16 lg:gap-24 items-center relative z-10">
        <div className="w-full lg:w-1/2 flex flex-col gap-8 md:gap-12">
          <div className="flex flex-col gap-4">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] md:tracking-[0.8em] text-white/30"
            >
              The UVP
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-tight"
            >
              Our <span className="opacity-20">Unique Value</span>
            </motion.h2>
          </div>

          <div className="flex flex-col gap-6 md:gap-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-lg md:text-2xl font-light text-white/80 leading-relaxed"
            >
              We're not just another marketing agency — we're your dedicated creative partner.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="flex flex-col gap-4 md:gap-6 border-l-2 border-white/10 pl-6 md:pl-8"
            >
              <p className="text-sm md:text-base text-white/40 leading-relaxed">
                We handle everything from strategy to execution, ensuring your brand maintains a consistent and powerful presence across all digital platforms.
              </p>
              <p className="text-sm md:text-base text-white/40 leading-relaxed">
                Our team becomes an extension of your business, working tirelessly to achieve your marketing goals.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-col gap-2"
            >
              <p 
                className="font-bold uppercase tracking-tight text-white/90"
                style={{ fontSize: '1.5rem' }}
              >
                We dont just market brands — we build their identity.
              </p>
              <p className="text-lg md:text-xl font-bold text-white/30 italic">
                Your success is our success.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 relative group">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="relative aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/10 glass-panel shadow-2xl"
          >
            <img
              src="/portrait.png"
              alt="Our Identity"
              className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 blur-[100px] rounded-full pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
