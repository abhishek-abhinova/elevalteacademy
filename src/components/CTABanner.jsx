import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'

export default function CTABanner() {
  return (
    <section className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#0B1F3A 0%,#0d2847 40%,#09121F 100%)' }}
    >
      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle,#2563EB,transparent 70%)', animation: 'pulse-glow 5s ease-in-out infinite' }} />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle,#06B6D4,transparent 70%)', animation: 'pulse-glow 5s ease-in-out infinite 2.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle,#F59E0B,transparent 70%)' }} />

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Floating badges */}
      {[
        { icon: '🎓', text: '5000+ Trained', pos: 'top-8 left-8 sm:left-16', delay: 0 },
        { icon: '🏆', text: 'Award Winning', pos: 'top-8 right-8 sm:right-16', delay: 0.4 },
        { icon: '💼', text: '50+ Partners', pos: 'bottom-8 left-8 sm:left-16', delay: 0.8 },
        { icon: '⭐', text: '4.9/5 Rating', pos: 'bottom-8 right-8 sm:right-16', delay: 1.2 },
      ].map((b, i) => (
        <motion.div key={i}
          className={`absolute ${b.pos} hidden sm:flex items-center gap-2 glass rounded-full px-3 py-2`}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: b.delay }}
          style={{ animation: `float ${4 + i}s ease-in-out infinite` }}
        >
          <span className="text-base">{b.icon}</span>
          <span className="text-white/80 text-xs font-semibold font-[Poppins]">{b.text}</span>
        </motion.div>
      ))}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <span className="text-cyan-300 text-xs sm:text-sm font-medium font-[Inter]">Limited Seats Available</span>
          </span>

          <h2 className="font-[Poppins] font-extrabold text-white mb-5 leading-tight"
            style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}
          >
            Ready to{' '}
            <span className="gradient-text">Transform</span>
            <br />Your Career?
          </h2>

          <p className="text-white/65 text-base sm:text-xl font-[Inter] mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of professionals who chose ElevAIte Academy to upskill, reskill, and land their dream roles at top companies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 12px 40px rgba(37,99,235,0.6)' }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary flex items-center gap-2 px-8 sm:px-10 py-4 text-base"
              >
                <Phone size={17} />
                <span>Book Free Counseling</span>
              </motion.button>
            </Link>
            <Link to="/courses">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline flex items-center gap-2 px-8 sm:px-10 py-4 text-base"
              >
                <span>Explore Courses</span>
                <ArrowRight size={17} />
              </motion.button>
            </Link>
          </div>

          <p className="text-white/35 text-sm font-[Inter] mt-6">
            No commitment required · Free 30-min counseling session
          </p>
        </motion.div>
      </div>
    </section>
  )
}
