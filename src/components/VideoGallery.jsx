import { useState, useRef } from 'react'
import { videos } from '../data/media'

function VideoPlayer({ video, onClose }) {
  if (!video) return null
  return (
    <div className="lightbox-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <button className="lightbox-close" onClick={onClose} aria-label="Kapat">✕</button>
      <div className="lightbox-content video-player-wrap" onClick={e => e.stopPropagation()}>
        {video.src ? (
          video.type === 'youtube'
            ? <iframe
                className="yt-player"
                src={`https://www.youtube.com/embed/${video.src}?autoplay=1`}
                title={video.title}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            : <video
                className="local-video"
                src={video.src}
                controls
                autoPlay
                playsInline
              />
        ) : (
          <div className="lightbox-placeholder"><span>🎬</span></div>
        )}
        <p className="lightbox-caption">{video.title}</p>
      </div>
    </div>
  )
}

function VideoThumbnail({ video, onClick }) {
  const videoRef = useRef(null)

  return (
    <button className="video-card" onClick={onClick} aria-label={video.title}>
      {video.src && video.type !== 'youtube' ? (
        <video
          ref={videoRef}
          src={video.src}
          className="video-thumb"
          muted
          playsInline
          preload="metadata"
        />
      ) : video.src && video.type === 'youtube' ? (
        <img
          src={`https://img.youtube.com/vi/${video.src}/hqdefault.jpg`}
          alt={video.title}
          className="video-thumb"
        />
      ) : (
        <div className="video-placeholder">
          <div className="placeholder-icon">🎬</div>
          <p className="placeholder-text">Video Ekle</p>
          <p className="placeholder-hint">media.js dosyasından ekleyin</p>
        </div>
      )}
      <div className="video-overlay">
        <div className="play-btn" aria-hidden="true">▶</div>
        <span className="video-title">{video.title}</span>
      </div>
    </button>
  )
}

export default function VideoGallery() {
  const [active, setActive] = useState(null)

  return (
    <section className="section video-section" id="videos">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-icon">🎬</span>
          <h2 className="section-title">Videolarımız</h2>
          <p className="section-subtitle">Sesli ve hareketli anılarımız</p>
        </div>

        <div className="video-grid">
          {videos.map((video) => (
            <VideoThumbnail
              key={video.id}
              video={video}
              onClick={() => setActive(video)}
            />
          ))}
        </div>
      </div>

      {active && <VideoPlayer video={active} onClose={() => setActive(null)} />}
    </section>
  )
}
