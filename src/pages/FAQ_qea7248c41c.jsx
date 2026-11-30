import faqImage from '../assets/images/faq_qbfddf5f06b.jpg'
import Callout from '../components/Callout_q2801fe3301.jsx'
import FAQList from '../components/FAQList_q7e4c0e3e13.jsx'
import PageHero from '../components/PageHero_q42f1b86327.jsx'
import { faqGroups } from '../data/publicContent_q3d23790f51.js'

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
