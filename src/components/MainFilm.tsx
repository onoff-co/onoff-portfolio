import { useEffect, useRef, useState } from 'react'
import type { StudioFilm } from '../data/studio'
import { publicAsset } from '../scripts/publicAsset'
import { useFilmExpansion, useReducedMotion } from '../scripts/useMotion'

function FilmPlayIcon() {
  return (
    <picture aria-hidden="true">
      <source media="(max-width: 760px)" srcSet={publicAsset('/design/film-play-mobile.svg')} />
      <img src={publicAsset('/design/film-play.svg')} alt="" />
    </picture>
  )
}

export function MainFilm({ film }: { film: StudioFilm | null }) {
  const section = useFilmExpansion()
  const video = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (reduced) video.current?.pause()
  }, [reduced])

  function togglePlayback() {
    const player = video.current
    if (!player) return
    if (player.paused) void player.play().catch(() => setError(true))
    else player.pause()
  }

  return (
    <section className="home-film" id="main-film" ref={section} aria-labelledby="film-title" tabIndex={-1}>
      <div className={film ? 'film-screen film-screen--video' : 'film-screen'}>
        {film ? (
          <video
            ref={video}
            src={publicAsset(film.src)}
            poster={publicAsset(film.poster)}
            muted
            loop
            playsInline
            autoPlay={!reduced}
            preload={reduced ? 'none' : 'metadata'}
            onPlay={() => { setPlaying(true); setError(false) }}
            onPause={() => setPlaying(false)}
            onError={() => setError(true)}
            aria-label={film.description ?? 'ON&OFF 메인 영상'}
          />
        ) : (
          <div className="film-backdrop" aria-hidden="true">
            <picture className="film-glow film-glow--blue">
              <source media="(max-width: 760px)" srcSet={publicAsset('/design/film-glow-blue-mobile.svg')} />
              <img src={publicAsset('/design/film-glow-blue.svg')} alt="" />
            </picture>
            <picture className="film-glow film-glow--orange">
              <source media="(max-width: 760px)" srcSet={publicAsset('/design/film-glow-orange-mobile.svg')} />
              <img src={publicAsset('/design/film-glow-orange.svg')} alt="" />
            </picture>
          </div>
        )}
        <p className="film-tag" aria-hidden="true">Main Film</p>
        <div className={film ? 'film-text film-text--video' : 'film-text'}>
          {film ? (
            <button type="button" className="film-control" onClick={togglePlayback}>
              {playing ? <span className="film-pause-icon" aria-hidden="true" /> : <FilmPlayIcon />}
              <span className="visually-hidden">{playing ? '메인 영상 일시 정지' : '메인 영상 재생'}</span>
            </button>
          ) : (
            <span className="film-placeholder-mark" aria-hidden="true"><FilmPlayIcon /></span>
          )}
          <h2 id="film-title" className={film ? 'visually-hidden' : undefined}>ON&amp;OFF Main Film</h2>
          {!film && <p className="film-status">영상 준비 중</p>}
          {error && <p className="film-error" role="status">영상을 재생할 수 없습니다.</p>}
        </div>
      </div>
    </section>
  )
}
