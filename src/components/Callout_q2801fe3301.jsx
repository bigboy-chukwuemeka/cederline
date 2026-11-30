export default function Callout({ title, text, href, label }) {
  return (
    <section className="public-callout">
      <div>
        <span className="public-eyebrow">CEDARLINE</span>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <a className="public-button public-button--light" href={href}>{label}</a>
    </section>
  )
}
