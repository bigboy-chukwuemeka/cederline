import digitalImage from '../assets/images/_ts-qbc7af429e0-digital-banking.jpg'
import Callout from '../components/_ts-q2801fe3301-Callout.jsx'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'

const digitalTopics = [
  ['01', 'Access on your terms', 'Digital banking makes it easier to reach account information across supported devices. Sign in through the Cedarline website on a trusted device.'],
  ['02', 'Manage your account', 'Sign in to review your account information and manage your online banking tools.'],
  ['03', 'Pay attention to every payment', 'Before authorising a payment or transfer, check the recipient and all displayed details carefully. Never proceed when a request feels unexpected.'],
  ['04', 'Keep your access secure', 'Use unique credentials, keep devices updated, and treat one-time verification codes as private. Sign out from shared devices.'],
]

export default function DigitalBanking() {
  return (
    <>
      <PageHero
        image={digitalImage}
        imageAlt="Professional using a smartphone and laptop for everyday digital tasks"
        label="DIGITAL BANKING"
        title="A more considered way to bank online."
        description="Explore how digital access can make banking more convenient—and how to use it thoughtfully."
        variant="digital"
      />
      <section className="public-section public-digital-intro">
        <span className="public-eyebrow">BANKING, IN YOUR FLOW</span>
        <h2>Clarity wherever you manage your money.</h2>
        <p>Sign in securely to access your Cedarline account and manage your banking online.</p>
        <a className="public-button" href="/_ts-q996a1ea10e-Login">Access Your Account</a>
      </section>
      <section className="public-digital-list">
        {digitalTopics.map(([number, title, text]) => (
          <article key={number}><span>{number}</span><div><h2>{title}</h2><p>{text}</p></div></article>
        ))}
      </section>
      <Callout title="Make online banking a little safer." text="Explore practical guidance for protecting your account and personal information." href="/security" label="Visit the Security Centre" />
    </>
  )
}
