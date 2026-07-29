import { motion } from 'framer-motion'
import { deliveryWorkflow } from '../data/data'
import { Sparkles } from 'lucide-react'

export default function DeliveryWorkflow() {
  return (
    <section className="py-16 sm:py-24 bg-slate-50/60 border-b border-slate-200/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ── 8-Step Delivery Workflow Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            How We Work • Enterprise Skilling Architecture
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight mb-3">
            8-Step Governed <span className="gradient-text-blue">Delivery Workflow</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-sans">
            An eight-step process that takes a program from first conversation to fully governed corporate delivery.
          </p>
        </motion.div>

        {/* ── 8-Step Delivery Workflow Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {deliveryWorkflow.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold font-display">
                    <item.Icon size={20} />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-display font-bold text-slate-900 text-base mb-1.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans font-normal">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
