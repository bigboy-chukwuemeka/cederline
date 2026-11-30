import { insightArticles } from '../data/_ts-q3d23790f51-publicContent.js'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'
import NotFound from './_ts-qbe90972744-NotFound.jsx'

export default function InsightArticle({ slug }) {
  const article = insightArticles.find((item) => item.slug === slug)
  if (!article) return <NotFound />

  return (
    <>
      <PageHero
        image={article.image}
        imageAlt={article.imageAlt}
        label={article.category}
        title={article.title}
        description={article.excerpt}
        variant="article"
      />
      <article className="public-article-content">
        <p className="public-article-note">Financial education · For general information only</p>
        {article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <a className="public-text-link" href="/insights">← Back to Financial Insights</a>
      </article>
    </>
  )
}
