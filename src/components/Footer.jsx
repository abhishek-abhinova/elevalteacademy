import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ArrowRight, User } from 'lucide-react'
import { contactDetails } from '../data/data'

const footerLinks = {
  'Quick Links': [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Courses', path: '/courses' },
    { label: 'Resources', path: '/resources' },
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
    { label: 'Enterprise Case Studies', path: '/about' },
    { label: 'Emerging Tech Modules', path: '/courses' },
    { label: 'Governance Dashboards', path: '/about' },
    { label: 'Certifications', path: '/courses' },
    { label: 'Corporate Upskilling', path: '/contact' },
  ],
}

export default function Footer() {
  const location = useLocation()
  const hideCtaBanner = location.pathname.startsWith('/enroll') || location.pathname === '/courses'

  return (
    <footer style={{ background: '#09121F' }} className="relative overflow-hidden">
      <div className="h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-orange-400" />

      {/* CTA Banner (Hidden on Enrollment & Courses Pages) */}
      {!hideCtaBanner && (
        <div className="relative py-12 sm:py-16 border-b border-white/5">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 30% 50%,#2563EB 0%,transparent 50%),radial-gradient(circle at 70% 50%,#06B6D4 0%,transparent 50%)',
          }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
              <div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mb-2">
                  Ready to Build a <span className="gradient-text">Future-Ready</span> Workforce?
                </h3>
                <p className="text-white/60 font-sans text-sm sm:text-base">Join 800+ enterprise clients worldwide who transformed their talent with ElevAIte Academy.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Link to="/courses" className="w-full sm:w-auto">
                  <motion.button whileHover={{ scale: 1.04 }}
                    className="btn-primary w-full sm:w-auto px-7 py-3 flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <span>Explore Enterprise Tracks</span>
                    <ArrowRight size={15} />
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">

          {/* Brand — full width on mobile */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="inline-block mb-3">
              <img
                src="/logoacademy.png"
                alt="ElevAIte Academy"
                className="h-9 sm:h-12 w-auto object-contain"
                style={{ filter: 'drop-shadow(0 0 12px rgba(6,182,212,0.5)) drop-shadow(0 0 24px rgba(37,99,235,0.3))' }}
              />
            </Link>
            <p className="text-cyan-400 text-xs font-bold font-display uppercase tracking-wider mb-3">
              Learn. Elevate. Transform.
            </p>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed font-sans mb-5 max-w-xs">
              ElevAIte Academy is dedicated to providing world-class Corporate Online, Classroom Training, Cloud Labs and empowering professionals.
            </p>
            
            {/* Contact Specs */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 text-white/70 text-xs font-sans">
                <User size={13} className="text-amber-400 flex-shrink-0" />
                <span>{contactDetails.leadName} ({contactDetails.leadTitle})</span>
              </div>
              <a href={`tel:${contactDetails.phone}`} className="flex items-center gap-3 text-white/60 hover:text-white transition-colors text-xs font-sans">
                <Phone size={13} className="text-emerald-400 flex-shrink-0" />{contactDetails.phone}
              </a>
              <a href={`mailto:${contactDetails.email}`} className="flex items-center gap-3 text-white/60 hover:text-white transition-colors text-xs font-sans break-all">
                <Mail size={13} className="text-blue-400 flex-shrink-0" />{contactDetails.email}
              </a>
              <span className="flex items-center gap-3 text-white/60 text-xs font-sans">
                <MapPin size={13} className="text-cyan-400 flex-shrink-0" />{contactDetails.headquarters}
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-white text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path}
                      className="text-white/50 hover:text-cyan-400 text-xs sm:text-sm font-sans transition-colors inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs sm:text-sm font-sans text-center sm:text-left">
            © 2026 ElevAIte Academy. All rights reserved. <span className="mx-2 text-white/10">|</span> Developed by Abhinova
          </p>
          <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
            <Link to="/privacy" className="text-white/30 hover:text-white/60 text-xs font-sans transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
