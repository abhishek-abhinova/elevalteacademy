import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Sparkles, MessageSquare, ChevronRight, Cpu, Cloud, Zap,
} from 'lucide-react'
import gsap from 'gsap'
import { companySnapshot } from '../data/data'

function AnimatedCounter({ value }) {
  const [displayValue, setDisplayValue] = useState('0')

  useEffect(() => {
    const match = value.match(/^([^\d]*)([\d,.]+)(.*)$/)
    if (!match) {
      setDisplayValue(value)
      return
    }

    const prefix = match[1]
    const target = parseFloat(match[2].replace(/,/g, ''))
    const suffix = match[3]

    let startTime = null
    const duration = 1800 // 1.8 seconds smooth count up animation

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(easeProgress * target)

      setDisplayValue(`${prefix}${current.toLocaleString()}${suffix}`)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setDisplayValue(value)
      }
    }

    const animFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animFrame)
  }, [value])

  return <span>{displayValue}</span>
}

const stats = [
  { value: companySnapshot.yearsExpertise, label: 'Years of Expertise' },
  { value: companySnapshot.learnersTrained, label: 'Learners Trained' },
  { value: companySnapshot.corporateClients, label: 'Corporate Clients' },
  { value: companySnapshot.expertInstructors, label: 'Expert Instructors' },
]

const BANNER_SLIDES = [
  {
    id: 0,
    image: '/hero_banner_1.jpg',
    badge: 'AI & LLM Architecture',
    titleLine1: 'Transform Your Talent',
    titleLine2: 'For The Enterprise.',
    subtitle: 'Production-grade upskilling, reskilling, and emerging technology training designed for working engineers, tech leads, and corporate professionals.',
    tagline: '200+ Enterprise Programs • 24x7 Cloud Sandbox Labs',
    icon: Cpu,
  },
  {
    id: 1,
    image: '/hero_banner_2.jpg',
    badge: 'Cloud & Multi-Cloud Architecture',
    titleLine1: 'Accelerate Enterprise',
    titleLine2: 'Cloud Velocity.',
    subtitle: 'Master AWS, Azure & DevOps multi-cloud architectures with hands-on 24/7 cloud labs and live SME mentorship built around full-time schedules.',
    tagline: 'Multi-Cloud Environments • MNC Practitioner Mentors',
    icon: Cloud,
  },
  {
    id: 2,
    image: '/hero_banner_3.jpg',
    badge: 'Generative AI Innovation',
    titleLine1: 'Elevate Technical Leadership',
    titleLine2: '& Career Growth.',
    subtitle: 'Future-proof your career with executive masterclasses in Generative AI, Data Science, and Cyber Security tailored for corporate employees.',
    tagline: '1-on-1 Mentorship • Executive Certifications',
    icon: Zap,
  },
]

export default function Hero() {
  const heroRef = useRef(null)
  const [currentSlide, setCurrentSlide] = useState(0)

  // 7-second auto rotating slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % BANNER_SLIDES.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-word',
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', delay: 0.1 }
      )
      gsap.fromTo('.hero-sub',
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.4 }
      )
      gsap.fromTo('.hero-cta',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', delay: 0.6 }
      )
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const activeSlide = BANNER_SLIDES[currentSlide]
  const IconComponent = activeSlide.icon

  return (
    <section 
      ref={heroRef} 
      className="bg-slate-950 w-full min-h-screen pt-28 pb-16 sm:pt-36 sm:pb-24 lg:py-0 lg:h-screen lg:min-h-[740px] flex items-center justify-center relative overflow-hidden select-none"
    >
      
      {/* ── FULL-SCREEN AUTO-ROTATING BACKGROUND BANNER IMAGE ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.titleLine1}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.85, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Soft Contrast Gradient Overlay so images are vibrant and text is crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/55 to-slate-950/95 z-1" />
        <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[1px] z-1" />
      </div>

      {/* Cyber Grid Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-1"
        style={{
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.8) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center flex flex-col items-center justify-center">
        
        {/* Top Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/85 border border-cyan-400/50 backdrop-blur-xl shadow-xl mb-6"
        >
          <IconComponent className="w-4 h-4 text-cyan-400 animate-pulse flex-shrink-0" />
          <span className="text-cyan-300 text-xs sm:text-sm font-semibold tracking-wider uppercase font-display">
            {activeSlide.badge}
          </span>
        </motion.div>

        {/* Main Dynamic Heading */}
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.1] mb-6 max-w-4xl drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
          <span className="hero-word block">{activeSlide.titleLine1}</span>
          <span className="hero-word gradient-text-blue block">{activeSlide.titleLine2}</span>
        </h1>

        {/* Subtitle Paragraph */}
        <p className="hero-sub text-slate-200 text-base sm:text-lg lg:text-xl leading-relaxed font-sans mb-9 max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          {activeSlide.subtitle}
        </p>

        {/* Action Buttons */}
        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 w-full sm:w-auto">
          <Link to="/courses" className="w-full sm:w-auto">
            <button className="btn-primary w-full sm:w-auto px-9 py-4 text-sm sm:text-base font-bold font-display shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer">
              <span>Explore Programs</span>
              <ArrowRight size={18} />
            </button>
          </Link>

          <a
            href="https://wa.me/917349066514"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-sm sm:text-base font-bold font-display transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageSquare size={18} className="text-emerald-400" />
            <span>Talk to Advisor</span>
          </a>
        </div>

        {/* Bottom Stats Counter Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-12 pt-8 border-t border-slate-800/80 w-full max-w-3xl">
          {stats.map((s, idx) => (
            <div key={idx} className="text-center">
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                <AnimatedCounter value={s.value} />
              </div>
              <div className="text-slate-400 text-xs font-sans mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Ultra-Clean Slide Progress Indicator Pill */}
        <div className="mt-8 inline-flex items-center gap-4 px-5 py-2 rounded-full bg-slate-900/80 border border-slate-800/90 backdrop-blur-md">
          <span className="text-xs font-mono font-bold text-slate-400">
            0{currentSlide + 1} / 03
          </span>

          <div className="flex items-center gap-2">
            {BANNER_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentSlide === idx
                    ? 'w-8 bg-cyan-400 shadow-sm shadow-cyan-400/50'
                    : 'w-2 bg-slate-700 hover:bg-slate-500'
                }`}
                title={slide.badge}
              />
            ))}
          </div>

          <span className="text-[11px] font-sans text-slate-400 hidden sm:inline-block border-l border-slate-800 pl-3">
            {activeSlide.tagline}
          </span>
        </div>

      </div>
    </section>
  )
}
