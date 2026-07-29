import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { categories } from '../data/data'

export default function Categories() {
  return (
    <section className="py-20 sm:py-24 bg-slate-50/60 border-b border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
            Explore Specializations
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-3">
            Accelerate in <span className="gradient-text-blue">In-Demand Domains</span>
          </h2>
          <p className="text-slate-600 text-base font-sans">
            Choose your learning track and build specialized expertise targeted by Fortune 500 recruiters.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -4 }}
              className="group cursor-pointer"
            >
              <Link to="/courses">
                <div className="relative bg-white rounded-2xl p-5 h-full border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 flex flex-col items-start text-left gap-3.5 overflow-hidden">
                  
                  {/* Arrow Icon */}
                  <ArrowUpRight
                    size={16}
                    className="absolute top-4 right-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                  />

                  {/* Icon Tile */}
                  <div className={`icon-tile icon-tile--${cat.accent} w-11 h-11 group-hover:scale-105 transition-transform`}>
                    <cat.Icon size={20} strokeWidth={1.9} />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm leading-tight mb-1 group-hover:text-blue-600 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-slate-400 text-xs font-sans font-medium">{cat.count} Active Courses</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
