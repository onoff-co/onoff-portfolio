import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { asset } from '../asset'
import { captureMode, useMediaQuery, watchScroll } from '../motion'

export function BrandFilm() {
  const player = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const playButton = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef<'video' | 'button' | null>(null)
  const startedWithFocus = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    if (captureMode || reducedMotion) return
    return watchScroll(() => {
      const frame = player.current
      if (!frame) return
      const p = Math.min(1, Math.max(0, (window.innerHeight - frame.getBoundingClientRect().top) / window.innerHeight))
      const closed = 1 - p * p * (3 - 2 * p)
      frame.style.setProperty('--fx', `${20 * closed}%`)
      frame.style.setProperty('--fy', `${14 * closed}%`)
    })
  }, [reducedMotion])

  async function play() {
    const media = video.current
    if (!media) return
    if (media.error) media.load()
    setFailed(false)
    try {
      await media.play()
      startedWithFocus.current = document.activeElement === playButton.current
      if (startedWithFocus.current) moveFocus.current = 'video'
      setPlaying(true)
    } catch {
      setFailed(true)
    }
  }

  useLayoutEffect(() => {
    if (playing && moveFocus.current === 'video') {
      video.current?.focus({ preventScroll: true })
    } else if (!playing && moveFocus.current === 'button') {
      playButton.current?.focus({ preventScroll: true })
    }
    moveFocus.current = null
  }, [playing])

  function finish() {
    const media = video.current
    const focused = document.activeElement
    if (focused === media || (startedWithFocus.current && focused === document.body)) {
      moveFocus.current = 'button'
    }
    startedWithFocus.current = false
    setPlaying(false)
    media?.load()
  }

  return (
    <section className={`film${playing ? ' playing' : ''}`} id="film" tabIndex={-1}>
      <div className="wrap">
        <div className="head rv">
          <div><div className="caps eyebrow">Brand Film</div><h2 className="h2">한 알의 씨앗이<br />깨어나는 시간.</h2></div>
          <p className="lead">역광 속 씨앗이 열리고, 세럼 한 방울이 떨어지기까지. 르온이 말하는 ‘다시 켜지는 순간’을 27초에 담았습니다.</p>
        </div>
      </div>
      <div className="screen">
        <div className="player" ref={player}>
          <video ref={video} src={asset('film.mp4')} poster={asset('film_poster.jpg')} preload="none"
            playsInline aria-label="REON 브랜드 필름" controls={playing}
            onEnded={finish} onError={() => { setPlaying(false); setFailed(true) }} />
          <button ref={playButton} className="play" type="button" hidden={playing}
            aria-label="브랜드 필름 재생" onClick={() => void play()}>
            <i aria-hidden="true" /><span className="caps">Play Film</span>
          </button>
        </div>
      </div>
      <div className="wrap">
        {failed && <p role="status">영상을 재생할 수 없습니다. 재생 버튼을 다시 눌러 주세요.</p>}
        <div className="meta caps"><span>REON — Awakening starts within.</span><span className="num">00:27</span></div>
      </div>
    </section>
  )
}
