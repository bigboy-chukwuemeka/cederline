import About from './pages/About.jsx'
import BusinessBanking from './pages/BusinessBanking.jsx'
import Contact from './pages/Contact.jsx'
import DigitalBanking from './pages/DigitalBanking.jsx'
import FAQ from './pages/FAQ.jsx'
import Help from './pages/Help.jsx'
import Home from './pages/Home.jsx'
import InsightArticle from './pages/InsightArticle.jsx'
import Insights from './pages/Insights.jsx'
import NotFound from './pages/NotFound.jsx'
import PersonalBanking from './pages/PersonalBanking.jsx'
import Privacy from './pages/Privacy.jsx'
import Security from './pages/Security.jsx'
import Services from './pages/Services.jsx'
import Terms from './pages/Terms.jsx'
import PublicLayout from './components/PublicLayout.jsx'
import './PublicSite.css'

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
