import { useState } from 'react'
import { Compass, Fingerprint, Map, Pause, Play, ScanLine } from 'lucide-react'
import { CompassMark, Coordinate, Eyebrow, Photo, Topography } from '../components/ui'
import { photos } from '../data/travel'

const words = ['Explore', 'Discover', 'Experience', 'Travel Beyond']

export function Marquee() {
  const [paused, setPaused] = useState(false)
  return <div className="marquee" data-paused={paused}>
    <p className="sr-only" lang="en">{words.join(' — ')}</p>
    <div className="marquee-track" aria-hidden="true">
      {[0, 1, 2, 3].map((copy) => <div className="marquee-group" key={copy}>
        {words.map((word) => <span key={word}>{word}<i /></span>)}
      </div>)}
    </div>
    <button className="marquee-control" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Reproduzir faixa editorial' : 'Pausar faixa editorial'}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
  </div>
}

export function About({ onEssence }: { onEssence: () => void }) {
  return <section id="sobre" className="section about">
    <Topography className="about-topography" />
    <div className="wrap about-grid">
      <div className="about-copy" data-reveal>
        <Eyebrow>01 / Nossa essência</Eyebrow>
        <h2>Viajar é descobrir novas versões <em>de si mesmo.</em></h2>
        <p>Acreditamos que viajar vai muito além de chegar a um destino. É sobre descobrir culturas, viver momentos inesperados e construir memórias que permanecem.</p>
        <p>Na ATLAS, cada jornada é pensada para transformar o extraordinário em parte da sua história.</p>
        <button className="button button-ink" type="button" onClick={onEssence}>Conheça nossa essência</button>
      </div>
      <figure className="about-figure" data-reveal>
        <div className="about-image">
          <div className="about-primary-photo" data-parallax><Photo photo={photos.lake} /></div>
          <div className="about-image-frame" aria-hidden="true" />
        </div>
        <div className="about-inset" data-parallax><Photo photo={photos.dolomitesTrail} sizes="(max-width: 650px) 44vw, 22vw" /></div>
        <CompassMark className="about-compass" />
        <figcaption><Coordinate>46°41′ N &nbsp; 12°05′ E</Coordinate><span>Lago di Braies, Itália</span></figcaption>
      </figure>
    </div>
  </section>
}

export function Cinematic() {
  return <section className="cinematic" aria-labelledby="cinematic-title">
    <div className="cinematic-photo" data-parallax><Photo photo={photos.icelandCoast} sizes="100vw" decorative /></div>
    <div className="cinematic-shade" aria-hidden="true" />
    <div className="cinematic-copy wrap" data-reveal>
      <CompassMark className="cinematic-mark" />
      <h2 id="cinematic-title">Algumas histórias<br /><em>só podem ser vividas.</em></h2>
      <p>O mundo é grande demais para ser apenas imaginado.</p>
    </div>
  </section>
}

const benefits = [
  { Icon: Compass, title: 'Curadoria exclusiva', description: 'Experiências selecionadas para diferentes estilos de viagem.' },
  { Icon: Map, title: 'Roteiros personalizados', description: 'Cada jornada pensada de acordo com suas preferências.' },
  { Icon: ScanLine, title: 'Atenção aos detalhes', description: 'Do planejamento às pequenas descobertas pelo caminho.' },
  { Icon: Fingerprint, title: 'Experiências autênticas', description: 'Uma conexão verdadeira com culturas, lugares e histórias.' },
]

export function Benefits() {
  return <section className="benefits" aria-label="Diferenciais da ATLAS">
    <div className="wrap benefits-grid">
      {benefits.map(({ Icon, title, description }) => <div className="benefit" key={title} data-reveal>
        <Icon aria-hidden="true" size={32} strokeWidth={1.2} /><h3>{title}</h3><p>{description}</p>
      </div>)}
    </div>
  </section>
}
