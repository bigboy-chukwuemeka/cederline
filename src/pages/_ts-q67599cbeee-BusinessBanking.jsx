import businessImage from '../assets/images/_ts-q5d1ae7951b-business-banking.jpg'
import Callout from '../components/_ts-q2801fe3301-Callout.jsx'
import FAQList from '../components/_ts-q7e4c0e3e13-FAQList.jsx'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'
import { faqGroups } from '../data/_ts-q3d23790f51-publicContent.js'

const businessTopics = [
  ['01', 'Business account services', 'Explore ways to organise business income, expenses and financial records.'],
  ['02', 'Payments and transfers', 'Payment needs differ across organisations. Check recipient information and payment details carefully before authorising a transaction.'],
  ['03', 'Financial management', 'Clear financial records and regular cash-flow reviews can help businesses understand upcoming needs and make considered plans.'],
  ['04', 'Digital business banking', 'Digital tools can support everyday oversight. Access should be limited to authorised people and protected with sound security practices.'],
  ['05', 'Business security', 'Establish sensible access controls, review activity, and train staff to recognise suspicious payment or information requests.'],
]

export default function BusinessBanking() {
  return (
    <>
      <PageHero
        image={businessImage}
        imageAlt="Business owners reviewing plans together at a meeting table"
        label="BUSINESS BANKING"
        title="Financial services for business growth."
        description="Explore banking services designed to support businesses, financial management and everyday operations."
        variant="business"
      />
      <section className="public-section public-business-intro">
        <span className="public-eyebrow">BUSINESS BANKING</span>
        <h2>Built around the work of running a business.</h2>
        <p>From early-stage ventures to established organisations, financial management is part of the day-to-day. Explore guidance on the financial decisions and operational topics that matter to your business.</p>
      </section>
      <section className="public-business-list">
        {businessTopics.map(([number, title, text]) => (
          <article key={number}><span>{number}</span><div><h2>{title}</h2><p>{text}</p></div><span aria-hidden="true">↗</span></article>
        ))}
      </section>
      <section className="public-section public-business-faq">
        <div><span className="public-eyebrow">BUSINESS FAQ</span><h2>Questions from business owners.</h2><p>Explore common questions about business banking and everyday financial management.</p><a className="public-button" href="/contact">Find Help &amp; Support</a></div>
        <FAQList groups={[faqGroups[2]]} />
      </section>
      <Callout title="Explore Cedarline business banking." text="Find guidance on business finances, payments and online access." href="/contact" label="Find Help &amp; Support" />
    </>
  )
}
