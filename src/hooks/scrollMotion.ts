import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function setupScrollMotion(update: () => void) {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = window.matchMedia('(pointer: fine)').matches ? new Lenis({
      duration: 0.9,
      anchors: true,
      prevent: (node) => node instanceof Element && !!node.closest('dialog, [data-lenis-prevent]'),
    }) : null
    const frame = (seconds: number) => lenis?.raf(seconds * 1000)
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(frame)
    }

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
      gsap.fromTo(element, { y: 22 }, {
        y: 0, duration: 0.65, ease: 'power2.out', clearProps: 'transform',
        scrollTrigger: { trigger: element, start: 'top 91%', once: true },
      })
    })
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
      gsap.fromTo(element, { yPercent: -4 }, {
        yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })

    let refreshTimer = 0
    const observer = new ResizeObserver(() => {
      window.clearTimeout(refreshTimer)
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh(true)
        update()
      }, 120)
    })
    observer.observe(document.body)

    return () => {
      observer.disconnect()
      window.clearTimeout(refreshTimer)
      gsap.ticker.remove(frame)
      lenis?.destroy()
    }
  })
  return () => media.revert()
}
