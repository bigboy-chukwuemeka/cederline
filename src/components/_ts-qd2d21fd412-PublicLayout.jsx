import { useEffect } from 'react'
import ExistingFooter from '../_ts-q889a5a3bee-ExistingFooter.jsx'
import PublicNavbar from './_ts-q0e3813fe2e-PublicNavbar.jsx'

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
  '/_ts-q996a1ea10e-Login': 'Sign in',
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
