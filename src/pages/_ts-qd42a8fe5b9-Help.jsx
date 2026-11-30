import { useState } from 'react'
import helpImage from '../assets/images/_ts-qccce83da9e-help.jpg'
import Callout from '../components/_ts-q2801fe3301-Callout.jsx'
import PageHero from '../components/_ts-q42f1b86327-PageHero.jsx'
import { helpArticles } from '../data/_ts-q3d23790f51-publicContent.js'

export default function Help() {
  const [query, setQuery] = useState('')
  const filtered = helpArticles.filter((article) => (
    `${article.title} ${article.text} ${article.category}`.toLowerCase().includes(query.trim().toLowerCase())
  ))

  return (
    <>
      <PageHero
        image={helpImage}
        imageAlt="Customer support team member ready to assist a customer"
        label="HELP CENTRE"
        title="Find the information you need."
        description="Search practical guidance for account access, payments, security and general banking."
        variant="help"
      >
        <label className="public-help-search">
          <span className="public-visually-hidden">Search help topics</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search help topics" />
          <span aria-hidden="true">⌕</span>
        </label>
      </PageHero>
      <section className="public-section public-help-results">
        <div className="public-section-heading">
          <span className="public-eyebrow">HELP TOPICS</span>
          <h2>{query ? `Results for “${query}”` : 'Popular questions and guidance'}</h2>
        </div>
        {filtered.length ? (
          <div className="public-help-list">
            {filtered.map((article) => <article key={article.title}><span>{article.category}</span><h3>{article.title}</h3><p>{article.text}</p></article>)}
          </div>
        ) : (
          <p className="public-empty-state">No matching help articles. Try another search or <a href="/contact">contact Cedarline</a>.</p>
        )}
      </section>
      <Callout title="Still need a hand?" text="Browse frequently asked questions for more information about Cedarline banking." href="/faq" label="Visit FAQs" />
    </>
  )
}
