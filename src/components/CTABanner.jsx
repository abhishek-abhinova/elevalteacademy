import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone, Sparkles, CheckCircle } from 'lucide-react'

export default function CTABanner() {
  return (
    <section 
      className="py-24 sm:py-32 relative overflow-hidden text-center select-none"
      style={{ background: 'linear-gradient(135deg, #060B14 0%, #0B1F3A 50%, #030712 100%)' }}
    >
      {/* Background Radial Light Fields */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.25)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.2)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      
      {/* Cyber Grid */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none" 
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)',
          backgroundSize: '56px 56px',
        }} 
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 backdrop-blur-xl shadow-[0_0_20px_rgba(6,182,212,0.2)] mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-cyan-300 text-xs sm:text-sm font-semibold tracking-wider uppercase font-display">
              Upcoming Weekend & Evening Batches
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-display font-black text-white text-3xl sm:text-5xl lg:text-6xl mb-6 leading-tight tracking-tight">
            Ready to <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">ElevAIte</span> Your Expertise?
          </h2>

          {/* Subtitle */}
          <p className="text-slate-300 text-base sm:text-xl font-sans mb-10 max-w-2xl mx-auto leading-relaxed">
            Join 5,000+ engineers, data architects, and tech leaders who elevated their technical competencies with expert mentorship and production labs.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link to="/contact" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2.5 px-9 py-4 text-base shadow-[0_0_35px_rgba(37,99,235,0.5)]"
              >
                <Phone size={18} />
                <span>Request 1-on-1 Consultation</span>
              </motion.button>
            </Link>

            <Link to="/courses" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="btn-outline w-full sm:w-auto flex items-center justify-center gap-2.5 px-9 py-4 text-base border-slate-600 hover:border-white"
              >
                <span>Browse Executive Masterclasses</span>
                <ArrowRight size={18} />
              </motion.button>
            </Link>
          </div>

          {/* Trust Guarantees */}
          <div className="flex items-center justify-center gap-6 text-xs sm:text-sm text-slate-400 font-sans font-medium flex-wrap">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-400" /> Free 1-on-1 Consultation
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-cyan-400" /> 0% Interest EMI Options
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-blue-400" /> 100% Flexible Weekend Schedule
            </span>
          </div>

        </motion.div>
      </div>
    </section>
  )
}
