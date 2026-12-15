import { techIcons } from '../data/techIcons'

/** Ícone de marca (do artefato "Arctic OS") ou um ponto, quando a tech não tem logo mapeado. */
export default function TechIcon({ name, size = 20, className }) {
  const icon = techIcons[name]

  if (!icon) {
    return (
      <span className={className} aria-hidden="true" style={{ display: 'inline-flex', flex: `0 0 ${size}px`, justifyContent: 'center' }}>
        <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--color-muted)' }} />
      </span>
    )
  }

  return (
    <svg width={size} height={size} viewBox={icon.vb} fill={icon.c} aria-hidden="true" className={className} style={{ flexShrink: 0 }}>
      <path d={icon.d} />
    </svg>
  )
}
