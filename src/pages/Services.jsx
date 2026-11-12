import servicesImage from '../assets/images/services-finance.jpg'
import Callout from '../components/Callout.jsx'
import PageHero from '../components/PageHero.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { services } from '../data/publicContent.js'

export default function Services() {
  return (
    <>
      <PageHero
        image={servicesImage}
        imageAlt="Financial planning documents and a calculator on a desk"
        label="CEDARLINE SERVICES"
        title="Banking services designed around your needs."
        description="Explore Cedarline’s service categories and find the information most relevant to you."
        variant="services"
      />
      <section className="public-section public-services">
        <div className="public-section-heading">
          <span className="public-eyebrow">EXPLORE SERVICES</span>
          <h2>Start with the right information.</h2>
          <p>Browse information about personal banking, business services, payments and digital access.</p>
        </div>
        <div className="public-services__grid">{services.map((service) => <ServiceCard key={service.title} service={service} />)}</div>
      </section>
      <Callout title="Need help finding the right page?" text="Browse common questions or get in touch through the contact page." href="/help" label="Visit the Help Centre" />
    </>
  )
}
