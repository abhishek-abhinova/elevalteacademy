import { motion } from 'framer-motion'
import { partners } from '../data/data'
import { Award, Building2, TrendingUp, Users, Sparkles } from 'lucide-react'
import { useState } from 'react'

function PartnerLogo({ partner }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="flex-shrink-0 group">
      <div className="h-16 px-6 sm:px-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-blue-500/40 backdrop-blur-md flex items-center justify-center transition-all duration-300 transform group-hover:-translate-y-1">
        {!imgError ? (
          <img
            src={partner.logo}
            alt={partner.name}
            onError={() => setImgError(true)}
            className="h-7 sm:h-9 w-auto max-w-[130px] object-contain filter grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100 transition-all duration-300"
          />
        ) : (
          <div className="flex items-center gap-2 font-display font-bold text-sm sm:text-base text-slate-800 group-hover:text-blue-600 transition-colors">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: partner.color || '#2563EB' }}
            />
            {partner.name}
          </div>
        )}
      </div>
    </div>
  )
}

export default function TrustedBy() {
  const doubledPartners = [...partners, ...partners, ...partners]

  return (
    <section className="py-16 sm:py-20 bg-slate-50/60 border-b border-slate-200/60 relative overflow-hidden">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            Learners From World-Class Tech Enterprises
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight">
            Trusted by Professionals Working At Top Companies
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 font-sans">
            Engineers, technical leads, and data architects from leading global corporations choose ElevAIte Academy to stay ahead of the technology curve.
          </p>
        </motion.div>

        {/* Marquee Row */}
        <div className="relative overflow-hidden py-2 mb-4">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-slate-50/80 via-slate-50/60 to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-slate-50/80 via-slate-50/60 to-transparent z-20 pointer-events-none" />

          <motion.div
            className="flex gap-4 sm:gap-6 items-center"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            style={{ width: 'max-content' }}
          >
            {doubledPartners.map((partner, i) => (
              <PartnerLogo key={`row1-${i}`} partner={partner} />
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
