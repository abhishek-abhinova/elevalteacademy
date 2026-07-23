import { motion } from 'framer-motion'
import { whyChoose } from '../data/data'
import { CheckCircle } from 'lucide-react'

export default function WhyChoose() {
  return (
    <section className="section-pad bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-cyan-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-blue-50 text-blue-600 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4 font-[Poppins]">
              Why ElevAIte Academy?
            </span>
            <h2 className="font-[Poppins] font-extrabold h-section text-[#0B1F3A] mb-5 leading-tight">
              Everything You Need to <span className="gradient-text-blue">Succeed</span>
            </h2>
            <p className="text-gray-500 text-base sm:text-lg mb-7 font-[Inter] leading-relaxed">
              We don't just teach — we transform careers. Our holistic approach combines world-class content, expert mentorship, and dedicated placement support.
            </p>

            <div className="space-y-3 mb-8">
              {[
                'Co-designed curriculum with top MNCs',
                'Live sessions + recorded backups',
                '1-on-1 mentorship from industry experts',
                'Dedicated placement cell with 50+ partners',
              ].map((item, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle size={18} className="text-cyan-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-[Inter] text-sm sm:text-base">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80"
                alt="Learning environment"
                className="w-full h-52 sm:h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/70 to-transparent flex items-end p-4 sm:p-6">
                <div className="glass rounded-xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-xl flex items-center justify-center text-xl sm:text-2xl flex-shrink-0">🏆</div>
                  <div>
                    <div className="text-white font-bold font-[Poppins] text-sm sm:text-base">Award-Winning Platform</div>
                    <div className="text-white/70 text-xs sm:text-sm">Best EdTech 2024 — India</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Cards Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {whyChoose.map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(37,99,235,0.12)' }}
                className="bg-white rounded-2xl p-4 sm:p-5 shadow-md border border-gray-100 cursor-default"
              >
                <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{item.icon}</div>
                <h3 className="font-[Poppins] font-bold text-[#0B1F3A] text-xs sm:text-sm mb-1">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed font-[Inter] hidden sm:block">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
