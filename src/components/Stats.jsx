import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import CountUp from 'react-countup'

const metrics = [
  { end: 5000, suffix: '+', label: 'Professionals Trained', icon: '👨‍🎓', color: 'from-blue-500 to-cyan-500' },
  { end: 100,  suffix: '+', label: 'Industry Courses',      icon: '📚',   color: 'from-purple-500 to-blue-500' },
  { end: 95,   suffix: '%', label: 'Learner Satisfaction',  icon: '⭐',   color: 'from-cyan-500 to-teal-500' },
  { end: 50,   suffix: '+', label: 'Industry Experts',      icon: '👨‍💼', color: 'from-orange-400 to-pink-500' },
]

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#0B1F3A 0%,#0d2847 50%,#09121F 100%)' }}
    >
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 25% 50%,#2563EB 0%,transparent 50%),radial-gradient(circle at 75% 50%,#06B6D4 0%,transparent 50%)',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="font-[Poppins] font-extrabold h-section text-white mb-3 sm:mb-4">
            Numbers That <span className="gradient-text">Speak</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg font-[Inter] px-4">
            Our impact in numbers — real results, real careers transformed.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((m, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }}
              whileHover={{ y: -6 }}
              className="stat-card"
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center text-xl sm:text-2xl mx-auto mb-3 sm:mb-4`}>
                {m.icon}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold font-[Poppins] text-white mb-1 sm:mb-2">
                {inView
                  ? <CountUp end={m.end} suffix={m.suffix} duration={2.5} delay={i * 0.15} />
                  : <span>0{m.suffix}</span>
                }
              </div>
              <div className="text-white/60 text-xs sm:text-sm font-[Inter]">{m.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
