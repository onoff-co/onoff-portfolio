import { useEffect, useRef, useState } from 'react'
import { asset } from '../asset'
import { useMediaQuery, watchScroll } from '../motion'

const sections = [
  ['line', 'Products'],
  ['film', 'Film'],
  ['ingredients', 'Ingredients'],
  ['philosophy', 'Philosophy'],
  ['story', 'Story'],
  ['journal', 'Journal'],
] as const

export function SiteHeader() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const mobile = useMediaQuery('(max-width: 760px)')
  const expanded = mobile && open

  useEffect(() => watchScroll(() => setSolid(window.scrollY > window.innerHeight * 0.7)), [])
  useEffect(() => { if (!mobile) setOpen(false) }, [mobile])

  return (
    <header
      className={`hd${solid || expanded ? ' solid' : ''}`}
      onKeyDown={(event) => {
        if (expanded && event.key === 'Escape') {
          setOpen(false)
          menu.current?.focus()
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <a href="#top" aria-label="REON 홈" onClick={() => setOpen(false)}>
        <img className="logo light" src={asset('reon_wordmark_ivory.svg')} alt="REON" />
        <img className="logo dark" src={asset('reon_wordmark_grove.svg')} alt="" />
      </a>
      <button ref={menu} className="menu caps" type="button" aria-controls="site-nav"
        aria-expanded={expanded} onClick={() => setOpen(!expanded)}>
        Menu
      </button>
      <nav id="site-nav" className="caps" aria-label="주요 메뉴" hidden={mobile && !expanded}>
        {sections.map(([id, label]) => (
          <a href={`#${id}`} key={id} onClick={() => {
            setOpen(false)
            if (expanded) document.getElementById(id)?.focus({ preventScroll: true })
          }}>{label}</a>
        ))}
      </nav>
    </header>
  )
}
