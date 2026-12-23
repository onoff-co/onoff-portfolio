import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { projectLink } from '../data/projects'
import { scopes, type ProjectEntry, type Scope } from '../data/projectTypes'
import { publicAsset } from '../scripts/publicAsset'
import { BrandToggle } from './BrandToggle'

type CardVariant = 'home' | 'collage' | 'grid'

export function ProjectCardPlaceholder({ variant }: { variant: CardVariant }) {
  return (
    <article className={`project-card project-card--${variant} project-card--placeholder`} aria-hidden="true">
      <div className="card-image" />
      <div className="card-caption">
        <span className="card-placeholder-title" />
        <span className="card-placeholder-meta" />
      </div>
    </article>
  )
}

export function ScopeChips({ active }: { active: readonly Scope[] }) {
  return (
    <ul className="scope-chips" aria-label="작업 범위">
      {scopes.map((scope) => {
        const included = active.includes(scope)
        return (
          <li key={scope} className={included ? 'scope-chip is-included' : 'scope-chip'}>
            {scope}{!included && <span className="visually-hidden"> 미포함</span>}
          </li>
        )
      })}
    </ul>
  )
}

export function ProjectCard({ project, variant, priority = false }: {
  project: ProjectEntry
  variant: CardVariant
  priority?: boolean
}) {
  const { title, thumbnail, client, year, ko, scope, tone } = project
  return (
    <article className={'project-card project-card--' + variant}>
      <Link {...projectLink(project)} className="project-card-link" aria-label={title + ' 프로젝트 상세'}>
        <figure className="card-image" style={{ '--card-tone': tone } as CSSProperties} data-drift={variant === 'collage' ? (project.order % 3 - 1) * 21 + 7 : undefined}>
          <img src={publicAsset(thumbnail.src)} alt={thumbnail.alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />
        </figure>
        <div className="card-caption">
          <div className="card-copy">
            <div className="card-title-line">
              <h3>{title}</h3>
              {variant !== 'home' && <BrandToggle mode="responsive" />}
            </div>
            {variant === 'home' && <p>{client} · {year}</p>}
            {variant === 'grid' && <p>{ko}</p>}
          </div>
          {variant === 'collage' && <p className="card-compact-meta">{ko} · {scope.join(' · ')}</p>}
          {variant === 'grid' && <p className="card-year">{year}</p>}
        </div>
      </Link>
      {variant !== 'collage' && <ScopeChips active={scope} />}
    </article>
  )
}
