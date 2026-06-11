import { useState, useEffect } from 'react'

const START_DATE = new Date('2025-05-29T00:00:00')

function getElapsed() {
  const now = new Date()
  const diff = Math.max(0, now - START_DATE)
  const totalSeconds = Math.floor(diff / 1000)
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}

const HEARTS = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 7.3) % 98}%`,
  animationDelay: `${(i * 0.6) % 6}s`,
  animationDuration: `${7 + (i % 5)}s`,
  fontSize: `${12 + (i % 4) * 7}px`,
  opacity: 0.12 + (i % 5) * 0.06,
}))

export default function Hero() {
  const [elapsed, setElapsed] = useState(getElapsed())

  useEffect(() => {
    const id = setInterval(() => setElapsed(getElapsed()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero-section" id="hero">
      <div className="hearts-bg" aria-hidden="true">
        {HEARTS.map((s, i) => (
          <span key={i} className="floating-heart" style={s}>♥</span>
        ))}
      </div>

      <div className="hero-content">
        <p className="date-label">29 Mayıs 2025</p>
        <h1 className="names">Ayşe <span className="heart-symbol">♥</span> Kemal</h1>
        <p className="tagline">Birlikte geçen her an...</p>

        <div className="counter-grid">
          {[
            { value: elapsed.days, label: 'Gün', pad: 3 },
            { value: elapsed.hours, label: 'Saat', pad: 2 },
            { value: elapsed.minutes, label: 'Dakika', pad: 2 },
            { value: elapsed.seconds, label: 'Saniye', pad: 2 },
          ].map(({ value, label, pad }, i, arr) => (
            <div key={label} className="counter-item-wrapper">
              <div className="counter-item">
                <span className="counter-number">{String(value).padStart(pad, '0')}</span>
                <span className="counter-label">{label}</span>
              </div>
              {i < arr.length - 1 && <span className="colon">:</span>}
            </div>
          ))}
        </div>

        <p className="message">
          Seninle geçen her saniye, hayatımın en güzel hediyesi.<br />
          İlk yılımız kutlu olsun, canım sevgilim, biriciğim hayatım. ♥
        </p>

        <div className="badge">🎉 1. Yıl Dönümü 🎉</div>

        <a href="#gallery" className="scroll-down" aria-label="Aşağı kaydır">
          <span className="scroll-arrow">↓</span>
          <span>Anılarımıza bak</span>
        </a>
      </div>
    </section>
  )
}
