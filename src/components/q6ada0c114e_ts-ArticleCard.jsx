export default function ArticleCard({ article, featured = false }) {
  return (
    <article className={`public-article-card${featured ? ' is-featured' : ''}`}>
      <a href={`/insights/${article.slug}`} aria-label={`Read ${article.title}`}>
        <img src={article.image} alt={article.imageAlt} loading="lazy" />
      </a>
      <div className="public-article-card__body">
        <span className="public-eyebrow">{article.category}</span>
        <h2><a href={`/insights/${article.slug}`}>{article.title}</a></h2>
        <p>{article.excerpt}</p>
        <small>{article.date}</small>
        <a className="public-text-link" href={`/insights/${article.slug}`}>Read article <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  )
}
