import termsImage from '../assets/images/_ts-qdbad61e80f-terms.jpg'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'

const sections = [
  ['Using this website', 'Use Cedarline’s website to explore banking services, access online account tools and find support resources.'],
  ['Account access', 'Keep your sign-in details confidential. When using a shared device, sign out of your account and close the browser when you are finished.'],
  ['Service information', 'Review the information provided for a service before using it. For help navigating Cedarline’s online resources, visit the Help Centre.'],
]

export default function Terms() {
  return (
    <>
      <PageHero
        image={termsImage}
        imageAlt="Legal documents arranged for review"
        label="CEDARLINE"
        title="Terms and Conditions"
        description="Information about using Cedarline’s website and online banking services."
        variant="legal"
      />
      <article className="public-legal">
        {sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
      </article>
    </>
  )
}
