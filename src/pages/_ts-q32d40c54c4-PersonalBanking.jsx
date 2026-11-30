import personalImage from '../assets/images/_ts-q61e15d3581-personal-banking.jpg'
import Callout from '../components/_ts-q2801fe3301-Callout.jsx'
import FAQList from '../components/_ts-q7e4c0e3e13-FAQList.jsx'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'
import { faqGroups } from '../data/_ts-q3d23790f51-publicContent.js'

const personalFaqs = [{
  title: 'Personal Banking',
  questions: faqGroups[1].questions.concat(faqGroups[4].questions.slice(0, 1)),
}]

export default function PersonalBanking() {
  return (
    <>
      <PageHero
        image={personalImage}
        imageAlt="Customer making a contactless card payment"
        label="PERSONAL BANKING"
        title="Everyday banking, made clearer."
        description="Explore banking services designed around your personal financial needs."
        variant="personal"
      />
      <section className="public-section public-intro">
        <span className="public-eyebrow">YOUR EVERYDAY</span>
        <h2>Financial information that starts with what matters to you.</h2>
        <p>Explore information on everyday account management, savings, payments and responsible money habits.</p>
      </section>
      <section className="public-topic-grid">
        <article id="everyday"><span>01 / EVERYDAY BANKING</span><h2>A clearer view of your day-to-day finances.</h2><p>Everyday banking can bring your routine financial activity together. Review account information regularly and keep your personal details up to date.</p></article>
        <article id="savings"><span>02 / SAVINGS</span><h2>Make room for future plans.</h2><p>Setting a savings goal and reviewing it over time can help build a responsible money-management routine.</p></article>
        <article id="payments"><span>03 / PAYMENTS &amp; TRANSFERS</span><h2>Understand each payment before you send.</h2><p>Before confirming a payment or transfer, check the recipient details and timing carefully.</p></article>
        <article id="digital"><span>04 / DIGITAL BANKING</span><h2>Convenience, with care.</h2><p>Digital access can make it easier to review account information. Use trusted devices and networks, keep login credentials private, and sign out on shared devices.</p><a className="public-text-link" href="/digital-banking">Explore Digital Banking ↗</a></article>
        <article id="security"><span>05 / ACCOUNT SECURITY</span><h2>Protect your personal information.</h2><p>Use a unique password, treat verification codes as private, and be cautious of unexpected requests. Visit the Security Centre for more practical guidance.</p><a className="public-text-link" href="/security">Visit the Security Centre ↗</a></article>
      </section>
      <section className="public-section public-faq-preview">
        <div className="public-section-heading"><span className="public-eyebrow">COMMON QUESTIONS</span><h2>Personal banking FAQs</h2></div>
        <FAQList groups={personalFaqs} />
        <a className="public-text-link" href="/faq">View all frequently asked questions ↗</a>
      </section>
      <Callout title="Explore your Cedarline banking experience." text="Sign in to manage your account and use your online banking tools." href="/_ts-q996a1ea10e-Login" label="Access Your Account" />
    </>
  )
}
