import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BrandToggle } from '../components/BrandToggle'
import { BrandingChapter, MarketingChapter, WebChapter } from '../components/project/ProjectChapters'
import { BrandFilm, ProjectCredits, ProjectGallery, ProjectNavigation, ProjectSummary, SectionOptions } from '../components/project/ProjectSections'
import { colorStyle } from '../components/project/ProjectVisual'
import { orderedProjects } from '../data/projects'
import { sectionOptions, type Project, type ProjectEntry, type SectionKey } from '../data/projectTypes'
import { usePageTitle } from '../scripts/navigation'
import { publicAsset } from '../scripts/publicAsset'
import { useMediaMotion, useReducedMotion } from '../scripts/useMotion'
import { NotFoundPage } from './NotFoundPage'

function DetailHero({ project }: { project?: Project }) {
  const reduced = useReducedMotion()
  return (
    <section className="project-hero" aria-labelledby="project-title">
      {project?.heroFilm && project.film && !reduced && (
        <video className="project-hero-film" src={publicAsset(project.film.src)} poster={publicAsset(project.film.poster)} autoPlay muted loop playsInline aria-hidden="true" />
      )}
      <div className="wrap project-hero-inner">
        <div className="project-hero-top">
          <Link to="/work" className="eyebrow project-back">Work</Link>
          {!project && <p className="project-hero-slot">키비주얼 · 1920 × 1080</p>}
        </div>
        <div className="project-hero-copy">
          <p className="eyebrow"><BrandToggle /> {project?.scope.join(' · ') ?? 'Work Detail'}</p>
          <h1 id="project-title">{project?.title ?? 'Project Name'}</h1>
          <p>{project?.ko ?? '프로젝트 상세 틀'}</p>
        </div>
        <div className="project-hero-meta">
          <dl>
            <div><dt>Client</dt><dd>{project?.client ?? '미등록'}</dd></div>
            <div><dt>Period</dt><dd>{project?.period ?? '미등록'}</dd></div>
            <div><dt>Device</dt><dd>{project?.device ?? '미등록'}</dd></div>
          </dl>
          {project?.live && <a className="pill outline-pill" href={project.live}>Visit Site</a>}
        </div>
      </div>
    </section>
  )
}

const numberedChapters = ['branding', 'web', 'film'] as const
const templateSections = sectionOptions.map(([key]) => key)

function ProjectDetail({ project, previous, next }: {
  project?: Project
  previous?: ProjectEntry
  next?: ProjectEntry
}) {
  usePageTitle(project?.title ?? '프로젝트 상세 틀')
  const available = project ? templateSections.filter((key) => Boolean(project[key])) : templateSections
  const defaultSections = project?.sections ?? templateSections
  const [sections, setSections] = useState(() => new Set(defaultSections))
  const active = (key: SectionKey) => sections.has(key) && available.includes(key)
  const chapters = numberedChapters.filter(active)
  const number = (key: (typeof numberedChapters)[number]) => ({ current: chapters.indexOf(key) + 1, total: chapters.length })
  const ref = useMediaMotion(available.filter(active).join(','))

  function toggleSection(key: SectionKey) {
    setSections((current) => {
      const changed = new Set(current)
      if (changed.has(key)) changed.delete(key)
      else changed.add(key)
      return changed
    })
  }

  return (
    <main id="content" className="project-page" style={project ? colorStyle(project.tone, project.toneFg) : undefined} ref={ref} tabIndex={-1}>
      <DetailHero project={project} />
      {active('summary') && <ProjectSummary summary={project?.summary} />}
      {active('branding') && <BrandingChapter chapter={project?.branding} number={number('branding')} />}
      {active('film') && <BrandFilm film={project?.film} />}
      {active('web') && <WebChapter project={project} number={number('web')} />}
      {active('film') && <MarketingChapter chapter={project?.film?.marketing} number={number('film')} />}
      {active('gallery') && <ProjectGallery gallery={project?.gallery} />}
      {active('credits') && <ProjectCredits credits={project?.credits} />}
      <ProjectNavigation previous={previous} next={next} />
      <SectionOptions available={available} enabled={sections} onToggle={toggleSection} onReset={() => setSections(new Set(defaultSections))} />
    </main>
  )
}

function StandaloneProject({ path }: { path: string }) {
  useEffect(() => {
    window.location.replace(publicAsset(path) + window.location.search + window.location.hash)
  }, [path])
  return null
}

export function ProjectPage() {
  const { slug } = useParams()
  const index = orderedProjects.findIndex((project) => project.slug === slug)
  const project = orderedProjects[index]
  if (!project) return <NotFoundPage project />
  if ('detailPath' in project) return <StandaloneProject path={project.detailPath} />
  const count = orderedProjects.length
  return (
    <ProjectDetail
      key={project.slug}
      project={project}
      previous={orderedProjects[(index + count - 1) % count]}
      next={orderedProjects[(index + 1) % count]}
    />
  )
}

export function ProjectTemplatePage() {
  return <ProjectDetail />
}
