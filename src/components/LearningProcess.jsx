import { motion } from 'framer-motion'
import { learningSteps } from '../data/data'

export default function LearningProcess() {
  return (
    <section className="section-pad bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block bg-cyan-50 text-cyan-600 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4 font-[Poppins]">
            How It Works
          </span>
          <h2 className="font-[Poppins] font-extrabold h-section text-[#0B1F3A] mb-4">
            Your <span className="gradient-text-blue">Learning Journey</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto font-[Inter] px-2">
            A structured path from enrollment to career success — every step designed for maximum impact.
          </p>
        </motion.div>

        {/* Mobile: vertical list | Desktop: horizontal row */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="hidden lg:block absolute top-8 left-[8.33%] right-[8.33%] h-0.5 bg-gradient-to-r from-blue-200 via-cyan-300 to-blue-200 z-0" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6 relative z-10">
            {learningSteps.map((step, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <motion.div whileHover={{ scale: 1.1, rotate: 4 }}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white shadow-lg border-2 border-blue-100 flex items-center justify-center text-xl sm:text-2xl mb-3 sm:mb-4 relative"
                >
                  {step.icon}
                  <div className="absolute -top-2 -right-2 w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold font-[Poppins]">
                    {i + 1}
                  </div>
                </motion.div>
                <h3 className="font-[Poppins] font-bold text-[#0B1F3A] text-xs sm:text-sm mb-1.5">{step.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed font-[Inter] hidden sm:block">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
