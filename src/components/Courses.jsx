import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Clock, BarChart2, ArrowRight, Zap } from 'lucide-react'
import { courses } from '../data/data'

function CourseCard({ course, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="course-card gradient-border bg-white rounded-[20px] overflow-hidden shadow-md hover:shadow-2xl flex flex-col"
    >
      <div className="relative overflow-hidden h-44 sm:h-48 flex-shrink-0">
        <img
          src={course.image} alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${course.color} opacity-40`} />
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          <span className="bg-white/90 backdrop-blur-sm text-xs font-semibold px-2.5 py-1 rounded-full text-blue-700 font-[Poppins]">
            {course.category}
          </span>
          {course.badge && (
            <span className="bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full font-[Poppins]">
              {course.badge}
            </span>
          )}
        </div>
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <h3 className="font-[Poppins] font-bold text-[#0B1F3A] text-base sm:text-lg mb-3 leading-tight">{course.title}</h3>

        <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-500 mb-4">
          <span className="flex items-center gap-1.5">
            <Clock size={13} className="text-blue-500 flex-shrink-0" />{course.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <BarChart2 size={13} className="text-cyan-500 flex-shrink-0" />{course.level}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5">
          {course.skills.slice(0, 4).map((skill) => (
            <span key={skill} className="text-xs bg-blue-50 text-blue-700 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-medium">
              {skill}
            </span>
          ))}
        </div>

        <div className="flex gap-2 sm:gap-3 mt-auto">
          <Link to="/courses" className="flex-1">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="w-full py-2.5 rounded-xl border-2 border-blue-600 text-blue-600 text-xs sm:text-sm font-semibold font-[Poppins] hover:bg-blue-50 transition-colors"
            >
              View Details
            </motion.button>
          </Link>
          <Link to="/contact" className="flex-1">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="btn-primary w-full py-2.5 rounded-xl text-xs sm:text-sm"
            >
              <span>Apply Now</span>
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function Courses() {
  return (
    <section className="section-pad bg-[#F8FAFC]" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4 font-[Poppins]">
            <Zap size={13} />Featured Programs
          </span>
          <h2 className="font-[Poppins] font-extrabold h-section text-[#0B1F3A] mb-4">
            Industry-Leading <span className="gradient-text-blue">Courses</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto font-[Inter] px-2">
            Carefully crafted programs designed with industry experts to ensure you're job-ready from day one.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 mb-10 sm:mb-12">
          {courses.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center">
          <Link to="/courses">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="btn-primary inline-flex items-center gap-2 px-8 sm:px-10 py-3.5 sm:py-4 text-sm sm:text-base"
            >
              <span>View All Courses</span>
              <ArrowRight size={17} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
