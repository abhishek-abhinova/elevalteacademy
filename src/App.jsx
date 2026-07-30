import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react'
import Lenis from '@studio-freight/lenis'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import Loader from './components/Loader'

const Home = lazy(() => import('./pages/Home'))
const CoursesPage = lazy(() => import('./pages/CoursesPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'))
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const CourseDetailPage = lazy(() => import('./pages/CourseDetailPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))

// Guaranteed instant scroll-to-top component for all page transitions
function ScrollToTop({ lenisRef }) {
  const { pathname, search } = useLocation()

  useLayoutEffect(() => {
    // Standard window & document scroll reset
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0

    // Reset Lenis smooth scroll engine position immediately
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
  }, [pathname, search, lenisRef])

  return null
}

function AppContent() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')
  const lenisRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || isAdminRoute) return

    const lenis = new Lenis({
      duration: 0.9,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })
    
    lenisRef.current = lenis
    let rafId

    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [isAdminRoute])

  // Cursor glow (desktop, fine-pointer only)
  useEffect(() => {
    if (isAdminRoute || !window.matchMedia('(pointer: fine)').matches) return

    const glow = document.createElement('div')
    glow.className = 'cursor-glow'
    document.body.appendChild(glow)

    let targetX = 0, targetY = 0, ticking = false
    const apply = () => {
      glow.style.left = targetX + 'px'
      glow.style.top = targetY + 'px'
      ticking = false
    }
    const move = (e) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!ticking) { ticking = true; requestAnimationFrame(apply) }
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => { window.removeEventListener('mousemove', move); glow.remove() }
  }, [isAdminRoute])

  if (isAdminRoute) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-white"><div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>}>
        <Routes>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/*" element={<AdminPage />} />
        </Routes>
      </Suspense>
    )
  }

  return (
    <>
      <ScrollToTop lenisRef={lenisRef} />
      <Loader />
      <Navbar />
      <main>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/resources/:slug" element={<BlogDetailPage />} />
            <Route path="/blog" element={<ResourcesPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/course/:slug" element={<CourseDetailPage />} />
            <Route path="/courses/:slug" element={<CourseDetailPage />} />
            <Route path="/enroll" element={<CoursesPage />} />
            <Route path="/enroll/:slug" element={<CourseDetailPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingButtons />
      <ToastContainer />
    </>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  )
}
