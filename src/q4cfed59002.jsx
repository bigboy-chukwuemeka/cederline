import About from './pages/q6302892b61.jsx'
import BusinessBanking from './pages/q67599cbeee.jsx'
import Contact from './pages/q76e53f1cf9.jsx'
import DigitalBanking from './pages/qa383494455.jsx'
import FAQ from './pages/qea7248c41c.jsx'
import Help from './pages/qd42a8fe5b9.jsx'
import Home from './pages/q30ff7d3c5e.jsx'
import InsightArticle from './pages/q78d9815c8b.jsx'
import Insights from './pages/qa67df71113.jsx'
import NotFound from './pages/qbe90972744.jsx'
import PersonalBanking from './pages/q32d40c54c4.jsx'
import Privacy from './pages/q6344122ec9.jsx'
import Security from './pages/q19a839835a.jsx'
import Services from './pages/qbb43a25489.jsx'
import Terms from './pages/q8f3024bea4.jsx'
import PublicLayout from './components/qd2d21fd412.jsx'
import './q03ca0c2306.css'

export default function PublicSite({ pathname }) {
  const route = pathname.replace(/\/+$/, '') || '/'
  const articleMatch = route.match(/^\/insights\/([^/]+)$/)
  let page

  switch (route) {
    case '/': page = <Home />; break
    case '/about': page = <About />; break
    case '/personal-banking': page = <PersonalBanking />; break
    case '/business-banking': page = <BusinessBanking />; break
    case '/digital-banking': page = <DigitalBanking />; break
    case '/services': page = <Services />; break
    case '/security': page = <Security />; break
    case '/contact': page = <Contact />; break
    case '/help': page = <Help />; break
    case '/faq': page = <FAQ />; break
    case '/insights': page = <Insights />; break
    case '/privacy': page = <Privacy />; break
    case '/terms': page = <Terms />; break
    default: page = articleMatch ? <InsightArticle slug={articleMatch[1]} /> : <NotFound />
  }

  return <PublicLayout pathname={route}>{page}</PublicLayout>
}
