import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { FaReact, FaPhp, FaJsSquare } from "react-icons/fa"
import { SiNextdotjs } from "react-icons/si"

const techStack = [
  { icon: <FaReact />, color: "#38BDF8" },
  { icon: <SiNextdotjs />, color: "#38BDF8" },
  { icon: <FaJsSquare />, color: "#38BDF8" },
  { icon: <FaPhp />, color: "#818CF8" },
]

const TechSlider = () => {
  const sliderRef = useRef(null)

  useEffect(() => {
    const el = sliderRef.current

    const totalWidth = el.scrollWidth / 2

    gsap.to(el, {
      x: -totalWidth,
      duration: 25,
      ease: "none",
      repeat: -1,
    })
  }, [])

  const handleEnter = (e, color) => {
    gsap.to(e.currentTarget, {
      backgroundColor: "#0f172a",
      boxShadow: `0 0 30px ${color}70`,
      scale: 1.1,
      duration: 0.3,
    })
  }

  const handleLeave = (e) => {
    gsap.to(e.currentTarget, {
      backgroundColor: "rgba(255,255,255,0.05)",
      boxShadow: "none",
      scale: 1,
      duration: 0.3,
    })
  }

  return (
    <section className="relative py-16 bg-[#0b1120] overflow-hidden">
  <div className="text-center mb-6">
    <h2 className="text-2xl font-bold text-white">Platforms We Work</h2>
  </div>
      {/* Track Line */}
      <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 opacity-30" />

      <div className="overflow-hidden">
        <div
          ref={sliderRef}
          className="flex gap-12 w-max"
        >
          {/* Repeat MANY TIMES for true seamless loop */}
          {[...techStack, ...techStack, ...techStack, ...techStack].map((tech, index) => (
            <div
              key={index}
              onMouseEnter={(e) => handleEnter(e, tech.color)}
              onMouseLeave={handleLeave}
              className="w-20 h-20 flex items-center justify-center rounded-xl border border-white/10 backdrop-blur-md cursor-pointer"
              style={{
                backgroundColor: "rgba(255,255,255,0.05)",
                color: tech.color
              }}
            >
              <div className="text-3xl">
                {tech.icon}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechSlider