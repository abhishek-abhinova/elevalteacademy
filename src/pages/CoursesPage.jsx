import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { courses, categories } from '../data/data'
import { Clock, BarChart2, Search, Filter } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CoursesPage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase())
    const matchCat = activeCategory === 'All' || c.category === activeCategory
    return matchSearch && matchCat
  })

  return (
    <>
      <Helmet>
        <title>Courses | ElevAIte Academy</title>
        <meta name="description" content="Browse 100+ industry-focused courses in AI, Data Science, Cloud, Cyber Security and more." />
      </Helmet>

      {/* Hero */}
      <section className="hero-bg pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-[Poppins] font-extrabold text-5xl lg:text-6xl text-white mb-4"
          >
            Explore Our <span className="gradient-text">Courses</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-xl max-w-2xl mx-auto mb-8 font-[Inter]"
          >
            100+ industry-focused programs designed to accelerate your career growth.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-xl mx-auto relative"
          >
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/40 font-[Inter] focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b border-gray-100 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {['All', ...categories.map(c => c.name)].slice(0, 10).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold font-[Poppins] transition-all ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="section-pad bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-500 font-[Inter]">
              Showing <span className="font-bold text-navy">{filtered.length}</span> courses
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-[Poppins] font-bold text-navy text-xl mb-2">No courses found</h3>
              <p className="text-gray-500 font-[Inter]">Try a different search term or category</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((course, i) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="course-card gradient-border bg-white rounded-[20px] overflow-hidden shadow-md hover:shadow-2xl"
                >
                  <div className="relative overflow-hidden h-48">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" loading="lazy" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${course.color} opacity-40`} />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="bg-white/90 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full text-blue-700 font-[Poppins]">{course.category}</span>
                      {course.badge && <span className="bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full font-[Poppins]">{course.badge}</span>}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-[Poppins] font-bold text-navy text-lg mb-3 leading-tight">{course.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1.5"><Clock size={14} className="text-blue-500" />{course.duration}</span>
                      <span className="flex items-center gap-1.5"><BarChart2 size={14} className="text-cyan-500" />{course.level}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {course.skills.slice(0, 4).map(skill => (
                        <span key={skill} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium">{skill}</span>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <button className="flex-1 py-2.5 rounded-xl border-2 border-blue-600 text-blue-600 text-sm font-semibold font-[Poppins] hover:bg-blue-50 transition-colors">View Details</button>
                      <Link to="/contact" className="flex-1">
                        <button className="btn-primary w-full py-2.5 rounded-xl text-sm"><span>Apply Now</span></button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
