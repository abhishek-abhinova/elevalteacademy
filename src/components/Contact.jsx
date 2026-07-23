import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { Phone, Mail, MapPin, Send } from 'lucide-react'
import { courses } from '../data/data'

const SocialIcons = [
  { label: 'Instagram', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="17" height="17"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg> },
  { label: 'Facebook', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="17" height="17"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
  { label: 'Twitter / X', svg: <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
  { label: 'YouTube', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="17" height="17"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/></svg> },
  { label: 'LinkedIn', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="17" height="17"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1000))
    setSubmitted(true)
    toast.success("🎉 Thank you! We'll contact you within 24 hours.", { position: 'top-right', autoClose: 5000 })
    reset()
    setTimeout(() => setSubmitted(false), 6000)
  }

  return (
    <section className="section-pad bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block bg-blue-50 text-blue-600 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4 font-[Poppins]">
            Get In Touch
          </span>
          <h2 className="font-[Poppins] font-extrabold h-section text-[#0B1F3A] mb-4">
            Start Your <span className="gradient-text-blue">Journey Today</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto font-[Inter] px-2">
            Book a free counseling session and let our experts guide you to the right program.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">

          {/* ── Left: Info + Map + Social ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            {/* Phone */}
            <motion.a href="tel:+917349066514" whileHover={{ x: 3 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors group"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-white" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-[Inter] mb-0.5">Phone / WhatsApp</div>
                <div className="font-[Poppins] font-semibold text-[#0B1F3A] text-sm group-hover:text-blue-600 transition-colors">+91 7349066514</div>
              </div>
            </motion.a>

            {/* Email */}
            <motion.a href="mailto:info@elevaiteacademy.in" whileHover={{ x: 3 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors group"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-gray-400 font-[Inter] mb-0.5">Email</div>
                <div className="font-[Poppins] font-semibold text-[#0B1F3A] text-sm group-hover:text-blue-600 transition-colors truncate">info@elevaiteacademy.in</div>
              </div>
            </motion.a>

            {/* Location */}
            <motion.a href="https://www.google.com/maps/place/Mukunda+Brundhavan+Apartment/@13.0083749,77.728123,17z" target="_blank" rel="noopener noreferrer" whileHover={{ x: 3 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors group"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-white" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-[Inter] mb-0.5">Location</div>
                <div className="font-[Poppins] font-semibold text-[#0B1F3A] text-sm group-hover:text-blue-600 transition-colors">Mukunda Brundhavan Apt, Bengaluru ↗</div>
              </div>
            </motion.a>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg w-full" style={{ height: '220px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.4!2d77.728123!3d13.0083749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae111c5b92561f%3A0xdba6d509084a090b!2sMukunda%20Brundhavan%20Apartment!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%" height="100%" style={{ border: 0 }}
                allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ElevAIte Academy Location — Mukunda Brundhavan Apartment"
              />
            </div>

            {/* Social — Coming Soon */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gray-50 border border-dashed border-gray-200">
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-3 font-[Poppins] text-center">
                Follow Us — Coming Soon
              </p>
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                {SocialIcons.map(({ svg, label }) => (
                  <div key={label} className="relative group/tip">
                    <button disabled aria-label={label}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-300 cursor-not-allowed"
                    >
                      {svg}
                    </button>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#0B1F3A] text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover/tip:opacity-100 transition-opacity pointer-events-none font-[Inter] z-10">
                      Coming Soon
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#0B1F3A]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Right: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-100 flex flex-col items-center justify-center text-center min-h-[480px]"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center text-3xl sm:text-4xl mb-5 shadow-lg">✅</div>
                <h3 className="font-[Poppins] font-bold text-[#0B1F3A] text-xl sm:text-2xl mb-3">Message Sent!</h3>
                <p className="text-gray-500 font-[Inter] mb-6 max-w-xs text-sm sm:text-base">
                  Thank you for reaching out. Our counselor will contact you within 24 hours.
                </p>
                <a href="https://wa.me/917349066514" target="_blank" rel="noopener noreferrer"
                  className="btn-primary px-8 py-3 text-sm"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100"
              >
                <h3 className="font-[Poppins] font-bold text-[#0B1F3A] text-lg sm:text-xl mb-1">Book Free Counseling</h3>
                <p className="text-gray-400 text-xs sm:text-sm font-[Inter] mb-5 sm:mb-6">Fill in your details and we'll get back to you shortly.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 font-[Inter]">Full Name *</label>
                    <input {...register('name', { required: 'Name is required' })}
                      placeholder="Your full name" className="form-input" />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 font-[Inter]">Phone Number *</label>
                    <input {...register('phone', { required: 'Phone is required', pattern: { value: /^[0-9]{10}$/, message: 'Enter valid 10-digit number' } })}
                      placeholder="10-digit mobile number" className="form-input" />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 font-[Inter]">Email Address *</label>
                  <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Enter valid email' } })}
                    placeholder="your@email.com" type="email" className="form-input" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 font-[Inter]">Interested Course *</label>
                  <select {...register('course', { required: 'Please select a course' })} className="form-input">
                    <option value="">Select a course...</option>
                    {courses.map((c) => <option key={c.id} value={c.title}>{c.title}</option>)}
                    <option value="other">Other / Not Sure Yet</option>
                  </select>
                  {errors.course && <p className="text-red-500 text-xs mt-1">{errors.course.message}</p>}
                </div>

                <div className="mb-5 sm:mb-6">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 font-[Inter]">Message (Optional)</label>
                  <textarea {...register('message')}
                    placeholder="Tell us about your goals or any questions..."
                    rows={3} className="form-input resize-none" />
                </div>

                <motion.button type="submit" disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full py-3.5 sm:py-4 flex items-center justify-center gap-2 text-sm sm:text-base disabled:opacity-70"
                >
                  {isSubmitting
                    ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    : <><span>Send Inquiry</span><Send size={17} /></>
                  }
                </motion.button>

                <p className="text-center text-gray-400 text-xs mt-4 font-[Inter]">
                  Or WhatsApp us at{' '}
                  <a href="https://wa.me/917349066514" target="_blank" rel="noopener noreferrer"
                    className="text-green-500 font-semibold hover:underline"
                  >
                    +91 7349066514
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
