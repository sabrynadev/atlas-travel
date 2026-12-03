import { ArrowUp } from 'lucide-react'
import { Brand } from './ui'
import { navigation, studioUrl } from '../config/site'
import { experiences } from '../data/travel'

export default function Footer() {
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-grid">
        <div><Brand /><p>Viagens cuidadosamente planejadas para quem deseja descobrir o mundo de uma forma única.</p></div>
        <nav aria-label="Navegação do rodapé"><h2>Explore</h2>{navigation.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}<a href="#diario">Diário de viagem</a></nav>
        <nav aria-label="Experiências no rodapé"><h2>Experiências</h2>{experiences.map(({ title }, index) => <a href={'#experiencia-' + (index + 1)} key={title}>{title}</a>)}</nav>
        <a className="back-top" href="#inicio"><span className="icon-button"><ArrowUp size={19} /></span>Voltar ao topo</a>
      </div>
      <div className="footer-baseline"><span>ATLAS — Travel &amp; Experiences</span><span>Projeto conceitual desenvolvido pela <a href={studioUrl} target="_blank" rel="noopener noreferrer">Nyx Studio</a>.</span></div>
    </div>
  </footer>
}
