import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const socialLinks = [
  { label: 'X', href: '#' },
  { label: 'LI', href: '#' },
  { label: 'IG', href: '#' },
  { label: 'GH', href: '#' },
  { label: 'DR', href: '#' },
]

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

const Footer = () => {
  const footerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(footerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            markers: false,
          }
        }
      )
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    // <footer ref={footerRef} className="relative border-t border-white/05 overflow-hidden opacity-0">
    //   {/* Top gradient line */}
    //   <div className="h-px w-full"
    //     style={{ background: 'linear-gradient(90deg, transparent, #00F5FF40, #8B5CF640, transparent)' }} />

    //   <div className="max-w-6xl mx-auto px-6 py-16">
    //     {/* Top row */}
    //     <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 mb-12">
    //       {/* Logo + tagline */}
    //       <div>
    //         <div className="font-display text-3xl font-extrabold gradient-text-cyan mb-2">
    //           Kushel Digi
    //         </div>
    //         <p className="text-white/30 text-sm font-light max-w-xs">
    //           Premium digital experiences for brands that refuse to be ordinary.
    //         </p>
    //       </div>

    //       {/* Nav links */}
    //       <nav className="flex flex-wrap gap-x-8 gap-y-3">
    //         {navLinks.map(({ label, href }) => (
    //           <a
    //             key={label}
    //             href={href}
    //             className="text-white/40 text-sm font-display font-medium hover:text-cyan-400 transition-colors duration-200"
    //           >
    //             {label}
    //           </a>
    //         ))}
    //       </nav>

    //       {/* Social icons */}
    //       <div className="flex gap-3">
    //         {socialLinks.map(({ label, href }) => (
    //           <a
    //             key={label}
    //             href={href}
    //             className="w-9 h-9 glass-card flex items-center justify-center text-white/40 text-xs font-mono font-bold hover:text-cyan-400 hover:border-cyan-400/30 transition-all duration-200"
    //           >
    //             {label}
    //           </a>
    //         ))}
    //       </div>
    //     </div>

    //     {/* Divider */}
    //     <div className="border-t border-white/05 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
    //       <p className="text-white/20 text-xs font-mono tracking-widest">
    //         © {new Date().getFullYear()} KUSHEL DIGI SOLUTIONS. ALL RIGHTS RESERVED.
    //       </p>
    //       <div className="flex gap-6">
    //         {['Privacy Policy', 'Terms of Service'].map(link => (
    //           <a key={link} href="#" className="text-white/20 text-xs font-mono hover:text-white/50 transition-colors">
    //             {link}
    //           </a>
    //         ))}
    //       </div>
    //     </div>
    //   </div>

    //   {/* Background large wordmark */}
    //   <div className="absolute bottom-0 left-1/2 -translate-x-1/2 font-display font-extrabold text-[180px] leading-none text-white/[0.015] pointer-events-none select-none whitespace-nowrap">
    //     Kushel Digi
    //   </div>
    // </footer>

<footer ref={footerRef} className="relative border-t border-white/05 overflow-hidden opacity-0">
  {/* Top gradient line */}
  <div className="h-px w-full"
    style={{ background: 'linear-gradient(90deg, transparent, #00F5FF40, #8B5CF640, transparent)' }} />

  <div className="max-w-6xl mx-auto px-6 py-16">
    {/* Top row */}
    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 mb-12">
      {/* Logo + tagline */}
      <div>
        <div className="font-display text-3xl font-extrabold gradient-text-cyan mb-2">
          Kushel Digi
        </div>
        <p className="text-white/30 text-sm font-light max-w-xs">
          Premium digital experiences for brands that refuse to be ordinary.
        </p>
      </div>

      {/* Nav links */}
      <nav className="flex flex-wrap gap-x-8 gap-y-3">
        {navLinks.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-white/40 text-sm font-display font-medium hover:text-cyan-400 transition-colors duration-200"
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Social icons */}
      <div className="flex gap-3">
        {socialLinks.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="w-9 h-9 glass-card flex items-center justify-center text-white/40 text-xs font-mono font-bold hover:text-cyan-400 hover:border-cyan-400/30 transition-all duration-200"
          >
            {label}
          </a>
        ))}
      </div>
    </div>

    {/* Divider */}
    <div className="border-t border-white/05 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-white/20 text-xs font-mono tracking-widest">
        © {new Date().getFullYear()} KUSHEL DIGI SOLUTIONS. ALL RIGHTS RESERVED.
      </p>
      <div className="flex gap-6">
        {['Privacy Policy', 'Terms of Service'].map(link => (
          <a key={link} href="#" className="text-white/20 text-xs font-mono hover:text-white/50 transition-colors">
            {link}
          </a>
        ))}
      </div>
    </div>
  </div>

  {/* Design credit */}
  <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/20 text-xs font-mono select-none pointer-events-none">
    Design by Nilofer
  </p>

  {/* Background large wordmark */}
  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 font-display font-extrabold text-[180px] leading-none text-white/[0.015] pointer-events-none select-none whitespace-nowrap">
    Kushel Digi
  </div>
</footer>


  )
}

export default Footer