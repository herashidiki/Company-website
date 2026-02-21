import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'Nexus Platform',
    category: 'SaaS / Product Design',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    accent: '#00F5FF',
  },
  {
    title: 'Aura E-Commerce',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    accent: '#8B5CF6',
  },
  {
    title: 'Vertex Finance',
    category: 'Brand Identity',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
    accent: '#F43F5E',
  },
  {
    title: 'Pulse Health',
    category: 'Mobile & Web App',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    accent: '#F59E0B',
  },
  {
    title: 'Solara Energy',
    category: 'Digital Marketing',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    accent: '#00F5FF',
  },
  {
    title: 'Echo Studio',
    category: 'Motion & 3D',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    accent: '#8B5CF6',
  },
]

const PortfolioCard = ({ project }) => {
  const cardRef = useRef(null)
  const overlayRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    const overlay = overlayRef.current
    const img = imgRef.current

    const onEnter = () => {
      gsap.to(overlay, { opacity: 1, duration: 0.35, ease: 'power2.out' })
      gsap.to(img, { scale: 1.08, duration: 0.6, ease: 'power2.out' })
    }
    const onLeave = () => {
      gsap.to(overlay, { opacity: 0, duration: 0.35, ease: 'power2.in' })
      gsap.to(img, { scale: 1, duration: 0.6, ease: 'power2.out' })
    }

    card.addEventListener('mouseenter', onEnter)
    card.addEventListener('mouseleave', onLeave)
    return () => {
      card.removeEventListener('mouseenter', onEnter)
      card.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={cardRef} className="relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer group">
      {/* Image */}
      <img
        ref={imgRef}
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover"
        style={{ willChange: 'transform' }}
      />

      {/* Hover overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 flex flex-col justify-end p-6 opacity-0"
        style={{
          background: `linear-gradient(to top, ${project.accent}CC 0%, rgba(8,11,18,0.8) 50%, rgba(8,11,18,0.2) 100%)`,
        }}
      >
        <div className="font-mono text-xs tracking-widest uppercase mb-2"
          style={{ color: project.accent }}>
          {project.category}
        </div>
        <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
        <div className="mt-3 inline-flex items-center gap-2 text-white/70 text-sm">
          View Project <span>→</span>
        </div>
      </div>

      {/* Category badge always visible */}
      <div className="absolute top-4 left-4 glass-card px-3 py-1.5 text-xs font-mono tracking-widest uppercase text-white/50">
        {project.category.split(' / ')[0]}
      </div>
    </div>
  )
}

const Portfolio = () => {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const gridRef = useRef(null)
  const parallaxBgRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Heading ─────────────────────────────────────────────────────
      gsap.fromTo(headingRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%', markers: false }
        }
      )

      // ── Cards stagger ────────────────────────────────────────────────
      gsap.fromTo(Array.from(gridRef.current.children),
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: gridRef.current, start: 'top 80%', markers: false }
        }
      )

      // ── Parallax background strip ────────────────────────────────────
      gsap.to(parallaxBgRef.current, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          markers: false,
        }
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="portfolio" className="relative py-32 px-6 overflow-hidden">
      {/* Parallax bg element */}
      <div ref={parallaxBgRef} className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(0,245,255,0.04), transparent)' }} />

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="section-tag justify-center opacity-0">Our Work</div>
          <h2 className="font-display text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6 opacity-0">
            Selected <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto font-light text-lg opacity-0">
            A curated look at the brands and products we've helped shape.
          </p>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map(project => (
            <PortfolioCard key={project.title} project={project} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a href="#contact" className="btn-primary inline-flex">
            <span>Lets Get Together</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Portfolio