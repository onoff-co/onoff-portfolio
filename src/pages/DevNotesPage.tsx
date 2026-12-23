import { Link } from 'react-router-dom'
import specificationUrl from '../../ON&OFF Portfolio.md?url&no-inline'
import { orderedProjects, projectLink, projectTemplatePath } from '../data/projects'
import { studio } from '../data/studio'
import { usePageTitle } from '../scripts/navigation'

const notes = [
  ['Pages', 'Home · Work 목록 · Work 상세. Service와 Contact는 Home의 해당 섹션으로 이동합니다.'],
  ['Home', '토글 히어로, 메인 영상 영역, 서비스 3개와 Selected Work를 표시합니다.'],
  ['Work 목록', '범위별 카테고리 필터와 개수 표시. Collage가 기본이며 Grid 선택은 탭 세션에 저장합니다.'],
  ['Work 상세', '상세 틀에서 실제 프로젝트 없이도 Hero와 각 챕터의 배치를 확인할 수 있습니다. 섹션 구성 패널에서 노출할 챕터를 전환합니다.'],
  ['Data', '프로젝트별 메타, 작업 범위, 미디어, 섹션, 목록 순서와 홈 노출은 src/data/projects.ts에서 관리합니다.'],
  ['Layout', '최대 1400px 컨테이너. 데스크톱의 12열 배치를 기준으로 태블릿과 모바일에서 열 수와 여백을 줄입니다.'],
  ['Motion', '토글, 영상 확장, 미디어 등장 및 패럴랙스에 OS의 동작 줄이기 설정을 반영합니다.'],
  ['Tokens', 'Montserrat와 Noto Sans KR을 사용합니다. 스튜디오 색상은 src/styles/tokens.css, 프로젝트 색상은 프로젝트 데이터에 있습니다.'],
  ['Media', '프로젝트 이미지와 영상 등록 시 파일 주소, 포스터, 대체 텍스트를 함께 입력합니다.'],
  ['Open', '운영 CMS, 영상 호스팅, 문의 폼, 국문 서체 변경, 다국어, OG와 방문 분석은 기획 확정 항목입니다.'],
] as const

export function DevNotesPage() {
  usePageTitle('Dev Notes')
  const firstProject = orderedProjects[0]

  return (
    <main id="content" className="wrap notes-page" tabIndex={-1}>
      <h1>Dev Notes.</h1>
      <p>온앤오프 포트폴리오 사이트의 화면 구성, 기능, 데이터 항목을 정리한 개발 참고 페이지입니다.</p>
      <nav aria-label="개발 참고 링크" className="notes-links">
        <a className="pill outline-pill" href={studio.figmaUrl}>Figma 디자인</a>
        <a className="pill outline-pill" href={specificationUrl} download="ON&OFF Portfolio.md">원본 문서</a>
        <Link className="pill outline-pill" to="/">Home</Link>
        <Link className="pill outline-pill" to="/work">Work 목록</Link>
        <Link className="pill outline-pill" to={projectTemplatePath}>상세 틀 보기</Link>
        {firstProject && <Link className="pill outline-pill" {...projectLink(firstProject)}>Work 상세</Link>}
      </nav>
      <ol>
        {notes.map(([title, description]) => (
          <li key={title}><h2>{title}</h2><p>{description}</p></li>
        ))}
      </ol>
    </main>
  )
}
