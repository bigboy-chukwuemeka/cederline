import insightsImage from '../assets/images/_ts-q92356ba56e-insights.jpg'
import ArticleCard from '../components/_ts-q6ada0c114e-ArticleCard.jsx'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'
import { insightArticles } from '../data/_ts-q3d23790f51-publicContent.js'

export default function Insights() {
  return (
    <>
      <PageHero
        image={insightsImage}
        imageAlt="Analyst reviewing financial data on a laptop"
        label="CEDARLINE INSIGHTS"
        title="Ideas for a clearer financial life."
        description="Explore practical perspectives on money management, business finance and digital banking."
        variant="insights"
      />
      <section className="public-section public-insights">
        <div className="public-section-heading">
          <span className="public-eyebrow">FEATURED ARTICLE</span>
          <h2>Financial education for everyday decisions.</h2>
          <p>Explore helpful perspectives for everyday money decisions, business planning and safer digital banking.</p>
        </div>
        <ArticleCard article={insightArticles[0]} featured />
        <div className="public-insights__latest">
          <div><span className="public-eyebrow">LATEST ARTICLES</span><h2>Read and learn.</h2></div>
          <div className="public-insights__grid">
            {insightArticles.slice(1).map((article) => <ArticleCard article={article} key={article.slug} />)}
          </div>
        </div>
      </section>
    </>
  )
}
