import servicesImage from '../assets/images/services-finance_qa872e5fe5e.jpg'
import Callout from '../components/Callout_q2801fe3301.jsx'
import PageHero from '../components/PageHero_q42f1b86327.jsx'
import ServiceCard from '../components/ServiceCard_q9c43be3cd9.jsx'
import { services } from '../data/publicContent_q3d23790f51.js'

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
