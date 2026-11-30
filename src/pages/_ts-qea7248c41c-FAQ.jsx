import faqImage from '../assets/images/_ts-qbfddf5f06b-faq.jpg'
import Callout from '../components/_ts-q2801fe3301-Callout.jsx'
import FAQList from '../components/_ts-q7e4c0e3e13-FAQList.jsx'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'
import { faqGroups } from '../data/_ts-q3d23790f51-publicContent.js'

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
