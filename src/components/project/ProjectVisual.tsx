import type { CSSProperties } from 'react'
import type { ProjectImage } from '../../data/projectTypes'
import { publicAsset } from '../../scripts/publicAsset'

export function ProjectVisual({ image, className = '', drift, label }: {
  image?: ProjectImage
  className?: string
  drift?: number
  label?: string
}) {
  if (!image) {
    return (
      <figure className={`project-visual project-visual--empty ${className}`}>
        {label && <figcaption className="media-slot-label">{label}</figcaption>}
      </figure>
    )
  }

  return (
    <figure className={'project-visual ' + className} data-reveal data-drift={drift}>
      <img
        src={publicAsset(image.src)}
        alt={image.alt}
        style={image.position ? { objectPosition: image.position } : undefined}
        loading="lazy"
        decoding="async"
      />
    </figure>
  )
}

export function colorStyle(tone: string, toneFg: string) {
  return { '--project-tone': tone, '--project-fg': toneFg } as CSSProperties
}
