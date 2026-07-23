import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import gsap from 'gsap'

const stats = [
  { value: '5000+', label: 'Learners' },
  { value: '100+', label: 'Courses' },
  { value: '95%', label: 'Success Rate' },
  { value: '50+', label: 'Partners' },
]

const floatingCards = [
  { icon: '🎓', text: 'Certificate Earned', sub: 'AI & ML Program', color: 'from-blue-500 to-cyan-500', delay: 0 },
  { icon: '💼', text: 'Job Placement', sub: 'Microsoft • ₹18 LPA', color: 'from-orange-400 to-pink-500', delay: 0.5 },
  { icon: '⭐', text: '4.9/5 Rating', sub: '2,400+ Reviews', color: 'from-purple-500 to-blue-500', delay: 1 },
]

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-word',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.3 }
      )
      gsap.fromTo('.hero-sub',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', delay: 0.9 }
      )
      gsap.fromTo('.hero-cta',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power2.out', delay: 1.2 }
      )
    }, heroRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const handleMouse = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      gsap.to('.parallax-layer', { x: x * 0.5, y: y * 0.5, duration: 1, ease: 'power1.out' })
      gsap.to('.parallax-deep', { x: x * 1.2, y: y * 1.2, duration: 1.2, ease: 'power1.out' })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return (
    <section ref={heroRef} className="hero-bg min-h-screen flex items-center relative overflow-hidden pt-20">
      {/* Particles */}
      {[...Array(16)].map((_, i) => (
        <div key={i} className="particle" style={{
          width: (i % 3 + 2) + 'px', height: (i % 3 + 2) + 'px',
          background: i % 3 === 0 ? '#2563EB' : i % 3 === 1 ? '#06B6D4' : '#F59E0B',
          opacity: 0.15 + (i % 4) * 0.08,
          left: (i * 6.25) % 100 + '%', top: (i * 7) % 100 + '%',
          animationDelay: (i * 0.35) + 's', animationDuration: (4 + i % 4) + 's',
        }} />
      ))}

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'linear-gradient(rgba(37,99,235,1) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,1) 1px,transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 sm:py-16 lg:py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">

          {/* ── Left ── */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 sm:mb-8"
            >
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse flex-shrink-0" />
              <span className="text-cyan-300 text-xs sm:text-sm font-medium">India's Premier AI-Focused EdTech Platform</span>
            </motion.div>

            <h1 className="font-[Poppins] font-extrabold text-white leading-tight mb-5 sm:mb-6 overflow-hidden">
              {['Upskill.', 'Reskill.'].map((word, i) => (
                <span key={i} className="hero-word inline-block mr-3 h-hero">{word}</span>
              ))}
              <br />
              <span className="hero-word inline-block h-hero"><span className="gradient-text">ElevAIte</span></span>
              <span className="hero-word inline-block ml-3 h-hero">Your Career.</span>
            </h1>

            <p className="hero-sub text-white/70 text-base sm:text-lg lg:text-xl leading-relaxed mb-8 sm:mb-10 max-w-xl mx-auto lg:mx-0 font-[Inter]">
              Empowering professionals with industry-focused learning programs, expert mentorship, and career-driven education that delivers real results.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10 sm:mb-12 justify-center lg:justify-start">
              <Link to="/courses" className="w-full sm:w-auto">
                <motion.button
                  className="hero-cta btn-primary w-full sm:w-auto gap-2 text-sm sm:text-base px-7 sm:px-8 py-3.5 sm:py-4"
                  whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(37,99,235,0.6)' }} whileTap={{ scale: 0.96 }}
                >
                  <span>Explore Courses</span>
                  <ArrowRight size={17} />
                </motion.button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button
                  className="hero-cta btn-outline w-full sm:w-auto gap-2 text-sm sm:text-base px-7 sm:px-8 py-3.5 sm:py-4"
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                >
                  <Phone size={15} className="flex-shrink-0" />
                  <span>Book Free Counseling</span>
                </motion.button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {stats.map((s, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 + i * 0.1 }}
                  className="text-center bg-white/5 rounded-2xl py-3 px-2"
                >
                  <div className="text-xl sm:text-2xl font-extrabold font-[Poppins] gradient-text-blue">{s.value}</div>
                  <div className="text-white/50 text-xs mt-0.5">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Right (desktop only) ── */}
          <div className="relative hidden lg:block parallax-layer">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="relative z-10"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/50">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80"
                  alt="Students learning"
                  className="w-full h-[440px] xl:h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -top-8 -right-8 w-56 h-56 border-2 border-blue-500/20 rounded-full animate-spin-slow" />
              <div className="absolute -bottom-4 -left-4 w-28 h-28 border border-cyan-500/30 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }} />
            </motion.div>

            {floatingCards.map((card, i) => (
              <motion.div key={i}
                className="parallax-deep absolute glass rounded-2xl p-3.5 flex items-center gap-3 shadow-xl"
                style={{
                  top: i === 0 ? '8%' : i === 1 ? '74%' : '44%',
                  left: i === 0 ? '-18%' : i === 1 ? '4%' : '72%',
                  minWidth: '190px',
                }}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + card.delay }}
              >
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-base flex-shrink-0`}>
                  {card.icon}
                </div>
                <div>
                  <div className="text-white font-semibold text-xs font-[Poppins]">{card.text}</div>
                  <div className="text-white/60 text-xs">{card.sub}</div>
                </div>
              </motion.div>
            ))}

            {['🤖', '☁️', '🔐', '📊'].map((icon, i) => (
              <motion.div key={i}
                className="absolute w-11 h-11 glass rounded-xl flex items-center justify-center text-lg animate-float"
                style={{
                  top: ['-4%', '20%', '84%', '58%'][i],
                  right: ['-7%', '-11%', '-7%', '-14%'][i],
                  animationDelay: `${i * 1.5}s`,
                }}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1.5 + i * 0.2 }}
              >
                {icon}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 60L1440 60L1440 30C1200 60 960 0 720 30C480 60 240 0 0 30L0 60Z" fill="#F8FAFC" />
        </svg>
      </div>
    </section>
  )
}
