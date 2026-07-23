import { Helmet } from 'react-helmet-async'
import Contact from '../components/Contact'
import FAQ from '../components/FAQ'

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact Us | ElevAIte Academy</title>
        <meta name="description" content="Get in touch with ElevAIte Academy for course inquiries, free counseling, and career guidance." />
      </Helmet>
      <div className="pt-20">
        <Contact />
        <FAQ />
      </div>
    </>
  )
}
