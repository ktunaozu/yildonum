import { useState } from 'react'
import { photos } from '../data/media'

function PhotoPlaceholder({ photo }) {
  const hint = photo.src ? photo.src.replace('/photos/', 'public/photos/') : 'public/photos/'

  return (
    <div className="photo-placeholder">
      <div className="placeholder-icon">{photo.orientation === 'landscape' ? '▭' : '▯'}</div>
      <p className="placeholder-text">Fotoğraf Ekle</p>
      <p className="placeholder-hint">{hint}</p>
    </div>
  )
}

function PhotoImage({ photo }) {
  const [missing, setMissing] = useState(false)

  if (!photo.src || missing) return <PhotoPlaceholder photo={photo} />

  return (
    <img
      src={photo.src}
      alt={photo.caption}
      className="photo-img"
      onError={() => setMissing(true)}
    />
  )
}

function Lightbox({ photo, onClose }) {
  if (!photo) return null
  return (
    <div className="lightbox-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <button className="lightbox-close" onClick={onClose} aria-label="Kapat">✕</button>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        {photo.src
          ? <img src={photo.src} alt={photo.caption} className="lightbox-img" />
          : <PhotoPlaceholder photo={photo} />
        }
        {photo.caption && <p className="lightbox-caption">{photo.caption}</p>}
      </div>
    </div>
  )
}

export default function Gallery() {
  const [active, setActive] = useState(null)

  return (
    <section className="section gallery-section" id="gallery">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-icon">📸</span>
          <h2 className="section-title">Fotoğraflarımız</h2>
          <p className="section-subtitle">Birlikte yaşadığımız güzel anlar</p>
        </div>

        <div className="photo-grid">
          {photos.map((photo) => (
            <button
              key={photo.id}
              className={`photo-card ${photo.orientation} ${photo.slot ?? ''}`}
              onClick={() => setActive(photo)}
              aria-label={photo.caption}
            >
              <PhotoImage photo={photo} />
              <div className="photo-overlay">
                <span className="photo-caption">{photo.caption}</span>
              </div>
            </button>
          ))}
        </div>

        <p className="gallery-note">
          Aşkım affet galerimde güncel çok fotoğrafımız olmadığı için bunları koydum. Seni seviyorum Küçük'ün.
        </p>
      </div>

      {active && <Lightbox photo={active} onClose={() => setActive(null)} />}
    </section>
  )
}
