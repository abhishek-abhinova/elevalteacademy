import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { blogs as fallbackBlogs } from '../data/data'
import {
  Clock, User, Tag, ArrowRight, Search, Sparkles, X,
  Calendar, BookOpen, Share2, CheckCircle2, TrendingUp
} from 'lucide-react'
import { api } from '../lib/api'
import { useApiData } from '../lib/useApiData'
import { Link } from 'react-router-dom'

const blogCategories = ['All', 'Artificial Intelligence', 'Generative AI', 'Cloud Computing', 'Machine Learning', 'Cyber Security']

export default function BlogPage() {
  const { data: rawBlogs } = useApiData(() => api.getBlogs(), fallbackBlogs)
  const blogs = rawBlogs && rawBlogs.length > 0 ? rawBlogs : fallbackBlogs

  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedPost, setSelectedPost] = useState(null)

  const filteredPosts = blogs.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                        p.excerpt.toLowerCase().includes(search.toLowerCase())
    const matchCategory = activeCategory === 'All' || p.category === activeCategory
    return matchSearch && matchCategory
  })

  const featuredPost = blogs.find(b => b.featured) || blogs[0]

  return (
    <>
      <Helmet>
        <title>Insights, AI Guides & Tech Editorial | ElevAIte Academy</title>
        <meta name="description" content="Read expert articles on Artificial Intelligence, Generative AI, Cloud Computing, MLOps, and Tech Career Roadmaps." />
      </Helmet>

      {/* ── Hero Banner ── */}
      <section className="hero-bg pt-32 sm:pt-36 pb-20 sm:pb-24 relative overflow-hidden select-none">
        {/* Ambient Light Orbs */}
        <div className="absolute top-1/4 -left-20 w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.25)_0%,transparent_70%)] blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.2)_0%,transparent_70%)] blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 backdrop-blur-xl shadow-[0_0_20px_rgba(6,182,212,0.2)] mb-6"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-cyan-300 text-xs sm:text-sm font-semibold tracking-wider uppercase font-display">
              Editorial Research & Insights
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white mb-4 tracking-tight leading-tight"
          >
            Explore Tech Trends &{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
              AI Innovations
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto mb-10 font-sans leading-relaxed"
          >
            In-depth technical guides, architecture breakdowns, and career roadmaps written by Google & Microsoft engineering practitioners.
          </motion.p>

          {/* Search Input Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="max-w-2xl mx-auto relative"
          >
            <div className="relative flex items-center bg-slate-950/80 border border-cyan-500/30 rounded-2xl backdrop-blur-2xl shadow-[0_10px_35px_rgba(0,0,0,0.4)] p-1.5 transition-all focus-within:border-cyan-400">
              <Search size={20} className="ml-4 text-cyan-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search articles by topic, keyword (RAG, MLOps, Cloud)..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full px-4 py-3 bg-transparent text-white placeholder-slate-400 font-sans focus:outline-none text-sm sm:text-base"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="mr-2 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── Sticky Category Filter Bar ── */}
      <section className="py-4 bg-white/95 backdrop-blur-xl border-b border-slate-200/90 sticky top-[68px] sm:top-[76px] z-40 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {blogCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold font-display transition-all ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Content Grid ── */}
      <section className="py-16 sm:py-20 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Featured Spotlight Card (Only on 'All' & empty search) */}
          {activeCategory === 'All' && !search && featuredPost && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setSelectedPost(featuredPost)}
              className="mb-14 bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-2xl hover:border-blue-500/40 transition-all duration-300 group cursor-pointer"
            >
              <div className="grid lg:grid-cols-12 gap-0 items-center">
                <div className="lg:col-span-7 relative overflow-hidden h-64 sm:h-80 lg:h-96">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    onError={(e) => { e.target.src = '/blog_ai_skills.jpg' }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent lg:hidden" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md font-display uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Featured Spotlight
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-400 mb-3 font-sans">
                      <span className="text-blue-600 font-bold bg-blue-50 px-2.5 py-0.5 rounded-md font-display">{featuredPost.category}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Clock size={13} />{featuredPost.readTime}</span>
                    </div>

                    <h2 className="font-display font-extrabold text-slate-900 text-xl sm:text-2xl lg:text-3xl leading-snug mb-4 group-hover:text-blue-600 transition-colors">
                      {featuredPost.title}
                    </h2>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans mb-6 line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs font-display">
                        {featuredPost.author.charAt(0)}
                      </div>
                      <span className="text-xs font-semibold text-slate-700 font-sans">{featuredPost.author}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-blue-600 font-bold text-xs sm:text-sm font-display group-hover:gap-2.5 transition-all">
                      <span>Read Featured Article</span>
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Grid of Articles */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, i) => (
                <motion.article
                  key={post.id || i}
                  layout
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelectedPost(post)}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 group cursor-pointer flex flex-col h-full"
                >
                  {/* Article Cover Image */}
                  <div className="relative overflow-hidden h-48 sm:h-52 flex-shrink-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      onError={(e) => { e.target.src = '/blog_ai_skills.jpg' }}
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

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-400 mb-3 font-sans">
                      <span className="flex items-center gap-1"><Clock size={13} />{post.readTime}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><User size={13} />{post.author}</span>
                    </div>

                    <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg mb-2.5 leading-snug group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-sans line-clamp-2 mb-6 flex-1">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
                      <span className="text-slate-400 text-xs font-sans">{post.date || 'Jan 2025'}</span>
                      <div className="flex items-center gap-1 text-blue-600 font-bold text-xs font-display group-hover:gap-2 transition-all">
                        <span>Read Article</span>
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ── Article Reader Modal Preview ── */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Dialog Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
              >
                <X size={18} />
              </button>

              {/* Category & Read Time */}
              <div className="flex items-center gap-3 text-xs font-semibold text-blue-600 font-display mb-3">
                <span className="px-3 py-1 rounded-full bg-blue-50">{selectedPost.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-slate-500 font-normal"><Clock size={14} />{selectedPost.readTime}</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 leading-tight mb-4">
                {selectedPost.title}
              </h2>

              {/* Author Meta */}
              <div className="flex items-center gap-3 pb-6 mb-6 border-b border-slate-100 text-xs font-sans text-slate-500">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold font-display">
                  {selectedPost.author.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-800 font-display">{selectedPost.author}</div>
                  <div>Published on {selectedPost.date || 'Jan 15, 2025'}</div>
                </div>
              </div>

              {/* Article Cover Image */}
              <div className="rounded-2xl overflow-hidden mb-6 border border-slate-200">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  onError={(e) => { e.target.src = '/blog_ai_skills.jpg' }}
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </div>

              {/* Article Body Content */}
              <div className="prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed font-sans space-y-4 mb-8">
                <p className="font-medium text-slate-900 text-base sm:text-lg">
                  {selectedPost.excerpt}
                </p>
                <p>
                  As Artificial Intelligence and Machine Learning continue to reshape every sector, understanding modern production architecture is essential for any senior engineer or technical leader.
                </p>
                <p>
                  Key insights covered in this editorial include real-world deployment strategies, vector database benchmarks, and how top tech organizations structure their AI engineering teams for rapid innovation.
                </p>
              </div>

              {/* Recommended Action Card */}
              <div className="p-5 rounded-2xl bg-blue-50/80 border border-blue-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                <div>
                  <h4 className="font-display font-bold text-blue-900 text-sm">Want to master these AI skills hands-on?</h4>
                  <p className="text-slate-600 text-xs font-sans">Check out our 100% mentor-guided AI & ML Masterclasses.</p>
                </div>
                <Link to="/courses" onClick={() => setSelectedPost(null)}>
                  <button className="btn-primary text-xs px-5 py-2.5 whitespace-nowrap">
                    <span>Explore Masterclasses</span>
                  </button>
                </Link>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs sm:text-sm font-semibold font-display hover:bg-slate-50"
                >
                  Close Article
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
