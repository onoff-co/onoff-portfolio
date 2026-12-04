import type { Project } from './projectTypes'

export const projectTemplatePath = '/dev-notes/work-detail'

const projects: readonly Project[] = []

export const orderedProjects = [...projects].sort((first, second) => first.order - second.order)
export const selectedProjects = orderedProjects.filter((project) => project.selected).slice(0, 4)
