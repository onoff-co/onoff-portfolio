import type { CSSProperties } from 'react'
import type { Project } from '../../data/projectTypes'
import { publicAsset } from '../../scripts/publicAsset'
import { BrandToggle } from '../BrandToggle'
import { ProjectVisual } from './ProjectVisual'

interface ChapterNumber {
  current: number
  total: number
}

function numberLabel(number: number) {
  return String(number).padStart(2, '0')
}

function ChapterHeading({ id, category, title, subtitle, number }: {
  id: string
  category: string
  title: string
  subtitle?: string
  number: ChapterNumber
}) {
  return (
    <header className="chapter-heading">
      <div className="chapter-index eyebrow">
        <span><BrandToggle /> {category}</span>
        <span aria-label={number.total + '개 중 ' + number.current + '번째 챕터'}>{numberLabel(number.current)} / {numberLabel(number.total)}</span>
      </div>
      <h2 id={id}>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </header>
  )
}

export function BrandingChapter({ chapter, number }: { chapter?: Project['branding']; number: ChapterNumber }) {
  const showLogo = !chapter || Boolean(chapter.logo)
  return (
    <section className="wrap project-chapter branding-chapter" aria-labelledby="branding-title">
      <ChapterHeading id="branding-title" category="Branding" title={chapter?.title ?? 'Brand Identity.'} subtitle={chapter?.subtitle} number={number} />
      {(!chapter || chapter.keyVisual) && <ProjectVisual image={chapter?.keyVisual} className="brand-key-visual" drift={17} label="키비주얼 · 16:9" />}
      <div className={'identity-row' + (showLogo ? '' : ' identity-row--text')}>
        {showLogo && <ProjectVisual image={chapter?.logo} className="logo-specimen" drift={-24} label="로고 · 4:5" />}
        <div className="identity-copy">
          <h3 className="eyebrow">Identity</h3>
          <p>{chapter?.description ?? '브랜드 아이덴티티 설명'}</p>
        </div>
      </div>
      <div className="system-row">
        <figure className="palette">
          <ul>
            {chapter
              ? chapter.palette.map((color) => (
                  <li key={color.hex} style={{ '--swatch': color.hex, '--swatch-text': color.text } as CSSProperties}>
                    <strong>{color.name}</strong><span>{color.hex}</span>
                  </li>
                ))
              : Array.from({ length: 4 }, (_, index) => <li key={index} className="palette-slot" aria-hidden="true" />)}
          </ul>
          <figcaption>Color System</figcaption>
        </figure>
        <figure className="type-specimen">
          <p className="eyebrow">Typography</p>
          <p className="type-sample" aria-hidden="true">Aa</p>
          <figcaption>{chapter?.typeface ?? '서체 이름'}</figcaption>
        </figure>
      </div>
      {(!chapter || chapter.application) && <ProjectVisual image={chapter?.application} className="brand-application" drift={11} label="어플리케이션 · 4:3" />}
    </section>
  )
}

const mobileSlots = [undefined, undefined, undefined]

export function WebChapter({ project, number }: { project?: Project; number: ChapterNumber }) {
  const chapter = project?.web
  const mobileScreens = project ? chapter?.mobile ?? [] : mobileSlots
  return (
    <section className="web-chapter" aria-labelledby="web-title">
      <div className="wrap project-chapter">
        <ChapterHeading id="web-title" category="Web" title={chapter?.title ?? 'Web Experience.'} subtitle={chapter?.subtitle} number={number} />
        {(!project || chapter?.desktop) && (
          <div className="browser-frame" data-reveal data-drift="12">
            <div className="browser-bar" aria-hidden="true">
              <div><i /><i /><i /></div><span>{project?.ko ?? 'Desktop'}</span>
            </div>
            <ProjectVisual image={chapter?.desktop} className="browser-image" label="데스크톱 · 16:9" />
          </div>
        )}
        <div className={'web-bottom' + (mobileScreens.length ? '' : ' web-bottom--text')}>
          <div className="web-description">
            <p>{chapter?.description ?? '웹사이트 개요'}</p>
            {project?.live && <a className="pill outline-pill" href={project.live}>사이트 바로가기</a>}
          </div>
          {mobileScreens.length > 0 && (
            <div className="mobile-preview" aria-label="모바일 화면">
              {mobileScreens.map((screenshot, index) => (
                <figure className={screenshot ? 'phone-frame' : 'phone-frame phone-frame--empty'} key={screenshot ? screenshot.src + index : index} data-reveal data-drift={index === 1 ? '21' : '-9'}>
                  {screenshot
                    ? <img src={publicAsset(screenshot.src)} alt={screenshot.alt} loading="lazy" decoding="async" />
                    : <figcaption className="media-slot-label">390 × 844</figcaption>}
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

const feedSlots = Array.from<undefined>({ length: 6 })

export function MarketingChapter({ chapter, number }: {
  chapter?: NonNullable<Project['film']>['marketing']
  number: ChapterNumber
}) {
  const feed = chapter ? chapter.feed ?? [] : feedSlots
  return (
    <section className="wrap project-chapter marketing-chapter" aria-labelledby="marketing-title">
      <ChapterHeading id="marketing-title" category="Marketing" title={chapter?.title ?? 'Marketing.'} subtitle={chapter?.subtitle} number={number} />
      <p className="marketing-description">{chapter?.description ?? '캠페인과 SNS 콘텐츠 개요'}</p>
      {feed.length > 0 && (
        <div className="marketing-feed">
          {feed.map((item, index) => <ProjectVisual image={item} key={item ? item.src + index : index} drift={index % 3 * 8 - 8} label="SNS 콘텐츠 · 4:5" />)}
        </div>
      )}
    </section>
  )
}
