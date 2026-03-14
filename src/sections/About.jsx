import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import FloatingObject from '../components/FloatingObject'
import ConstellationBackground from '../components/ConstellationBackground'

export default function About({ isMobile }) {
    const containerRef = useRef(null)

    const text = "The Creative Office is a full-stack creative marketing agency built for modern brands that want more than just posts — they want presence. We specialize in end-to-end brand handling, including social media management, website design, creative strategy, visual storytelling, and performance-driven marketing."
    const words = text.split(" ")

    return (
        <section
            id="about"
            ref={containerRef}
            className="section-spacing relative bg-agency-black overflow-hidden"
        >
            {/* Subtle Constellation Background */}
            <ConstellationBackground isMobile={isMobile} />
            
            <div className="fluid-container grid grid-cols-1 lg:grid-cols-2 gap-y-[var(--gap-fluid)] lg:gap-x-20 items-center">
                <div className="flex flex-col gap-8 md:gap-10">
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h2 className="text-fluid-h2 font-bold tracking-tighter text-agency-white uppercase leading-tight">
                            About <br /> <span className="opacity-30">The Creative Office</span>
                        </h2>
                    </motion.div>

                    <div className="flex flex-wrap gap-x-2 md:gap-x-3 gap-y-1">
                        {words.map((word, i) => (
                            <Word key={i} index={i}>{word}</Word>
                        ))}
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1.5 }}
                        className="text-fluid-body text-agency-grey leading-relaxed max-w-xl font-light"
                    >
                        Instead of working with multiple freelancers or agencies, we become your dedicated creative department — designing, managing, and scaling your brand across every digital platform.
                    </motion.p>

                    <div className="flex flex-col gap-4 md:gap-6 mt-4">
                        <div className="h-[1px] w-full bg-white/10"></div>
                        <p className="text-agency-white/20 uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold font-syncopate text-fluid-tiny">
                            Creative + Strategy + Consistency = Brand Growth
                        </p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, x: 50 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="relative aspect-square sm:aspect-[4/5] rounded-[1.5rem] md:rounded-[3rem] overflow-hidden glass-panel group w-full max-w-2xl mx-auto lg:mx-0"
                >
                    {/* Portrait Image with Cinematic Effects */}
                    <motion.img
                        src="/portrait.png"
                        alt="The Creative Office Portrait"
                        className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                    />

                    {/* Gradient Overlay for Cinematic Depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>


                    <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-20">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 }}
                            className="flex flex-col gap-1 md:gap-2"
                        >
                            <span className="text-fluid-tiny uppercase tracking-[0.4em] md:tracking-[0.6em] text-white/40">Founder / Creative Director</span>
                            <h3 className="text-fluid-h3 font-black uppercase text-white tracking-widest leading-none">THE VISIONARY</h3>
                        </motion.div>
                    </div>

                    {/* Interactive Frame Decor */}
                    <div className="absolute inset-4 md:inset-6 border border-white/10 rounded-[1.5rem] md:rounded-[2rem] pointer-events-none group-hover:inset-3 md:group-hover:inset-4 transition-all duration-700"></div>
                </motion.div>
            </div>
        </section>
    )
}

function Word({ children, index }) {
    return (
        <span className="inline-block overflow-hidden pb-1">
            <motion.span
                initial={{ y: "100%", opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{
                    duration: 1.2,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1]
                }}
                className="inline-block text-fluid-subheading font-light text-agency-white"
            >
                {children}
            </motion.span>
        </span>
    )
}


