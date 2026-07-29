import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle, MessageSquare, PhoneCall } from 'lucide-react'
import { Link } from 'react-router-dom'
import { faqs } from '../data/data'

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(index === 0)
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
        open 
          ? 'bg-white border-blue-500/40 shadow-lg shadow-blue-500/5' 
          : 'bg-white/80 border-slate-200/90 hover:border-slate-300'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 sm:p-6 text-left transition-colors cursor-pointer"
      >
        <span className="font-display font-bold text-slate-900 text-sm sm:text-base pr-4 leading-snug">
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            open ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
          }`}
        >
          <ChevronDown size={16} />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 sm:px-6 pb-6 text-slate-600 text-sm sm:text-base leading-relaxed font-sans border-t border-slate-100 pt-4">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="py-20 sm:py-24 bg-slate-50/60 border-b border-slate-200/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle size={14} className="text-blue-600" />
            Got Questions? We Have Answers
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-3">
            Frequently Asked <span className="gradient-text-blue">Questions</span>
          </h2>
          <p className="text-slate-600 text-base font-sans">
            Find fast answers to common questions about our masterclasses, mentorship, flexible schedules, and certifications.
          </p>
        </motion.div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 mb-12">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Help Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg">Still have questions?</h3>
              <p className="text-slate-500 text-xs sm:text-sm font-sans">Our academic advisors are available to assist you 1-on-1.</p>
            </div>
          </div>

          <a
            href="https://wa.me/917349066514"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary w-full sm:w-auto px-6 py-3 text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall size={15} />
              <span>Enquire Now</span>
            </motion.button>
          </a>
        </div>

      </div>
    </section>
  )
}
