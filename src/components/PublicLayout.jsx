import { useEffect } from 'react'
import ExistingFooter from '../ExistingFooter.jsx'
import PublicNavbar from './PublicNavbar.jsx'

const pageTitles = {
  '/': 'Home',
  '/about': 'About Cedarline',
  '/personal-banking': 'Personal Banking',
  '/business-banking': 'Business Banking',
  '/digital-banking': 'Digital Banking',
  '/services': 'Banking Services',
  '/security': 'Security Centre',
  '/contact': 'Contact Cedarline',
  '/help': 'Help Centre',
  '/faq': 'Frequently Asked Questions',
  '/insights': 'Financial Insights',
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms and Conditions',
  '/login': 'Sign in',
}

export default function PublicLayout({ children, pathname }) {
  useEffect(() => {
    const title = pageTitles[pathname] || (pathname.startsWith('/insights/') ? 'Financial Insights' : 'Page Not Found')
    document.title = `${title} | Cedarline Bank`
  }, [pathname])

  return (
    <div className="public-site">
      <PublicNavbar pathname={pathname} />
      <main>{children}</main>
      <ExistingFooter />
    </div>
  )
}
