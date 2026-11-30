import securityImage from '../assets/images/_ts-q9a358b8090-security.jpg'
import Callout from '../components/_ts-q2801fe3301-Callout.jsx'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'

const tips = [
  ['Protecting your account', 'Review account activity regularly and act promptly if you notice something unusual.'],
  ['Password safety', 'Choose a long, unique password for banking and do not reuse it across other sites. A password manager can help.'],
  ['Secure login practices', 'Use your own trusted device, keep software up to date, and sign out when using a shared device.'],
  ['Phishing awareness', 'Treat unexpected messages requesting passwords, codes or urgent payments with caution. Verify the request independently.'],
  ['Fraud prevention', 'Pause before sending money or sharing information. Confirm changes to payment instructions using a known contact.'],
  ['Safe digital banking', 'Avoid public or unsecured networks for sensitive activity, and keep your devices protected with current updates.'],
  ['Privacy and personal information', 'Share only the information needed through trusted channels. Never disclose a one-time code to an unsolicited caller.'],
  ['Suspicious messages', 'Do not reply, open links or share sensitive information in response to an unexpected message. If you suspect account compromise, sign in directly and review your account activity.'],
]

export default function Security() {
  return (
    <>
      <PageHero
        image={securityImage}
        imageAlt="Digital security concept with a protected device and lock symbol"
        label="SECURITY CENTRE"
        title="Your security matters."
        description="Learn how to protect your banking information and recognise common financial threats."
        variant="security"
      />
      <section className="public-section public-security">
        <div className="public-security__lead">
          <span className="public-eyebrow">STAY ALERT. STAY INFORMED.</span>
          <h2>Simple habits make a meaningful difference.</h2>
          <p>Protecting your information starts with thoughtful everyday habits and staying alert to unexpected requests.</p>
        </div>
        <div className="public-security__list">
          {tips.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
      </section>
      <Callout title="Something feel suspicious?" text="Explore the Help Centre for guidance on account access and common questions." href="/help" label="Visit the Help Centre" />
    </>
  )
}
