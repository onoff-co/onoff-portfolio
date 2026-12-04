import { Link } from 'react-router-dom'
import { usePageTitle } from '../scripts/navigation'

export function NotFoundPage({ project = false }: { project?: boolean }) {
  usePageTitle('페이지를 찾을 수 없습니다')
  return (
    <main id="content" className="wrap not-found" tabIndex={-1}>
      <h1>{project ? '프로젝트를 찾을 수 없습니다.' : '페이지를 찾을 수 없습니다.'}</h1>
      <Link className="pill outline-pill" to={project ? '/work' : '/'}>{project ? '전체 작업 보기' : '홈으로 이동'}</Link>
    </main>
  )
}
