import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ProjectCard, ProjectCardPlaceholder } from '../components/ProjectCard'
import { scopes } from '../data/projectTypes'
import { orderedProjects, projectTemplatePath } from '../data/projects'
import { usePageTitle } from '../scripts/navigation'
import { readSession, writeSession } from '../scripts/session'
import { useMediaMotion } from '../scripts/useMotion'

const filters = ['All', ...scopes] as const
const views = ['collage', 'grid'] as const
const viewKey = 'onoff-work-view'
type Filter = (typeof filters)[number]
type View = (typeof views)[number]

export function WorkPage() {
  usePageTitle('Work')
  const [filter, setFilter] = useState<Filter>('All')
  const [view, setView] = useState<View>(() => readSession(viewKey) === 'grid' ? 'grid' : 'collage')
  const projects = filter === 'All' ? orderedProjects : orderedProjects.filter((project) => project.scope.includes(filter))
  const listRef = useMediaMotion(filter + view, view === 'collage')

  function changeView(option: View) {
    setView(option)
    writeSession(viewKey, option)
  }

  return (
    <main id="content" className="work-page wrap" tabIndex={-1}>
      <h1 className="visually-hidden">Work</h1>
      <div className="work-filters" role="group" aria-label="프로젝트 카테고리">
        {filters.map((option) => (
          <button type="button" key={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>
        ))}
      </div>
      <div className="work-toolbar">
        <p role="status" aria-live="polite">{projects.length}개의 프로젝트</p>
        <div className="view-toggle" role="group" aria-label="프로젝트 보기 방식">
          {views.map((option) => (
            <button type="button" key={option} aria-pressed={view === option} onClick={() => changeView(option)}>
              <span className={'view-icon view-icon--' + option} aria-hidden="true" />
              {option}
            </button>
          ))}
        </div>
      </div>
      {orderedProjects.length === 0 && (
        <div className="work-template-note">
          <p>작업물 준비 중</p>
          <Link className="pill outline-pill" to={projectTemplatePath}>상세 틀 보기</Link>
        </div>
      )}
      <section ref={listRef} className={'work-list work-list--' + view} aria-labelledby="work-results">
        <h2 id="work-results" className="visually-hidden">프로젝트 목록</h2>
        {projects.map((project, index) => <ProjectCard key={project.slug} variant={view} project={project} priority={index < 2} />)}
        {orderedProjects.length === 0
          ? Array.from({ length: 6 }, (_, index) => <ProjectCardPlaceholder key={index} variant={view} />)
          : projects.length === 0 && <p className="work-empty">해당 범위의 프로젝트가 없습니다.</p>}
      </section>
    </main>
  )
}
