import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { Star, Quote } from 'lucide-react'
import { testimonials } from '../data/data'

export default function Testimonials() {
  return (
    <section className="section-pad bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block bg-orange-50 text-orange-500 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-4 font-[Poppins]">
            Student Success Stories
          </span>
          <h2 className="font-[Poppins] font-extrabold h-section text-[#0B1F3A] mb-4">
            What Our <span className="gradient-text">Alumni Say</span>
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto font-[Inter] px-2">
            Real stories from real professionals who transformed their careers with ElevAIte Academy.
          </p>
        </motion.div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            640:  { slidesPerView: 1, spaceBetween: 20 },
            768:  { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          className="pb-12"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={14} className="fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                  <Quote size={28} className="text-blue-100" />
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-5 font-[Inter] flex-1">"{t.text}"</p>

                <div className="flex items-center gap-3">
                  <img src={t.image} alt={t.name}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover ring-2 ring-blue-100 flex-shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div className="font-[Poppins] font-bold text-[#0B1F3A] text-sm truncate">{t.name}</div>
                    <div className="text-gray-500 text-xs truncate">{t.role}</div>
                  </div>
                  <div className="ml-auto flex-shrink-0">
                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium whitespace-nowrap">{t.course}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
