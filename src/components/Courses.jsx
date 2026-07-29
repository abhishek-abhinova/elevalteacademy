import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, TrendingUp, Sparkles, ChevronRight } from 'lucide-react'
import { usePublishedCourses } from '../lib/useStore'
import { createSlug } from '../lib/store'

const categoriesFilter = ['All', 'AI & ML', 'Data Science', 'Cloud', 'Generative AI', 'Cyber Security']

function CourseCard({ course, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between h-[390px] sm:h-[400px] w-[275px] sm:w-auto flex-shrink-0 snap-start"
    >
      {/* Cover Image Header */}
      <div className="relative overflow-hidden h-44 sm:h-48 flex-shrink-0 bg-slate-100">
        <img
          src={course.image} 
          alt={course.title}
          onError={(e) => { e.target.src = '/blog_genai.jpg' }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1.5 z-10">
          <span className="bg-white/95 backdrop-blur-md text-[11px] font-bold px-2.5 py-0.5 rounded-full text-slate-900 shadow-2xs font-display">
            {course.category}
          </span>
          {course.badge && (
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-xs tracking-wide uppercase font-display flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {course.badge}
            </span>
          )}
        </div>

        {/* Executive Track Pill */}
        <div className="absolute bottom-2.5 left-3 bg-slate-950/85 backdrop-blur-md text-cyan-300 border border-cyan-500/30 text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1 z-10">
          <TrendingUp className="w-3 h-3 text-emerald-400" />
          Executive Track • Weekend
        </div>
      </div>

      {/* Card Content (Fixed Height Structure) */}
      <div className="p-5 flex flex-col justify-between flex-1 min-h-0">
        
        {/* Title Box */}
        <div className="min-h-[48px] flex items-start mb-2">
          <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
            {course.title}
          </h3>
        </div>

        {/* Key Skills Included */}
        <div className="my-auto">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-display">Key Skills:</p>
          <div className="flex flex-wrap gap-1 max-h-[52px] overflow-hidden">
            {(course.skills || []).slice(0, 3).map((skill) => (
              <span 
                key={skill} 
                className="text-[11px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-md truncate"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-3 border-t border-slate-100 mt-auto">
          <Link to={`/courses?course=${course.slug || createSlug(course.title)}`} className="block">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-semibold font-display shadow-2xs hover:shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>View Details</span>
            </motion.button>
          </Link>
        </div>

      </div>
    </motion.div>
  )
}

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState('All')
  const courses = usePublishedCourses()

  const filteredCourses = activeCategory === 'All'
    ? courses
    : courses.filter(c => c.category === activeCategory)

  const displayedCourses = filteredCourses.slice(0, 4)

  return (
    <section className="py-16 sm:py-20 bg-slate-50/60 border-b border-slate-200/60" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-10"
        >
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mb-3 tracking-tight">
            Programs <span className="gradient-text-blue">Highly Recommended by Corporates</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-sans">
            Designed for working engineers and tech leads to master production-ready AI & cloud architectures.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8 sm:mb-9">
          {categoriesFilter.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold font-display transition-all ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── 4 Courses Grid ── */}
        <div className="relative mb-4 sm:mb-5">
          
          {/* Mobile Swipe Hint */}
          <div className="flex lg:hidden items-center justify-end gap-1 text-[11px] text-slate-400 font-sans mb-1 pr-1">
            <span>Swipe for all 4 courses</span>
            <ChevronRight size={13} />
          </div>

          <div className="flex lg:grid lg:grid-cols-4 gap-5 lg:gap-6 overflow-x-auto lg:overflow-visible pb-2 pt-1 px-1 snap-x snap-mandatory [ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <AnimatePresence mode="popLayout">
              {displayedCourses.map((course, i) => (
                <CourseCard key={course.id} course={course} index={i} />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Callout */}
        <motion.div 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 1 }} 
          viewport={{ once: true }} 
          className="text-center pt-0"
        >
          <Link to="/courses">
            <motion.button 
              whileHover={{ scale: 1.04 }} 
              whileTap={{ scale: 0.96 }}
              className="btn-primary inline-flex items-center gap-2.5 px-8 py-3.5 text-sm sm:text-base shadow-lg shadow-blue-600/30"
            >
              <span>Explore All {Math.max(1, courses.length - 1)}+ Programs</span>
              <ArrowRight size={17} />
            </motion.button>
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
