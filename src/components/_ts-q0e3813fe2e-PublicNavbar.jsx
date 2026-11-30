import { useState } from 'react'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Personal Banking', href: '/personal-banking' },
  { label: 'Business Banking', href: '/business-banking' },
  { label: 'Digital Banking', href: '/digital-banking' },
  { label: 'Services', href: '/services' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function PublicNavbar({ pathname }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="public-header">
      <a className="public-brand" href="/" aria-label="Cedarline home">
        <span className="public-brand__mark" aria-hidden="true"><i /><i /><i /></span>
        Cedarline
      </a>
      <button
        aria-controls="public-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        className="public-menu-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
      </button>
      <nav className={`public-nav${menuOpen ? ' is-open' : ''}`} id="public-navigation" aria-label="Main navigation">
        {links.map((link) => {
          const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(`${link.href}/`))
          return (
            <a
              aria-current={isActive ? 'page' : undefined}
              className={isActive ? 'is-active' : ''}
              href={link.href}
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          )
        })}
        <details className="public-nav__more">
          <summary>More</summary>
          <div className="public-nav__dropdown">
            <a aria-current={pathname === '/security' ? 'page' : undefined} href="/security">Security Centre</a>
            <a aria-current={pathname === '/help' ? 'page' : undefined} href="/help">Help Centre</a>
            <a aria-current={pathname === '/faq' ? 'page' : undefined} href="/faq">Frequently Asked Questions</a>
            <a aria-current={pathname === '/insights' || pathname.startsWith('/insights/') ? 'page' : undefined} href="/insights">Financial Insights</a>
            <a aria-current={pathname === '/privacy' ? 'page' : undefined} href="/privacy">Privacy Policy</a>
            <a aria-current={pathname === '/terms' ? 'page' : undefined} href="/terms">Terms and Conditions</a>
          </div>
        </details>

        <a className="public-nav__login" href="/_ts-q996a1ea10e-Login">Login</a>
        <a className="public-nav__open" href="/open-account">Open Account</a>
      </nav>
    </header>
  )
}
