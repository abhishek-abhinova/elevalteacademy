
import { motion } from 'framer-motion'
import { deliveryWorkflow } from '../data/data'
import { Sparkles } from 'lucide-react'

export default function DeliveryWorkflow() {
  return (
    <section className="py-20 bg-slate-50/60 border-b border-slate-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4" />
            Enterprise Learning Framework
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900">
             Our Enterprise Training Delivery Process ⭐⭐⭐⭐⭐
          </h2>

          <p className="mt-5 text-slate-600 text-base max-w-2xl mx-auto">
            Every engagement follows a structured delivery framework—from discovery to impact reporting—
            ensuring customised learning aligned with your business goals.
          </p>
        </motion.div>

        <div className="hidden lg:flex items-start justify-between gap-2 mb-14">
          {deliveryWorkflow.map((item, index) => (
            <div key={index} className="flex items-center flex-1">
              <div className="group text-center flex flex-col items-center w-full">
                <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shadow-lg group-hover:scale-110 transition-all">
                  {item.step}
                </div>

                <h3 className="mt-5 font-bold text-slate-900 text-sm">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs text-slate-500 max-w-[150px] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {index !== deliveryWorkflow.length - 1 && (
                <div className="flex-1 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-200 rounded-full mx-2 mb-20"></div>
              )}
            </div>
          ))}
        </div>

        <div className="lg:hidden space-y-5">
          {deliveryWorkflow.map((item,index)=>(
            <div key={index} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  {item.step}
                </div>
                {index!==deliveryWorkflow.length-1 && (
                  <div className="w-1 flex-1 bg-blue-200 my-2"></div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 flex-1">
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-500 mt-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
