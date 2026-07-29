import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ShieldCheck, Mail, Lock, CheckCircle2, FileText } from 'lucide-react'

export default function PrivacyPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | ElevAIte Academy</title>
        <meta name="description" content="ElevAIte Academy Privacy Policy - Learn how we collect, protect, and manage your personal data." />
      </Helmet>

      {/* Hero Header */}
      <section className="hero-bg pt-32 sm:pt-36 pb-16 sm:pb-20 relative overflow-hidden select-none">
        <div className="absolute top-1/4 -left-20 w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.25)_0%,transparent_70%)] blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 backdrop-blur-xl mb-6">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300 text-xs sm:text-sm font-semibold tracking-wider uppercase font-display">
              Data Security & Governance
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white mb-4 tracking-tight leading-tight">
            Privacy <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">Policy</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto font-sans">
            Safeguarding your personal data and protecting your privacy is our top priority.
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16 sm:py-24 bg-slate-50/70 border-b border-slate-200/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-6 sm:p-12 border border-slate-200/90 shadow-sm space-y-10 font-sans text-slate-700 text-sm sm:text-base leading-relaxed"
          >
            {/* Introduction */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900 mb-3 flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-600" />
                Introduction
              </h2>
              <p>
                Your trust in sharing personal data with us is deeply appreciated. Safeguarding the security of your data is of utmost importance. This document outlines the ways in which we collect, utilize, and ensure the protection of your personal data. It also delineates your rights concerning your personal data and provides guidance on how you can exercise those rights.
              </p>
            </div>

            {/* Who We Are */}
            <div className="pt-6 border-t border-slate-100">
              <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Who We Are
              </h2>
              <p className="mb-4">
                We are <strong>ElevAIteAcademy</strong>, an Accredited Training Organization (ATO) specializing in providing professional training certifications. Our focus is on assisting individuals across diverse industries in developing essential skills and expertise. We are dedicated to helping professionals gain recognition and foster growth within the corporate realm, with a particular emphasis on the dynamic IT industry.
              </p>
              <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-100 flex items-center gap-3 text-sm text-blue-900">
                <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <span>
                  If you have questions about how we process personal data, or would like to exercise your data subject rights, please email us at{' '}
                  <a href="mailto:info@elevaiteacademy.in" className="font-bold underline text-blue-700 hover:text-blue-900">
                    info@elevaiteacademy.in
                  </a>
                </span>
              </div>
            </div>

            {/* Personal Data Collection */}
            <div className="pt-6 border-t border-slate-100">
              <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
                Personal Data Collection
              </h2>
              <p className="mb-4">
                We gather personal data from you for various purposes, including:
              </p>
              <div className="space-y-3">
                {[
                  'Providing requested information or relevant content based on your demonstrated interests.',
                  'Initiating and completing commercial transactions for product and/or service purchases.',
                  'Fulfilling contracts entered into with you or the entity you represent.',
                  'Providing access to trial software and delivering requested free materials.',
                  'Ensuring the security and proper operation of our websites and business infrastructure.',
                  'Managing communication between you and us.'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold font-mono text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-slate-700 text-sm font-medium leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </section>
    </>
  )
}
