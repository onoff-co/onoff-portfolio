import { publicAsset } from '../scripts/publicAsset'

interface BrandToggleProps {
  mode?: 'on' | 'responsive' | 'hero'
}

export function BrandToggle({ mode = 'on' }: BrandToggleProps) {
  if (mode === 'on') {
    return <img className="brand-toggle-asset" src={publicAsset('/design/logo-toggle.svg')} alt="" width="34" height="18" />
  }
  return <span className={'brand-toggle brand-toggle--' + mode} aria-hidden="true"><span /></span>
}
