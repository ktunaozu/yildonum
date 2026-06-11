import { useState, useEffect } from 'react'

const LINKS = [
  { href: '#hero', label: 'Ana Sayfa' },
  { href: '#gallery', label: 'Fotoğraflar' },
  { href: '#letter', label: 'Mektup' },
  { href: '#quiz', label: 'Test' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <span className="navbar-brand">Ayşe ♥ Kemal</span>
      <div className="navbar-links">
        {LINKS.map(({ href, label }) => (
          <a key={href} href={href} className="nav-link">{label}</a>
        ))}
      </div>
    </nav>
  )
}
