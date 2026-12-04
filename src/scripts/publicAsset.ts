export const siteBase = import.meta.env.BASE_URL

export function publicAsset(path: string): string
export function publicAsset(path: string | undefined): string | undefined
export function publicAsset(path: string | undefined) {
  if (path?.startsWith('/') && !path.startsWith('//')) return siteBase + path.slice(1)
  return path
}
