export interface StudioFilm {
  src: string
  poster: string
  description?: string
}

interface StudioContent {
  name: string
  email: string
  description: string
  figmaUrl: string
  mainFilm: StudioFilm | null
}

export const studio: StudioContent = {
  name: 'ON&OFF',
  email: 'hello@onoff.kr',
  description: '브랜딩부터 웹, 마케팅까지. 온앤오프는 하나의 브랜드를 처음부터 끝까지 한 팀으로 만듭니다.',
  figmaUrl: 'https://www.figma.com/design/CIgPXDWXG8l9WBGqaes1PT',
  mainFilm: {
    src: '/media/studio/onf-brandfilm.mp4',
    poster: '/media/studio/onf-brandfilm.webp',
    description: '온앤오프 브랜드 필름',
  },
}

export const services = [
  {
    title: 'Branding',
    description: '브랜드의 방향과 언어, 비주얼 시스템을 설계합니다.',
    items: ['Brand Strategy', 'Visual Identity', 'Naming & Verbal', 'Guideline'],
  },
  {
    title: 'Web',
    description: '브랜드가 고객과 만나는 첫 화면을 설계하고 구축합니다.',
    items: ['UX/UI Design', 'Responsive Web', 'Landing Page', 'Maintenance'],
  },
  {
    title: 'Marketing',
    description: '고객이 검색과 SNS에서 브랜드를 찾고, 문의·구매까지 이어지게 만듭니다.',
    items: ['Blog Content', 'SNS Content', 'Naver Place', 'Meta · Google Ads'],
  },
] as const
