import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, Sparkles, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Briefcase } from 'lucide-react'
import { usePublishedTestimonials } from '../lib/useStore'
import { partners } from '../data/data'



function PartnerLogo({ partner }) {
  const [imgError, setImgError] = useState(false)
  return (
    <div className="flex-shrink-0 group">
      <div className="h-16 px-6 sm:px-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-500/40 flex items-center justify-center transition-all duration-300">
        {!imgError ? (
          <img src={partner.logo} alt={partner.name} onError={() => setImgError(true)} className="h-8 w-auto max-w-[130px] object-contain grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"/>
        ) : <span className="font-semibold text-slate-700">{partner.name}</span>}
      </div>
    </div>
  )
}

export default function Testimonials() {
  const testimonials = usePublishedTestimonials()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [direction, setDirection] = useState(1)

  const DURATION_MS = 5000 // 5 seconds auto-advance

  useEffect(() => {
    if (!testimonials || testimonials.length === 0) return
    if (currentIndex >= testimonials.length) setCurrentIndex(0)
    if (isPaused) return

    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, DURATION_MS)

    return () => clearInterval(timer)
  }, [isPaused, testimonials.length, currentIndex])

  if (!testimonials || testimonials.length === 0) return null

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const handlePrev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[currentIndex] || testimonials[0]
  const doubledPartners = [...partners, ...partners, ...partners]

  return (
    <section className="py-20 sm:py-24 bg-slate-50/60 border-b border-slate-200/60 overflow-hidden relative select-none">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.06)_0%,rgba(6,182,212,0.03)_50%,transparent_80%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3 font-display">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
            Verified Executive Reviews
          </div>
          
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight mb-3 leading-tight">
            Client Success <span className="gradient-text-blue">Stories</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-sans max-w-xl mx-auto">
            Read how engineers, architects, and technical leaders elevated their expertise while working full-time.
          </p>
        </motion.div>

        {/* ── Fixed Dimension Card Container ── */}
        <div 
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative bg-white rounded-3xl sm:rounded-[32px] border border-slate-200/90 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)] overflow-hidden w-full h-[360px] sm:h-[320px] flex flex-col justify-between p-6 sm:p-8">
            
            {/* Top Progress Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100 overflow-hidden">
              <motion.div
                key={currentIndex}
                initial={{ width: '0%' }}
                animate={{ width: isPaused ? '0%' : '100%' }}
                transition={{ duration: DURATION_MS / 1000, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-amber-400"
              />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: direction > 0 ? 15 : -15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: direction > 0 ? -15 : 15 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="flex flex-col justify-between h-full w-full"
              >
                {/* Fixed Top Meta Bar */}
                <div className="flex items-center justify-between gap-3 mb-4 flex-shrink-0">
                  <div className="flex items-center gap-2.5">
                    <div className="flex gap-1 bg-amber-50 border border-amber-200/60 px-2.5 py-1 rounded-full">
                      {[...Array(current.rating)].map((_, j) => (
                        <Star key={j} size={13} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full font-display">
                      <ShieldCheck size={13} className="text-emerald-600" /> Working Professional
                    </span>
                  </div>

                  <span className="bg-blue-50 text-blue-700 border border-blue-200/60 text-xs font-bold px-3 py-1 rounded-full font-display flex items-center gap-1.5 flex-shrink-0">
                    <Briefcase size={12} className="text-blue-500" />
                    {current.course}
                  </span>
                </div>

                {/* Fixed Height Quote Area */}
                <div className="relative my-auto flex-1 flex items-center">
                  <Quote size={40} className="absolute -top-2 -left-2 text-slate-100 -z-10 pointer-events-none select-none" />
                  <p className="text-slate-800 text-sm sm:text-base lg:text-lg font-serif font-normal leading-relaxed italic line-clamp-4">
                    "{current.text}"
                  </p>
                </div>

                {/* Fixed Bottom Profile Bar */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 flex-shrink-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={current.image}
                      alt={current.name}
                      className="w-11 h-11 rounded-2xl object-cover ring-2 ring-blue-100 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-slate-900 text-sm truncate">
                        {current.name}
                      </h3>
                      <p className="text-slate-500 text-xs font-sans truncate font-medium flex items-center gap-1">
                        <CheckCircle2 size={12} className="text-blue-500 flex-shrink-0" />
                        {current.role}
                      </p>
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-slate-400 font-semibold bg-slate-100 px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0">
                    Review {currentIndex + 1} of {testimonials.length}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Fixed Navigation Bar Below Card */}
          <div className="flex items-center justify-between mt-5 px-2">
            <button
              onClick={handlePrev}
              aria-label="Previous Review"
              className="w-10 h-10 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-500/40 text-slate-700 hover:text-blue-600 shadow-2xs hover:shadow-md flex items-center justify-center transition-all active:scale-95 cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 1 : -1)
                    setCurrentIndex(idx)
                  }}
                  aria-label={`Go to review ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? 'w-7 bg-blue-600 shadow-sm shadow-blue-500/30'
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next Review"
              className="w-10 h-10 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-500/40 text-slate-700 hover:text-blue-600 shadow-2xs hover:shadow-md flex items-center justify-center transition-all active:scale-95 cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>

        </div>

      </div>

      <div className="mt-20">
        
        <div className="relative overflow-hidden py-4">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-20 pointer-events-none"/>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-20 pointer-events-none"/>
          <motion.div className="flex items-center gap-6" animate={{x:['0%','-50%']}} transition={{duration:28,repeat:Infinity,ease:'linear'}} style={{width:'max-content'}}>
            {doubledPartners.map((partner,index)=><PartnerLogo key={index} partner={partner} />)}
          </motion.div>
        </div>
      </div>

    </section>
  )
}
