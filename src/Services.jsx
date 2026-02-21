import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: '⬡',
    title: 'Brand Strategy',
    description: 'We craft compelling brand narratives and visual identities that resonate deeply with your audience and differentiate you in the market.',
    accent: '#00F5FF',
    delay: 0,
  },
  {
    icon: '◈',
    title: 'UI/UX Design',
    description: 'From wireframes to high-fidelity prototypes, we design interfaces that are intuitive, beautiful, and conversion-focused.',
    accent: '#8B5CF6',
    delay: 0.1,
  },
  {
    icon: '⬟',
    title: 'Web & APP Development',
    description: 'Performant, accessible, and scalable web applications built with modern technologies and engineering best practices.',
    accent: '#F43F5E',
    delay: 0.2,
  },
  {
    icon: '◇',
    title: 'Digital Marketing',
    description: 'Data-driven campaigns across SEO, paid media, and content strategy that drive measurable growth and ROI.',
    accent: '#F59E0B',
    delay: 0.3,
  },
  {
    icon: '⬠',
    title: 'E-commerce Development',
    description: 'E-commerce is essential for business growth. It makes products easily accessible and improves customer relationships, making it a key tool for success.',
    accent: '#00F5FF',
    delay: 0.4,
  },
  {
    icon: '◉',
    title: 'AI Integration',
    description: 'Embed intelligent automation and AI-powered features into your product to unlock new capabilities and efficiencies.',
    accent: '#8B5CF6',
    delay: 0.5,
  },

  
]

const ServiceCard = ({ service, cardRef }) => {
  const cardEl = useRef(null)

  useEffect(() => {
    const el = cardEl.current
    if (!el) return

    const handleMouseEnter = () => {
      gsap.to(el, {
        scale: 1.04,
        borderColor: `${service.accent}40`,
        boxShadow: `0 20px 60px ${service.accent}20, 0 0 0 1px ${service.accent}30`,
        duration: 0.35,
        ease: 'power2.out',
      })
      gsap.to(el.querySelector('.service-icon'), {
        scale: 1.2, rotation: 15, duration: 0.35, ease: 'back.out(1.5)'
      })
    }

    const handleMouseLeave = () => {
      gsap.to(el, {
        scale: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        boxShadow: 'none',
        duration: 0.35,
        ease: 'power2.out',
      })
      gsap.to(el.querySelector('.service-icon'), {
        scale: 1, rotation: 0, duration: 0.35, ease: 'power2.out'
      })
    }

    el.addEventListener('mouseenter', handleMouseEnter)
    el.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      el.removeEventListener('mouseenter', handleMouseEnter)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [service.accent])

  return (
    <div
      ref={(el) => { cardEl.current = el; if (cardRef) cardRef.current = el }}
      className="glass-card p-8 cursor-default"
      style={{ willChange: 'transform' }}
    >
      {/* Icon */}
      <div
        className="service-icon text-4xl mb-6 inline-block"
        style={{ color: service.accent, filter: `drop-shadow(0 0 12px ${service.accent}60)` }}
      >
        {service.icon}
      </div>

      {/* Title */}
      <h3 className="font-display text-xl font-bold text-white mb-3">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-slate-400 text-sm leading-relaxed font-light">
        {service.description}
      </p>

      {/* Bottom accent line */}
      <div
        className="mt-8 h-[2px] w-12 rounded-full"
        style={{ background: `linear-gradient(90deg, ${service.accent}, transparent)` }}
      />
    </div>
  )
}

const Services = () => {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Heading reveal ──────────────────────────────────────────────
      gsap.fromTo(headingRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            markers: false,
          }
        }
      )

      // ── Cards stagger reveal ────────────────────────────────────────
      gsap.fromTo(gridRef.current.children,
        { opacity: 0, y: 80, scale: 0.92 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            markers: false,
          }
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="relative py-32 px-6 overflow-hidden">
      {/* BG accent */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(139,92,246,0.08) 0%, transparent 100%)' }} />

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-20">
          <div className="section-tag justify-center opacity-0">What We Do</div>
          <h2 className="font-display text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6 opacity-0">
            Services Built for<br />
            <span className="gradient-text">Impact & Development</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto font-light text-lg opacity-0">
            End-to-end digital capabilities under one roof — so your vision never loses velocity.
          </p>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services