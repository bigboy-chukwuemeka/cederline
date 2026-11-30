import teamImage from '../assets/images/_ts-q4eb405718c-about-team.jpg'
import Callout from '../components/_ts-q2801fe3301-Callout.jsx'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'

const values = [
  ['Integrity', 'Act with honesty and care in how information and services are presented.'],
  ['Transparency', 'Make banking information easier to understand, including its limitations.'],
  ['Accountability', 'Take responsibility for clear communication and thoughtful service.'],
  ['Responsibility', 'Support informed decisions with practical, considerate banking guidance.'],
  ['Customer focus', 'Keep the needs and circumstances of people and businesses in view.'],
]

export default function About() {
  return (
    <>
      <PageHero
        image={teamImage}
        imageAlt="A diverse group of professionals collaborating in a bright workplace"
        label="ABOUT CEDARLINE"
        title="Banking with clarity. Built around people."
        description="Discover the principles, approach and commitment behind Cedarline Bank."
        variant="editorial"
      />
      <section className="public-story">
        <span className="public-eyebrow">OUR STORY</span>
        <div>
          <h2>A considered approach to everyday finance.</h2>
          <p>Cedarline believes good banking starts with clarity. We aim to make everyday financial information easier to understand and to serve individuals and businesses with care, consistency and respect.</p>
          <p>Our approach brings together useful information, dependable service and thoughtful digital experiences, with the needs of our customers at the centre.</p>
        </div>
      </section>
      <section className="public-mission">
        <span className="public-eyebrow">OUR MISSION</span>
        <blockquote>“To make banking clearer, more accessible and dependable for individuals and businesses.”</blockquote>
      </section>
      <section className="public-section public-values">
        <div className="public-section-heading">
          <span className="public-eyebrow">OUR VALUES</span>
          <h2>Principles that guide our approach.</h2>
        </div>
        <div className="public-values__list">
          {values.map(([title, text], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="public-split">
        <div>
          <span className="public-eyebrow">OUR APPROACH</span>
          <h2>Useful, human and thoughtfully digital.</h2>
          <p>We approach everyday banking as a practical part of life, business financial services as a foundation for informed operations, and digital banking as a convenient channel that must be used carefully.</p>
          <p>Across each experience, our aim is to communicate plainly, respect privacy and make it easier to find the right information.</p>
        </div>
        <a className="public-button" href="/services">Explore Our Services</a>
      </section>
      <Callout title="Get to know Cedarline." text="Explore the service categories and information available on our website." href="/services" label="Explore Our Services" />
    </>
  )
}
