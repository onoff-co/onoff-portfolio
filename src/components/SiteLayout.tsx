import { useEffect } from 'react'
import { Link, Outlet, useMatch } from 'react-router-dom'
import { studio } from '../data/studio'

export function SiteLayout() {
  const workList = Boolean(useMatch('/work'))
  const workActive = Boolean(useMatch('/work/*'))

  useEffect(() => {
    const root = document.documentElement
    const finePointer = matchMedia('(any-pointer: fine)')

    function hideCursor(event: MouseEvent) {
      const pointerType = 'pointerType' in event ? event.pointerType : undefined
      const isMouse = pointerType ? pointerType === 'mouse' : finePointer.matches
      if (isMouse && event.button === 0 && event.detail > 0) {
        root.classList.add('cursor-hidden-after-click')
      }
    }

    function showCursor() {
      root.classList.remove('cursor-hidden-after-click')
    }

    document.addEventListener('click', hideCursor, true)
    document.addEventListener('pointermove', showCursor, { passive: true })
    root.addEventListener('pointerleave', showCursor)
    window.addEventListener('blur', showCursor)

    return () => {
      document.removeEventListener('click', hideCursor, true)
      document.removeEventListener('pointermove', showCursor)
      root.removeEventListener('pointerleave', showCursor)
      window.removeEventListener('blur', showCursor)
      showCursor()
    }
  }, [])

  return (
    <div className={'site' + (workList ? ' site--dark' : '')}>
      <a className="skip-link" href="#content">본문으로 건너뛰기</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="wordmark" aria-label="ON&OFF 홈">
            {studio.name}
          </Link>
          <nav className="primary-nav" aria-label="주 메뉴">
            <Link to="/work" className={workActive ? 'nav-current' : ''} aria-current={workList ? 'page' : undefined}>Work</Link>
            <Link to="/#service" className="nav-more">Service</Link>
            <Link to="/#contact" className="nav-more">Contact</Link>
            <Link to="/#contact" className="pill header-contact">프로젝트 문의</Link>
          </nav>
        </div>
      </header>
      <Outlet />
      <section className="contact" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
        <div className="wrap contact-inner">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="contact-title">Let’s switch<br />it ON.</h2>
          <p className="contact-description">처음부터 끝까지, 한 팀으로 함께합니다.</p>
          <div className="contact-links">
            <a className="pill contact-button" href={'mailto:' + studio.email}>프로젝트 문의하기</a>
            <a className="contact-email" href={'mailto:' + studio.email}>{studio.email}</a>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p><strong>{studio.name}</strong> <span>From Start to Finish, We Work as One Team.</span></p>
          <Link to="/dev-notes">개발 참고</Link>
          <small>© 2026 ON&amp;OFF. All rights reserved.</small>
        </div>
      </footer>
    </div>
  )
}
