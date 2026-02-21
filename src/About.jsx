import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '12+', label: 'Years Experience' },
  { value: '40+', label: 'Team Members' },
]

const About = () => {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const textRef = useRef(null)
  const statsRef = useRef(null)
  const tagRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Image slides in from left ───────────────────────────────────
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: -100, rotation: -3 },
        {
          opacity: 1, x: 0, rotation: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'top 30%',
            scrub: false,
            markers: false,
          }
        }
      )

      // ── Text fades in from right ────────────────────────────────────
      gsap.fromTo(textRef.current.children,
        { opacity: 0, x: 60 },
        {
          opacity: 1, x: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            markers: false,
          }
        }
      )

      // ── Stats counter animation ─────────────────────────────────────
      gsap.fromTo(statsRef.current.children,
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            markers: false,
          }
        }
      )

      gsap.fromTo(tagRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', markers: false }
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative py-32 px-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at right, #8B5CF6, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Image column ── */}
          <div ref={imageRef} className="opacity-0 relative">
            {/* Main glass card */}
            <div className="glass-card overflow-hidden aspect-[4/5] relative glow-violet">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Our team at work"
                className="w-full h-full object-cover opacity-80"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-transparent to-transparent" />
              {/* Badge */}
              <div className="absolute bottom-6 left-6 right-6 glass-card p-4">
                <p className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-1">Digital</p>
                <p className="font-display font-bold text-white text-lg">Kushel Digi Solutions </p>
              </div>
            </div>

            {/* Floating accent card */}
            <div className="absolute -top-6 -right-6 glass-card p-5 w-40">
              <div className="text-3xl font-display font-extrabold gradient-text-cyan">12+</div>
              <div className="text-xs text-white/50 font-body mt-1">Years of<br />Excellence</div>
            </div>

            {/* Decorative dots */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 opacity-30 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(0,245,255,0.6) 1.5px, transparent 1.5px)',
                backgroundSize: '12px 12px',
              }} />
          </div>

          {/* ── Text column ── */}
          <div ref={textRef}>
            <div ref={tagRef} className="section-tag opacity-0">About US</div>

            <h2 className="font-display text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-white">
              Where Vision <br />
              <span className="gradient-text">Meets Velocity</span>
            </h2>

            <p className="text-slate-400 text-lg leading-relaxed mb-6 font-light">
              If you're looking to hire expert website designers and developers, you've come to the right place to construct a website that stands out in aesthetics and functionality. We have the ability to offer a wide range of services. As we have a comprehensive understanding of website design and exposure across sectors all over the world, we also build websites that provide customers with the best first impression on digital platforms. Here's what we look for when hiring web designers to revitalize your company's online presence.
            </p>

            <p className="text-slate-500 text-base leading-relaxed mb-10 font-light">
              Here's what we look for when hiring web designers to revitalize your company's online presence.
              
            </p>

            {/* Feature list */}
            <ul className="space-y-3 mb-10">
              {['Great UI/UX', 'SEO Friendly', 'Clean Coding', 'Responsive Design'].map(item => (
                <li key={item} className="flex items-center gap-3 text-white/70 text-sm">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold"
                    style={{ background: 'linear-gradient(135deg, #00F5FF, #8B5CF6)' }}>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a href="#services" className="btn-primary inline-flex">
              <span>Our Services</span>
              <span>→</span>
            </a>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-24">
          {stats.map(({ value, label }) => (
            <div key={label} className="glass-card p-6 text-center hover:border-cyan-400/20 transition-all duration-300">
              <div className="font-display text-4xl font-extrabold gradient-text-cyan mb-2">{value}</div>
              <div className="text-white/40 text-sm font-light">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About