import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ArrowRight, Send } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'react-toastify'

const footerLinks = {
  'Quick Links': [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Courses', path: '/courses' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ],
  'Courses': [
    { label: 'AI & Machine Learning', path: '/courses' },
    { label: 'Data Science', path: '/courses' },
    { label: 'Cloud Computing', path: '/courses' },
    { label: 'Cyber Security', path: '/courses' },
    { label: 'Generative AI', path: '/courses' },
  ],
  'Resources': [
    { label: 'Free Webinars', path: '/blog' },
    { label: 'Career Guide', path: '/blog' },
    { label: 'Interview Prep', path: '/blog' },
    { label: 'Certifications', path: '/courses' },
    { label: 'Alumni Network', path: '/about' },
  ],
}

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (!email) return
    toast.success('🎉 Subscribed successfully!', { position: 'top-right' })
    setEmail('')
  }

  return (
    <footer style={{ background: '#09121F' }} className="relative overflow-hidden">
      <div className="h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-orange-400" />

      {/* CTA Banner */}
      <div className="relative py-12 sm:py-16 border-b border-white/5">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%,#2563EB 0%,transparent 50%),radial-gradient(circle at 70% 50%,#06B6D4 0%,transparent 50%)',
        }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div>
              <h3 className="font-[Poppins] font-extrabold text-2xl sm:text-3xl text-white mb-2">
                Ready to <span className="gradient-text">ElevAIte</span> Your Career?
              </h3>
              <p className="text-white/60 font-[Inter] text-sm sm:text-base">Join 5000+ professionals who transformed their careers with us.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link to="/courses" className="w-full sm:w-auto">
                <motion.button whileHover={{ scale: 1.04 }}
                  className="btn-primary w-full sm:w-auto px-7 py-3 flex items-center justify-center gap-2 text-sm"
                >
                  <span>Explore Courses</span>
                  <ArrowRight size={15} />
                </motion.button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button whileHover={{ scale: 1.04 }}
                  className="btn-outline w-full sm:w-auto px-7 py-3 text-sm"
                >
                  Free Counseling
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">

          {/* Brand — full width on mobile */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="inline-block mb-5">
              <img
                src="/logoacademy.png"
                alt="ElevAIte Academy"
                className="h-9 sm:h-12 w-auto object-contain"
                style={{ filter: 'drop-shadow(0 0 12px rgba(6,182,212,0.5)) drop-shadow(0 0 24px rgba(37,99,235,0.3))' }}
              />
            </Link>
            <p className="text-white/50 text-sm leading-relaxed font-[Inter] mb-5 max-w-xs">
              India's premier AI-focused EdTech platform empowering professionals with industry-ready skills and career support.
            </p>
            <div className="space-y-2.5">
              <a href="tel:+917349066514" className="flex items-center gap-3 text-white/50 hover:text-white transition-colors text-sm font-[Inter]">
                <Phone size={13} className="text-cyan-400 flex-shrink-0" />+91 7349066514
              </a>
              <a href="mailto:info@elevaiteacademy.in" className="flex items-center gap-3 text-white/50 hover:text-white transition-colors text-sm font-[Inter] break-all">
                <Mail size={13} className="text-cyan-400 flex-shrink-0" />info@elevaiteacademy.in
              </a>
              <span className="flex items-center gap-3 text-white/50 text-sm font-[Inter]">
                <MapPin size={13} className="text-cyan-400 flex-shrink-0" />India — Online &amp; Offline
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-[Poppins] font-bold text-white text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path}
                      className="text-white/50 hover:text-cyan-400 text-xs sm:text-sm font-[Inter] transition-colors inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-white/5">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div>
              <h4 className="font-[Poppins] font-bold text-white mb-1 text-sm sm:text-base">Stay Updated</h4>
              <p className="text-white/50 text-xs sm:text-sm font-[Inter]">Get the latest courses, webinars, and career tips.</p>
            </div>
            <form onSubmit={handleNewsletter} className="flex gap-2 sm:gap-3 w-full lg:w-auto">
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 lg:w-64 xl:w-72 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm font-[Inter] focus:outline-none focus:border-blue-500 transition-colors min-w-0"
              />
              <motion.button type="submit" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                className="btn-primary px-4 sm:px-5 py-3 flex items-center gap-1.5 text-sm flex-shrink-0"
              >
                <span className="hidden sm:inline">Subscribe</span>
                <Send size={14} />
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs sm:text-sm font-[Inter] text-center sm:text-left">
            © {new Date().getFullYear()} ElevAIte Academy. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((item) => (
              <a key={item} href="#" className="text-white/30 hover:text-white/60 text-xs font-[Inter] transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
