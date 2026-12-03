import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, Plus } from 'lucide-react'
import { Brand, CompassMark, Eyebrow, Photo, ScrollCue } from '../components/ui'
import { slides } from '../data/travel'
import { useMedia } from '../hooks/useMotion'

const sessionKey = 'atlas-intro-seen'
function needsIntro() {
  try { return !sessionStorage.getItem(sessionKey) } catch { return false }
}

export default function Hero() {
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const [index, setIndex] = useState(0)
  const [visiblePhoto, setVisiblePhoto] = useState(0)
  const [requested, setRequested] = useState(() => new Set([0]))
  const loaded = useRef(new Set([0]))
  const [playing, setPlaying] = useState(() => !reduced)
  const [interacting, setInteracting] = useState(false)
  const [visible, setVisible] = useState(() => !document.hidden)
  const [intro, setIntro] = useState(() => !reduced && needsIntro())
  const [progress, setProgress] = useState(0)
  const slide = slides[index]

  useEffect(() => {
    setRequested((current) => current.has(index) ? current : new Set([...current, index]))
    if (loaded.current.has(index)) setVisiblePhoto(index)
  }, [index])

  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  useEffect(() => {
    if (reduced) { setPlaying(false); setIntro(false) }
  }, [reduced])

  useEffect(() => {
    if (!intro) return
    const heroImage = document.querySelector<HTMLImageElement>('.hero-photo img')
    let active = true
    let lastFrame = 0
    let timer = 0
    const tasks = [
      heroImage?.decode(),
      document.fonts.load('500 4rem "Cormorant Garamond Variable"'),
      document.fonts.load('italic 500 4rem "Cormorant Garamond Variable"'),
      document.fonts.load('500 1rem "Manrope Variable"'),
    ]
    let settled = 0
    void Promise.allSettled(tasks.map((task) => Promise.resolve(task).finally(() => {
      settled += 1
      if (active) setProgress(Math.round((settled / tasks.length) * 100))
    }))).then(() => {
      if (!active) return
      try { sessionStorage.setItem(sessionKey, '1') } catch { /* optional storage */ }
      lastFrame = requestAnimationFrame(() => {
        timer = window.setTimeout(() => setIntro(false), 140)
      })
    })
    return () => {
      active = false
      cancelAnimationFrame(lastFrame)
      window.clearTimeout(timer)
    }
  }, [intro])

  useEffect(() => {
    if (!playing || interacting || !visible || intro) return
    const ticker = window.setTimeout(() => setIndex((index + 1) % slides.length), 7400)
    return () => window.clearTimeout(ticker)
  }, [index, playing, interacting, visible, intro])

  function changeSlide(step: number) {
    setIndex((current) => (current + step + slides.length) % slides.length)
  }

  return <>
    <div className={'intro ' + (intro ? 'intro-active' : '')} aria-hidden="true">
      <div className="intro-inner"><Brand interactive={false} /><div className="intro-track"><span style={{ width: progress + '%' }} /></div><span key={progress}>{progress}%</span></div>
    </div>
    <section className="hero" id="inicio" aria-label="Início" aria-roledescription="carrossel">
      {slides.map(({ photo, name }, i) => <div className={'hero-photo ' + (visiblePhoto === i ? 'hero-photo-active' : '')} key={name}>
        {requested.has(i) && <Photo photo={photo} decorative priority={i === 0} sizes="100vw" onLoad={() => {
          loaded.current.add(i)
          if (index === i) setVisiblePhoto(i)
        }} />}
      </div>)}
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner wrap">
        <div className={'hero-copy ' + (!intro ? 'hero-copy-ready' : '')}>
          <Eyebrow className="hero-eyebrow"><span />O mundo é a sua próxima história</Eyebrow>
          <h1><span className="hero-mask"><span>O extraordinário</span></span><span className="hero-mask"><em>está lá fora.</em></span></h1>
          <p>Viagens cuidadosamente planejadas para quem deseja descobrir o mundo de uma forma única.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#destinos" data-magnet>Explore destinos</a>
            <a className="button button-outline" href="#sobre" data-magnet>Descubra a ATLAS</a>
          </div>
        </div>
        <div className="hero-compass" aria-hidden="true"><span>N</span><CompassMark /><span>S</span></div>
        <div className="hero-bottom">
          <ScrollCue />
          <div className="slide-location" aria-live={playing ? 'off' : 'polite'}>
            <Plus size={15} strokeWidth={1.3} aria-hidden="true" />
            <div><strong>{slide.name} <span> / </span> {slide.country}</strong><small>{slide.coordinates}</small></div>
          </div>
          <div className="slide-controls" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}>
            <span className="slide-index" aria-label={'Imagem ' + (index + 1) + ' de ' + slides.length}>
              <b>{String(index + 1).padStart(2, '0')}</b><span /><span>{String(slides.length).padStart(2, '0')}</span>
            </span>
            <button className="icon-button slide-toggle" type="button" aria-label={playing ? 'Pausar reprodução' : 'Reproduzir slides'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
            <button className="icon-button" type="button" aria-label="Imagem anterior" onClick={() => changeSlide(-1)}><ChevronLeft size={19} /></button>
            <button className="icon-button" type="button" aria-label="Próxima imagem" onClick={() => changeSlide(1)}><ChevronRight size={19} /></button>
          </div>
        </div>
      </div>
    </section>
  </>
}
