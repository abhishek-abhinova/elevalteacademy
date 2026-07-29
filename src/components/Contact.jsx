import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import {
  Phone, Mail, MapPin, Send, Check, ArrowUpRight, Sparkles,
  MessageSquare, ShieldCheck, CheckCircle2, Globe, Building2, User
} from 'lucide-react'
import { contactDetails } from '../data/data'
import { api } from '../lib/api'
import { addContact } from '../lib/store'
import { usePublishedCourses } from '../lib/useStore'

const SocialIcons = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/elevaite-academy', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
  { label: 'YouTube', href: '#', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/></svg> },
  { label: 'Instagram', href: '#', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg> },
  { label: 'Twitter / X', href: '#', svg: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
  { label: 'Facebook', href: '#', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm()
  const courses = usePublishedCourses()

  const onSubmit = async (values) => {
    try {
      addContact(values)
      await api.submitContact(values).catch(() => {})
      setSubmitted(true)
      toast.success("Thank you! Your enterprise inquiry has been received. Our lead advisor will contact you within 24 hours.", { position: 'top-right', autoClose: 5000 })
      reset()
      setTimeout(() => setSubmitted(false), 8000)
    } catch (err) {
      addContact(values)
      setSubmitted(true)
      toast.success("Thank you! Your inquiry has been received.", { position: 'top-right', autoClose: 5000 })
      reset()
    }
  }


  return (
    <div id="contact">
      {/* ── Hero Banner Header with AI Background Image ── */}
      <section className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 overflow-hidden select-none bg-slate-950 flex items-center justify-center min-h-[360px] sm:min-h-[420px]">
        
        {/* Full Bleed AI Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/contact_hero_ai.jpg" 
            alt="ElevAIte Enterprise Consultation Hub" 
            className="w-full h-full object-cover opacity-80 filter brightness-95 contrast-105"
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
              Enterprise Partnerships & Consultation
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white mb-4 tracking-tight leading-tight drop-shadow-md"
          >
            Ready to Build a{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
              Future-Ready Workforce?
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-slate-200 text-base sm:text-xl max-w-2xl mx-auto font-sans leading-relaxed drop-shadow-sm"
          >
            Reach out and let's design a custom enterprise upskilling program tailored to your goals and tech stack.
          </motion.p>

        </div>
      </section>


      {/* ── Main Section Grid ── */}
      <section className="py-16 sm:py-24 bg-slate-50/70 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">

            {/* ── Left Column: Official Contact Cards + Lead Info ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 flex flex-col gap-4"
            >
              {/* Official LinkedIn Profile Card */}
              <motion.a
                href="https://www.linkedin.com/company/elevaite-academy"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="flex items-center gap-4 p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-600/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94Z"/></svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-slate-400 font-sans font-medium mb-0.5 flex items-center justify-between">
                    <span>Official LinkedIn</span>
                    <span className="text-[10px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full font-bold flex items-center gap-0.5">Connect <ArrowUpRight size={10} /></span>
                  </div>
                  <div className="font-display font-bold text-slate-900 text-sm sm:text-base group-hover:text-blue-600 transition-colors truncate">
                    linkedin.com/company/elevaite-academy
                  </div>
                </div>
              </motion.a>

              {/* Phone / Call Card */}
              <motion.a
                href={`tel:${contactDetails.phone}`}
                whileHover={{ y: -3 }}
                className="flex items-center gap-4 p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-emerald-500/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Phone size={22} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-slate-400 font-sans font-medium mb-0.5 flex items-center justify-between">
                    <span>Direct Enterprise Line</span>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">Mon - Sat</span>
                  </div>
                  <div className="font-display font-bold text-slate-900 text-base group-hover:text-emerald-600 transition-colors">
                    {contactDetails.phone}
                  </div>
                </div>
              </motion.a>

              {/* Email Card */}
              <motion.a
                href={`mailto:${contactDetails.email}`}
                whileHover={{ y: -3 }}
                className="flex items-center gap-4 p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Mail size={22} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-slate-400 font-sans font-medium mb-0.5 flex items-center justify-between">
                    <span>Email Proposal Desk</span>
                    <span className="text-[10px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-bold">Fast Response</span>
                  </div>
                  <div className="font-display font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors truncate">
                    {contactDetails.email}
                  </div>
                </div>
              </motion.a>

              {/* Location Card */}
              <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-sans font-medium">Headquarters</div>
                    <div className="font-display font-bold text-slate-900 text-sm">
                      {contactDetails.headquarters}
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>

            {/* ── Right Column: Consultation Form ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 flex flex-col items-center justify-center text-center min-h-[500px]"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-6 shadow-sm">
                    <Check size={36} strokeWidth={2.5} />
                  </div>
                  
                  <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold font-display uppercase tracking-wider mb-3">
                    Proposal Request Received
                  </span>

                  <h3 className="font-display font-extrabold text-slate-900 text-2xl sm:text-3xl mb-3">
                    Thank You for Contacting ElevAIte Academy!
                  </h3>

                  <p className="text-slate-600 font-sans mb-8 max-w-md text-sm sm:text-base leading-relaxed">
                    Mitu Arora and our enterprise team will reach out directly within <strong className="text-slate-900">24 hours</strong> with program details and proposal options.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)] border border-slate-200/90"
                >
                  {/* Form Header */}
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                    <div>
                      <h3 className="font-display font-extrabold text-slate-900 text-xl sm:text-2xl">
                        Enquire Now
                      </h3>
                      <p className="text-slate-500 text-xs sm:text-sm font-sans mt-0.5">
                        Have questions about our masterclasses or enterprise training? Send us an enquiry below.
                      </p>
                    </div>

                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-cyan-700 bg-cyan-50 border border-cyan-200/80 px-3 py-1 rounded-full whitespace-nowrap font-display">
                      <Building2 className="w-3 h-3 text-cyan-600" />
                      Enquiry Desk
                    </span>
                  </div>

                  {/* Name & Organization Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 font-display">Full Name *</label>
                      <input
                        {...register('name', { required: 'Full name is required' })}
                        placeholder="e.g. Anand Kumar"
                        className="form-input rounded-2xl"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 font-display">Company / Organization *</label>
                      <input
                        {...register('company', { required: 'Company name is required' })}
                        placeholder="e.g. Enterprise Corp"
                        className="form-input rounded-2xl"
                      />
                      {errors.company && <p className="text-red-500 text-xs mt-1 font-medium">{errors.company.message}</p>}
                    </div>
                  </div>

                  {/* Email & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 font-display">Email Address *</label>
                      <input
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /^\S+@\S+$/i, message: 'Enter a valid email address' }
                        })}
                        placeholder="anand@company.com"
                        type="email"
                        className="form-input rounded-2xl"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 font-display">Phone Number *</label>
                      <input
                        {...register('phone', {
                          required: 'Phone number is required',
                          pattern: { value: /^[0-9+ ]{10,15}$/, message: 'Enter valid phone number' }
                        })}
                        placeholder="+91 98765 43210"
                        className="form-input rounded-2xl"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium">{errors.phone.message}</p>}
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div className="mb-6">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 font-display">Enquiry Details & Requirements</label>
                    <textarea
                      {...register('message')}
                      placeholder="Tell us about your training goals, course questions, or timeline..."
                      rows={3}
                      className="form-input rounded-2xl resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary w-full py-4 text-base font-semibold rounded-2xl flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(37,99,235,0.35)] disabled:opacity-70 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <Send size={18} />
                      </>
                    )}
                  </motion.button>

                  {/* Footer */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-5 text-[11px] font-medium text-slate-400">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> 100% Confidential
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-500" /> Dedicated Account Manager
                    </span>
                  </div>

                </form>
              )}
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  )
}
