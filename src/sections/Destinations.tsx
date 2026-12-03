import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { Eyebrow, Photo } from '../components/ui'
import { destinations, type Destination } from '../data/travel'
import { useMedia } from '../hooks/useMotion'

export default function Destinations({ onDestination }: { onDestination: (destination: Destination) => void }) {
  const rail = useRef<HTMLDivElement>(null)
  const [scroll, setScroll] = useState({ progress: 0, first: 0 })
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const node = rail.current
    if (!node) return
    const sync = () => {
      const firstCard = node.firstElementChild
      const secondCard = firstCard?.nextElementSibling
      if (!(firstCard instanceof HTMLElement) || !(secondCard instanceof HTMLElement)) return
      const range = node.scrollWidth - node.clientWidth
      const step = secondCard.offsetLeft - firstCard.offsetLeft
      setScroll({
        progress: range > 0 ? Math.min(1, node.scrollLeft / range) : 1,
        first: Math.min(destinations.length - 1, Math.round(node.scrollLeft / step)),
      })
    }
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(node)
    node.addEventListener('scroll', sync, { passive: true })
    return () => { observer.disconnect(); node.removeEventListener('scroll', sync) }
  }, [])

  function move(direction: number) {
    const node = rail.current
    if (!node) return
    const [first, second] = Array.from(node.children) as HTMLElement[]
    node.scrollBy({ left: (second.offsetLeft - first.offsetLeft) * direction, behavior: reduced ? 'instant' : 'smooth' })
  }

  return <section id="destinos" className="section destinations">
    <div className="wrap destination-heading" data-reveal>
      <div><Eyebrow>02 / Explore o mundo</Eyebrow><h2>Existe um mundo<br /><em>esperando por você.</em></h2></div>
      <p>Descubra lugares extraordinários e encontre o cenário da sua próxima história.</p>
    </div>
    <div className="wrap">
      <div ref={rail} className="destination-rail" id="destination-rail" aria-label="Destinos em destaque" onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1)
        }
      }}>
        {destinations.map((destination) => <article key={destination.id} className="destination-card">
          <button type="button" onClick={() => onDestination(destination)} className="destination-photo" aria-label={'Explorar ' + destination.name} data-pointer>
            <Photo photo={destination.gallery[0]} />
            <span className="destination-region">{destination.region}</span><span className="destination-plus" aria-hidden="true"><Plus size={20} /></span>
          </button>
          <div className="destination-meta">
            <p>{destination.category}</p><h3>{destination.name}</h3><span>{destination.description}</span>
          </div>
        </article>)}
      </div>
      <div className="rail-footer">
        <span className="rail-counter" aria-label={'Primeiro destino visível ' + (scroll.first + 1) + ' de ' + destinations.length}>{String(scroll.first + 1).padStart(2, '0')} / {String(destinations.length).padStart(2, '0')}</span>
        <div className="rail-progress" role="progressbar" aria-label="Progresso do carrossel" aria-valuenow={Math.round(scroll.progress * 100)}><span style={{ width: 14 + scroll.progress * 86 + '%' }} /></div>
        <div className="rail-controls">
          <button type="button" className="icon-button" aria-label="Destinos anteriores" aria-controls="destination-rail" disabled={scroll.progress < .005} onClick={() => move(-1)}><ChevronLeft size={20} /></button>
          <button type="button" className="icon-button" aria-label="Próximos destinos" aria-controls="destination-rail" disabled={scroll.progress > .995} onClick={() => move(1)}><ChevronRight size={20} /></button>
        </div>
      </div>
    </div>
  </section>
}
