import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const formRef = useRef(null)
  const infoRef = useRef(null)
  const submitRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Section reveal ───────────────────────────────────────────────
      gsap.fromTo(headingRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%', markers: false }
        }
      )

      gsap.fromTo(infoRef.current.children,
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: infoRef.current, start: 'top 80%', markers: false }
        }
      )

      gsap.fromTo(formRef.current,
        { opacity: 0, y: 60, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: formRef.current, start: 'top 80%', markers: false }
        }
      )

      // ── Submit button hover via GSAP ─────────────────────────────────
      const btn = submitRef.current
      const onEnter = () => gsap.to(btn, { scale: 1.04, duration: 0.3, ease: 'back.out(1.5)' })
      const onLeave = () => gsap.to(btn, { scale: 1, duration: 0.3, ease: 'power2.out' })
      btn.addEventListener('mouseenter', onEnter)
      btn.addEventListener('mouseleave', onLeave)
      return () => {
        btn.removeEventListener('mouseenter', onEnter)
        btn.removeEventListener('mouseleave', onLeave)
      }

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const btn = submitRef.current
    gsap.to(btn, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1, ease: 'power2.inOut' })
  }

  return (
    <section ref={sectionRef} id="contact" className="relative py-32 px-6 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 60% at 80% 50%, rgba(0,245,255,0.05), transparent)' }} />

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-20">
          <div className="section-tag justify-center opacity-0">Get In Touch</div>
          <h2 className="font-display text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6 opacity-0">
            Ready to Build <br />
            <span className="gradient-text">Something Extraordinary?</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto font-light text-lg opacity-0">
            Tell us about your project. We respond within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Info column */}
          <div ref={infoRef} className="lg:col-span-2 space-y-8">
            {[
              {
                icon: '✉',
                label: 'Email Us',
                value: 'hello@axiom.studio',
                color: '#00F5FF',
              },
              {
                icon: '☎',
                label: 'Call Us',
                value: '+1 (555) 000-0000',
                color: '#8B5CF6',
              },
              {
                icon: '◎',
                label: 'Location',
                value: 'New York · London · Tokyo',
                color: '#F43F5E',
              },
            ].map(({ icon, label, value, color }) => (
              <div key={label} className="flex items-start gap-5 opacity-0">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
                  style={{ background: `${color}18`, border: `1px solid ${color}30`, color }}>
                  {icon}
                </div>
                <div>
                  <div className="text-white/40 text-xs font-mono tracking-widest uppercase mb-1">{label}</div>
                  <div className="text-white font-display font-medium">{value}</div>
                </div>
              </div>
            ))}

            {/* Availability badge */}
            <div className="glass-card p-5 mt-4 opacity-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs font-mono tracking-widest uppercase">Currently Available</span>
              </div>
              <p className="text-white/50 text-sm font-light">
                We're accepting new projects for Q2 2024. Limited spots available.
              </p>
            </div>
          </div>

          {/* Form */}
          <div ref={formRef} className="lg:col-span-3 opacity-0">
            <form
              onSubmit={handleSubmit}
              className="glass-card p-8 md:p-10 glow-cyan"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-0">
                {/* Name */}
                <div className="float-label-wrap">
                  <input type="text" id="name" placeholder=" " required />
                  <label htmlFor="name">Your Name</label>
                </div>

                {/* Email */}
                <div className="float-label-wrap">
                  <input type="email" id="email" placeholder=" " required />
                  <label htmlFor="email">Email Address</label>
                </div>
              </div>

              {/* Subject */}
              <div className="float-label-wrap">
                <input type="text" id="subject" placeholder=" " />
                <label htmlFor="subject">Project Type</label>
              </div>

              {/* Message */}
              <div className="float-label-wrap">
                <textarea id="message" rows={5} placeholder=" " required />
                <label htmlFor="message">Tell Us About Your Project</label>
              </div>

              {/* Submit */}
              <button
                ref={submitRef}
                type="submit"
                className="btn-primary w-full justify-center mt-2"
                style={{ willChange: 'transform' }}
              >
                <span>Send Message</span>
                <span>→</span>
              </button>

              <p className="text-center text-white/25 text-xs font-mono mt-4">
                No spam. We respect your privacy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact