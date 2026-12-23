import type { ProjectEntry } from './projectTypes'

export const projectTemplatePath = '/dev-notes/work-detail'

const projects: readonly ProjectEntry[] = [
  {
    slug: 'reon',
    order: 1,
    selected: true,
    title: 'REON',
    ko: '르온 스킨케어 브랜드 런칭',
    client: '르온',
    year: 2026,
    scope: ['Branding', 'Web', 'Marketing'],
    tone: '#2B3421',
    thumbnail: {
      src: '/portfolio/01_Reon/assets/hero.jpg',
      alt: '역광 속 이끼 돌 위에 놓인 르온 제품 4종',
    },
    detailPath: '/portfolio/01_Reon/index.html',
  },
]

export function projectLink(project: ProjectEntry) {
  return 'detailPath' in project
    ? { to: project.detailPath, reloadDocument: true }
    : { to: '/work/' + project.slug }
}

export const orderedProjects = [...projects].sort((first, second) => first.order - second.order)
export const selectedProjects = orderedProjects.filter((project) => project.selected).slice(0, 4)
