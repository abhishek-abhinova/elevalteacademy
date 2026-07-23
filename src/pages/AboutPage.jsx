import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { CheckCircle, Target, Eye, Heart } from 'lucide-react'
import { trainers } from '../data/data'
import { Link } from 'react-router-dom'

const values = [
  { icon: Target, title: 'Mission', desc: 'To democratize quality education and make world-class tech skills accessible to every professional in India and beyond.', color: 'from-blue-500 to-cyan-500' },
  { icon: Eye, title: 'Vision', desc: 'To become India\'s most trusted AI-focused EdTech platform, producing the next generation of tech leaders.', color: 'from-purple-500 to-blue-500' },
  { icon: Heart, title: 'Values', desc: 'Excellence, integrity, innovation, and student-first approach in everything we do.', color: 'from-orange-400 to-pink-500' },
]

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | ElevAIte Academy</title>
        <meta name="description" content="Learn about ElevAIte Academy's mission to transform careers through AI-focused education." />
      </Helmet>

      {/* Hero */}
      <section className="hero-bg pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block glass text-cyan-300 text-sm font-semibold px-4 py-2 rounded-full mb-6 font-[Poppins]">
                About ElevAIte Academy
              </span>
              <h1 className="font-[Poppins] font-extrabold text-5xl text-white mb-6 leading-tight">
                Transforming Careers Through <span className="gradient-text">AI-Powered</span> Education
              </h1>
              <p className="text-white/70 text-lg leading-relaxed font-[Inter] mb-8">
                Founded with a vision to bridge the gap between industry demands and professional skills, ElevAIte Academy has been at the forefront of tech education since its inception. We combine cutting-edge curriculum with expert mentorship to deliver real career outcomes.
              </p>
              <div className="flex gap-4">
                <Link to="/courses">
                  <button className="btn-primary px-8 py-3"><span>Explore Courses</span></button>
                </Link>
                <Link to="/contact">
                  <button className="btn-outline px-8 py-3">Contact Us</button>
                </Link>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80" alt="Team" className="w-full h-96 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission/Vision/Values */}
      <section className="section-pad bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${v.color} flex items-center justify-center mb-6`}>
                  <v.icon size={24} className="text-white" />
                </div>
                <h3 className="font-[Poppins] font-bold text-navy text-xl mb-3">{v.title}</h3>
                <p className="text-gray-500 font-[Inter] leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-[Poppins] font-extrabold text-4xl text-navy mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 font-[Inter] leading-relaxed">
                <p>ElevAIte Academy was born from a simple observation: the gap between what universities teach and what industries need is growing wider every year. Our founders, seasoned tech professionals from companies like Google, Microsoft, and Amazon, decided to bridge this gap.</p>
                <p>We started with a single AI course and a handful of students. Today, we've trained 5000+ professionals across India, with alumni placed in top companies worldwide. Our secret? We don't just teach — we mentor, guide, and support until you achieve your career goals.</p>
                <p>Every course is co-designed with industry partners, every instructor is an active practitioner, and every student gets personalized attention. That's the ElevAIte difference.</p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[['2020', 'Founded'], ['5000+', 'Alumni'], ['50+', 'Partners'], ['95%', 'Placement Rate']].map(([val, label]) => (
                  <div key={label} className="bg-blue-50 rounded-2xl p-4 text-center">
                    <div className="font-[Poppins] font-extrabold text-2xl text-blue-600">{val}</div>
                    <div className="text-gray-500 text-sm font-[Inter]">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&q=80" alt="Our story" className="rounded-3xl shadow-xl w-full h-96 object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-[Poppins] font-extrabold text-4xl text-navy mb-4">Meet Our <span className="gradient-text-blue">Expert Team</span></h2>
            <p className="text-gray-500 text-lg font-[Inter]">Industry practitioners who bring real-world experience to every session.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainers.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <img src={t.image} alt={t.name} className="w-full h-56 object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="font-[Poppins] font-bold text-navy">{t.name}</h3>
                  <p className="text-blue-600 text-sm font-[Inter] mb-1">{t.role}</p>
                  <p className="text-gray-400 text-xs font-[Inter]">{t.company} • {t.exp}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
