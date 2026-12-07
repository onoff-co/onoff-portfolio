# ON&OFF Portfolio

브랜딩·웹·마케팅 작업을 소개하는 스튜디오 포트폴리오입니다. React, Vite, TypeScript, Vanilla CSS로 구성했습니다.

## 실행

Node.js 20.19 이상인 20.x 또는 22.12 이상이 필요합니다.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

개발 서버 주소는 기본적으로 `http://localhost:5173`입니다. 빌드 결과는 `dist/`에 생성됩니다. 빌드에서 `/work`, `/dev-notes`, 등록된 상세 주소의 HTML 진입점을 생성합니다.

## GitHub Pages

GitHub Pages의 배포 소스는 GitHub Actions입니다. `main`에 푸시하면 `.github/workflows/pages.yml`이 타입 검사와 빌드를 실행해 `dist/`를 배포합니다. 프로젝트 사이트의 기본 경로는 GitHub Pages 설정에서 읽습니다.

[`reon/`](reon/)에는 별도의 REON 웹 포트폴리오가 있습니다. 같은 워크플로에서 빌드해 [스튜디오 사이트의 `/reon/` 하위 경로](https://onoff-co.github.io/onoff-portfolio/reon/)에 배포합니다.

## 파일 구조

```text
index.html                      HTML 진입점
src/
  main.tsx                      React 진입점과 전역 CSS 로드
  App.tsx                       라우트와 페이지 이동 처리
  pages/                        홈, 목록, 상세, 개발 참고, 404
  components/                   헤더·CTA·푸터, 토글, 카드, 메인 영상
    project/                    상세 챕터와 미디어, 섹션 구성 패널
  data/
    projectTypes.ts              프로젝트 스키마와 범위·섹션 키
    projects.ts                  프로젝트 등록, 순서, 홈 노출
    studio.ts                    서비스, 문의 이메일, 메인 영상
  scripts/                      경로 호환, 세션 저장, 모션 제어
  styles/                       토큰, 공통, 화면별 Vanilla CSS
public/
  onoff.svg                     파비콘
  design/                       Figma UI 에셋
  media/                        실제 콘텐츠 등록 시 추가
    studio/                     메인 영상과 포스터
    projects/                   프로젝트 이미지 및 영상
```

## 콘텐츠 변경

- `src/data/projects.ts`에서 `order`로 목록 순서를 정하고 `selected: true`로 홈에 노출할 프로젝트를 선택합니다. 홈은 순서에 따라 최대 네 건을 표시합니다.
- 작업물이 비어 있으면 홈과 Work에서 카드 틀을 표시합니다. `/dev-notes/work-detail`에서 상세 틀을 열어 챕터와 미디어 자리를 확인할 수 있습니다.
- 상세 섹션의 기본값은 프로젝트의 `sections`에서 변경합니다. `film`은 Brand Film과 Marketing을 함께 표시합니다. UI의 ‘섹션 구성’은 현재 상세 화면에서 구성을 확인하는 미리보기입니다.
- 실제 링크가 있는 프로젝트는 `live`에 주소를 추가하면 히어로와 Web 화면에 링크가 생깁니다. `heroFilm`은 `film.src`가 있을 때 배경 영상 재생에 사용합니다.
- 실제 미디어는 `public/media/`에 추가할 수 있습니다. 메인 영상은 `studio.mainFilm`에 파일 주소와 포스터를 등록하면 홈의 영상 자리에 표시됩니다. 프로젝트 이미지는 대체 텍스트를 함께 입력합니다. 브랜드 필름은 음성 자막이 필요한 경우 `film.captions`로 VTT 파일을 지정합니다.
- 문의 버튼은 `src/data/studio.ts`에 설정한 이메일을 사용합니다. 운영 CMS, 문의 폼, 영상 호스팅과 배포 환경은 별도 기획 항목입니다.
