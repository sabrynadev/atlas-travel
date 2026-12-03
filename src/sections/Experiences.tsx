import { useEffect, useState, type KeyboardEvent } from 'react'
import { Minus, Plus } from 'lucide-react'
import { CompassMark, Eyebrow, Photo } from '../components/ui'
import { experiences } from '../data/travel'

function fromHash() {
  const index = Number(window.location.hash.match(/^#experiencia-([1-4])$/)?.[1])
  return Number.isFinite(index) ? index - 1 : 0
}

export default function Experiences() {
  const [active, setActive] = useState(fromHash)
  useEffect(() => {
    const update = () => {
      if (!/^#experiencia-[1-4]$/.test(window.location.hash)) return
      setActive(fromHash())
      document.getElementById('experiencias')?.scrollIntoView()
    }
    window.addEventListener('hashchange', update)
    if (window.location.hash.startsWith('#experiencia-')) update()
    return () => window.removeEventListener('hashchange', update)
  }, [])

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const moves: Record<string, number> = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: experiences.length - 1 }
    if (!(event.key in moves)) return
    event.preventDefault()
    const next = (moves[event.key] + experiences.length) % experiences.length
    document.getElementById('experience-button-' + next)?.focus()
  }

  return <section id="experiencias" className="section experiences">
    <div className="wrap">
      <div className="experience-header" data-reveal><div><Eyebrow>03 / Além do destino</Eyebrow><h2>Não apenas lugares.<br /><em>Experiências.</em></h2></div><CompassMark /></div>
      <div className="experience-grid">
        <div className="experience-media" aria-hidden="true">
          {experiences.map((experience, index) => <div className={'experience-image ' + (index === active ? 'is-active' : '')} key={experience.title}><Photo photo={experience.photo} decorative /></div>)}
        </div>
        <div className="experience-list">
          {experiences.map(({ title, description, photo }, index) => <article className="experience-option" key={title}>
            <h3><button type="button" id={'experience-button-' + index} aria-expanded={active === index} aria-controls={'experience-content-' + index} onClick={() => setActive(index)} onKeyDown={(event) => move(event, index)}><span>{title}</span>{active === index ? <Minus size={20} /> : <Plus size={20} />}</button></h3>
            <div className="experience-content" hidden={active !== index} id={'experience-content-' + index}>
              <p>{description}</p><div className="experience-mobile-photo"><Photo photo={photo} /></div>
            </div>
          </article>)}
        </div>
      </div>
    </div>
  </section>
}
