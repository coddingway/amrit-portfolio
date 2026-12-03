import './ChromaGrid.css'

export interface ChromaItem {
  image?: string
  title: string
  subtitle: string
  handle?: string
  location?: string
  borderColor?: string
  gradient?: string
  url?: string
}

interface Props {
  items: ChromaItem[]
  className?: string
  columns?: number
  onCardClick?: (url: string) => void
}

export function ChromaGrid({
  items,
  className = '',
  columns = 3,
  onCardClick,
}: Props) {
  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      className={`chroma-grid ${className}`}
      style={{ '--cols': columns } as React.CSSProperties}
    >
      {items.map((c, i) => (
        <article
          key={i}
          className="chroma-card"
          onMouseMove={handleCardMove}
          onClick={() => c.url && onCardClick?.(c.url)}
          style={{
            '--card-border': c.borderColor ?? 'transparent',
            '--card-gradient': c.gradient ?? 'linear-gradient(145deg, #1a0020, #000)',
            cursor: c.url ? 'pointer' : 'default',
          } as React.CSSProperties}
        >
          <div className="chroma-img-wrapper">
            {c.image ? (
              <img src={c.image} alt={c.title} loading="lazy" />
            ) : (
              <div className="chroma-img-placeholder">
                {c.handle ?? c.title.slice(0, 2)}
              </div>
            )}
          </div>
          <footer className="chroma-info">
            <h3 className="name">{c.title}</h3>
            {c.location && <span className="handle">{c.location}</span>}
            <p className="role">{c.subtitle}</p>
            {c.handle && <span className="location">{c.handle}</span>}
          </footer>
        </article>
      ))}
    </div>
  )
}

export default ChromaGrid
