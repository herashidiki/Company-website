import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const heroRef = useRef(null)
  const bgRef = useRef(null)
  const tagRef = useRef(null)
  const headlineRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollIndicatorRef = useRef(null)
  const orb1Ref = useRef(null)
  const orb2Ref = useRef(null)
  const orb3Ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Hero entrance timeline ──────────────────────────────────────
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(tagRef.current,
        { opacity: 0, y: 30, letterSpacing: '0.4em' },
        { opacity: 1, y: 0, letterSpacing: '0.2em', duration: 1 }
      )
      .fromTo(headlineRef.current.children,
        { opacity: 0, y: 80, skewY: 3 },
        { opacity: 1, y: 0, skewY: 0, duration: 1.1, stagger: 0.12 },
        '-=0.5'
      )
      .fromTo(subRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9 },
        '-=0.6'
      )
      .fromTo(ctaRef.current,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.5)' },
        '-=0.5'
      )
      .fromTo(scrollIndicatorRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.3'
      )

      // ── Floating orb animations ─────────────────────────────────────
      gsap.to(orb1Ref.current, {
        x: 40, y: -30,
        duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut'
      })
      gsap.to(orb2Ref.current, {
        x: -30, y: 40,
        duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1
      })
      gsap.to(orb3Ref.current, {
        x: 20, y: 20,
        duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2
      })

      // ── Parallax background on scroll ──────────────────────────────
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
          markers: false,
        }
      })

      // ── Scroll indicator bounce ─────────────────────────────────────
      gsap.to(scrollIndicatorRef.current, {
        y: 10, duration: 1.2, repeat: -1, yoyo: true, ease: 'power1.inOut', delay: 2
      })

    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── Animated background ── */}
      <div ref={bgRef} className="absolute inset-0 z-0">
        {/* Deep gradient base */}
        <div className="absolute inset-0 bg-[#080B12]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,245,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,245,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
        {/* Radial glow top-right */}
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }} />
        {/* Radial glow bottom-left */}
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #00F5FF 0%, transparent 70%)' }} />
        {/* Center bloom */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #F43F5E 0%, transparent 70%)' }} />
      </div>

      {/* ── Floating orbs ── */}
      <div ref={orb1Ref} className="absolute top-[20%] right-[15%] w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }} />
      <div ref={orb2Ref} className="absolute bottom-[25%] left-[10%] w-80 h-80 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00F5FF, transparent)' }} />
      <div ref={orb3Ref} className="absolute top-[60%] right-[30%] w-40 h-40 rounded-full blur-2xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F43F5E, transparent)' }} />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Tag line */}
        <div ref={tagRef} className="section-tag justify-center mb-8 opacity-0">
          Premium Digital Agency
        </div>

        {/* Main headline — each line is a child for stagger */}
        <h1
          ref={headlineRef}
          className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[96px] font-extrabold leading-[0.95] tracking-tight mb-8 overflow-hidden"
        >
          <span className="block gradient-text">Revolutionising</span>
          <span className="block text-white">your business</span>
          <span className="block gradient-text-cyan">though technology.</span>
        </h1>

        {/* Subtitle */}
        <p ref={subRef} className="opacity-0 max-w-2xl mx-auto text-lg md:text-xl text-slate-400 font-light leading-relaxed mb-12">
          We are a leading company, which has been offering technology solution across
          the globe for almost 5 years
        </p>

        {/* CTA group */}
        <div ref={ctaRef} className="opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#services" className="btn-primary">
            <span>Quick Enquiry</span>
            <span>→</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-10 py-[15px] rounded-full border border-white/10 text-white/70 font-display font-semibold text-sm tracking-wide hover:border-cyan-400/40 hover:text-cyan-400 transition-all duration-300"
          >
                 9045301702
          </a>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div ref={scrollIndicatorRef} className="opacity-0 absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-xs text-white/30 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-cyan-400/50 to-transparent" />
      </div>

      {/* Noise overlay */}
      <div className="noise-overlay" />
    </section>
  )
}

export default Hero