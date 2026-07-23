import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Clock, User, ArrowRight, Tag } from 'lucide-react'
import { blogs } from '../data/data'

export default function Blog() {
  return (
    <section className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-16 gap-4"
        >
          <div>
            <span className="inline-block bg-green-50 text-green-600 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4 font-[Poppins]">
              Latest Insights
            </span>
            <h2 className="font-[Poppins] font-extrabold h-section text-[#0B1F3A]">
              From Our <span className="gradient-text-blue">Blog</span>
            </h2>
          </div>
          <Link to="/blog" className="flex-shrink-0">
            <motion.button whileHover={{ scale: 1.04 }}
              className="flex items-center gap-2 text-blue-600 font-semibold font-[Poppins] text-sm sm:text-base"
            >
              View All <ArrowRight size={16} />
            </motion.button>
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {blogs.map((post, i) => (
            <motion.article key={post.id}
              initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer flex flex-col"
            >
              <div className="relative overflow-hidden h-44 sm:h-48 flex-shrink-0">
                <img src={post.image} alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 backdrop-blur-sm text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full font-[Poppins] flex items-center gap-1">
                    <Tag size={9} />{post.category}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-3 font-[Inter] flex-wrap">
                  <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                  <span className="flex items-center gap-1"><User size={11} />{post.author}</span>
                </div>
                <h3 className="font-[Poppins] font-bold text-[#0B1F3A] text-sm sm:text-base mb-2 leading-snug group-hover:text-blue-600 transition-colors flex-1">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-[Inter] line-clamp-2 mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-1 text-blue-600 text-xs sm:text-sm font-semibold font-[Poppins] mt-auto">
                  Read More <ArrowRight size={13} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
