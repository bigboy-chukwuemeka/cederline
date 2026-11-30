import About from './pages/_ts-q6302892b61-About.jsx'
import BusinessBanking from './pages/_ts-q67599cbeee-BusinessBanking.jsx'
import Contact from './pages/_ts-q76e53f1cf9-Contact.jsx'
import DigitalBanking from './pages/_ts-qa383494455-DigitalBanking.jsx'
import FAQ from './pages/_ts-qea7248c41c-FAQ.jsx'
import Help from './pages/_ts-qd42a8fe5b9-Help.jsx'
import Home from './pages/_ts-q30ff7d3c5e-Home.jsx'
import InsightArticle from './pages/_ts-q78d9815c8b-InsightArticle.jsx'
import Insights from './pages/_ts-qa67df71113-Insights.jsx'
import NotFound from './pages/_ts-qbe90972744-NotFound.jsx'
import PersonalBanking from './pages/_ts-q32d40c54c4-PersonalBanking.jsx'
import Privacy from './pages/_ts-q6344122ec9-Privacy.jsx'
import Security from './pages/_ts-q19a839835a-Security.jsx'
import Services from './pages/_ts-qbb43a25489-Services.jsx'
import Terms from './pages/_ts-q8f3024bea4-Terms.jsx'
import PublicLayout from './components/_ts-qd2d21fd412-PublicLayout.jsx'
import './_ts-q03ca0c2306-PublicSite.css'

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
