import { Helmet } from 'react-helmet-async'
import Hero from '../components/Hero'
import TrustedBy from '../components/TrustedBy'
import Courses from '../components/Courses'
import Categories from '../components/Categories'
import WhyChoose from '../components/WhyChoose'
import LearningProcess from '../components/LearningProcess'
import Stats from '../components/Stats'
import Testimonials from '../components/Testimonials'
import Trainers from '../components/Trainers'
import Blog from '../components/Blog'
import FAQ from '../components/FAQ'
import CTABanner from '../components/CTABanner'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>ElevAIte Academy | Upskill. Reskill. ElevAIte Your Career.</title>
        <meta name="description" content="India's premier AI-focused EdTech platform. Learn AI, Data Science, Cloud Computing, Cyber Security and more with expert mentors and placement support." />
        <meta name="keywords" content="ElevAIte Academy, AI courses, Data Science, Cloud Computing, Cyber Security, EdTech India, online learning, career upskilling" />
        <meta property="og:title" content="ElevAIte Academy | Upskill. Reskill. ElevAIte Your Career." />
        <meta property="og:description" content="India's premier AI-focused EdTech platform. Expert-led programs for professionals who want to grow faster." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://elevaiteacademy.in" />
        <meta property="og:image" content="https://elevaiteacademy.in/logoacademy.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ElevAIte Academy | Upskill. Reskill. ElevAIte Your Career." />
        <meta name="twitter:description" content="India's premier AI-focused EdTech platform. Expert-led programs for professionals." />
        <meta name="twitter:image" content="https://elevaiteacademy.in/logoacademy.png" />
        <link rel="canonical" href="https://elevaiteacademy.in" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "ElevAIte Academy",
          "url": "https://elevaiteacademy.in",
          "logo": "https://elevaiteacademy.in/logoacademy.png",
          "contactPoint": { "@type": "ContactPoint", "telephone": "+91-7349066514", "contactType": "customer service" },
          "address": { "@type": "PostalAddress", "addressLocality": "Bengaluru", "addressCountry": "IN" },
          "sameAs": []
        })}</script>
      </Helmet>
      <Hero />
      <TrustedBy />
      <Courses />
      <Categories />
      <WhyChoose />
      <LearningProcess />
      <Stats />
      <Testimonials />
      <Trainers />
      <Blog />
      <FAQ />
      <CTABanner />
      <Contact />
    </>
  )
}
