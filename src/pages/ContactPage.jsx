import { Helmet } from 'react-helmet-async'
import Contact from '../components/Contact'
import FAQ from '../components/FAQ'

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact Us — Request 1-on-1 Program Consultation | ElevAIte Academy</title>
        <meta name="description" content="Get in touch with ElevAIte Academy for course inquiries, 1-on-1 executive consultation, and program details." />
      </Helmet>
      <Contact />
      <FAQ />
    </>
  )
}
