import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import {
  BookOpen, Sparkles, CheckCircle2, ArrowRight,
  ShieldCheck, Phone, User, Building2, HelpCircle, ChevronDown,
  Clock, Send, MessageSquare, ArrowLeft,
} from 'lucide-react'
import { usePublishedCourses } from '../lib/useStore'
import { addContact, createSlug } from '../lib/store'
import { api } from '../lib/api'

const DEFAULT_FAQS = [
  {
    question: 'What enterprise delivery formats do you support for this program?',
    answer: 'We support live online instructor-led sessions, on-premise corporate classroom workshops, and blended self-paced models with 24/7 cloud lab access.'
  },
  {
    question: 'Are 24x7 cloud labs and code repositories included for learners?',
    answer: 'Yes, every enrolled engineering team member receives 24x7 access to cloud sandbox environments, session recordings, and production-ready code repositories.'
  },
  {
    question: 'Can the curriculum be customized for our enterprise tech stack?',
    answer: 'Absolutely. Our domain SMEs map and customize the curriculum directly to your organization’s tech stack, security policies, and active project requirements.'
  },
  {
    question: 'Will our team receive executive completion certificates?',
    answer: 'Yes, upon successfully completing capstone projects and post-assessments, team members receive official ElevAIte Academy Executive Certificates along with governance progress reports.'
  }
]

export default function CourseDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const courses = usePublishedCourses()

  const [submitted, setSubmitted] = useState(false)
  const [reference, setReference] = useState('')

  // Resolve course from slug or id
  const course = courses.find(
    c => (c.slug || createSlug(c.title)) === slug || String(c.id) === slug
  ) || courses[0]

  const {
    register, handleSubmit, reset, setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '', email: '', phone: '', company: '', message: '',
    },
  })

  useEffect(() => {
    if (course) {
      setValue('message', `Enquiry regarding ${course.title} program.`)
    }
  }, [course, setValue])

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white p-4">
        <h2 className="font-display font-bold text-2xl mb-4">Program Not Found</h2>
        <Link to="/courses" className="btn-primary px-6 py-2.5 text-xs">
          Explore All Programs
        </Link>
      </div>
    )
  }

  const courseSlug = course.slug || createSlug(course.title)
  const otherCourses = courses.filter(c => (c.slug || createSlug(c.title)) !== courseSlug).slice(0, 3)

  const onSubmit = async values => {
    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      company: values.company?.trim() || 'Corporate Client',
      role: 'Enterprise Lead',
      course: course.title,
      message: values.message?.trim() || `Enquiry regarding ${course.title} program.`,
      status: 'New',
    }

    const result = addContact(payload)
    if (!result.ok) {
      toast.error(result.error || 'Failed to submit enquiry. Please try again.')
      return
    }

    await api.submitContact({
      name: values.name,
      email: values.email,
      phone: values.phone,
      company: values.company,
      subject: `[Enquiry] ${course.title}`,
      message: `Course: ${course.title}. ${values.message || ''}`,
    }).catch(() => {})

    setReference(result.item?.reference || `REF-${Math.floor(100000 + Math.random() * 900000)}`)
    setSubmitted(true)
    reset()
    toast.success('Enquiry submitted successfully! Our advisor will contact you within 24 hours.')
  }

  return (
    <>
      <Helmet>
        <title>{`${course.title} | Corporate Upskilling | ElevAIte Academy`}</title>
        <meta name="description" content={`Master ${course.title} with ElevAIte Academy. Custom enterprise curriculum, live SME mentorship, 24x7 cloud labs.`} />
      </Helmet>

      {/* ── Executive Hero Header ── */}
      <section className="pt-28 sm:pt-36 pb-16 bg-slate-950 text-white relative overflow-hidden select-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.18)_0%,rgba(6,182,212,0.08)_50%,transparent_80%)] blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Back to Courses Link */}
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 text-xs font-semibold font-display mb-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back to All Programs
          </Link>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Header Specs */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="bg-blue-950/80 border border-blue-500/40 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full font-display">
                  {course.category}
                </span>
                {course.badge && (
                  <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider font-display flex items-center gap-1 shadow-md">
                    <Sparkles size={12} /> {course.badge}
                  </span>
                )}
                <span className="text-slate-400 text-xs font-mono">
                  {course.duration} Program
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-5 leading-tight tracking-tight">
                {course.title}
              </h1>

              <p className="text-slate-300 text-base sm:text-lg font-sans mb-8 leading-relaxed max-w-2xl">
                {course.description || `Empower working professionals and tech leads to master production-grade ${course.title} architectures with live SME-led cohorts and 24x7 cloud labs.`}
              </p>

              {/* Action CTAs */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href="#enquiry-form"
                  className="btn-primary w-full sm:w-auto px-8 py-3.5 text-sm font-bold font-display shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  <span>Enquire Now</span>
                </a>

                <a
                  href="https://wa.me/917349066514"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30 text-sm font-bold font-display transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare size={16} className="text-emerald-400" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Course Banner Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl group">
                <img
                  src={course.image || '/blog_genai.jpg'}
                  alt={course.title}
                  onError={e => { e.target.src = '/blog_genai.jpg' }}
                  className="w-full h-72 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-800 text-xs font-sans text-slate-300 flex items-center justify-between">
                  <span className="font-bold text-white font-display">Target Audience:</span>
                  <span>Working Engineers & Tech Leads</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ── Main Detail Content & B2B Enquiry Section ── */}
      <section className="py-16 sm:py-20 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
            
            {/* Left Main Details Column */}
            <div className="lg:col-span-7 space-y-10">
              
              {/* Program Highlights */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-6">
                <h3 className="font-display font-extrabold text-xl text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-blue-600" />
                  Program Key Highlights
                </h3>

                <div className="space-y-4 text-sm text-slate-700 font-sans">
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 font-display block">1-on-1 SME Mentorship</strong>
                      <span>Direct guidance and code reviews from senior MNC architects and domain experts.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 font-display block">24/7 Cloud Labs Access</strong>
                      <span>Hands-on practice in cloud sandbox environments, pre-configured code repos, and dataset pipelines.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 font-display block">Custom Enterprise Curriculum</strong>
                      <span>Tailored learning modules matched specifically to your corporate team's technical objectives.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 font-display block">Executive Governance Reports</strong>
                      <span>Comprehensive progress tracking and skill assessment reports shared with corporate L&D leadership.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills & Tools Mastered */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs">
                <h3 className="font-display font-extrabold text-xl text-slate-900 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  Tech Stack & Tools Mastered
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {(course.skills || []).map(skill => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-blue-50/80 text-blue-700 border border-blue-200/60 rounded-xl text-xs font-bold font-display shadow-2xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Program FAQs */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs">
                <h3 className="font-display font-extrabold text-xl text-slate-900 mb-6 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-blue-600" />
                  Frequently Asked Questions
                </h3>

                <div className="space-y-3">
                  {(Array.isArray(course.faqs) && course.faqs.length > 0
                    ? course.faqs
                    : DEFAULT_FAQS
                  ).map((faq, idx) => (
                    <details key={idx} className="group bg-slate-50 border border-slate-200/80 rounded-2xl overflow-hidden transition-all">
                      <summary className="p-4 flex items-center justify-between font-display font-bold text-xs sm:text-sm text-slate-900 cursor-pointer select-none">
                        <span>{faq.question}</span>
                        <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" />
                      </summary>
                      <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-600 font-sans border-t border-slate-100/80 leading-relaxed">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </div>

            </div>

            {/* Right B2B Corporate Enquiry Form Desk */}
            <div className="lg:col-span-5" id="enquiry-form">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xl sticky top-28">
                
                <div className="mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold font-display uppercase tracking-wider mb-2.5">
                    <Building2 size={13} /> Executive Enquiry Desk
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 leading-tight">
                    Enquire Now
                  </h3>
                  <p className="text-slate-500 text-xs font-sans mt-2.5 leading-relaxed">
                    Request detailed program syllabus, batch schedules, and fee structure for {course.title}.
                  </p>
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle2 size={24} />
                    </div>
                    <h4 className="font-display font-extrabold text-lg text-emerald-950">
                      Enquiry Submitted!
                    </h4>
                    <p className="text-xs text-emerald-800 font-sans">
                      Thank you for your interest in the <strong className="font-bold">{course.title}</strong> program.
                    </p>
                    <div className="p-3 bg-white rounded-xl border border-emerald-200 text-xs font-mono text-emerald-900 font-bold">
                      Ref: {reference}
                    </div>
                    <p className="text-[11px] text-emerald-700 font-sans">
                      Our corporate academic advisor will reach out within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold font-display hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 font-sans text-xs">
                    <div>
                      <label className="block text-slate-700 font-bold font-display mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        {...register('name', { required: 'Please enter your full name.' })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      />
                      {errors.name && <p className="text-rose-600 text-[11px] mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold font-display mb-1">
                        Corporate / Work Email *
                      </label>
                      <input
                        type="email"
                        placeholder="rahul@company.com"
                        {...register('email', {
                          required: 'Please enter your corporate email.',
                          pattern: { value: /^\S+@\S+$/i, message: 'Enter a valid email address.' },
                        })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      />
                      {errors.email && <p className="text-rose-600 text-[11px] mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold font-display mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        {...register('phone', { required: 'Please enter your contact phone number.' })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      />
                      {errors.phone && <p className="text-rose-600 text-[11px] mt-1">{errors.phone.message}</p>}
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold font-display mb-1">
                        Company / Organization Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Enterprise Client Pvt Ltd"
                        {...register('company')}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold font-display mb-1">
                        Enquiry Requirements / Notes
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about your team's specific requirements..."
                        {...register('message')}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full py-3.5 text-xs font-bold font-display shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <Send size={15} />
                      <span>{isSubmitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}</span>
                    </button>

                    <div className="pt-2 text-center">
                      <span className="text-slate-400 text-[11px]">Or connect directly via</span>
                      <a
                        href="https://wa.me/917349066514"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 flex items-center justify-center gap-1.5 text-emerald-600 font-bold font-display text-xs hover:underline"
                      >
                        <MessageSquare size={14} /> Enquire via WhatsApp (+91 734 906 6514)
                      </a>
                    </div>
                  </form>
                )}

              </div>
            </div>

          </div>

          {/* ── Other Specializations Grid ── */}
          {otherCourses.length > 0 && (
            <div className="mt-20 pt-12 border-t border-slate-200/80">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-slate-900">
                    Explore Other Specializations
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm font-sans mt-0.5">
                    Discover related enterprise programs for your engineering team.
                  </p>
                </div>
                <Link to="/courses" className="text-xs font-bold text-blue-600 hover:text-blue-700 font-display flex items-center gap-1">
                  View All <ArrowRight size={14} />
                </Link>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {otherCourses.map(item => {
                  const itemSlug = item.slug || createSlug(item.title)

                  return (
                    <Link
                      key={item.id}
                      to={`/course/${itemSlug}`}
                      className="group bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/40 transition-all flex flex-col h-full"
                    >
                      <div className="relative h-44 overflow-hidden bg-slate-100">
                        <img
                          src={item.image || '/blog_genai.jpg'}
                          alt={item.title}
                          onError={e => { e.target.src = '/blog_genai.jpg' }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[11px] font-bold px-2.5 py-0.5 rounded-full text-slate-900 font-display">
                          {item.category}
                        </div>
                      </div>

                      <div className="p-5 flex flex-col flex-1 justify-between">
                        <h4 className="font-display font-bold text-slate-900 text-base mb-3 leading-snug group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </h4>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600 font-display mt-auto">
                          <span>View Program Details</span>
                          <ArrowRight size={14} />
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

        </div>
      </section>
    </>
  )
}
