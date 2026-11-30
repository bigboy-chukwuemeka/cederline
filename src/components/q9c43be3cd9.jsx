const iconPaths = {
  '01': <><circle cx="12" cy="8" r="3.5" /><path d="M5 19c.9-3.1 3.3-5 7-5s6.1 1.9 7 5" /></>,
  '02': <><rect x="4" y="8" width="16" height="12" rx="1.5" /><path d="M9 8V5h6v3M4 12h16M10 12v2h4v-2" /></>,
  '03': <><path d="M12 3v18M17 7.5c0-1.4-1.8-2.5-4.5-2.5S8 6.1 8 7.5 9.8 10 12.5 10s4.5 1.1 4.5 2.5-1.8 2.5-4.5 2.5S8 13.9 8 12.5" /></>,
  '04': <><path d="M7 7h12l-3-3M17 17H5l3 3" /><path d="M19 7v4M5 17v-4" /></>,
  '05': <><rect x="6" y="3" width="12" height="18" rx="2" /><path d="M10 6h4M10 18h4" /></>,
  '06': <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></>,
  '07': <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-4 2v-6a7.5 7.5 0 1 1 17-3.5Z" /><path d="M9.5 10a2.5 2.5 0 1 1 4.4 1.6c-.9 1-1.9 1-1.9 2.4M12 17h.01" /></>,
  '08': <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 16.5A2.5 2.5 0 0 1 6.5 14H20M8 7h8M8 10h8" /></>,
}

export default function ServiceCard({ service }) {
  return (
    <article className="public-service-card">
      <span className="public-service-card__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          {iconPaths[service.icon]}
        </svg>
      </span>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <a href={service.href}>{service.link}</a>
    </article>
  )
}
