import { motion } from 'framer-motion'
import { ExternalLink, Award } from 'lucide-react'
import { trainers } from '../data/data'

export default function Trainers() {
  return (
    <section className="section-pad bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block bg-purple-50 text-purple-600 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4 font-[Poppins]">
            Expert Faculty
          </span>
          <h2 className="font-[Poppins] font-extrabold h-section text-[#0B1F3A] mb-4">
            Learn from the <span className="gradient-text-blue">Best</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto font-[Inter] px-2">
            Our instructors are active industry practitioners from top global companies — not just academics.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {trainers.map((trainer, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative overflow-hidden h-44 sm:h-56">
                <img src={trainer.image} alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-transparent to-transparent" />
                <div className="absolute top-3 right-3">
                  <span className="bg-white/90 backdrop-blur-sm text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full font-[Poppins]">
                    {trainer.company}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-white font-bold font-[Poppins] text-sm sm:text-base leading-tight">{trainer.name}</div>
                  <div className="text-white/80 text-xs sm:text-sm">{trainer.role}</div>
                </div>
              </div>

              <div className="p-3 sm:p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gray-500 font-[Inter] flex items-center gap-1">
                    <Award size={12} className="text-orange-400 flex-shrink-0" />
                    {trainer.exp}
                  </span>
                  <motion.button whileHover={{ scale: 1.1 }}
                    className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                  >
                    <ExternalLink size={12} className="text-white" />
                  </motion.button>
                </div>
                <div className="flex flex-wrap gap-1">
                  {trainer.certs.map((cert) => (
                    <span key={cert} className="text-xs bg-blue-50 text-blue-600 px-1.5 sm:px-2 py-0.5 rounded-full font-medium">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
