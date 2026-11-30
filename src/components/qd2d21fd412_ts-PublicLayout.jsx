import { useEffect } from 'react'
import ExistingFooter from '../q889a5a3bee_ts-ExistingFooter.jsx'
import PublicNavbar from './q0e3813fe2e_ts-PublicNavbar.jsx'

const pageTitles = {
  '/': 'Home',
  '/about': 'About Cedarline',
  '/personal-banking': 'Personal Finance',
  '/business-banking': 'Business Finance',
  '/digital-banking': 'Digital Access',
  '/services': 'Our Services',
  '/security': 'Security Centre',
  '/contact': 'Contact Cedarline',
  '/help': 'Help Centre',
  '/faq': 'Frequently Asked Questions',
  '/insights': 'Financial Insights',
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms and Conditions',
  '/q996a1ea10e_ts-Login': 'Sign in',
}

export default function PublicLayout({ children, pathname }) {
  useEffect(() => {
    const title = pageTitles[pathname] || (pathname.startsWith('/insights/') ? 'Financial Insights' : 'Page Not Found')
    document.title = `${title} | Cedarline`
  }, [pathname])

  return (
    <div className="public-site">
      <PublicNavbar pathname={pathname} />
      <main>{children}</main>
      <ExistingFooter />
    </div>
  )
}
