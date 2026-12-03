import { lazy, Suspense, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import type { Detail } from './components/Details'
import Hero from './sections/Hero'
import { About, Benefits, Cinematic, Marquee } from './sections/Editorial'
import Destinations from './sections/Destinations'
import Experiences from './sections/Experiences'
import Journal from './sections/Journal'
import Contact from './sections/Contact'
import { PointerDetail, useSiteMotion } from './hooks/useMotion'

const Details = lazy(() => import('./components/Details'))
const Planner = lazy(() => import('./sections/Planner'))

export default function App() {
  const [detail, setDetail] = useState<Detail | null>(null)
  const [selected, setSelected] = useState({ name: '', change: 0 })
  useSiteMotion()
  function plan(name: string) {
    setSelected((current) => ({ name, change: current.change + 1 }))
    setDetail(null)
  }
  return <>
    <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo" tabIndex={-1}>
      <Hero />
      <Marquee />
      <About onEssence={() => setDetail({ kind: 'essence' })} />
      <Destinations onDestination={(destination) => setDetail({ kind: 'destination', destination })} />
      <Experiences />
      <Cinematic />
      <Suspense fallback={<section className="planner-loading" aria-label="Carregando planejador" />}><Planner onPlan={plan} /></Suspense>
      <Benefits />
      <Journal onArticle={(article) => setDetail({ kind: 'article', article })} />
      <Contact selected={selected} />
    </main>
    <Footer />
    <PointerDetail /><span className="pointer-detail" aria-hidden="true" />
    {detail && <Suspense><Details detail={detail} onClose={() => setDetail(null)} onPlan={plan} /></Suspense>}
  </>
}
