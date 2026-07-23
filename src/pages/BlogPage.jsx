import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { blogs } from '../data/data'
import { Clock, User, Tag, ArrowRight } from 'lucide-react'

export default function BlogPage() {
  return (
    <>
      <Helmet>
        <title>Blog | ElevAIte Academy</title>
        <meta name="description" content="Latest insights on AI, Data Science, Cloud Computing, and career growth from ElevAIte Academy experts." />
      </Helmet>

      <section className="hero-bg pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="font-[Poppins] font-extrabold text-5xl text-white mb-4">
            Insights & <span className="gradient-text">Resources</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-white/70 text-xl max-w-2xl mx-auto font-[Inter]">
            Expert articles, career guides, and industry insights to fuel your growth.
          </motion.p>
        </div>
      </section>

      <section className="section-pad bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[...blogs, ...blogs].map((post, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer"
              >
                <div className="relative overflow-hidden h-48">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-blue-700 text-xs font-semibold px-3 py-1 rounded-full font-[Poppins] flex items-center gap-1">
                      <Tag size={10} />{post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-3 font-[Inter]">
                    <span className="flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
                    <span className="flex items-center gap-1"><User size={12} />{post.author}</span>
                  </div>
                  <h3 className="font-[Poppins] font-bold text-navy text-base mb-3 leading-snug group-hover:text-blue-600 transition-colors">{post.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-[Inter] line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-1 text-blue-600 text-sm font-semibold font-[Poppins] group-hover:gap-2 transition-all">
                    Read More <ArrowRight size={14} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
