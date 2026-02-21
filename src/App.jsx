import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Hero from './Hero'
import About from './About'
import Services from './Services'
import Portfolio from './Portofolio'
import Testimonials from './Testimonial'
import Contact from './Contact'
import Footer from './Footer'
import TechSlider from './ToolsTrain'

// Register GSAP plugin globally once
gsap.registerPlugin(ScrollTrigger)

// ── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = () => {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    )

    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = ['About', 'Services', 'Portfolio', 'Testimonials', 'ContactUS']

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-[#080B12]/80 backdrop-blur-xl border-b border-white/05'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="font-display text-xl font-extrabold gradient-text-cyan tracking-wider">
          KushelDigi
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-white/50 text-sm font-display font-medium hover:text-white transition-colors duration-200 tracking-wide"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex btn-primary !py-3 !px-6 text-sm"
        >
          <span>CALL NOW 90-4567867</span>
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden w-9 h-9 flex flex-col justify-center gap-1.5 items-center"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-px bg-white/70 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
          <span className={`w-6 h-px bg-white/70 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-px bg-white/70 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-400 overflow-hidden ${menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 py-4 flex flex-col gap-4 border-t border-white/05">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-white/60 font-display font-semibold text-lg hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}
          <a href="#contact" className="btn-primary mt-2 justify-center text-sm" onClick={() => setMenuOpen(false)}>
            <span>Start a Project</span>
          </a>
        </div>
      </div>
    </nav>
  )
}

// ── App ──────────────────────────────────────────────────────────────────────
const App = () => {
  return (
    <div className="relative bg-[#080B12] text-white min-h-screen overflow-x-hidden">
      {/* Global noise texture overlay */}
      <div className="noise-overlay" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <TechSlider />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App