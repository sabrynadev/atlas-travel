import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Brand } from './ui'
import { Overlay } from './Overlay'
import { navigation } from '../config/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  return <>
    <header className="site-header">
      <div className="header-inner wrap">
        <Brand />
        <nav className="desktop-nav" aria-label="Principal">
          {navigation.map(({ id, label }) => <a key={id} href={'#' + id} className="nav-link">{label}</a>)}
        </nav>
        <a className="header-cta button button-outline" href="#contato" data-magnet>Planejar minha viagem</a>
        <button className="mobile-toggle icon-button" type="button" aria-label="Abrir menu" aria-expanded={open} aria-controls={open ? 'mobile-nav' : undefined} onClick={() => setOpen(true)}><Menu size={24} strokeWidth={1.45} /></button>
      </div>
      <div className="page-progress" aria-hidden="true" />
    </header>
    {open && <Overlay titleId="mobile-title" onClose={() => setOpen(false)} className="menu-overlay">
      <div className="mobile-menu wrap">
        <Brand interactive={false} />
        <h2 className="sr-only" id="mobile-title">Menu principal</h2>
        <nav id="mobile-nav" aria-labelledby="mobile-title">
          {navigation.map(({ id, label }) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a className="button button-gold" href="#contato" onClick={() => setOpen(false)}>Planejar minha viagem</a>
      </div>
    </Overlay>}
  </>
}
