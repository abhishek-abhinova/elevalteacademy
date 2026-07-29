import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Sparkles, Cpu, CheckCircle2 } from 'lucide-react'

export default function Loader() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)
  const [isOpening, setIsOpening] = useState(false)

  useEffect(() => {
    // Smooth progress increment
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        const diff = Math.floor(Math.random() * 8) + 4
        return Math.min(100, prev + diff)
      })
    }, 55)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress === 100) {
      // Trigger opening curtain split reveal
      const openTimer = setTimeout(() => {
        setIsOpening(true)
      }, 200)

      // Hide loader component completely after reveal finishes
      const hideTimer = setTimeout(() => {
        setVisible(false)
      }, 950)

      return () => {
        clearTimeout(openTimer)
        clearTimeout(hideTimer)
      }
    }
  }, [progress])

  const getStatusText = () => {
    if (progress < 30) return 'Connecting AI Engine...'
    if (progress < 60) return 'Loading Masterclasses & Labs...'
    if (progress < 88) return 'Preparing Personalized Dashboard...'
    return 'Welcome to ElevAIte Academy'
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-[99999] overflow-hidden select-none pointer-events-none">
      {/* TOP CURTAIN PANEL */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[50.5%] bg-slate-50/98 backdrop-blur-3xl z-10 border-b border-slate-200/80 flex items-end justify-center pointer-events-auto shadow-sm"
        initial={{ y: 0 }}
        animate={{ y: isOpening ? '-100%' : '0%' }}
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Soft Ambient Radial Light Glow Top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.08)_0%,rgba(6,182,212,0.04)_50%,transparent_80%)] blur-3xl pointer-events-none" />
      </motion.div>

      {/* BOTTOM CURTAIN PANEL */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[50.5%] bg-slate-50/98 backdrop-blur-3xl z-10 border-t border-slate-200/80 flex items-start justify-center pointer-events-auto shadow-sm"
        initial={{ y: 0 }}
        animate={{ y: isOpening ? '100%' : '0%' }}
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Soft Ambient Radial Light Glow Bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.08)_0%,rgba(79,70,229,0.04)_50%,transparent_80%)] blur-3xl pointer-events-none" />
      </motion.div>

      {/* CENTER CONTENT OVERLAY */}
      <motion.div
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pointer-events-auto"
        animate={{
          opacity: isOpening ? 0 : 1,
          scale: isOpening ? 0.92 : 1,
          y: isOpening ? -10 : 0
        }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Professional White Glass Card */}
        <div className="relative max-w-md w-full bg-white/95 border border-slate-200/90 rounded-3xl p-8 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.12)] backdrop-blur-2xl flex flex-col items-center">
          
          {/* Top Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
            <span className="text-[11px] font-semibold tracking-wider uppercase text-blue-900 font-display">
              ElevAIte Academy — AI EdTech
            </span>
          </motion.div>

          {/* Logo Frame with Soft Orbital Pulse */}
          <div className="relative flex items-center justify-center mb-6 w-36 h-36">
            {/* Soft Halo */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500/20 via-cyan-400/20 to-indigo-500/20 blur-xl animate-pulse" />
            
            {/* Rotating SVG Ring */}
            <svg className="absolute inset-0 w-full h-full animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="url(#white-loader-gradient)"
                strokeWidth="1.5"
                strokeDasharray="8 12"
              />
              <defs>
                <linearGradient id="white-loader-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="50%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#4F46E5" />
                </linearGradient>
              </defs>
            </svg>

            {/* Inner White Card Logo Container */}
            <div className="relative z-10 w-28 h-28 rounded-2xl bg-white border border-slate-100 p-4 shadow-[0_12px_32px_rgba(37,99,235,0.15)] flex items-center justify-center">
              <img
                src="/logoacademy.png"
                alt="ElevAIte Academy"
                className="w-full h-full object-contain filter drop-shadow-xs"
              />
            </div>
          </div>

          {/* Headline & Subtitle */}
          <h2 className="text-xl font-bold font-display text-slate-900 tracking-tight text-center mb-1">
            ElevAIte Your Career
          </h2>
          <p className="text-xs text-slate-500 text-center mb-6 font-sans">
            India's Premier AI-Focused EdTech Platform
          </p>

          {/* Progress Indicator */}
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-blue-600 animate-spin-slow" />
                {getStatusText()}
              </span>
              <span className="font-mono font-bold text-blue-600">
                {progress}%
              </span>
            </div>

            {/* Clean Progress Track */}
            <div className="relative h-2 w-full rounded-full bg-slate-100 border border-slate-200/80 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 relative"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.08 }}
              >
                {/* Light Shimmer Highlight */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[shimmer_1.5s_infinite]" />
              </motion.div>
            </div>
          </div>

          {/* Badges Footer */}
          <div className="mt-6 pt-4 border-t border-slate-100 w-full flex items-center justify-center gap-5 text-[11px] font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Expert Mentors
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" /> Weekend Batches
            </span>
          </div>

        </div>
      </motion.div>
    </div>
  )
}
