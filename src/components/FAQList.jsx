export default function FAQList({ groups }) {
  return groups.map((group) => (
    <section className="public-faq-group" key={group.title}>
      <h2>{group.title}</h2>
      <div className="public-accordion">
        {group.questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<span aria-hidden="true">+</span></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  ))
}
