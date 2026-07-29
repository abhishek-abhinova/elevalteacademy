import { motion } from 'framer-motion'
import { whyChoose } from '../data/data'
import { CheckCircle2, Trophy, Sparkles, ShieldCheck } from 'lucide-react'

export default function WhyChoose() {
  return (
    <section className="py-20 sm:py-24 bg-white relative overflow-hidden">
      {/* Soft Ambient Background Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/60 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-50/60 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              The ElevAIte Advantage
            </div>
            
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mb-5 leading-tight tracking-tight">
              Why Engineers & Tech Leads Choose <span className="gradient-text-blue">ElevAIte</span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg mb-8 font-sans leading-relaxed">
              We go beyond standard video tutorials. Our executive framework pairs working professionals directly with principal architects to master enterprise-grade tech.
            </p>

            {/* Checklist */}
            <div className="space-y-3.5 mb-8">
              {[
                'Curriculum co-designed with Amazon & Microsoft Tech Leads',
                'Flexible weekend live sessions + 24/7 LMS recorded backups',
                '1-on-1 technical mentorship & architectural code reviews',
                'Production-level hands-on labs & enterprise capstones',
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -16 }} 
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} 
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                    <CheckCircle2 size={15} />
                  </div>
                  <span className="text-slate-700 font-sans text-sm sm:text-base font-medium">{item}</span>
                </motion.div>
              ))}
            </div>

            {/* Award Card Banner */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&q=80"
                alt="Learning environment"
                className="w-full h-52 sm:h-60 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex items-end p-5">
                <div className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 flex items-center gap-4 text-white">
                  <div className="w-11 h-11 bg-amber-400/20 border border-amber-300/40 rounded-xl flex items-center justify-center text-amber-300 flex-shrink-0">
                    <Trophy size={22} strokeWidth={2} />
                  </div>
                  <div>
                    <div className="font-bold font-display text-sm sm:text-base">Award-Winning EdTech Platform</div>
                    <div className="text-white/80 text-xs font-sans">Recognized for Excellence in AI Upskilling</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (Feature Tiles Grid) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {whyChoose.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} 
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 cursor-default"
              >
                <div className={`icon-tile icon-tile--${item.accent} w-11 h-11 mb-3.5 group-hover:scale-105 transition-transform`}>
                  <item.Icon size={20} strokeWidth={1.9} />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base mb-1.5 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans font-normal">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
