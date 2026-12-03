import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Eyebrow, Photo } from './ui'
import { Overlay } from './Overlay'
import type { Article, Destination } from '../data/travel'

export type Detail = { kind: 'destination'; destination: Destination } | { kind: 'article'; article: Article } | { kind: 'essence' }

export default function Details({ detail, onClose, onPlan }: { detail: Detail; onClose: () => void; onPlan: (destination: string) => void }) {
  const [index, setIndex] = useState(0)
  return <Overlay titleId="detail-title" onClose={onClose} className="detail-overlay">
    {detail.kind === 'destination' && (() => {
      const { destination } = detail
      const total = destination.gallery.length
      return <>
        <div className="detail-cover">
          <Photo key={index} photo={destination.gallery[index]} sizes="(max-width: 900px) 96vw, 54rem" />
          <div className="gallery-controls">
            <button className="icon-button" type="button" aria-label="Foto anterior" onClick={() => setIndex((index + total - 1) % total)}><ChevronLeft size={21} /></button>
            <span aria-live="polite">{index + 1} / {total}</span>
            <button className="icon-button" type="button" aria-label="Próxima foto" onClick={() => setIndex((index + 1) % total)}><ChevronRight size={21} /></button>
          </div>
        </div>
        <div className="detail-copy">
          <Eyebrow>{destination.category}</Eyebrow><h2 id="detail-title">{destination.name}</h2>
          <p className="detail-intro">{destination.description}</p><p>{destination.details}</p>
          <h3>Experiências sugeridas</h3><ul>{destination.ideas.map((idea) => <li key={idea}>{idea}</li>)}</ul>
          <a className="button button-ink" href="#contato" onClick={() => onPlan(destination.name)}>Solicitar planejamento</a>
        </div>
      </>
    })()}
    {detail.kind === 'article' && <>
      <div className="detail-cover"><Photo photo={detail.article.photo} sizes="(max-width: 900px) 96vw, 54rem" /></div>
      <article className="detail-copy">
        <Eyebrow>{detail.article.category} · {detail.article.readingTime}</Eyebrow><h2 id="detail-title">{detail.article.title}</h2>
        <p className="detail-intro">{detail.article.description}</p>
        {detail.article.body.map(({ heading, text }) => <section key={heading}><h3>{heading}</h3><p>{text}</p></section>)}
      </article>
    </>}
    {detail.kind === 'essence' && <div className="detail-copy essence-detail">
      <Eyebrow>Nossa essência</Eyebrow><h2 id="detail-title">O extraordinário <em>está lá fora.</em></h2>
      <p className="detail-intro">Viajar é descobrir novas versões de si mesmo.</p>
      <p>Uma jornada começa com o que desperta a sua curiosidade. A proposta da ATLAS é conhecer seu ritmo, entender o que você gosta de descobrir e usar essas escolhas para desenhar o percurso.</p>
      <p>Dos lugares onde você quer demorar um pouco mais aos pequenos detalhes do caminho, cada escolha tem espaço no roteiro.</p>
      <a className="button button-ink" href="#experiencias" onClick={onClose}>Descubra as experiências</a>
    </div>}
  </Overlay>
}
