import contactImage from '../assets/images/_ts-q436954add0-contact.jpg'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'

export default function Contact() {
  return (
    <>
      <PageHero
        image={contactImage}
        imageAlt="Colleagues having a welcoming conversation in a professional workplace"
        label="CONTACT CEDARLINE"
        title="We’re here to help."
        description="Choose a Cedarline resource for help with account access, security or banking services."
        variant="contact"
      />
      <section className="public-contact">
        <div className="public-contact__intro">
          <span className="public-eyebrow">CEDARLINE SUPPORT</span>
          <h2>Find the right place to start.</h2>
          <p>Whether you’re managing an account or exploring Cedarline services, our online resources can help you find the information you need.</p>
        </div>
        <aside className="public-contact__channels">
          <h2>Choose a topic</h2>
          <article><span>01 / ACCOUNT ACCESS</span><p>Sign in to access your Cedarline account.</p><a href="/_ts-q996a1ea10e-Login">Go to Login ↗</a></article>
          <article><span>02 / HELP &amp; GUIDANCE</span><p>Find practical answers about account access, payments and banking.</p><a href="/help">Visit the Help Centre ↗</a></article>
          <article><span>03 / SECURITY</span><p>Learn how to protect your information and recognise suspicious messages.</p><a href="/security">Visit the Security Centre ↗</a></article>
          <article><span>04 / BUSINESS BANKING</span><p>Explore Cedarline information for businesses.</p><a href="/business-banking">Explore Business Banking ↗</a></article>
        </aside>
      </section>
    </>
  )
}
