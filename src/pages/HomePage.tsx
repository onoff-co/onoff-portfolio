import { Link } from 'react-router-dom'
import { BrandToggle } from '../components/BrandToggle'
import { MainFilm } from '../components/MainFilm'
import { ProjectCard, ProjectCardPlaceholder } from '../components/ProjectCard'
import { selectedProjects } from '../data/projects'
import { services, studio } from '../data/studio'
import { usePageTitle } from '../scripts/navigation'

export function HomePage() {
  usePageTitle()

  return (
    <main id="content" tabIndex={-1}>
      <section className="wrap home-hero" aria-labelledby="home-title">
        <div className="hero-meta eyebrow">
          <p>Brand · Web · Marketing Studio</p>
          <p>Seoul, KR</p>
        </div>
        <h1 className="hero-title" id="home-title" lang="en" aria-label="Switch ON your brand.">
          <span className="hero-title-row">Switch{' '}<BrandToggle mode="hero" />{' '}ON</span>
          <span>your brand.</span>
        </h1>
        <div className="home-hero-base">
          <p>{studio.description}</p>
          <Link className="scroll-link eyebrow" to="#main-film">Scroll</Link>
        </div>
      </section>
      <MainFilm film={studio.mainFilm} />
      <section className="wrap home-service" id="service" aria-labelledby="service-title" tabIndex={-1}>
        <div className="home-section-heading">
          <p className="eyebrow">What we do</p>
          <h2 id="service-title">One Team,<br />All in One.</h2>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article key={service.title} className="service-item">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap home-selected" aria-labelledby="selected-title">
        <div className="home-section-heading">
          <p className="eyebrow">Selected Work</p>
          <h2 id="selected-title">From Start<br />to Finish.</h2>
          <Link className="pill outline-pill" to="/work">전체 작업 보기</Link>
        </div>
        {selectedProjects.length > 0 ? (
          <div className="home-work-grid">
            {selectedProjects.map((project) => <ProjectCard key={project.slug} project={project} variant="home" />)}
          </div>
        ) : (
          <>
            <p className="home-work-empty">대표 작업 준비 중</p>
            <div className="home-work-grid">
              {Array.from({ length: 4 }, (_, index) => <ProjectCardPlaceholder key={index} variant="home" />)}
            </div>
          </>
        )}
      </section>
    </main>
  )
}
