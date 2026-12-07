import { useEffect, useRef } from 'react'
import { BrandFilm } from './components/BrandFilm'
import { BrandStory, BrandSymbol, Footer, Ingredients, Journal } from './components/BrandSections'
import { Hero } from './components/Hero'
import { Philosophy } from './components/Philosophy'
import { ProductRoutine } from './components/ProductRoutine'
import { SiteHeader } from './components/SiteHeader'
import { captureMode, useMediaQuery } from './motion'

export function App() {
  const main = useRef<HTMLElement>(null)
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const anchor = document.getElementById(window.location.hash.slice(1))
    const frame = requestAnimationFrame(() => anchor?.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const content = main.current
    if (!content || captureMode) return
    const elements = content.querySelectorAll('.rv, .scene')
    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('on'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('on')
        observer.unobserve(target)
      }
    }, { threshold: 0.15 })
    elements.forEach((element) => { if (!element.classList.contains('on')) observer.observe(element) })
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <>
      <a className="skip-link" href="#main-content">본문 바로가기</a>
      <SiteHeader />
      <main id="main-content" ref={main} tabIndex={-1}>
        <Hero />
        <ProductRoutine />
        <BrandFilm />
        <Ingredients />
        <Philosophy />
        <BrandStory />
        <BrandSymbol />
        <Journal />
      </main>
      <Footer />
    </>
  )
}
