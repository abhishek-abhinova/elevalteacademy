import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { usePublishedBlogs, usePublishedWebinars } from '../lib/useStore'
import {
  Clock, User, Tag, ArrowRight, Sparkles, X,
  Video, Newspaper, Calendar, CheckCircle2, Play, UserCheck
} from 'lucide-react'
import { Link } from 'react-router-dom'

const categories = ['All', 'Artificial Intelligence', 'Generative AI', 'Cloud Computing', 'Machine Learning', 'Cyber Security']

function createSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
}

export default function ResourcesPage() {
  // Blogs and webinars are both managed from the admin panel.
  const blogs = usePublishedBlogs()
  const webinars = usePublishedWebinars()

  const [activeTab, setActiveTab] = useState('blogs') // 'blogs' | 'webinars'
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedWebinar, setSelectedWebinar] = useState(null)

  // Filter Blogs by Category
  const filteredBlogs = blogs.filter(p => {
    return activeCategory === 'All' || p.category === activeCategory
  })

  // Filter Webinars by Category
  const filteredWebinars = webinars.filter(w => {
    return activeCategory === 'All' || w.category === activeCategory
  })

  const featuredPost = blogs.find(b => b.featured) || blogs[0]

  return (
    <>
      <Helmet>
        <title>Resources, Webinars & Technical Blogs | ElevAIte Academy</title>
        <meta name="description" content="Explore executive webinars, technical architecture guides, and articles on Artificial Intelligence, Generative AI, Cloud Computing, and Enterprise Skilling." />
      </Helmet>

      {/* ── Hero Banner with AI Generated Background ── */}
      <section className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 overflow-hidden select-none bg-slate-950 flex items-center justify-center min-h-[360px] sm:min-h-[420px]">

        
        {/* Full Bleed AI Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/resources_hero_ai.jpg" 
            alt="ElevAIte Tech Resources & Executive Insights" 
            className="w-full h-full object-cover opacity-80 filter brightness-95 contrast-105"
          />
          {/* Edge Vignette Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/60" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 my-auto">
          
          {/* Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/85 border border-cyan-500/40 backdrop-blur-xl shadow-lg mb-5"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-cyan-300 text-xs sm:text-sm font-bold tracking-wider uppercase font-display">
              Enterprise Knowledge Hub
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white mb-4 tracking-tight leading-tight drop-shadow-md"
          >
            Tech Resources &{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
              Executive Insights
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-slate-200 text-sm sm:text-lg lg:text-xl max-w-2xl mx-auto font-sans leading-relaxed drop-shadow-sm"
          >
            On-demand technical webinars, enterprise architecture guides, and articles curated by industry engineering practitioners.
          </motion.p>

        </div>
      </section>

      {/* ── 2 Option Navigation Sub-Header (Webinars & Blogs) ── */}
      <section className="py-4 bg-white border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Primary 2 Option Selector */}
            <div className="flex bg-slate-100 p-1.5 rounded-2xl w-full sm:w-auto border border-slate-200/80">
              <button
                onClick={() => setActiveTab('blogs')}
                className={`flex-1 sm:flex-none px-6 py-2 rounded-xl text-xs sm:text-sm font-bold font-display transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'blogs'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Newspaper size={16} />
                <span>Blogs & Articles</span>
              </button>

              <button
                onClick={() => setActiveTab('webinars')}
                className={`flex-1 sm:flex-none px-6 py-2 rounded-xl text-xs sm:text-sm font-bold font-display transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'webinars'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Video size={16} />
                <span>Executive Webinars</span>
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-hide">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold font-display transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── Main Content Grid ── */}
      <section className="py-12 sm:py-20 bg-slate-50/70 min-h-[500px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* TAB 1: BLOGS & ARTICLES */}
          {activeTab === 'blogs' && (
            <>
              {/* Featured Spotlight Card */}
              {activeCategory === 'All' && featuredPost && (
                <Link to={`/blog/${featuredPost.slug || createSlug(featuredPost.title)}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12 bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-2xl hover:border-blue-500/40 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="grid lg:grid-cols-12 gap-0 items-center">
                      <div className="lg:col-span-7 relative overflow-hidden h-64 sm:h-80 lg:h-96">
                        <img
                          src={featuredPost.image}
                          alt={featuredPost.title}
                          onError={(e) => { e.target.src = '/blog_ai_skills.jpg' }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md font-display uppercase tracking-wider flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" /> Featured Technical Article
                          </span>
                        </div>
                      </div>

                      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between h-full">
                        <div>
                          <div className="flex items-center gap-3 text-xs font-medium text-slate-400 mb-3 font-sans">
                            <span className="text-blue-600 font-bold bg-blue-50 px-2.5 py-0.5 rounded-md font-display">{featuredPost.category}</span>
                            <span>•</span>
                            <span className="text-slate-500">{featuredPost.date || 'Jan 2025'}</span>
                          </div>

                          <h2 className="font-display font-extrabold text-slate-900 text-xl sm:text-2xl leading-snug mb-3 group-hover:text-blue-600 transition-colors">
                            {featuredPost.title}
                          </h2>

                          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans mb-6 line-clamp-3">
                            {featuredPost.excerpt}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs font-display">
                              {featuredPost.author ? featuredPost.author.charAt(0) : 'E'}
                            </div>
                            <span className="text-xs font-semibold text-slate-700 font-sans">{featuredPost.author || 'ElevAIte Research'}</span>
                          </div>

                          <div className="flex items-center gap-1.5 text-blue-600 font-bold text-xs font-display group-hover:gap-2.5 transition-all">
                            <span>Read Article</span>
                            <ArrowRight size={16} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              )}

              {/* Articles Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredBlogs.map((post, i) => {
                    const postSlug = post.slug || createSlug(post.title)
                    return (
                      <motion.div
                        key={post.id || i}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ y: -6 }}
                        className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 group cursor-pointer flex flex-col h-full"
                      >
                        <Link to={`/blog/${postSlug}`} className="flex flex-col h-full">
                          <div className="relative overflow-hidden h-48 sm:h-52 flex-shrink-0">
                            <img
                              src={post.image}
                              alt={post.title}
                              onError={(e) => { e.target.src = '/blog_ai_skills.jpg' }}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute top-3.5 left-3.5">
                              <span className="bg-white/95 backdrop-blur-md text-blue-700 text-xs font-bold px-3 py-1 rounded-full shadow-xs font-display flex items-center gap-1.5">
                                <Tag size={12} className="text-blue-500" />
                                {post.category}
                              </span>
                            </div>
                          </div>

                          <div className="p-6 flex flex-col flex-1">
                            <div className="flex items-center gap-3 text-xs font-medium text-slate-400 mb-3 font-sans">
                              <span className="flex items-center gap-1"><User size={13} />{post.author || 'ElevAIte Research'}</span>
                              <span>•</span>
                              <span>{post.date || 'Jan 2025'}</span>
                            </div>

                            <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg mb-2.5 leading-snug group-hover:text-blue-600 transition-colors">
                              {post.title}
                            </h3>

                            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-sans line-clamp-2 mb-6 flex-1">
                              {post.excerpt}
                            </p>

                            <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
                              <span className="text-slate-400 text-xs font-sans">Official Article</span>
                              <div className="flex items-center gap-1 text-blue-600 font-bold text-xs font-display group-hover:gap-2 transition-all">
                                <span>Read Article</span>
                                <ArrowRight size={14} />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
              </div>
            </>
          )}

          {/* TAB 2: EXECUTIVE WEBINARS */}
          {activeTab === 'webinars' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              <AnimatePresence mode="popLayout">
                {filteredWebinars.map((webinar) => (
                  <motion.div
                    key={webinar.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between h-full group"
                  >
                    <div>
                      {/* Webinar Cover Banner */}
                      <div className="relative overflow-hidden h-48 sm:h-52 bg-slate-900">
                        <img
                          src={webinar.image}
                          alt={webinar.title}
                          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex items-center justify-center">
                          <button
                            onClick={() => setSelectedWebinar(webinar)}
                            className="w-14 h-14 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer"
                          >
                            <Play size={24} className="ml-1" />
                          </button>
                        </div>

                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                          <span className="bg-white/95 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full text-slate-900 font-display">
                            {webinar.category}
                          </span>
                          <span className={`text-[11px] font-bold px-3 py-1 rounded-full text-white font-display ${String(webinar.status || '').includes('Live') ? 'bg-emerald-600' : 'bg-blue-600'}`}>
                            {webinar.status}
                          </span>
                        </div>
                      </div>

                      {/* Content Details */}
                      <div className="p-6">
                        <div className="flex items-center gap-3 text-xs font-medium text-slate-500 mb-3">
                          <span className="flex items-center gap-1"><Calendar size={13} className="text-cyan-500" />{webinar.date}</span>
                        </div>

                        <h3 className="font-display font-bold text-slate-900 text-lg mb-3 leading-snug group-hover:text-blue-600 transition-colors">
                          {webinar.title}
                        </h3>

                        <p className="text-slate-500 text-xs sm:text-sm font-sans leading-relaxed mb-4 line-clamp-2">
                          {webinar.summary}
                        </p>

                        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 mb-4 flex items-center gap-2.5 text-xs text-slate-700 font-sans">
                          <UserCheck size={16} className="text-blue-600 flex-shrink-0" />
                          <span className="font-medium truncate">{webinar.speaker}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="px-6 pb-6 pt-0">
                      <button
                        onClick={() => setSelectedWebinar(webinar)}
                        className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs sm:text-sm font-semibold font-display shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Watch Session & Agenda</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

        </div>
      </section>

      {/* ── Webinar Modal Preview ── */}
      <AnimatePresence>
        {selectedWebinar && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedWebinar(null)} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative z-10 bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8">
              <button onClick={() => setSelectedWebinar(null)} className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer">
                <X size={18} />
              </button>

              <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 font-display mb-3">
                <Video size={16} />
                <span>{selectedWebinar.category} Executive Webinar</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 leading-tight mb-4">
                {selectedWebinar.title}
              </h2>

              <p className="text-slate-600 text-sm font-sans mb-6 leading-relaxed">
                {selectedWebinar.summary}
              </p>

              <div className="space-y-3 mb-6">
                <h4 className="font-display font-bold text-slate-900 text-xs uppercase tracking-wider">Key Agenda Topics:</h4>
                <div className="space-y-2">
                  {(selectedWebinar.topics || []).map((t, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 font-sans">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <button onClick={() => setSelectedWebinar(null)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs sm:text-sm font-semibold font-display hover:bg-slate-50 cursor-pointer">
                  Close Preview
                </button>
                <Link to="/contact" className="flex-1">
                  <button className="btn-primary w-full py-2.5 text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer">
                    <span>Reserve Access Seat</span>
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
