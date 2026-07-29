import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Phone, GraduationCap, Star,
  Sparkles, CheckCircle2, Code2, Zap, ShieldCheck, Cpu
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
      
      // Smooth cubic ease-out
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

export default function Hero() {
  const heroRef = useRef(null)
  const [viewMode, setViewMode] = useState('executive') // 'executive' | 'ai'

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

  return (
    <section 
      ref={heroRef} 
      className="bg-gradient-to-b from-slate-950 via-[#0A0F1D] to-[#0F172A] w-full pt-28 pb-16 sm:pt-32 sm:pb-20 lg:py-0 lg:h-screen lg:min-h-[720px] flex items-center justify-center relative overflow-hidden select-none"
    >
      
      {/* ── Multi-Layered Glowing Ambient Orbs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28)_0%,transparent_70%)] blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute bottom-10 right-10 w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.22)_0%,transparent_70%)] blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
      </div>

      {/* Cyber Grid Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.8) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">

          {/* ── Left Column: Official Enterprise Messaging ── */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            {/* Top Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-950/90 via-indigo-950/90 to-cyan-950/90 border border-cyan-500/40 backdrop-blur-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] mb-5 sm:mb-6"
            >
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse flex-shrink-0" />
              <span className="text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase font-display">
                A  Fresh  Look  At  Enterprise  AI  Skilling
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-display font-extrabold text-white text-3xl sm:text-5xl lg:text-6xl leading-[1.14] mb-5 tracking-tight">
              <span className="hero-word block">Transform Your Talent</span>
              <span className="hero-word block bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent mt-1">
                For The Enterprise.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="hero-sub text-slate-300 text-sm sm:text-lg lg:text-xl leading-relaxed mb-7 max-w-2xl mx-auto lg:mx-0 font-sans">
              Enterprise upskilling, reskilling and emerging-technology training designed, delivered and measured for corporates worldwide.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 mb-8 sm:mb-10 justify-center lg:justify-start">
              <Link to="/courses" className="w-full sm:w-auto">
                <motion.button
                  className="hero-cta btn-primary w-full sm:w-auto gap-2.5 text-sm sm:text-base px-8 py-3.5 shadow-[0_0_25px_rgba(37,99,235,0.4)] cursor-pointer font-display justify-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Explore Enterprise Courses</span>
                  <ArrowRight size={20} />
                </motion.button>
              </Link>

              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button
                  className="hero-cta btn-outline w-full sm:w-auto gap-2.5 text-sm sm:text-base px-8 py-3.5 border-slate-700 hover:border-slate-400 cursor-pointer font-display justify-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Phone size={16} className="text-cyan-400" />
                  <span>Request Consultation</span>
                </motion.button>
              </Link>
            </div>

            {/* Live Official Animated Snapshot Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 border-t border-slate-800/80 pt-6">
              {stats.map((s, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.06 }}
                  className="text-center lg:text-left p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md"
                >
                  <div className="text-lg sm:text-xl font-black font-display bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent flex items-center justify-center lg:justify-start">
                    <AnimatedCounter value={s.value} />
                  </div>
                  <div className="text-slate-400 text-xs font-sans mt-0.5 font-medium truncate">{s.label}</div>
                </motion.div>
              ))}
            </div>

          </div>

          {/* ── Right Column: Interactive Executive Showcase Card ── */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            
            {/* Main Interactive Glass Showcase Window */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="relative z-10 rounded-3xl overflow-hidden border border-cyan-500/30 shadow-[0_25px_60px_rgba(0,0,0,0.6)] bg-slate-950/90 backdrop-blur-2xl p-3.5 sm:p-4"
            >
              {/* View Switcher Bar */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-1.5 text-[11px] font-mono text-cyan-400 font-semibold truncate">
                    ElevAIte Enterprise Lab
                  </span>
                </div>

                <div className="flex bg-slate-900 rounded-xl p-1 border border-slate-800 text-[11px] font-sans">
                  <button
                    onClick={() => setViewMode('executive')}
                    className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${viewMode === 'executive' ? 'bg-blue-600 text-white font-bold shadow-xs' : 'text-slate-400 hover:text-white'}`}
                  >
                    Executive Lab
                  </button>
                  <button
                    onClick={() => setViewMode('ai')}
                    className={`px-2.5 py-0.5 rounded-lg transition-all cursor-pointer ${viewMode === 'ai' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-slate-400 hover:text-white'}`}
                  >
                    AI 3D Core
                  </button>
                </div>
              </div>

              {/* Showcase Image Frame */}
              <div className="relative h-[220px] sm:h-[300px] w-full rounded-2xl overflow-hidden bg-slate-950">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={viewMode}
                    src={viewMode === 'executive' ? '/hero_executive.jpg' : '/hero_ai_core.jpg'}
                    alt="ElevAIte Executive AI Lab"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-20">
                  <div className="bg-slate-950/85 backdrop-blur-md text-cyan-300 border border-cyan-500/40 text-[11px] font-bold px-2.5 py-1 rounded-lg font-display flex items-center gap-1.5 shadow-sm">
                    <Cpu size={13} className="text-cyan-400" />
                    200+ Enterprise Programs
                  </div>

                  <div className="bg-emerald-950/85 backdrop-blur-md text-emerald-300 border border-emerald-500/40 text-[11px] font-bold px-2.5 py-1 rounded-lg font-display flex items-center gap-1">
                    <CheckCircle2 size={12} className="text-emerald-400" />
                    24x7 Cloud Labs
                  </div>
                </div>

                {/* Bottom Info Overlay */}
                <div className="absolute bottom-3 left-3 right-3 p-3 sm:p-3.5 rounded-xl bg-slate-950/90 border border-slate-800/90 backdrop-blur-xl z-20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold font-display text-white flex items-center gap-1.5 truncate">
                      <Zap size={14} className="text-amber-400 flex-shrink-0" />
                      Global Corporate Skilling Partner
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300 font-sans pt-1 border-t border-slate-800/80">
                    <div className="flex items-center gap-1.5 truncate">
                      <Code2 size={12} className="text-blue-400 flex-shrink-0" />
                      <span className="truncate">AI & Custom Curricula</span>
                    </div>
                    <div className="flex items-center gap-1.5 truncate">
                      <ShieldCheck size={12} className="text-emerald-400 flex-shrink-0" />
                      <span className="truncate">Governance & LMS</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Trust Badges Bar */}
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                <div className="bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300 flex-shrink-0">
                    <GraduationCap size={14} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-white font-bold text-xs font-display truncate">
                      <AnimatedCounter value="800+" /> Clients
                    </div>
                    <div className="text-slate-400 text-[10px] truncate">Corporates Worldwide</div>
                  </div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 flex-shrink-0">
                    <Star size={14} fill="#F59E0B" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-white font-bold text-xs font-display truncate">
                      <AnimatedCounter value="90%" /> Completion
                    </div>
                    <div className="text-slate-400 text-[10px] truncate">Across All Cohorts</div>
                  </div>
                </div>
              </div>

            </motion.div>

          </div>

        </div>
      </div>
    </section>
  )
}
