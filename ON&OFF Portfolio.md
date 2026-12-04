[ON&OFF](#home)

[Work](#work) [Service](#home) [Contact](#home) [프로젝트 문의](#home)

Brand · Web · Marketing Studio Seoul, KR

# Switch ON your brand.

브랜딩부터 웹, 마케팅까지. 온앤오프는 하나의 브랜드를 처음부터 끝까지 한 팀으로 만듭니다.

Scroll

What we do

## One Team, All in One.

### Branding

브랜드의 방향과 언어, 비주얼 시스템을 설계합니다.

- Brand Strategy
- Visual Identity
- Naming & Verbal
- Guideline

### Web

브랜드가 고객과 만나는 첫 화면을 설계하고 구축합니다.

- UX/UI Design
- Responsive Web
- Landing Page
- Maintenance

### Marketing

고객이 검색과 SNS에서 브랜드를 찾고, 문의·구매까지 이어지게 만듭니다.

- Blog Content
- SNS Content
- Naver Place
- Meta · Google Ads

Selected Work

## From Start to Finish.

[전체 작업 보기 →](#work)

For Developers · v0.6

# Dev Notes.

온앤오프 포트폴리오 사이트의 화면 구성, 기능, 데이터 항목을 정리한 개발 참고 페이지입니다. 디자인은 Figma가 기준이고, 이 프로토타입은 동작과 반응형을 확인하는 용도입니다. 프로젝트 내용은 모두 샘플입니다.

[Figma 디자인 열기 ↗](https://www.figma.com/design/CIgPXDWXG8l9WBGqaes1PT) [Home](#home) [Work 목록](#work) [Work 상세](#p-bloom)

## 01 · Pages페이지 구성

Home

`/` · 프로토타입 `#home` · Figma “Home” 페이지

Work 목록

`/work` · `#work` · Figma “Work List” (Collage 기본 / Grid)

Work 상세

`/work/:slug` · `#p-bloom` 등 · Figma “Work Detail” (1440 / 390 템플릿 1종)

공통

Header(sticky) · CTA(Contact) · Footer — 모든 페이지 하단 동일

Service, Contact 메뉴는 별도 페이지 없이 Home의 해당 섹션으로 스크롤 이동합니다.

## 02 · Home홈

- **Hero** — “Switch \[토글\] ON your brand.” 토글은 OFF→ON 반복 애니메이션(4.8s).
- **Main Film** — 메인 영상 자리. 스크롤하면 좌우 여백과 모서리 라운드가 줄어들며 화면 가로 전체로 확장. 무음 자동재생 루프.
- **What we do** — Branding / Web / Marketing 3열(860px 이하 1열). Marketing 세부 항목은 마케팅 업무 가이드 기준(Blog Content · SNS Content · Naver Place · Meta · Google Ads).
- **Selected Work** — 프로젝트 4개 카드(2열). 썸네일 16:10 · 제목 · 클라이언트·연도 · 범위 칩(Branding/Web/Marketing, 해당 범위만 강조). “전체 작업 보기”는 Work 목록으로.

## 03 · Work 목록항상 다크 테마

- **카테고리 필터** — All / Branding / Web / Marketing. 선택 시 라임 배경. 프로젝트의 범위(scope)에 해당 항목이 있으면 노출.
- **개수 표시** — “N개의 프로젝트”, 필터에 따라 갱신.
- **보기 방식** — Collage(기본) / Grid. 선택값은 세션 동안 유지.
- **Collage** — 12열 그리드에서 6개 배치 패턴이 반복(좌·우 교차, 비율·세로 오프셋 다름). 세로로만 길어짐. 데스크톱에서 카드마다 스크롤 속도가 조금씩 다름(패럴랙스).
- **Grid** — 컨테이너 안 2열(700px 이하 1열). 썸네일 16:10 · 구분선 · 제목·연도 · 국문명 · 범위 칩.
- **Hover** — 카드에 마우스를 올리면 제목 옆 토글이 ON으로 바뀌고 썸네일이 살짝 확대(1.04).

## 04 · Work 상세템플릿 1종 공통

Hero · 항상

한 화면 높이(헤더 제외). 배경 = 프로젝트 컬러 또는 무음 루프 영상. 범위 라벨 · 영문 제목 · 국문 부제 · Client / Period / Device · VISIT SITE(라이브 URL 있을 때만).

Summary

Overview · Approach · Concept(영문 한 줄 + 국문) · Deliverables 4줄 고정.

Branding

키비주얼 16:9 · 로고 4:5 + 설명 · 컬러 팔레트(3–5색, HEX) · 서체 견본 · 어플리케이션 4:3.

Brand Film

Branding 챕터 바로 아래 · 브랜드필름 16:9(재생 컨트롤 노출) · 러닝타임 / 포맷. Marketing(film) 섹션이 켜져 있을 때만 노출.

Web · 다크

브라우저 프레임 메인 화면 · 설명 + 사이트 바로가기 · 모바일 화면 3장(390×844).

Marketing

Gallery 바로 위 · 챕터 제목 · 설명 + SNS 피드 4:5 × 6. (세부 구성은 마케팅 업무 범위 확정 후 조정)

Gallery

목업 · 마케팅 이미지 5장 자유 배치(3:4, 4:3, 4:5, 16:9, 4:3).

Credits

역할 / 이름 목록, 4열(760px 이하 2열).

Prev · 목록 · Next · 항상

이전·다음 프로젝트(순환). 마우스를 올리면 토글이 ON으로.

- **섹션 on/off** — Hero, Prev/Next 외 6개 섹션은 프로젝트마다 켜고 끌 수 있어야 함(CMS 체크박스). 프로토타입 상세 화면 왼쪽 아래 “섹션 구성” 버튼으로 동작 확인 가능.
- **챕터 번호** — Branding / Web / Marketing 중 켜진 것만 순서대로 01 / 03 식으로 자동 번호.
- **배경 컬러** — 프로젝트마다 대표 컬러(tone)와 글자색(on-tone) 2개를 지정. 이미지 자리 기본색으로 사용. Figma에서는 “Project Color” 변수 모드로 전환.
- **성과 숫자(Result) 섹션은 사용하지 않음.**

## 05 · Data프로젝트 입력 항목(CMS)

`slug` · `title` · `ko`

URL용 ID · 영문 제목 · 국문 부제

`year` · `client` · `period` · `device`

목록·히어로 메타 정보

`live`

라이브 사이트 URL(선택). 없으면 VISIT SITE · 사이트 바로가기 버튼 숨김

`tone` · `toneFg`

대표 배경색 · 그 위 글자색

`heroFilm` · `film.src`

히어로를 영상으로 쓸지 여부 · 영상 파일/URL

`thumbnail`

목록·홈 카드 이미지(16:10 기본, Collage는 비율 자동 크롭)

`sections[]`

노출할 섹션: summary, branding, web, film(= Brand Film + Marketing 챕터), gallery, credits

`summary`

overview, approach, concept(en/ko), deliverables

`branding` · `web` · `film`

각 챕터 제목(영문) · 부제(국문) · 본문 · 이미지들 (branding.palette, film.runtime / format 포함)

`gallery[]` · `credits[]`

이미지 목록 · \[역할, 이름\] 목록

정렬 · 노출

목록 순서, Home 노출 여부(Selected Work 4개) — 관리자에서 지정 필요

## 06 · Layout반응형

컨테이너

최대 1400px · 좌우 여백 16–48px(화면 폭 4%) · 12열 그리드

1024px 이상

상세·Collage 자유 배치(세로 오프셋) + 패럴랙스

1023px 이하

오프셋·패럴랙스 끔. 상세 이미지는 전체 폭 또는 2열, Collage는 좌·우 9/12 교차

760px 이하

헤더 메뉴 Work + 문의 버튼만, Summary·섹션 제목 1열, Prev/Next 2칸 + 목록 버튼 아래

560px 이하

모든 카드·이미지 1열

Figma에는 모든 화면(Home, Work 목록 Collage·Grid, Work 상세)의 1440(데스크톱)과 390(모바일) 프레임이 있습니다. 그 사이 너비(태블릿)는 위 규칙과 프로토타입 동작을 기준으로 합니다.

## 07 · Motion인터랙션

- 브랜드 토글(ON/OFF)이 유일한 시그니처 모션 — 로고, 히어로, 카드 hover, Prev/Next hover에 사용.
- 메인 영상 스크롤 확장(clip-path inset), 상세 이미지 등장 시 1.06→1 스케일, 데스크톱 패럴랙스.
- easing `cubic-bezier(.2,.7,.1,1)`
- OS의 “동작 줄이기” 설정 시 모든 애니메이션·패럴랙스 끔.

## 08 · Tokens컬러 · 서체

Ink#1A1A1A

White#FFFFFF

Surface#E9EDEF

Deep Green#00433C

ON Lime#D8FF3E

Knob Orange#FF7A2E

Dark BG#141415

Line#D3D8DB

영문 / 숫자

Montserrat 500–800

국문

Noto Sans KR 400–700 (Figma와 동일. 실제 사이트에서 Pretendard로 바꿀지 결정 필요)

Figma 변수

“ON&OFF Brand”(Light / Dark 모드), “Project Color”(Green / Lime / Orange / Black 모드)

## 09 · Media영상 · 이미지 규격

메인 영상

1920×1080 이상 · MP4(H.264) · 무음 자동재생 루프 · 15–30초 · 10MB 이하 · 모바일용 9:16 별도 권장 · 포스터 이미지 필요

상세 히어로 영상

무음 루프, 히어로 배경 전체 채움(object-fit: cover)

프로젝트 영상

16:9, 재생 컨트롤 노출, 소리 있음

이미지

각 자리의 비율은 이미지 자리 우측 하단 라벨 참고(16:9, 4:5, 4:3, 3:4, 1:1, 21:9)

## 10 · Open기획서에서 정할 것

- 관리자(CMS) 방식 — 직접 구축 / 헤드리스 CMS / 노코드 툴
- 영상 호스팅 — 자체 서버 / Vimeo / 기타 (용량·자동재생 정책)
- 프로젝트 문의 — 메일 링크만 / 문의 폼(항목, 수신처)
- 국문 서체 — Noto Sans KR 유지 / Pretendard 적용
- 다국어(영문) 지원 여부
- SEO · 공유 미리보기(OG 이미지) · 방문 분석 도구

Contact

## Let’s switch it ON.처음부터 끝까지, 한 팀으로 함께합니다.

[프로젝트 문의하기](#home) hello@onoff.kr

**ON&OFF** From Start to Finish, We Work as One Team. © 2026 ON&OFF. All rights reserved.

[개발 참고 →](#spec)
