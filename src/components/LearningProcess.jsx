import { motion } from 'framer-motion'
import { deliveryWorkflow, learningJourney } from '../data/data'
import {
  Sparkles, Target, GraduationCap, MessageSquare, CheckCircle2, Award, BookOpen
} from 'lucide-react'

const stageIcons = [Target, GraduationCap, MessageSquare, CheckCircle2, Award, BookOpen]

export default function LearningProcess() {
  return (
    <section className="py-16 sm:py-24 bg-slate-50/60 border-b border-slate-200/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        


        {/* ── 6-Stage Learning Journey Header (Seamless Section Flow - No Outer Box/Border) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold font-display uppercase tracking-wider mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            The Learner Experience
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-slate-900 tracking-tight mb-2">
            6-Stage <span className="gradient-text-blue">Learning Journey</span>
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm font-sans leading-relaxed">
            A six-stage path from orientation to certification, built around continuous feedback and measurable ROI.
          </p>
        </motion.div>

        {/* ── 6-Stage Responsive Grid (Direct on Section Background) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {learningJourney.map((stage, idx) => {
            const StageIcon = stageIcons[idx] || Target

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  {/* Header Row: Stage Icon + Step Pill */}
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <StageIcon size={20} />
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full font-display">
                      Stage 0{stage.stage}
                    </span>
                  </div>

                  {/* Stage Title */}
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1.5 group-hover:text-blue-600 transition-colors">
                    {stage.title}
                  </h4>

                  {/* Stage Description */}
                  <p className="text-slate-500 text-xs sm:text-sm font-sans leading-relaxed font-normal">
                    {stage.desc}
                  </p>
                </div>

                {/* Footer Phase Line */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>Phase 0{stage.stage} / 06</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
