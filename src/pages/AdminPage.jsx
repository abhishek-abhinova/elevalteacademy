import { useState, useEffect, useCallback } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, BookOpen, Newspaper, Video, Inbox,
  GraduationCap, Mail, Lock, ArrowRight, Menu, X, ExternalLink, Quote,
} from 'lucide-react'
import { toast } from 'react-toastify'
import { getCourses, getBlogs, getWebinars, getContacts, getEnrollments, getTestimonials } from '../lib/store'
import DashboardView from '../components/admin/DashboardView'
import CoursesManager from '../components/admin/CoursesManager'
import BlogsManager from '../components/admin/BlogsManager'
import WebinarsManager from '../components/admin/WebinarsManager'
import ContactsManager from '../components/admin/ContactsManager'
import EnrollmentsManager from '../components/admin/EnrollmentsManager'
import TestimonialsManager from '../components/admin/TestimonialsManager'

const ADMIN_EMAIL = 'admin@elevaiteacademy.in'
const ADMIN_PASSWORD = 'password'

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem('elevAIte_admin_auth') === 'true'
  )

  const [loginEmail, setLoginEmail] = useState(ADMIN_EMAIL)
  const [loginPassword, setLoginPassword] = useState(ADMIN_PASSWORD)
  const [loginError, setLoginError] = useState('')

  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [courses, setCourses] = useState(getCourses)
  const [blogs, setBlogs] = useState(getBlogs)
  const [webinars, setWebinars] = useState(getWebinars)
  const [contacts, setContacts] = useState(getContacts)
  const [enrollments, setEnrollments] = useState(getEnrollments)
  const [testimonials, setTestimonials] = useState(getTestimonials)

  const refresh = useCallback(() => {
    setCourses(getCourses())
    setBlogs(getBlogs())
    setWebinars(getWebinars())
    setContacts(getContacts())
    setEnrollments(getEnrollments())
    setTestimonials(getTestimonials())
  }, [])

  // Stay in sync with edits made anywhere (other tabs, the public site, etc.).
  useEffect(() => {
    window.addEventListener('elevAIte_store_updated', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('elevAIte_store_updated', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [refresh])

  const handleLogin = e => {
    e.preventDefault()
    setLoginError('')
    if (loginEmail.trim().toLowerCase() === ADMIN_EMAIL && loginPassword === ADMIN_PASSWORD) {
      localStorage.setItem('elevAIte_admin_auth', 'true')
      setIsAuthenticated(true)
      refresh()
      toast.success('Signed in as ElevAIte Admin')
    } else {
      setLoginError(`Invalid credentials. Use ${ADMIN_EMAIL} / password`)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('elevAIte_admin_auth')
    setIsAuthenticated(false)
    toast.info('Signed out')
  }

  const goTo = tab => {
    setActiveTab(tab)
    setSidebarOpen(false)
  }

  const newLeads = contacts.filter(c => c.status === 'New').length
  const pendingEnrollments = enrollments.filter(e => e.status === 'Pending').length

  // ── Login screen ──────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <>
        <Helmet><title>Admin Login | ElevAIte Academy</title></Helmet>
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden select-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10"
          >
            <div className="text-center mb-8">
              <div className="bg-white rounded-2xl p-3 w-fit mx-auto shadow-md mb-4 border border-slate-100">
                <img src="/logoacademy.png" alt="ElevAIte Academy" className="h-9 w-auto object-contain" />
              </div>
              <h1 className="font-display font-extrabold text-2xl text-white">ElevAIte Admin Panel</h1>
              <p className="text-slate-400 text-xs font-sans mt-1">Sign in to manage courses, blogs, webinars and corporate leads.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              {loginError && (
                <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-sans">{loginError}</div>
              )}

              <div>
                <label htmlFor="admin-email" className="block text-xs font-semibold text-slate-300 font-display mb-1.5">Admin Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="admin-email" type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                    required autoComplete="username"
                    className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs sm:text-sm font-sans focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-300 font-display mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="admin-password" type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
                    required autoComplete="current-password"
                    className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs sm:text-sm font-sans focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs sm:text-sm font-display shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
                <span>Sign In to Dashboard</span>
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-800/80 text-center text-[11px] text-slate-500 font-mono">
              Default credentials: <strong className="text-slate-300">{ADMIN_EMAIL}</strong> / <strong className="text-slate-300">password</strong>
            </div>
          </motion.div>
        </div>
      </>
    )
  }

  // ── Panel ─────────────────────────────────────────────────────
  const navGroups = [
    {
      label: 'OVERVIEW',
      items: [{ key: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard }],
    },
    {
      label: 'CONTENT',
      items: [
        { key: 'courses', label: 'Courses', Icon: BookOpen, count: courses.length },
        { key: 'blogs', label: 'Blog Posts', Icon: Newspaper, count: blogs.length },
        { key: 'webinars', label: 'Webinars', Icon: Video, count: webinars.length },
        { key: 'testimonials', label: 'Reviews', Icon: Quote, count: testimonials.length },
      ],
    },
    {
      label: 'LEADS',
      items: [
        {
          key: 'enrollments',
          label: 'Enrollments',
          Icon: GraduationCap,
          badge: pendingEnrollments > 0 ? `${pendingEnrollments} New` : null,
          count: enrollments.length,
        },
        { key: 'contacts', label: 'Enquiries', Icon: Inbox, badge: newLeads > 0 ? `${newLeads} New` : null },
      ],
    },
  ]

  const sidebar = (
    <>
      <div>
        <div className="flex items-center gap-3 pb-6 mb-6 border-b border-slate-800/80">
          <div className="bg-white rounded-xl p-2 border border-slate-200">
            <img src="/logoacademy.png" alt="ElevAIte Admin" className="h-7 w-auto object-contain" />
          </div>
          <div>
            <h2 className="font-display font-extrabold text-white text-base leading-tight">
              Elev<span className="text-cyan-400">AI</span>te
            </h2>
            <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Admin Panel</span>
          </div>
        </div>

        <nav className="space-y-6">
          {navGroups.map(group => (
            <div key={group.label}>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-display block mb-2 px-3">
                {group.label}
              </span>
              <div className="space-y-1">
                {group.items.map(item => (
                  <button
                    key={item.key}
                    onClick={() => goTo(item.key)}
                    aria-current={activeTab === item.key ? 'page' : undefined}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold font-display transition-colors cursor-pointer ${
                      activeTab === item.key ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <item.Icon size={16} />
                      {item.label}
                    </span>
                    {item.badge
                      ? <span className="text-[10px] font-bold bg-emerald-500 text-white px-2 py-0.5 rounded-full">{item.badge}</span>
                      : item.count !== undefined && (
                        <span className="text-[11px] font-mono font-bold bg-slate-800 px-2 py-0.5 rounded-full text-slate-300">{item.count}</span>
                      )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-800 text-xs">
        <a
          href="/" target="_blank" rel="noopener noreferrer"
          className="w-full mb-2.5 py-2.5 rounded-xl bg-slate-800/60 text-slate-300 font-semibold text-xs font-display hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5"
        >
          <ExternalLink size={13} />View live site
        </a>

        <div className="mb-3 px-1">
          <span className="text-[10px] text-slate-500 block font-mono">Signed in as</span>
          <div className="font-bold text-white truncate font-display">ElevAIte Admin</div>
          <div className="text-slate-400 text-[11px] truncate">{ADMIN_EMAIL}</div>
        </div>

        <button onClick={handleLogout} className="w-full py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-xs font-display hover:bg-slate-200 transition-colors cursor-pointer">
          Log out
        </button>
      </div>
    </>
  )

  return (
    <>
      <Helmet><title>Admin Dashboard | ElevAIte Academy</title></Helmet>

      <div className="min-h-screen bg-slate-100 flex font-sans">
        {/* Desktop sidebar */}
        <aside style={{ background: '#0F172A' }} className="hidden lg:flex w-64 flex-shrink-0 flex-col justify-between p-5 text-slate-300 border-r border-slate-800 sticky top-0 h-screen overflow-y-auto">
          {sidebar}
        </aside>

        {/* Mobile drawer */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-[9998] flex">
            <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }}
              style={{ background: '#0F172A' }}
              className="relative z-10 w-64 flex-shrink-0 flex flex-col justify-between p-5 text-slate-300 border-r border-slate-800 overflow-y-auto"
            >
              {sidebar}
            </motion.aside>
          </div>
        )}

        <div className="flex-1 min-w-0 flex flex-col">
          {/* Mobile top bar */}
          <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
            <button onClick={() => setSidebarOpen(o => !o)} aria-label="Toggle navigation" className="p-2 rounded-lg bg-slate-100 text-slate-700 cursor-pointer">
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <span className="font-display font-extrabold text-slate-900 text-sm">ElevAIte Admin</span>
            <button onClick={handleLogout} className="text-xs font-bold text-slate-600 font-display cursor-pointer">Log out</button>
          </div>

          <main className="flex-1 p-5 sm:p-8 lg:p-10 overflow-x-hidden">
            {activeTab === 'dashboard' && (
              <DashboardView
                courses={courses} blogs={blogs} webinars={webinars}
                contacts={contacts} enrollments={enrollments}
                onNavigate={goTo} onChanged={refresh}
              />
            )}
            {activeTab === 'courses' && <CoursesManager courses={courses} onChanged={refresh} />}
            {activeTab === 'blogs' && <BlogsManager blogs={blogs} onChanged={refresh} />}
            {activeTab === 'webinars' && <WebinarsManager webinars={webinars} onChanged={refresh} />}
            {activeTab === 'testimonials' && <TestimonialsManager testimonials={testimonials} onChanged={refresh} />}
            {activeTab === 'enrollments' && <EnrollmentsManager enrollments={enrollments} onChanged={refresh} />}
            {activeTab === 'contacts' && <ContactsManager contacts={contacts} onChanged={refresh} />}
          </main>
        </div>
      </div>
    </>
  )
}
