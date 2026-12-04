import { copyFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { orderedProjects, projectTemplatePath } from './src/data/projects'

function staticRouteEntries(directoryRoutes: boolean): Plugin {
  return {
    name: 'portfolio-static-routes',
    apply: 'build',
    async writeBundle({ dir }) {
      if (!dir) return

      const entry = join(dir, 'index.html')
      const routes = ['work', 'dev-notes', projectTemplatePath.slice(1), ...orderedProjects.map(({ slug }) => 'work/' + slug)]
      const entries = routes.map((route) => directoryRoutes ? route + '/index.html' : route + '.html')

      await Promise.all([...entries, '404.html'].map(async (file) => {
        const destination = join(dir, file)
        await mkdir(dirname(destination), { recursive: true })
        await copyFile(entry, destination)
      }))
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), staticRouteEntries(mode === 'pages')],
}))
