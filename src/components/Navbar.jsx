import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu, X, Phone, ArrowRight, Home as HomeIcon,
  BookOpen, Info, Newspaper, Mail, Sparkles, ChevronRight, Search,
  GraduationCap, ArrowUpRight
} from 'lucide-react'
import { getCourses, getBlogs } from '../lib/store'

const navLinks = [
  { label: 'Home', path: '/', Icon: HomeIcon },
  { label: 'Courses', path: '/courses', Icon: BookOpen, badge: 'AI' },
  { label: 'About Us', path: '/about', Icon: Info },
  { label: 'Resources', path: '/resources', Icon: Newspaper },
  { label: 'Contact', path: '/contact', Icon: Mail },
]

function createSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  
  const searchRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  // Dynamic store data for real-time live search
  const coursesList = getCourses()
  const blogsList = getBlogs()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setIsSearchFocused(false)
    setSearchQuery('')
  }, [location])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Click outside listener to close search dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Filter matching results
  const trimmedQuery = searchQuery.trim().toLowerCase()
  const matchedCourses = trimmedQuery
    ? coursesList.filter(c => 
        c.title.toLowerCase().includes(trimmedQuery) ||
        c.category.toLowerCase().includes(trimmedQuery) ||
        (Array.isArray(c.skills) ? c.skills.some(s => s.toLowerCase().includes(trimmedQuery)) : String(c.skills).toLowerCase().includes(trimmedQuery))
      ).slice(0, 3)
    : []

  const matchedBlogs = trimmedQuery
    ? blogsList.filter(b =>
        b.title.toLowerCase().includes(trimmedQuery) ||
        b.category.toLowerCase().includes(trimmedQuery)
      ).slice(0, 2)
    : []

  const hasResults = matchedCourses.length > 0 || matchedBlogs.length > 0

  // Handle Search Form Submission
  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setIsSearchFocused(false)
      setOpen(false)
    }
  }

  const handleSelectResult = (url) => {
    navigate(url)
    setSearchQuery('')
    setIsSearchFocused(false)
    setOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3 sm:py-4 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Floating White-Themed Glass Container */}
        <motion.nav
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`relative transition-all duration-300 rounded-2xl sm:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3 ${
            scrolled
              ? 'bg-white/95 border border-slate-200/90 backdrop-blur-2xl shadow-xl shadow-slate-900/10'
              : 'bg-white/90 border border-slate-200/80 backdrop-blur-xl shadow-lg shadow-slate-900/5'
          }`}
        >
          {/* Logo Section (Transparent format logo) */}
          <Link to="/" className="flex items-center group flex-shrink-0">
            <div className="px-1 py-1 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
              <img
                src="/logoacademy.png"
                alt="ElevAIte Academy"
                className="h-8 sm:h-10 w-auto object-contain filter drop-shadow-xs"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2 bg-slate-100/80 border border-slate-200/80 rounded-full px-3 py-1.5">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold font-display transition-all duration-300 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-blue-600 bg-white border border-blue-200/80 shadow-2xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.2 text-[10px] font-bold rounded-md bg-blue-100 text-blue-700 border border-blue-200">
                      {link.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>

          {/* Interactive Working Search Bar & Consultation CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Real-time Working Search Form */}
            <div ref={searchRef} className="relative">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={e => {
                    setSearchQuery(e.target.value)
                    setIsSearchFocused(true)
                  }}
                  className="w-40 lg:w-52 pl-8 pr-3 py-1.5 bg-slate-100/90 border border-slate-200 rounded-full text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white focus:w-64 transition-all duration-300 font-sans shadow-2xs"
                />
                <Search size={14} className="absolute left-2.5 text-slate-400 pointer-events-none" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X size={12} />
                  </button>
                )}
              </form>

              {/* Instant Real-Time Search Results Dropdown Popup */}
              <AnimatePresence>
                {isSearchFocused && trimmedQuery.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden z-[99999] p-3 text-slate-900"
                  >
                    {!hasResults ? (
                      <div className="p-4 text-center text-xs text-slate-500 font-sans">
                        No masterclasses found for <strong className="text-slate-800">"{searchQuery}"</strong>.
                        <button
                          onClick={handleSearchSubmit}
                          className="block mx-auto mt-2 text-blue-600 font-bold font-display hover:underline"
                        >
                          View all programs →
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[360px] overflow-y-auto scrollbar-hide">
                        {matchedCourses.length > 0 && (
                          <div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-1.5 font-display flex items-center justify-between">
                              <span>Courses & Masterclasses</span>
                              <span className="text-blue-600 font-mono">{matchedCourses.length}</span>
                            </div>
                            <div className="space-y-1">
                              {matchedCourses.map(c => (
                                <button
                                  key={c.id}
                                  onClick={() => handleSelectResult(`/courses?search=${encodeURIComponent(c.title)}`)}
                                  className="w-full text-left p-2.5 rounded-2xl hover:bg-blue-50/80 transition-all flex items-start gap-3 group cursor-pointer border border-transparent hover:border-blue-100"
                                >
                                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <GraduationCap size={16} />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="font-bold text-xs text-slate-900 group-hover:text-blue-600 transition-colors truncate font-display">
                                      {c.title}
                                    </div>
                                    <div className="text-[11px] text-slate-500 font-sans truncate">
                                      {c.category} • {Array.isArray(c.skills) ? c.skills.slice(0, 2).join(', ') : c.skills}
                                    </div>
                                  </div>
                                  <ArrowUpRight size={14} className="text-slate-400 group-hover:text-blue-600 flex-shrink-0 mt-1" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {matchedBlogs.length > 0 && (
                          <div className="pt-2 border-t border-slate-100">
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-1.5 font-display">
                              Technical Articles
                            </div>
                            <div className="space-y-1">
                              {matchedBlogs.map(b => (
                                <button
                                  key={b.id}
                                  onClick={() => handleSelectResult(`/blog/${b.slug || createSlug(b.title)}`)}
                                  className="w-full text-left p-2.5 rounded-2xl hover:bg-cyan-50/80 transition-all flex items-start gap-3 group cursor-pointer border border-transparent hover:border-cyan-100"
                                >
                                  <div className="w-8 h-8 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                                    <Newspaper size={15} />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="font-bold text-xs text-slate-900 group-hover:text-cyan-700 transition-colors truncate font-display">
                                      {b.title}
                                    </div>
                                    <div className="text-[11px] text-slate-500 font-sans truncate">
                                      {b.category}
                                    </div>
                                  </div>
                                  <ArrowUpRight size={14} className="text-slate-400 group-hover:text-cyan-700 flex-shrink-0 mt-1" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        <button
                          onClick={handleSearchSubmit}
                          className="w-full py-2 bg-slate-900 text-white rounded-xl text-xs font-bold font-display hover:bg-blue-600 transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-1"
                        >
                          <span>See all results for "{searchQuery}"</span>
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Enquire Now WhatsApp Button */}
            <a
              href="https://wa.me/917349066514"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2 rounded-full text-xs font-bold font-display bg-slate-900 text-white hover:bg-emerald-600 border border-slate-900 hover:border-emerald-600 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Phone size={13} className="text-emerald-400" />
                <span>Enquire Now</span>
              </motion.button>
            </a>
          </div>

          {/* Mobile Right Action Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button 
              onClick={() => setOpen(true)}
              className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center text-xs active:scale-95 transition-transform cursor-pointer"
              aria-label="Search Programs"
            >
              <Search size={16} />
            </button>

            <button
              onClick={() => setOpen(!open)}
              className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 text-white flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={open ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {open ? <X size={20} /> : <Menu size={20} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>

        </motion.nav>

      </div>

      {/* ── Mobile Right-Side Slide-Over Drawer Navigation ── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[9998] md:hidden"
            />

            {/* Right-Side Slide-in Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 260 }}
              className="fixed inset-y-0 right-0 w-80 sm:w-88 max-w-[85vw] h-full bg-white z-[9999] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto md:hidden font-sans border-l border-slate-200"
            >
              <div>
                {/* Header with Brand Logo & Close X Button */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <img src="/logoacademy.png" alt="ElevAIte" className="h-7 w-auto object-contain" />
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Mobile Working Search Bar & Live Dropdown */}
                <div className="mb-6 relative">
                  <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                    <input
                      type="text"
                      placeholder="Search courses, skills..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-2xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-sans"
                    />
                    <Search size={16} className="absolute left-3 text-slate-400 pointer-events-none" />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 text-slate-400 hover:text-slate-600"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </form>

                  {/* Mobile Search Live Results List */}
                  {trimmedQuery.length > 0 && (
                    <div className="mt-2 bg-slate-50 border border-slate-200 rounded-2xl p-2.5 space-y-2 shadow-inner">
                      {!hasResults ? (
                        <div className="text-center text-xs text-slate-500 p-2">
                          No programs found for "{searchQuery}".
                        </div>
                      ) : (
                        <>
                          {matchedCourses.map(c => (
                            <button
                              key={c.id}
                              onClick={() => handleSelectResult(`/courses?search=${encodeURIComponent(c.title)}`)}
                              className="w-full text-left p-2 rounded-xl bg-white hover:bg-blue-50 text-slate-900 font-display text-xs font-bold flex items-center justify-between border border-slate-200/60 cursor-pointer"
                            >
                              <span className="truncate">{c.title}</span>
                              <ArrowUpRight size={13} className="text-blue-600 flex-shrink-0" />
                            </button>
                          ))}
                          {matchedBlogs.map(b => (
                            <button
                              key={b.id}
                              onClick={() => handleSelectResult(`/blog/${b.slug || createSlug(b.title)}`)}
                              className="w-full text-left p-2 rounded-xl bg-white hover:bg-cyan-50 text-slate-900 font-display text-xs font-bold flex items-center justify-between border border-slate-200/60 cursor-pointer"
                            >
                              <span className="truncate">{b.title}</span>
                              <ArrowUpRight size={13} className="text-cyan-600 flex-shrink-0" />
                            </button>
                          ))}
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Navigation Eyebrow */}
                <div className="flex items-center justify-between pb-2 mb-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-display flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    Menu Navigation
                  </span>
                </div>

                {/* Vertical Links List */}
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const isActive = location.pathname === link.path
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between p-3 rounded-2xl text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-blue-50 border border-blue-200 text-blue-700 font-bold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                            <link.Icon size={16} />
                          </div>
                          <span>{link.label}</span>
                        </div>
                        <ChevronRight size={16} className="text-slate-400" />
                      </Link>
                    )
                  })}
                </div>
              </div>

              {/* Bottom Enquire Now CTA inside Drawer */}
              <div className="pt-4 border-t border-slate-100 mt-6">
                <a
                  href="https://wa.me/917349066514"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="w-full block"
                >
                  <button className="w-full py-3.5 rounded-2xl bg-emerald-600 text-white font-bold text-xs font-display flex items-center justify-center gap-2 hover:bg-emerald-700 shadow-md cursor-pointer">
                    <Phone size={14} className="text-white" />
                    <span>Enquire Now on WhatsApp</span>
                  </button>
                </a>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
