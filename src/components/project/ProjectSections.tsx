import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { projectLink } from '../../data/projects'
import { sectionOptions, type Project, type ProjectEntry, type SectionKey } from '../../data/projectTypes'
import { publicAsset } from '../../scripts/publicAsset'
import { BrandToggle } from '../BrandToggle'
import { ProjectVisual } from './ProjectVisual'

export function ProjectSummary({ summary }: { summary?: Project['summary'] }) {
  return (
    <section className="wrap project-summary" aria-labelledby="summary-title">
      <h2 id="summary-title" className="visually-hidden">Summary</h2>
      <dl>
        <div><dt>Overview</dt><dd>{summary?.overview ?? '프로젝트 배경과 목표'}</dd></div>
        <div><dt>Approach</dt><dd>{summary?.approach ?? '작업 방향과 접근 방식'}</dd></div>
        <div>
          <dt>Concept</dt>
          <dd><strong lang="en">{summary?.concept.en ?? 'Project concept.'}</strong><p>{summary?.concept.ko ?? '프로젝트 콘셉트'}</p></dd>
        </div>
        <div><dt>Deliverables</dt><dd>{summary?.deliverables.join(' · ') ?? '제작 범위와 산출물'}</dd></div>
      </dl>
    </section>
  )
}

export function BrandFilm({ film }: { film?: Project['film'] }) {
  return (
    <section className="wrap project-film" aria-labelledby="brand-film-title">
      <h2 id="brand-film-title">Brand Film.</h2>
      <figure>
        {film ? (
          <video src={publicAsset(film.src)} poster={publicAsset(film.poster)} controls preload="metadata" playsInline aria-label="프로젝트 브랜드 필름">
            {film.captions && <track src={publicAsset(film.captions)} kind="captions" label="한국어" srcLang="ko" default />}
            브라우저가 동영상 재생을 지원하지 않습니다.
          </video>
        ) : (
          <div className="brand-film-slot">브랜드 필름 · 16:9</div>
        )}
        <figcaption><span>{film ? 'Runtime ' + film.runtime : 'Runtime'}</span><span>{film?.format ?? 'Format'}</span></figcaption>
      </figure>
    </section>
  )
}

const gallerySlots = ['3:4', '4:3', '4:5', '16:9', '4:3']

export function ProjectGallery({ gallery }: { gallery?: Project['gallery'] }) {
  return (
    <section className="wrap project-gallery" aria-labelledby="gallery-title">
      <h2 id="gallery-title" className="eyebrow">Gallery</h2>
      <div>
        {gallery
          ? gallery.map((image, index) => <ProjectVisual image={image} key={image.src + index} drift={index % 2 ? -19 : 13} />)
          : gallerySlots.map((ratio, index) => <ProjectVisual key={index} label={'갤러리 이미지 · ' + ratio} />)}
      </div>
    </section>
  )
}

const creditSlots = ['Direction', 'Design', 'Development', 'Production'].map((role) => [role, '미등록'] as const)

export function ProjectCredits({ credits = creditSlots }: { credits?: Project['credits'] }) {
  return (
    <section className="wrap project-credits" aria-labelledby="credits-title">
      <h2 id="credits-title" className="eyebrow">Credits</h2>
      <dl>{credits.map(([role, name]) => <div key={role}><dt>{role}</dt><dd>{name}</dd></div>)}</dl>
    </section>
  )
}

function AdjacentProject({ project, next = false }: { project?: ProjectEntry; next?: boolean }) {
  const className = 'adjacent-project' + (next ? ' adjacent-project--next' : '')
  const label = next ? 'Next Project' : 'Previous Project'
  if (!project) {
    return (
      <div className={className}>
        <p className="eyebrow">{label}</p>
        <p>미등록</p>
      </div>
    )
  }
  return (
    <Link {...projectLink(project)} className={className}>
      <p className="eyebrow">{label}</p>
      <p><strong>{project.title}</strong> <BrandToggle mode="responsive" /></p>
    </Link>
  )
}

export function ProjectNavigation({ previous, next }: { previous?: ProjectEntry; next?: ProjectEntry }) {
  return (
    <nav className="project-navigation" aria-label="다른 프로젝트">
      <AdjacentProject project={previous} />
      <Link to="/work" className="all-projects">전체 작업</Link>
      <AdjacentProject project={next} next />
    </nav>
  )
}

export function SectionOptions({ enabled, available, onToggle, onReset }: {
  enabled: ReadonlySet<SectionKey>
  available: readonly SectionKey[]
  onToggle: (section: SectionKey) => void
  onReset: () => void
}) {
  const disclosure = useRef<HTMLDetailsElement>(null)
  const trigger = useRef<HTMLElement>(null)
  return (
    <details ref={disclosure} className="section-options" onKeyDown={(event) => {
      if (event.key !== 'Escape' || !disclosure.current?.open) return
      disclosure.current.open = false
      trigger.current?.focus()
    }}>
      <summary ref={trigger}>섹션 구성</summary>
      <div className="section-options-panel">
        <fieldset>
          <legend>상세 화면 미리보기</legend>
          {sectionOptions.map(([key, label]) => (
            <label key={key}>
              <input type="checkbox" checked={enabled.has(key)} disabled={!available.includes(key)} onChange={() => onToggle(key)} />
              {label}{!available.includes(key) && <small>자료 없음</small>}
            </label>
          ))}
        </fieldset>
        <button type="button" onClick={onReset}>기본 구성 복원</button>
      </div>
    </details>
  )
}
