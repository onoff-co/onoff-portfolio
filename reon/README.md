# REON 웹 포트폴리오

르온의 제품 루틴, 브랜드 필름, 주요 성분, 철학, 브랜드 이야기, 심볼과 저널을 한 페이지에서 소개합니다. React, Vite, TypeScript, Vanilla CSS로 구성했습니다.

## 로컬 실행

Node.js 20.19 이상인 20.x 또는 22.12 이상에서 실행합니다.

```sh
npm ci
npm run dev
npm run build
npm run preview
npm test
```

개발 화면은 `http://localhost:5173/`, 빌드 미리보기는 `http://localhost:4173/onoff-portfolio/reon/`입니다. 브라우저 테스트는 빌드 후 실행하며, 설치된 Chrome과 4174번 포트의 테스트 서버를 사용합니다.

## 파일 구조

- `src/components/`에 메뉴, 히어로, 제품 루틴, 필름, 철학, 브랜드 콘텐츠와 푸터가 있습니다.
- `src/products.ts`에서 제품 정보와 순서를 관리합니다.
- `src/styles.css`에 기존 디자인과 반응형 스타일을 모았습니다.
- `public/assets/`에는 기존 이미지, 영상, 로고가 있습니다.

## GitHub Pages

ON&OFF 공개 저장소의 `reon/`에 위치합니다. 저장소 루트의 `.github/workflows/pages.yml`은 기존 스튜디오 사이트와 REON을 별도로 빌드하고, REON의 결과물을 최종 배포의 `dist/reon/`에 담습니다. `main` 브랜치에 푸시하면 두 사이트가 같은 GitHub Pages에서 배포됩니다.

[REON 배포 주소](https://onoff-co.github.io/onoff-portfolio/reon/)
