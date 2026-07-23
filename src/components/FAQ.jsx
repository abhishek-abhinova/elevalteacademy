import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { faqs } from '../data/data'

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.06 }}
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${open ? 'border-blue-200 shadow-md shadow-blue-50' : 'border-gray-100'}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 sm:p-6 text-left bg-white hover:bg-blue-50/30 transition-colors min-h-[56px]"
      >
        <span className="font-[Poppins] font-semibold text-[#0B1F3A] text-sm pr-4 leading-snug">{faq.q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}
          className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors ${open ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'}`}
        >
          <ChevronDown size={15} />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
          >
            <div className="px-4 sm:px-6 pb-5 text-gray-600 text-sm leading-relaxed font-[Inter] bg-white border-t border-gray-50 pt-4">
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
    <section className="section-pad bg-[#F8FAFC]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4 font-[Poppins]">
            <HelpCircle size={13} />Got Questions?
          </span>
          <h2 className="font-[Poppins] font-extrabold h-section text-[#0B1F3A] mb-4">
            Frequently Asked <span className="gradient-text-blue">Questions</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg font-[Inter]">
            Everything you need to know about ElevAIte Academy.
          </p>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((faq, i) => <FAQItem key={i} faq={faq} index={i} />)}
        </div>
      </div>
    </section>
  )
}
