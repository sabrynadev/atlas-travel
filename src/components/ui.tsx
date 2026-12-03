import type { CSSProperties, ReactNode } from 'react'
import { ArrowDown, Compass } from 'lucide-react'
import type { Photo as PhotoData } from '../data/travel'

export function CompassMark({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth=".8" />
      <circle cx="32" cy="32" r="13" stroke="currentColor" strokeWidth=".5" strokeDasharray="1 3" />
      <path d="M32 1v62M1 32h62M16 16l32 32m0-32L16 48" stroke="currentColor" strokeWidth=".6" />
      <path d="M32 11l4.6 16.4L53 32l-16.4 4.6L32 53l-4.6-16.4L11 32l16.4-4.6Z" stroke="currentColor" />
      <path d="M32 11v21l4.6-4.6Z" fill="currentColor" />
    </svg>
  )
}

export function Brand({ interactive = true, dark = false }: { interactive?: boolean; dark?: boolean }) {
  const content = <><CompassMark className="brand-mark" /><span><span className="brand-name">ATLAS</span><span className="brand-caption">Travel &amp; Experiences</span></span></>
  const className = 'brand' + (dark ? ' brand-dark' : '')
  return interactive
    ? <a className={className} href="#inicio" aria-label="ATLAS — Início">{content}</a>
    : <span className={className}>{content}</span>
}

const photoWidths: Record<string, number> = {
  dolomitas: 1672, atol: 1500, islandia: 1800, 'costa-islandia': 1800, 'jardim-japao': 1050,
}

export function Photo({ photo, priority = false, decorative = false, sizes, onLoad } : {
  photo: PhotoData; priority?: boolean; decorative?: boolean; sizes?: string; onLoad?: () => void
}) {
  const base = '/images/' + photo.file
  const isHero = photo.file === 'dolomitas'
  const width = photoWidths[photo.file] ?? 1300
  return <img src={base + '.webp'}
    srcSet={base + (isHero ? '-mobile.webp 800w, ' : '-compact.webp 640w, ') + base + '.webp ' + width + 'w'}
    sizes={sizes ?? '(max-width: 650px) 90vw, (max-width: 1050px) 45vw, 38vw'}
    width={width} height={isHero ? 941 : 850}
    alt={decorative ? '' : photo.alt}
    style={photo.position ? { objectPosition: photo.position } : undefined}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
    decoding="async" onLoad={onLoad} />
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={'eyebrow ' + className}>{children}</p>
}

export function ScrollCue() {
  return <a className="scroll-cue" href="#sobre"><span className="scroll-cue-icon"><ArrowDown size={15} /></span><span>Role para explorar</span></a>
}

export function Topography({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 500" className={className} aria-hidden="true" fill="none" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 19 }, (_, index) => (
        <path key={index} d="M-52 381C36 388 125 349 145 284s-33-132 11-175S287 79 339 111s101 33 141-12S551-6 635 18"
          style={{ '--offset': index } as CSSProperties} transform={'translate(' + (index * 11 - 116) + ' ' + (index * 13 - 87) + ')'} stroke="currentColor" strokeWidth=".65" />
      ))}
    </svg>
  )
}

export function Coordinate({ children }: { children: ReactNode }) {
  return <span className="coordinate"><Compass size={14} aria-hidden="true" />{children}</span>
}
