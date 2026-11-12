import faqImage from '../assets/images/faq.jpg'
import Callout from '../components/Callout.jsx'
import FAQList from '../components/FAQList.jsx'
import PageHero from '../components/PageHero.jsx'
import { faqGroups } from '../data/publicContent.js'

export default function FAQ() {
  return (
    <>
      <PageHero
        image={faqImage}
        imageAlt="Customer discussing a question with a professional advisor"
        label="FREQUENTLY ASKED QUESTIONS"
        title="Clear answers to common questions."
        description="Browse guidance on general, personal and business banking, digital access and security."
        variant="faq"
      />
      <section className="public-section public-faq-page"><FAQList groups={faqGroups} /></section>
      <Callout title="Couldn’t find your answer?" text="Visit the Help Centre for more guidance on Cedarline services and account access." href="/help" label="Visit the Help Centre" />
    </>
  )
}
