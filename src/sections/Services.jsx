import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ConstellationBackground from '../components/ConstellationBackground'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: "Social Media Management",
    desc: "Complete handling of Instagram, LinkedIn, and digital platforms with high-end creative content, reels, and growth strategy.",
    tag: "01"
  },
  {
    title: "Website Design & Development",
    desc: "Modern, premium, and conversion-focused websites that represent your brand identity perfectly.",
    tag: "02"
  },
  {
    title: "Creative Design & Branding",
    desc: "Logos, brand identity, packaging design, visual storytelling, and high-end creatives tailored to your niche.",
    tag: "03"
  },
  {
    title: "Content Strategy & Copywriting",
    desc: "Bold, catchy, and psychologically driven content that attracts attention and converts audience into customers.",
    tag: "04"
  },
  {
    title: "Performance Marketing (Optional Future Add-on)",
    desc: "Ad creatives, campaign visuals, and brand-focused marketing strategy.",
    tag: "05"
  },
]

export default function Services({ isMobile, isTablet }) {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 75%",
      onEnter: () => {
        gsap.fromTo(cardsRef.current,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
          }
        )
      }
    })

    return () => trigger.kill()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-[#050505] overflow-hidden py-24 pb-32 border-b border-white/5"
    >
      {/* Essential Original Background Restored */}
      <ConstellationBackground isMobile={isMobile} />

      <div className="fluid-container relative z-10 w-full px-6">

        {/* Section Heading */}
        <h2
          className="text-white font-bold text-center tracking-[1px] mb-[clamp(3.5rem,8vw,5rem)]"
          style={{ fontSize: "var(--text-h2)" }}
        >
          What We Can Handle For Your Brand
        </h2>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[var(--gap-fluid)] w-full relative">
          {services.map((svc, i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="opacity-0 translate-y-[80px]"
            >
              {/* Premium Glass Card */}
              <div
                className="relative group p-6 sm:p-9 rounded-[18px] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.12)] shadow-[0_20px_60px_rgba(0,0,0,0.6)] hover:-translate-y-[10px] hover:border-[rgba(255,255,255,0.3)] hover:shadow-[0_30px_80px_rgba(0,0,0,0.8)] transition-all duration-[350ms] ease-out h-full flex flex-col justify-start"
                style={{ backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
              >
                {/* Service Tag Number */}
                <span
                  className="font-bold select-none"
                  style={{ fontSize: "clamp(2rem, 3vw, 2.6rem)", color: "rgba(255,255,255,0.25)", lineHeight: 1 }}
                >
                  {svc.tag}
                </span>

                {/* Service Title */}
                <h3
                  className="text-white font-semibold mt-[10px] leading-[1.3]"
                  style={{ fontSize: "clamp(1.2rem, 1.5vw, 1.4rem)" }}
                >
                  {svc.title}
                </h3>

                {/* Service Description */}
                <p
                  className="text-[rgba(255,255,255,0.75)] mt-[10px] leading-[1.6]"
                  style={{ fontSize: "clamp(0.95rem, 1.1vw, 1.1rem)" }}
                >
                  {svc.desc}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}