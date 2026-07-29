import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Clock, User, ArrowRight, Tag, Sparkles } from 'lucide-react'
import { usePublishedBlogs } from '../lib/useStore'

export default function Blog() {
  const blogs = usePublishedBlogs().slice(0, 3)
  return (
    <section className="py-20 sm:py-24 bg-slate-50/60 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Latest Tech & AI Insights
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              From Our <span className="gradient-text-blue">Editorial & Research</span>
            </h2>
          </div>

          <Link to="/blog" className="flex-shrink-0">
            <motion.button
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 text-blue-600 font-bold font-display text-sm hover:text-blue-700 transition-colors"
            >
              <span>View All Articles</span>
              <ArrowRight size={16} />
            </motion.button>
          </Link>
        </motion.div>

        {/* Blog Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogs.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 group cursor-pointer flex flex-col h-full"
            >
              {/* Image Banner */}
              <div className="relative overflow-hidden h-48 sm:h-52 flex-shrink-0">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3.5 left-3.5">
                  <span className="bg-white/95 backdrop-blur-md text-blue-700 text-xs font-bold px-3 py-1 rounded-full shadow-xs font-display flex items-center gap-1.5">
                    <Tag size={12} className="text-blue-500" />
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs font-medium text-slate-400 mb-3 font-sans">
                  <span className="flex items-center gap-1.5"><Clock size={13} className="text-slate-400" />{post.readTime}</span>
                  <span className="flex items-center gap-1.5"><User size={13} className="text-slate-400" />{post.author}</span>
                </div>

                <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg mb-2.5 leading-snug group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>

                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-sans line-clamp-2 mb-6 flex-1">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-1.5 text-blue-600 text-xs font-bold font-display mt-auto pt-3 border-t border-slate-100 group-hover:gap-2.5 transition-all">
                  <span>Read Full Article</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  )
}
