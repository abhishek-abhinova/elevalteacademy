import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  Sparkles, CheckCircle2, Trophy, ArrowRight, Globe,
  Zap, Heart
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  companySnapshot, enterpriseDifferentiators, ldChallenges,
  emergingTechDomains, caseStudies
} from '../data/data'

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
    const duration = 1800

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(easeProgress * target)
      setDisplayValue(`${prefix}${current.toLocaleString()}${suffix}`)
      if (progress < 1) requestAnimationFrame(animate)
      else setDisplayValue(value)
    }

    const animFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animFrame)
  }, [value])

  return <span>{displayValue}</span>
}

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us — A Global Corporate Training Partner | ElevAIte Academy</title>
        <meta name="description" content="ElevAIte Academy is a global corporate training partner headquartered in Bangalore, India with 15+ years of expertise, 200K+ learners trained, and 800+ corporate clients worldwide." />
      </Helmet>

      {/* ── 1. Hero Banner ── */}
      <section className="hero-bg pt-32 sm:pt-36 pb-20 sm:pb-24 relative overflow-hidden select-none">
        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/4 -left-20 w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.25)_0%,transparent_70%)] blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.2)_0%,transparent_70%)] blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Text */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 backdrop-blur-xl shadow-[0_0_20px_rgba(6,182,212,0.2)] mb-6">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="text-cyan-300 text-xs sm:text-sm font-semibold tracking-wider uppercase font-display">
                  Company Snapshot • Learn. Elevate. Transform.
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight tracking-tight">
                A Global Corporate{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
                  Training Partner
                </span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed font-sans mb-8 max-w-2xl mx-auto lg:mx-0">
                Headquartered in Bangalore, India — serving 800+ corporate clients worldwide with enterprise upskilling, reskilling, and emerging-technology training.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/courses">
                  <motion.button 
                    whileHover={{ scale: 1.03 }} 
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary w-full sm:w-auto px-8 py-4 text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(37,99,235,0.4)] cursor-pointer"
                  >
                    <span>Explore Enterprise Tracks</span>
                    <ArrowRight size={16} />
                  </motion.button>
                </Link>
                <Link to="/contact">
                  <motion.button 
                    whileHover={{ scale: 1.03 }} 
                    whileTap={{ scale: 0.97 }}
                    className="btn-outline w-full sm:w-auto px-8 py-4 text-sm font-semibold border-slate-600 hover:border-white cursor-pointer"
                  >
                    Request Corporate Proposal
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            {/* Right Column Visual Showcase */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-cyan-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <img 
                  src="/about_hero_ai.jpg" 
                  alt="ElevAIte Global Enterprise Training Hub" 
                  className="w-full h-80 sm:h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-4 flex items-center justify-between text-white">
                  <div>
                    <div className="text-xs font-semibold text-cyan-300 font-display flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-cyan-400" /> Bangalore HQ • Global Reach
                    </div>
                    <div className="text-xs text-slate-400 font-sans mt-0.5">Serving Enterprise Clients Worldwide</div>
                  </div>
                  <div className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-bold font-mono">
                    800+ Corporates
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 2. Official Snapshot Metrics Bar (With Count-Up Animations) ── */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-2xs">
              <div className="text-3xl sm:text-4xl font-black font-display text-blue-600 mb-1">
                <AnimatedCounter value={companySnapshot.yearsExpertise} />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-700 font-display">Years of Expertise</div>
            </div>
            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-2xs">
              <div className="text-3xl sm:text-4xl font-black font-display text-cyan-600 mb-1">
                <AnimatedCounter value={companySnapshot.learnersTrained} />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-700 font-display">Learners Trained</div>
            </div>
            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-2xs">
              <div className="text-3xl sm:text-4xl font-black font-display text-emerald-600 mb-1">
                <AnimatedCounter value={companySnapshot.corporateClients} />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-700 font-display">Corporate Clients</div>
            </div>
            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-2xs">
              <div className="text-3xl sm:text-4xl font-black font-display text-purple-600 mb-1">
                <AnimatedCounter value={companySnapshot.expertInstructors} />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-700 font-display">Expert Instructors</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. What We Bring & Our Culture (Deck Page 2) ── */}
      <section className="py-16 sm:py-24 bg-slate-50/70 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* What We Bring Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-xs uppercase tracking-wider mb-4 font-display">
                <Zap size={14} className="text-blue-600" /> What We Bring
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mb-6">
                Enterprise-Grade Capability & Cloud Infrastructure
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-xs sm:text-sm font-sans font-medium leading-relaxed">
                    <strong>200+ industry-designed certification programs</strong> across Big Data, AI/ML, Cloud, DevOps & Cybersecurity.
                  </p>
                </div>
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-xs sm:text-sm font-sans font-medium leading-relaxed">
                    <strong>AI-powered learning</strong> with customized curriculum and flexible delivery models.
                  </p>
                </div>
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-xs sm:text-sm font-sans font-medium leading-relaxed">
                    <strong>Enterprise-grade LMS and 24x7 cloud labs</strong> for hands-on, real-world practice.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Our Culture Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 text-cyan-700 font-bold text-xs uppercase tracking-wider mb-4 font-display">
                <Heart size={14} className="text-cyan-600" /> Our Culture
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mb-6">
                Guided by Skill, Expertise & Purpose
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-xs sm:text-sm font-sans font-medium leading-relaxed">
                    <strong>We respect skill, knowledge and common sense</strong> — not hierarchy.
                  </p>
                </div>
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-xs sm:text-sm font-sans font-medium leading-relaxed">
                    <strong>Industry expert mentors and SMEs</strong> guide every cohort we train.
                  </p>
                </div>
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-xs sm:text-sm font-sans font-medium leading-relaxed">
                    <strong>A vision to build a more just, prosperous world</strong> through continuous learning.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 4. Why Corporates Choose Us (8 Differentiators - Deck Page 4) ── */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-blue-600 font-display font-bold text-xs uppercase tracking-wider">Our Differentiators</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 mt-1 mb-3">
              Why Corporates Choose Us
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-sans">
              Designed, delivered, and measured to solve recurring enterprise upskilling challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {enterpriseDifferentiators.map((d, i) => (
              <div key={i} className="bg-slate-50/80 rounded-3xl p-6 border border-slate-200/80 shadow-2xs hover:shadow-lg hover:bg-white transition-all">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-4">
                  <d.Icon size={24} />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base mb-2">{d.title}</h3>
                <p className="text-slate-500 text-xs font-sans leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  )
}
