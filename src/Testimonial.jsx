import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO, Nexus Platform',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    quote: "we didn't just build us a product — they built us a competitive advantage. The attention to detail, the speed of delivery, and the strategic thinking they brought to the table was unlike anything we'd experienced before.",
    rating: 5,
    accent: '#00F5FF',
  },
  {
    name: 'Marcus Webb',
    role: 'Founder, Vertex Finance',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    quote: "We went from concept to launch in 8 weeks. The quality was extraordinary. Axiom's team operates at a different level — they're not a vendor, they're a true partner invested in your success.",
    rating: 5,
    accent: '#8B5CF6',
  },
  {
    name: 'Priya Sharma',
    role: 'VP Design, Aura Commerce',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    quote: "The rebrand exceeded every expectation. Our conversion rate jumped 43% in the first month.  has the rare ability to combine beautiful design with real business outcomes.",
    rating: 5,
    accent: '#F43F5E',
  },
]

const StarRating = ({ count }) => (
  <div className="flex gap-1 mb-6">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className="text-amber-400 text-lg">★</span>
    ))}
  </div>
)

const Testimonials = () => {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Heading ─────────────────────────────────────────────────────
      gsap.fromTo(headingRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%', markers: false }
        }
      )

      // ── Cards: stagger fade+slide ────────────────────────────────────
      gsap.fromTo(cardsRef.current.children,
        { opacity: 0, y: 70, scale: 0.94 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.9, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            markers: false,
          }
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="testimonials" className="relative py-32 px-6 overflow-hidden">
      {/* BG accent */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(139,92,246,0.07), transparent)' }} />

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="section-tag justify-center opacity-0">Client Stories</div>
          <h2 className="font-display text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4 opacity-0">
             <span className="gradient-text  uppercase">Testimonials</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto font-light text-lg opacity-0">
            Real results from real partnerships. Here's what our clients say.
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, avatar, quote, rating, accent }) => (
            <div
              key={name}
              className="glass-card p-8 flex flex-col relative overflow-hidden group
                         hover:border-white/15 transition-all duration-500"
              style={{ '--accent': accent }}
            >
              {/* Top glow */}
              <div
                className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
                style={{ background: accent }}
              />

              {/* Quote mark */}
              <div className="font-display text-6xl leading-none text-white/05 mb-4 select-none"
                style={{ color: `${accent}20` }}>
                "
              </div>

              <StarRating count={rating} />

              <p className="text-white/70 text-base leading-relaxed font-light mb-8 flex-1">
                {quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/05">
                <img
                  src={avatar}
                  alt={name}
                  className="w-12 h-12 rounded-full object-cover ring-2"
                  style={{ ringColor: `${accent}40`, boxShadow: `0 0 0 2px ${accent}40` }}
                />
                <div>
                  <div className="font-display font-bold text-white text-sm">{name}</div>
                  <div className="text-white/40 text-xs mt-0.5">{role}</div>
                </div>

                {/* Accent dot */}
                <div className="ml-auto w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: accent, boxShadow: `0 0 8px ${accent}` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-16 text-center">
          <p className="text-white/25 text-sm font-mono tracking-widest uppercase mb-8">
            Trusted by leading brands worldwide
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            {['Nexus', 'Vertex', 'Aura', 'Pulse', 'Solara', 'Echo'].map(brand => (
              <span key={brand} className="font-display font-bold text-white/15 text-2xl tracking-wider">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials