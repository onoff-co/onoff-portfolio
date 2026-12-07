import { useEffect, useRef, useState } from 'react'
import { asset } from '../asset'
import { captureMode, useMediaQuery, watchScroll } from '../motion'
import { products } from '../products'

const stepNumber = (index: number) => String(index + 1).padStart(2, '0')

export function ProductRoutine() {
  const stage = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const stacked = useMediaQuery('(max-width: 760px), (max-height: 700px)')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    if (stacked || captureMode) return
    return watchScroll(() => {
      if (!stage.current || !pin.current) return
      const travel = stage.current.offsetHeight - pin.current.offsetHeight
      if (travel <= 0) return
      const step = Math.floor(-stage.current.getBoundingClientRect().top / travel * products.length)
      setActive(Math.min(products.length - 1, Math.max(step, 0)))
    })
  }, [stacked])

  function selectStep(index: number) {
    if (captureMode) {
      setActive(index)
      return
    }
    if (!stage.current || !pin.current) return
    const start = stage.current.getBoundingClientRect().top + window.scrollY
    const travel = stage.current.offsetHeight - pin.current.offsetHeight
    window.scrollTo({
      top: start + (index + 0.5) / products.length * travel,
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <section className="stage" id="line" ref={stage} tabIndex={-1}>
      <div className="stage-pin" ref={pin}>
        <div className="stage-img">
          {products.map(({ image, korean }, index) => (
            <img key={image} className={index === active ? 'on' : undefined} src={asset(image)}
              alt={korean} aria-hidden={index !== active} />
          ))}
          <div className="stage-count caps" aria-hidden="true"><b>{stepNumber(active)}</b> / {stepNumber(products.length - 1)}</div>
        </div>
        <div className="stage-txt">
          <div className="caps eyebrow">Seed Awakening Line</div>
          <h2 className="h2">씨앗의 리듬으로 채우는<br />네 단계의 루틴.</h2>
          <ol className="steps" role="list">
            {products.map(({ image, name, korean, description, price, volume }, index) => {
              const expanded = stacked || index === active
              const details = `product-details-${index}`
              const title = <>
                <span className="caps no">Step <span className="num">{stepNumber(index)}</span></span>
                <span>{name}</span>
              </>
              return (
                <li key={image} className={`step${expanded ? ' on' : ''}`}>
                  <figure className="step-ph"><img src={asset(image)} alt="" loading="lazy" /></figure>
                  <h3>
                    {stacked
                      ? <span className="step-hd">{title}</span>
                      : <button className="step-hd" type="button" aria-expanded={expanded}
                          aria-controls={details} onClick={() => selectStep(index)}>{title}</button>}
                  </h3>
                  <div className="step-body" id={details} aria-hidden={!expanded}>
                    <div>
                      <div className="kn">{korean}</div>
                      <p>{description}</p>
                      <div className="buy"><span className="price">{price}</span><span className="caps vol">{volume}</span></div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
