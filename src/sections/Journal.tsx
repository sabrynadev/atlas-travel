import { Eyebrow, Photo } from '../components/ui'
import { articles, type Article } from '../data/travel'

export default function Journal({ onArticle }: { onArticle: (article: Article) => void }) {
  return <section id="diario" className="section journal">
    <div className="wrap">
      <div className="journal-heading" data-reveal><Eyebrow>04 / Atlas Journal</Eyebrow><h2>Histórias para inspirar<br /><em>novos caminhos.</em></h2></div>
      <div className="journal-grid">
        {articles.map((article) => <article className="journal-card" key={article.title} data-reveal>
          <button className="journal-photo" type="button" aria-label={'Ler ' + article.title} onClick={() => onArticle(article)} data-pointer><Photo photo={article.photo} /></button>
          <div className="journal-byline"><span>{article.category}</span><small>{article.readingTime}</small></div>
          <h3>{article.title}</h3><p>{article.description}</p>
          <button className="text-link" type="button" aria-label={'Ler história — ' + article.title} onClick={() => onArticle(article)}>Ler história</button>
        </article>)}
      </div>
    </div>
  </section>
}
