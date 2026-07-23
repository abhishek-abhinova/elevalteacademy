import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { categories } from '../data/data'

const colors = [
  'from-blue-500 to-cyan-400',
  'from-purple-500 to-blue-500',
  'from-cyan-500 to-teal-400',
  'from-red-500 to-orange-400',
  'from-orange-400 to-pink-500',
  'from-pink-500 to-rose-400',
  'from-green-500 to-teal-400',
  'from-indigo-500 to-purple-500',
  'from-yellow-400 to-orange-500',
  'from-teal-500 to-cyan-400',
  'from-violet-500 to-purple-400',
  'from-blue-600 to-indigo-500',
]

export default function Categories() {
  return (
    <section className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block bg-cyan-50 text-cyan-600 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4 font-[Poppins]">
            Explore by Domain
          </span>
          <h2 className="font-[Poppins] font-extrabold h-section text-[#0B1F3A] mb-4">
            Learning <span className="gradient-text-blue">Categories</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto font-[Inter] px-2">
            From AI to leadership — find the domain that accelerates your career.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6, scale: 1.04 }}
              className="group cursor-pointer"
            >
              <Link to="/courses">
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-md border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col items-center text-center gap-3">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${colors[i % colors.length]} flex items-center justify-center text-2xl sm:text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {cat.icon}
                  </div>
                  <div>
                    <div className="font-[Poppins] font-bold text-[#0B1F3A] text-xs sm:text-sm leading-tight mb-1">
                      {cat.name}
                    </div>
                    <div className="text-gray-400 text-xs font-[Inter]">{cat.count} Courses</div>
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
