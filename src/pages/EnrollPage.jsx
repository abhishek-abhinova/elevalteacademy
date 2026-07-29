import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import {
  GraduationCap, CheckCircle2, ArrowRight,
  ShieldCheck, Phone, CalendarCheck, User, Copy, Check,
} from 'lucide-react'
import { usePublishedCourses } from '../lib/useStore'
import { addEnrollment, BATCH_PREFERENCES, EXPERIENCE_LEVELS, createSlug } from '../lib/store'
import { api } from '../lib/api'

const HIGHLIGHTS = [
  { Icon: ShieldCheck, title: 'Industry-recognised certificate', text: 'Issued on completion, plus global cert preparation.' },
  { Icon: CalendarCheck, title: 'Flexible live batches', text: 'Weekend and evening cohorts built around a full-time job.' },
  { Icon: User, title: '1-on-1 mentorship', text: 'Paired with a practitioner from a top engineering team.' },
]

export default function EnrollPage() {
  const { slug } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const courses = usePublishedCourses()

  const [submitted, setSubmitted] = useState(null)
  const [copied, setCopied] = useState(false)

  const {
    register, handleSubmit, reset, watch, setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '', email: '', phone: '', course: '',
      experience: '', batch: 'Weekend (Sat–Sun)',
      company: '', city: '', goals: '', consent: true,
    },
  })

  // Resolve the course the visitor arrived from: /enroll/:slug or ?course=…
  const requested = slug || searchParams.get('course') || ''
  const selectedCourse = courses.find(
    c => c.slug === requested || String(c.id) === requested || createSlug(c.title) === requested
  )

  // Preselect once the course list resolves.
  useEffect(() => {
    if (selectedCourse) setValue('course', selectedCourse.title)
  }, [selectedCourse, setValue])

  const chosenTitle = watch('course')

  const onSubmit = async values => {
    const result = addEnrollment(values)
    if (!result.ok) {
      toast.error(result.error || 'Could not save your application. Please try again.')
      return
    }

    // Mirror into the Laravel inbox when the API happens to be reachable.
    await api.submitContact({
      name: values.name,
      email: values.email,
      phone: values.phone,
      course: values.course,
      message: `[Enrolment ${result.item.reference}] ${values.experience} · ${values.batch}. ${values.goals || ''}`.trim(),
    }).catch(() => {})

    setSubmitted(result.item)
    reset()
    toast.success('Application received! Our admissions team will call you within 24 hours.')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const copyRef = () => {
    navigator.clipboard?.writeText(submitted.reference)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const fieldBase =
    'w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm text-slate-900 placeholder-slate-400 font-sans ' +
    'focus:outline-none focus:border-blue-500 focus:bg-white transition-colors'
  const cls = key => `${fieldBase} ${errors[key] ? 'border-rose-400' : 'border-slate-200'}`

  // ── Success screen ────────────────────────────────────────────
  if (submitted) {
    return (
      <>
        <Helmet><title>Application Received | ElevAIte Academy</title></Helmet>
        <section className="min-h-screen bg-slate-50 pt-32 pb-20 px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-12 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} strokeWidth={2.2} />
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mb-3">
              Application Received
            </h1>
            <p className="text-slate-500 font-sans text-sm sm:text-base mb-6 max-w-md mx-auto leading-relaxed">
              Thanks {submitted.name.split(' ')[0]} — your seat request for{' '}
              <strong className="text-slate-900">{submitted.course}</strong> is in. An admissions
              advisor will call you on {submitted.phone} within 24 hours.
            </p>

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-50 border border-dashed border-slate-300 mb-8">
              <span className="text-xs font-semibold text-slate-500 font-display">Reference</span>
              <span className="font-mono font-bold text-slate-900 tracking-wide">{submitted.reference}</span>
              <button
                onClick={copyRef}
                aria-label="Copy reference"
                className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 cursor-pointer transition-colors"
              >
                {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 mb-8 text-left">
              {['We review your profile', 'Advisor call & batch fit', 'Seat confirmation & payment link'].map((step, i) => (
                <div key={step} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] font-bold text-blue-600 font-display block mb-1">STEP {i + 1}</span>
                  <span className="text-xs text-slate-700 font-sans leading-snug">{step}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://wa.me/917349066514" target="_blank" rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold font-display hover:bg-emerald-700 transition-colors"
              >
                Chat on WhatsApp
              </a>
              <button
                onClick={() => { setSubmitted(null); navigate('/courses') }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm font-bold font-display hover:bg-slate-50 cursor-pointer transition-colors"
              >
                Browse more programs
              </button>
            </div>
          </motion.div>
        </section>
      </>
    )
  }

  // ── Enrollment form (Clean Header-less Layout) ─────────────────
  return (
    <>
      <Helmet>
        <title>{selectedCourse ? `Enroll — ${selectedCourse.title}` : 'Enroll'} | ElevAIte Academy</title>
        <meta name="description" content="Reserve your seat in an ElevAIte Academy executive masterclass. Flexible weekend batches, live mentorship and placement support." />
      </Helmet>

      {/* Main Form Section directly under Navbar */}
      <section className="bg-slate-50/70 pt-28 sm:pt-36 pb-16 sm:pb-24 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.6fr_1fr] gap-8 items-start">

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8"
          >
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 mb-1">Enrollment Application</h1>
            <p className="text-slate-500 text-xs sm:text-sm font-sans mb-6">
              Fields marked <span className="text-rose-500">*</span> are required. Takes about a minute.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-slate-700 font-display mb-1.5">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input id="name" className={cls('name')} placeholder="Your full name"
                  {...register('name', {
                    required: 'Please enter your name.',
                    minLength: { value: 2, message: 'That name looks too short.' },
                  })} />
                {errors.name && <p className="text-rose-600 text-[11px] font-sans mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-bold text-slate-700 font-display mb-1.5">
                  Phone / WhatsApp <span className="text-rose-500">*</span>
                </label>
                <input id="phone" className={cls('phone')} placeholder="10-digit mobile number"
                  {...register('phone', {
                    required: 'Please enter a phone number.',
                    pattern: { value: /^[\d+\-\s()]{10,15}$/, message: 'Enter a valid 10-digit number.' },
                  })} />
                {errors.phone && <p className="text-rose-600 text-[11px] font-sans mt-1">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block text-xs font-bold text-slate-700 font-display mb-1.5">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input id="email" type="email" className={cls('email')} placeholder="you@company.com"
                {...register('email', {
                  required: 'Please enter your email.',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' },
                })} />
              {errors.email && <p className="text-rose-600 text-[11px] font-sans mt-1">{errors.email.message}</p>}
            </div>

            <div className="mb-4">
              <label htmlFor="course" className="block text-xs font-bold text-slate-700 font-display mb-1.5">
                Program <span className="text-rose-500">*</span>
              </label>
              <select id="course" className={`${cls('course')} cursor-pointer`}
                {...register('course', { required: 'Please choose a program.' })}>
                <option value="">Select a program…</option>
                {courses.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                <option value="Not sure yet">Not sure yet — help me choose</option>
              </select>
              {errors.course && <p className="text-rose-600 text-[11px] font-sans mt-1">{errors.course.message}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="experience" className="block text-xs font-bold text-slate-700 font-display mb-1.5">
                  Work Experience <span className="text-rose-500">*</span>
                </label>
                <select id="experience" className={`${cls('experience')} cursor-pointer`}
                  {...register('experience', { required: 'Please select your experience level.' })}>
                  <option value="">Select…</option>
                  {EXPERIENCE_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                {errors.experience && <p className="text-rose-600 text-[11px] font-sans mt-1">{errors.experience.message}</p>}
              </div>

              <div>
                <label htmlFor="batch" className="block text-xs font-bold text-slate-700 font-display mb-1.5">Preferred Batch</label>
                <select id="batch" className={`${fieldBase} border-slate-200 cursor-pointer`} {...register('batch')}>
                  {BATCH_PREFERENCES.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="company" className="block text-xs font-bold text-slate-700 font-display mb-1.5">Current Company</label>
                <input id="company" className={`${fieldBase} border-slate-200`} placeholder="Optional" {...register('company')} />
              </div>
              <div>
                <label htmlFor="city" className="block text-xs font-bold text-slate-700 font-display mb-1.5">City</label>
                <input id="city" className={`${fieldBase} border-slate-200`} placeholder="Optional" {...register('city')} />
              </div>
            </div>

            <div className="mb-5">
              <label htmlFor="goals" className="block text-xs font-bold text-slate-700 font-display mb-1.5">
                What do you want to achieve?
              </label>
              <textarea id="goals" rows={4} className={`${fieldBase} border-slate-200 resize-y`}
                placeholder="e.g. Move into an ML engineering role within a year…" {...register('goals')} />
            </div>

            <label className="flex items-start gap-2.5 mb-6 cursor-pointer">
              <input type="checkbox" className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-blue-600 cursor-pointer" {...register('consent')} />
              <span className="text-[11px] text-slate-500 font-sans leading-relaxed">
                I agree to be contacted by ElevAIte Academy about this application by phone, email or WhatsApp.
              </span>
            </label>

            <button
              type="submit" disabled={isSubmitting}
              className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-sm disabled:opacity-70 cursor-pointer"
            >
              {isSubmitting
                ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><span>Submit Application</span><ArrowRight size={17} /></>}
            </button>

            <p className="text-center text-slate-400 text-[11px] mt-4 font-sans">
              No payment required now. Prefer to talk first?{' '}
              <Link to="/contact" className="text-blue-600 font-semibold hover:underline">Book a free counselling call</Link>.
            </p>
          </motion.form>

          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="space-y-4 lg:sticky lg:top-28"
          >
            {selectedCourse ? (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
                {selectedCourse.image && (
                  <div className="relative h-36 overflow-hidden">
                    <img src={selectedCourse.image} alt="" className="w-full h-full object-cover" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${selectedCourse.color || 'from-blue-900'} opacity-45`} />
                    {selectedCourse.badge && (
                      <span className="absolute top-3 right-3 bg-amber-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase font-display">
                        {selectedCourse.badge}
                      </span>
                    )}
                  </div>
                )}

                <div className="p-5">
                  <span className="text-[11px] font-bold text-blue-600 uppercase font-display">{selectedCourse.category}</span>
                  <h3 className="font-display font-bold text-slate-900 text-base mt-1 mb-3 leading-snug">{selectedCourse.title}</h3>

                  {(selectedCourse.skills || []).length > 0 && (
                    <>
                      <span className="text-[10px] font-bold text-slate-400 uppercase font-display block mb-2">Skills you'll master</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedCourse.skills.slice(0, 6).map(s => (
                          <span key={s} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">{s}</span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-5">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                  <GraduationCap size={22} />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base mb-1.5">
                  {chosenTitle ? chosenTitle : 'Choose your program'}
                </h3>
                <p className="text-slate-500 text-xs font-sans leading-relaxed">
                  Pick a program in the form, or let our advisors recommend one based on your experience and goals.
                </p>
              </div>
            )}

            <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-5 space-y-4">
              {HIGHLIGHTS.map(({ Icon, title, text }) => (
                <div key={title} className="flex gap-3">
                  <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} />
                  </span>
                  <div>
                    <div className="font-display font-bold text-slate-900 text-xs mb-0.5">{title}</div>
                    <div className="text-slate-500 text-[11px] font-sans leading-relaxed">{text}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="tel:+917349066514"
              className="flex items-center gap-3 p-4 rounded-3xl bg-slate-900 text-white hover:bg-slate-800 transition-colors"
            >
              <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                <Phone size={16} />
              </span>
              <div>
                <div className="font-display font-bold text-xs">Talk to admissions</div>
                <div className="text-slate-400 text-[11px] font-sans">+91 734 906 6514</div>
              </div>
            </a>
          </motion.aside>
        </div>
      </section>
    </>
  )
}
