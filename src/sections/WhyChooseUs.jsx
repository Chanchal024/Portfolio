import { motion } from 'framer-motion'
import { ShieldCheck, Heart, Zap, Globe, Target, BarChart3 } from 'lucide-react'
import { Suspense } from 'react'
import OptimizedCanvas from '../components/OptimizedCanvas'
import BurstIcon from '../components/BurstIcon'
import BackgroundParticles from '../components/BackgroundParticles'

const reasons = [
    { icon: <Zap className="w-6 h-6" />, title: "360° Brand Handling", desc: "We manage everything from design to distribution, so you don't have to." },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Premium Creative Designs", desc: "We ensure your brand voice and visuals remain consistent across all touchpoints." },
    { icon: <Target className="w-6 h-6" />, title: "Strategy + Creativity Combined", desc: "Every creative decision is backed by a strategy designed to scale your business." },
    { icon: <Globe className="w-6 h-6" />, title: "Dedicated Creative Team Feel", desc: "We design with high-end aesthetic standards that rival the best in the world." },
    { icon: <BarChart3 className="w-6 h-6" />, title: "Industry-Standard Visual Quality", desc: "Constant monitoring and refining of strategy based on performance metrics." },
    { icon: <Heart className="w-6 h-6" />, title: "Fast Execution with Consistency", desc: "We function as your internal creative department, fully aligned with your vision." },
]

export default function WhyChooseUs({ isMobile }) {
    return (
        <section
            id="why-choose-us"
            className="relative min-h-screen py-16 px-6 md:py-24 md:px-12 lg:py-32 lg:px-24 bg-agency-black overflow-hidden"
        >
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <OptimizedCanvas camera={{ position: [0, 0, 30] }}>
                    <Suspense fallback={null}>
                        <BackgroundParticles count={isMobile ? 300 : 800} />
                    </Suspense>
                </OptimizedCanvas>
            </div>

            <div className="max-w-7xl mx-auto flex flex-col gap-12 md:gap-24 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="flex flex-col gap-4 md:gap-6 text-center items-center"
                >
                    <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-agency-grey">The Difference</p>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black text-agency-white uppercase tracking-tighter">
                        Why <span className="opacity-30">Choose Us</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 md:gap-y-20 gap-x-8 md:gap-x-12">
                    {reasons.map((reason, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className="flex flex-col gap-6 md:gap-8 group"
                        >
                            <BurstIcon>
                                {reason.icon}
                            </BurstIcon>
                            <div className="flex flex-col gap-3 md:gap-4">
                                <h3 className="text-xl md:text-2xl font-bold text-agency-white uppercase tracking-tighter">{reason.title}</h3>
                                <p className="text-agency-grey text-sm md:text-base leading-relaxed font-light">{reason.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

