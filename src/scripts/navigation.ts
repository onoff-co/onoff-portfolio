import { useEffect } from 'react'
import { siteBase } from './publicAsset'

const prototypePaths: Record<string, string> = {
  '#home': '/',
  '#work': '/work',
  '#spec': '/dev-notes',
}

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? title + ' — ON&OFF' : 'ON&OFF — Brand · Web · Marketing Studio'
  }, [title])
}

export function prototypeDestination(pathname: string, hash: string) {
  if (pathname !== '/') return undefined
  const project = /^#p-([a-z0-9-]+)$/.exec(hash)
  return project ? '/work/' + project[1] : prototypePaths[hash]
}

export function resolvePrototypeLink() {
  const base = siteBase.slice(0, -1)
  if (location.pathname !== base && !location.pathname.startsWith(siteBase)) return

  const pathname = location.pathname.slice(base.length) || '/'
  const path = prototypeDestination(pathname, location.hash)
  if (path) history.replaceState(history.state, '', base + path + location.search)
}
