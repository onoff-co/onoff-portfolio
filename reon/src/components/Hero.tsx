import { useEffect, useRef, useState } from 'react'
import { asset } from '../asset'
import { captureMode, useMediaQuery } from '../motion'

export function Hero() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [pausedByUser, setPausedByUser] = useState(false)
  const motion = !reducedMotion && !captureMode
  const poster = asset('hero_poster.jpg')

  useEffect(() => {
    const media = video.current
    if (motion && !pausedByUser) void media?.play().catch(() => undefined)
    else media?.pause()
  }, [motion, pausedByUser])

  return (
    <section className="hero" id="top">
      <img className="poster" src={poster} alt="" />
      {motion && (
        <video ref={video} src={asset('hero.mp4')} poster={poster} muted loop playsInline aria-hidden="true"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      )}
      <div className="in">
        <h1>피부 본연의 생기를<br />다시 깨우다.</h1>
        <div className="sub">Awakening starts within.</div>
      </div>
      <div className="cue caps" aria-hidden="true">Scroll<i /></div>
      {motion && (
        <button className="hero-motion" type="button" onClick={() => {
          if (playing) setPausedByUser(true)
          else {
            setPausedByUser(false)
            void video.current?.play().catch(() => undefined)
          }
        }}>{playing ? '배경 영상 일시 정지' : '배경 영상 재생'}</button>
      )}
    </section>
  )
}
