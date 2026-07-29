import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { categories } from '../data/data'
import { usePublishedCourses } from '../lib/useStore'
import { createSlug } from '../lib/store'
import {
  Search, SearchX, Sparkles, TrendingUp,
  X, CheckCircle2, BookOpen, ArrowRight,
  ChevronLeft, ChevronRight, HelpCircle, ChevronDown,
} from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import LearningProcess from '../components/LearningProcess'

const PAGE_SIZE = 12

const defaultCourseFaqs = [
  {
    question: "What is the schedule and batch timing for this executive track?",
    answer: "Sessions are conducted live on weekends (Saturday & Sunday) with flexible morning and evening slots designed to fit working professional schedules."
  },
  {
    question: "Are 24x7 cloud labs and code repositories included?",
    answer: "Yes, every enrolled learner gets 24x7 access to hands-on cloud sandbox environments, session recordings, and production code repositories."
  },
  {
    question: "Is there 1-on-1 mentorship available?",
    answer: "Yes, you will have direct access to 1-on-1 mentorship sessions with senior SMEs for project guidance and technical architecture reviews."
  },
  {
    question: "Will I receive an executive certificate upon completion?",
    answer: "Yes, upon successfully completing the capstone project and post-assessment, you will be awarded an official ElevAIte Academy Executive Certificate."
  }
]

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('search') || ''
  const [search, setSearch] = useState(initialQuery)
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [page, setPage] = useState(1)

  // Courses are managed from the admin panel; drafts stay hidden.
  const courses = usePublishedCourses()

  useEffect(() => {
    const q = searchParams.get('search')
    if (q !== null) setSearch(q)
  }, [searchParams])

  // Reset pagination to page 1 on filter/search change
  useEffect(() => {
    setPage(1)
  }, [search, activeCategory])

  useEffect(() => {
    const courseSlug = searchParams.get('course')
    if (courseSlug && courses.length > 0) {
      const found = courses.find(c => (c.slug || createSlug(c.title)) === courseSlug)
      if (found) setSelectedCourse(found)
    }
  }, [searchParams, courses])

  const clearSelectedCourse = (e) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    
    if (searchParams.has('course')) {
      const newParams = new URLSearchParams(searchParams)
      newParams.delete('course')
      setSearchParams(newParams, { replace: true })
    }
    
    setTimeout(() => {
      setSelectedCourse(null)
    }, 0)
  }

  const filtered = courses.filter(c => {
    const matchSearch = search.trim() === '' || 
                        c.title.toLowerCase().includes(search.toLowerCase()) || 
                        c.category.toLowerCase().includes(search.toLowerCase()) ||
                        (c.skills || []).some(s => s.toLowerCase().includes(search.toLowerCase()))
    const matchCat = activeCategory === 'All' || c.category === activeCategory
    return matchSearch && matchCat
  })

  // ── Pagination Calculation (12 items per page) ──
  const totalCount = filtered.length
  const pageCount = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))
  const currentSafePage = Math.min(page, pageCount)
  const pagedCourses = filtered.slice((currentSafePage - 1) * PAGE_SIZE, currentSafePage * PAGE_SIZE)
  const fromCount = totalCount === 0 ? 0 : (currentSafePage - 1) * PAGE_SIZE + 1
  const toCount = Math.min(currentSafePage * PAGE_SIZE, totalCount)

  return (
    <>
      <Helmet>
        <title>All Executive Masterclasses & Programs | ElevAIte Academy</title>
        <meta name="description" content="Explore industry-leading executive courses in AI, Machine Learning, Data Science, Cloud Computing, GenAI, and Cyber Security tailored for working professionals." />
      </Helmet>

      {/* ── Half-Screen Hero Banner with Clean AI Background ── */}
      <section className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 overflow-hidden select-none bg-slate-950 flex items-center justify-center min-h-[360px] sm:min-h-[420px]">
        
        {/* Full Bleed Clean AI Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/course1.jpeg" 
            alt="ElevAIte Executive AI & Cloud Architecture" 
            className="w-full h-full object-cover opacity-85 filter brightness-95 contrast-105"
          />
          {/* Subtle Text Readability Vignette Edge Gradient */}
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
              ENTERPRISE LEARNING PARTNER
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white mb-4 tracking-tight leading-tight drop-shadow-md"
          >
            Custom Learning Solutions
{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
            Built Around Your Business
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-slate-200 text-base sm:text-xl max-w-2xl mx-auto font-sans leading-relaxed drop-shadow-sm"
          >
            We partner with enterprises to design tailored learning programs that address workforce skill gaps, accelerate digital transformation, and deliver measurable business outcomes.
          </motion.p>

        </div>
      </section>

      {/* ── Category Filter Bar ── */}
      <section className="py-4 bg-white border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-center justify-between gap-4">
            
            {/* Category Filter Pills */}
            <div className="flex gap-2 overflow-x-auto w-full pb-1 sm:pb-0 scrollbar-hide">
              {['All', ...categories.map(c => c.name)].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold font-display transition-all cursor-pointer ${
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
        </div>
      </section>

      {/* ── Main Course Cards Grid with Dedicated Search Bar ── */}
      <section className="py-12 sm:py-16 bg-slate-50/70 min-h-[500px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Dedicated Executive Search Box */}
          <div id="courses-grid-top" className="mb-8 p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Realtime Search Input */}
            <div className="relative w-full sm:flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600 pointer-events-none" />
              <input
                type="text"
                placeholder="Search programs by title, skill (Python, AWS, RAG, GenAI)..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 font-sans focus:outline-none focus:border-blue-500 focus:bg-white text-xs sm:text-sm transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Program Counter & Reset */}
            <div className="flex items-center justify-between w-full sm:w-auto gap-4 text-xs font-sans border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
              <span className="text-slate-500 whitespace-nowrap">
                Showing <strong className="text-slate-900 font-bold">{fromCount}–{toCount}</strong> of <strong className="text-slate-900 font-bold">{totalCount}</strong> programs
              </span>

              {(search || activeCategory !== 'All') && (
                <button
                  onClick={() => { setSearch(''); setActiveCategory('All') }}
                  className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-600 font-semibold hover:bg-blue-100 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Reset All Filters
                </button>
              )}
            </div>
          </div>

          {/* Empty Search State */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
                <SearchX size={32} />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-xl mb-2">No Matching Programs Found</h3>
              <p className="text-slate-500 font-sans text-sm max-w-md mx-auto mb-6">
                We couldn't find any courses matching "{search}". Try searching for keywords like Python, AI, AWS, or RAG.
              </p>
              <button
                onClick={() => { setSearch(''); setActiveCategory('All') }}
                className="btn-primary px-6 py-2.5 text-xs cursor-pointer"
              >
                Clear Search & Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                <AnimatePresence mode="popLayout">
                  {pagedCourses.map((course, i) => (
                    <motion.div
                      key={course.id}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.04 }}
                      className="group bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xs hover:shadow-2xl hover:border-blue-500/40 transition-all duration-300 flex flex-col h-full"
                    >
                      {/* Course Banner Image */}
                      <div className="relative overflow-hidden h-48 sm:h-52 flex-shrink-0">
                        <img
                          src={course.image}
                          alt={course.title}
                          onError={(e) => { e.target.src = '/blog_genai.jpg' }}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        
                        {/* Top Badges */}
                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                          <span className="bg-white/95 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full text-slate-900 shadow-sm font-display">
                            {course.category}
                          </span>
                          {course.badge && (
                            <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow-md tracking-wide uppercase font-display flex items-center gap-1">
                              <Sparkles className="w-3 h-3" />
                              {course.badge}
                            </span>
                          )}
                        </div>

                        {/* Executive Schedule Pill */}
                        <div className="absolute bottom-3 left-3.5 bg-slate-950/85 backdrop-blur-md text-cyan-300 border border-cyan-500/30 text-[11px] font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1">
                          <TrendingUp className="w-3 h-3 text-emerald-400" />
                          Executive Track • Weekend Batches
                        </div>
                      </div>

                      {/* Content Box */}
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="font-display font-bold text-slate-900 text-lg mb-4 leading-snug group-hover:text-blue-600 transition-colors">
                          {course.title}
                        </h3>

                        {/* Skills Badges */}
                        <div className="mb-6 flex-1">
                          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 font-display">Skills You'll Master:</p>
                          <div className="flex flex-wrap gap-1.5">
                            {(course.skills || []).slice(0, 4).map(skill => (
                              <span
                                key={skill}
                                className="text-xs bg-slate-100/90 text-slate-700 font-medium px-2.5 py-1 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2.5 pt-2 mt-auto">
                          <button
                            onClick={() => setSelectedCourse(course)}
                            className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold font-display hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer"
                          >
                            View Details
                          </button>
                          
                          <Link to={`/enroll/${course.slug || createSlug(course.title)}`} className="flex-1">
                            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs sm:text-sm font-semibold font-display shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer">
                              <span>Enroll Now</span>
                            </button>
                          </Link>
                        </div>

                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* ── 12-Per-Page Pagination Controls ── */}
              {pageCount > 1 && (
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
                  <div className="text-xs text-slate-500 font-sans">
                    Showing <strong className="text-slate-900 font-bold">{fromCount}–{toCount}</strong> of <strong className="text-slate-900 font-bold">{totalCount}</strong> programs
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        setPage(p => Math.max(1, p - 1))
                        document.getElementById('courses-grid-top')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      disabled={currentSafePage === 1}
                      className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-xs font-display flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={15} /> Prev
                    </button>

                    {Array.from({ length: pageCount }, (_, i) => i + 1).map(p => (
                      <button
                        key={p}
                        onClick={() => {
                          setPage(p)
                          document.getElementById('courses-grid-top')?.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className={`w-9 h-9 rounded-xl text-xs font-bold font-display transition-all cursor-pointer ${
                          p === currentSafePage
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-105'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {p}
                      </button>
                    ))}

                    <button
                      onClick={() => {
                        setPage(p => Math.min(pageCount, p + 1))
                        document.getElementById('courses-grid-top')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      disabled={currentSafePage === pageCount}
                      className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-xs font-display flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Next <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </section>

      {/* ── Interactive Course Detail Modal ── */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={clearSelectedCourse}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8"
            >
              {/* Close Button */}
              <button
                onClick={clearSelectedCourse}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Modal Banner */}
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 font-display mb-3">
                <BookOpen size={16} />
                <span>{selectedCourse.category} Executive Masterclass</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 leading-tight mb-4">
                {selectedCourse.title}
              </h2>

              {/* Key Highlights */}
              <div className="space-y-4 mb-6">
                <h4 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider">Program Highlights:</h4>
                <div className="space-y-2 text-xs sm:text-sm text-slate-600 font-sans">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Live 1-on-1 mentorship sessions with principal MNC architects.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Build 5+ production-level capstone projects to strengthen your engineering portfolio.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>24/7 access to LMS session recordings, code repositories, and resources.</span>
                  </div>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="mb-6">
                <h4 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider mb-2.5">Tech Stack & Tools:</h4>
                <div className="flex flex-wrap gap-2">
                  {(selectedCourse.skills || []).map(s => (
                    <span key={s} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Program FAQs Section (Configurable per course in Admin Panel) */}
              <div className="mb-8 pt-6 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <HelpCircle className="w-4 h-4 text-blue-600" />
                  <h4 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider">
                    Program FAQs & Details
                  </h4>
                </div>

                <div className="space-y-2.5">
                  {(Array.isArray(selectedCourse.faqs) && selectedCourse.faqs.length > 0
                    ? selectedCourse.faqs
                    : defaultCourseFaqs
                  ).map((faq, idx) => (
                    <details key={idx} className="group bg-slate-50 border border-slate-200/80 rounded-2xl overflow-hidden transition-all">
                      <summary className="p-3.5 flex items-center justify-between font-display font-bold text-xs sm:text-sm text-slate-900 cursor-pointer select-none">
                        <span>{faq.question}</span>
                        <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" />
                      </summary>
                      <div className="px-3.5 pb-3.5 pt-1 text-xs sm:text-sm text-slate-600 font-sans border-t border-slate-100/80 leading-relaxed">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </div>

              {/* Action Bar inside Modal */}
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <button
                  onClick={clearSelectedCourse}
                  className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 text-xs sm:text-sm font-semibold font-display hover:bg-slate-50 cursor-pointer"
                >
                  Close Preview
                </button>

                <Link to={`/enroll/${selectedCourse.slug || createSlug(selectedCourse.title)}`} className="flex-1">
                  <button className="btn-primary w-full py-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer">
                    <span>Enroll for Upcoming Batch</span>
                    <ArrowRight size={16} />
                  </button>
                </Link>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Learning Journey Section ── */}
      <LearningProcess />
    </>
  )
}
