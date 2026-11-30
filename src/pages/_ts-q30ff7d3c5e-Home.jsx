import personalImage from '../assets/images/_ts-q61e15d3581-personal-banking.jpg'
import businessImage from '../assets/images/_ts-q5d1ae7951b-business-banking.jpg'
import homeHeroImage from '../assets/images/_ts-q436954add0-contact.jpg'
import moneyImage from '../assets/images/_ts-q10b2772133-insight-money.jpg'
import articleBusinessImage from '../assets/images/_ts-q38a5833fdd-insight-business.jpg'
import articleDigitalImage from '../assets/images/_ts-qf07bcb11d4-insight-digital.jpg'

export default function Home() {
  return (
    <div className="cedarline-homepage">
      <section className="cedarline-hero" id="home">
        <div className="cedarline-hero__inner">
          <div className="cedarline-hero__content">
            <span className="cedarline-hero__eyebrow">Welcome to Cedarline Bank</span>
            <h1>Banking built around clarity and confidence.</h1>
            <p>Thoughtful banking for everyday life, business growth and digital convenience—designed to help you move forward with control.</p>
            <div className="cedarline-hero__actions">
              <a className="cedarline-button cedarline-button--primary" href="/services">Explore Banking</a>
              <a className="cedarline-button cedarline-button--secondary" href="/_ts-q996a1ea10e-Login">
                Access Your Account <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div className="cedarline-hero__media">
            <div className="cedarline-hero__image-wrap">
              <img alt="Two people having a professional conversation over a laptop in a bright office" src={homeHeroImage} />
            </div>
          </div>
        </div>
      </section>

      <section className="cedarline-services" id="services">
        <div className="cedarline-section-heading">
          <span className="cedarline-kicker">OUR SERVICES</span>
          <h2>Financial services designed around your life.</h2>
          <p>Whether you&apos;re an individual or a business, Cedarline provides thoughtful banking solutions designed to support your financial goals.</p>
        </div>
        <div className="cedarline-services__grid">
          <article className="cedarline-service-card">
            <div className="cedarline-service-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" /><path d="M5 18c1.6-2.8 4.2-4.2 7-4.2S17.4 15.2 19 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </div>
            <h3>Personal Banking</h3>
            <p>Everyday banking services designed around your personal financial needs.</p>
            <a href="/personal-banking">Learn More</a>
          </article>
          <article className="cedarline-service-card">
            <div className="cedarline-service-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M8 8.5h9.5a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5H8A2 2 0 0 1 6 16.5V10.5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.8" /><path d="M8 9V7.5A2.5 2.5 0 0 1 10.5 5H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </div>
            <h3>Business Banking</h3>
            <p>Practical financial services designed to support your business operations.</p>
            <a href="/business-banking">Learn More</a>
          </article>
          <article className="cedarline-service-card">
            <div className="cedarline-service-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><rect x="4" y="6" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" /><path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </div>
            <h3>Digital Banking</h3>
            <p>A convenient digital experience for managing your banking activities.</p>
            <a href="/digital-banking">Learn More</a>
          </article>
        </div>
      </section>

      <section className="cedarline-advantages" aria-label="Why choose Cedarline">
        <div className="cedarline-advantages__header"><span className="cedarline-kicker">Why Cedarline</span><h2>A more considered approach to banking.</h2></div>
        <div className="cedarline-advantages__grid">
          <article className="cedarline-advantage-card"><div className="cedarline-advantage-card__icon" aria-hidden="true">✓</div><h3>Dependable Banking</h3><p>Financial services designed around consistency and reliability.</p></article>
          <article className="cedarline-advantage-card"><div className="cedarline-advantage-card__icon" aria-hidden="true">i</div><h3>Clear Financial Information</h3><p>Understand your banking services and make informed decisions.</p></article>
          <article className="cedarline-advantage-card"><div className="cedarline-advantage-card__icon" aria-hidden="true">↗</div><h3>Convenient Digital Access</h3><p>Access your banking experience through a straightforward digital interface.</p></article>
          <article className="cedarline-advantage-card"><div className="cedarline-advantage-card__icon" aria-hidden="true">◎</div><h3>Customer-Focused Services</h3><p>Banking designed around the needs of individuals and businesses.</p></article>
        </div>
      </section>

      <section className="cedarline-feature cedarline-feature--individual" id="personal-banking">
        <div className="cedarline-feature__image cedarline-feature__image--individual"><img alt="Customer making a contactless card payment" src={personalImage} /></div>
        <div className="cedarline-feature__content"><span className="cedarline-kicker cedarline-kicker--dark">For Individuals</span><h2>Personal banking made simple.</h2><p>Manage your everyday financial activities with banking services designed around your needs.</p><a className="cedarline-button cedarline-button--primary cedarline-button--compact" href="/personal-banking">Explore Personal Banking</a></div>
      </section>
      <section className="cedarline-feature cedarline-feature--business" id="business-banking">
        <div className="cedarline-feature__image cedarline-feature__image--business"><img alt="Business owners reviewing plans together" src={businessImage} /></div>
        <div className="cedarline-feature__content"><span className="cedarline-kicker cedarline-kicker--dark">For Businesses</span><h2>Supporting businesses at every stage.</h2><p>Explore financial services designed to support business operations and financial management.</p><a className="cedarline-button cedarline-button--primary cedarline-button--compact" href="/business-banking">Explore Business Banking</a></div>
      </section>

      <section className="cedarline-security" id="security">
        <div className="cedarline-security__content">
          <div className="cedarline-security__badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5 18.5 5v6.5c0 4.2-2.7 8.1-6.5 10.5-3.8-2.4-6.5-6.3-6.5-10.5V5L12 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M9.5 12.5 11.2 14l3.4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div><h2>Your financial security deserves attention.</h2><p>We believe customers should have clear information about protecting their accounts and managing their banking activities responsibly.</p></div>
        </div>
        <ul className="cedarline-security__list"><li>Account protection</li><li>Secure login practices</li><li>Fraud prevention awareness</li><li>Privacy and data protection</li></ul>
        <a className="cedarline-button cedarline-button--security" href="/security">Learn About Security</a>
      </section>

      <section className="cedarline-insights">
        <div className="cedarline-section-heading cedarline-section-heading--inline"><span className="cedarline-kicker">Financial Insights</span><h2>Stay informed with Cedarline.</h2></div>
        <div className="cedarline-insights__grid">
          <article className="cedarline-insight-card"><img alt="Notebook and calculator used to plan finances" src={moneyImage} /><div className="cedarline-insight-card__body"><span>Money Management</span><h3>Smart Ways to Manage Your Money</h3><p>Practical considerations for building responsible financial habits.</p><a href="/insights/building-clearer-money-habits">Read More</a></div></article>
          <article className="cedarline-insight-card"><img alt="Business owners reviewing a financial plan" src={articleBusinessImage} /><div className="cedarline-insight-card__body"><span>Business</span><h3>Growing Your Business Responsibly</h3><p>Understand the importance of planning and managing business finances.</p><a href="/insights/planning-for-business-cash-flow">Read More</a></div></article>
          <article className="cedarline-insight-card"><img alt="Person using a phone for digital financial tasks" src={articleDigitalImage} /><div className="cedarline-insight-card__body"><span>Financial Literacy</span><h3>Understanding Digital Banking</h3><p>Learn about the role of digital banking in everyday financial management.</p><a href="/insights/safer-digital-banking-routines">Read More</a></div></article>
        </div>
      </section>

      <section className="cedarline-cta" id="contact">
        <div className="cedarline-cta__content"><h2>Discover a better banking experience.</h2><p>Explore the services and resources available through Cedarline Bank.</p></div>
        <div className="cedarline-cta__actions"><a className="cedarline-button cedarline-button--primary cedarline-button--light" href="/services">Explore Our Services</a><a className="cedarline-button cedarline-button--secondary cedarline-button--light" href="/_ts-q996a1ea10e-Login">Access Your Account</a></div>
      </section>
    </div>
  )
}
