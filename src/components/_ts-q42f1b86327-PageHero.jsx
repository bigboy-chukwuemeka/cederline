export default function PageHero({ label, title, description, image, imageAlt, variant = 'standard', children }) {
  return (
    <section className={`public-hero public-hero--${variant}${image ? ' has-image' : ''}`}>
      <div className="public-hero__copy">
        {label && <span className="public-eyebrow">{label}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
      {image && (
        <div className="public-hero__image">
          <img src={image} alt={imageAlt || ''} />
        </div>
      )}
    </section>
  )
}
