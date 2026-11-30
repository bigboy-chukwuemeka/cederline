import privacyImage from '../assets/images/_ts-q0a4732c089-privacy.jpg'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'

const sections = [
  ['Your information', 'Cedarline treats personal information with care and uses it to support customer relationships and banking services.'],
  ['Protecting your privacy', 'Keep your sign-in details private, use trusted devices when accessing online banking, and never share one-time verification codes.'],
  ['Privacy questions', 'For help with account access or online safety, visit the Help Centre or Security Centre.'],
]

export default function Privacy() {
  return (
    <>
      <PageHero
        image={privacyImage}
        imageAlt="Privacy document being reviewed at a professional desk"
        label="PRIVACY &amp; DATA"
        title="Privacy Policy"
        description="Your privacy matters. Learn about protecting your personal information when banking with Cedarline."
        variant="legal"
      />
      <article className="public-legal">
        {sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
      </article>
    </>
  )
}
