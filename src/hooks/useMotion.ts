import { useEffect, useState } from 'react'

export function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const sync = () => setMatches(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [query])
  return matches
}

export function useSiteMotion() {
  useEffect(() => {
    const progress = document.querySelector<HTMLElement>('.page-progress')
    const header = document.querySelector<HTMLElement>('.site-header')
    const update = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight
      progress?.style.setProperty('--progress', String(range > 0 ? window.scrollY / range : 0))
      header?.classList.toggle('is-scrolled', window.scrollY > 32)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let disposed = false
    let requested = false
    let stop: (() => void) | undefined
    let cancelScheduled: (() => void) | undefined
    const start = () => {
      if (requested || !motion.matches) return
      requested = true
      void import('./scrollMotion').then(({ setupScrollMotion }) => {
        if (!disposed) stop = setupScrollMotion(update)
      }).catch(() => { requested = false })
    }
    const schedule = () => {
      if (requested || !motion.matches || cancelScheduled) return
      if (typeof window.requestIdleCallback === 'function') {
        const scheduled = window.requestIdleCallback(start, { timeout: 900 })
        cancelScheduled = () => window.cancelIdleCallback(scheduled)
      } else {
        const scheduled = window.setTimeout(start, 120)
        cancelScheduled = () => window.clearTimeout(scheduled)
      }
    }
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })
    motion.addEventListener('change', start)
    return () => {
      disposed = true
      cancelScheduled?.()
      stop?.()
      motion.removeEventListener('change', start)
      window.removeEventListener('load', schedule)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
}

export function PointerDetail() {
  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const root = document.documentElement
    let activeButton: HTMLElement | null = null
    const reset = () => {
      activeButton?.style.removeProperty('--shift-x')
      activeButton?.style.removeProperty('--shift-y')
      activeButton = null
      root.classList.remove('pointer-visible')
    }
    const move = (event: PointerEvent) => {
      if (!query.matches || event.pointerType !== 'mouse') return
      const target = event.target instanceof Element ? event.target : null
      const button = target?.closest<HTMLElement>('[data-magnet]') ?? null
      if (activeButton !== button) reset()
      activeButton = button
      if (button) {
        const box = button.getBoundingClientRect()
        button.style.setProperty('--shift-x', ((event.clientX - box.left - box.width / 2) * 0.10) + 'px')
        button.style.setProperty('--shift-y', ((event.clientY - box.top - box.height / 2) * 0.14) + 'px')
      }
      const overPhoto = !!target?.closest('[data-pointer]')
      root.classList.toggle('pointer-visible', overPhoto)
      if (overPhoto) {
        root.style.setProperty('--pointer-x', event.clientX + 'px')
        root.style.setProperty('--pointer-y', event.clientY + 'px')
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('blur', reset)
    document.documentElement.addEventListener('pointerleave', reset)
    query.addEventListener('change', reset)
    return () => {
      reset()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', reset)
      document.documentElement.removeEventListener('pointerleave', reset)
      query.removeEventListener('change', reset)
    }
  }, [])
  return null
}
