import { useEffect, useRef, useSyncExternalStore } from 'react'

const reducedQuery = '(prefers-reduced-motion: reduce)'
const desktopQuery = '(min-width: 1024px)'

function subscribeReducedMotion(notify: () => void) {
  const media = window.matchMedia(reducedQuery)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, () => matchMedia(reducedQuery).matches)
}

function trackScroll(update: () => void) {
  let frame = 0
  const schedule = () => {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      update()
    })
  }
  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
  }
}

export function useFilmExpansion() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const film = ref.current
    if (!film) return
    const scrollPaddingTop = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    let viewportWidth = innerWidth
    let viewportStart = scrollPaddingTop()
    let filmAtViewportStart = false

    const stop = trackScroll(() => {
      if (innerWidth !== viewportWidth) {
        viewportWidth = innerWidth
        viewportStart = scrollPaddingTop()
        if (filmAtViewportStart) film.scrollIntoView({ block: 'start', behavior: 'instant' })
      }

      const top = film.getBoundingClientRect().top
      filmAtViewportStart = Math.abs(top - viewportStart) <= 2
      if (reduced) return

      const expansionStart = innerHeight * 0.74
      const expansionEnd = Math.max(innerHeight * 0.17, viewportStart)
      const expansionDistance = Math.max(1, expansionStart - expansionEnd)
      const progress = Math.max(0, Math.min(1, scrollY / 150, (expansionStart - top) / expansionDistance))
      film.style.setProperty('--film-inset-factor', String(1 - progress))
    })
    return () => {
      stop()
      film.style.removeProperty('--film-inset-factor')
    }
  }, [reduced])

  return ref
}

export function useMediaMotion(layoutKey: string, parallax = true) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const root = ref.current
    if (!root || reduced) return
    const desktop = matchMedia(desktopQuery)
    const reveal = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    const targets = parallax ? Array.from(root.querySelectorAll<HTMLElement>('[data-drift]')) : []
    const active = new Set<HTMLElement>()

    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-revealed')
        revealObserver.unobserve(entry.target)
      }
    }, { threshold: 0.12 })
    for (const element of reveal) {
      if (element.getBoundingClientRect().top < innerHeight) continue
      element.classList.add('will-reveal')
      revealObserver.observe(element)
    }

    const update = () => {
      if (!desktop.matches) {
        for (const target of targets) target.style.removeProperty('--drift')
        return
      }
      for (const target of active) {
        const rect = target.getBoundingClientRect()
        const distance = (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight
        const offset = Math.max(-1, Math.min(1, distance)) * Number(target.dataset.drift)
        target.style.setProperty('--drift', offset.toFixed(2) + 'px')
      }
    }
    const driftObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement
        if (entry.isIntersecting) active.add(target)
        else active.delete(target)
      }
      update()
    }, { rootMargin: '20% 0px' })
    for (const target of targets) driftObserver.observe(target)
    const stop = targets.length ? trackScroll(update) : undefined

    return () => {
      stop?.()
      revealObserver.disconnect()
      driftObserver.disconnect()
      for (const target of targets) target.style.removeProperty('--drift')
      for (const element of reveal) element.classList.remove('will-reveal', 'is-revealed')
    }
  }, [layoutKey, parallax, reduced])

  return ref
}
