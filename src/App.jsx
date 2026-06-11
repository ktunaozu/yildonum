import { useState, useRef } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Quiz from './components/Quiz'

export default function App() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
    } else {
      audio.play().catch(() => {})
    }
    setPlaying(p => !p)
  }

  return (
    <>
      <Navbar />
      <Hero />
      <Gallery />
      <Quiz />
      <audio ref={audioRef} src="/lovesong.mp3" loop />
      <button
        className={`music-btn${playing ? ' playing' : ''}`}
        onClick={toggleMusic}
        title={playing ? 'Müziği Durdur' : 'Müzik Çal'}
        aria-label={playing ? 'Müziği Durdur' : 'Müzik Çal'}
      >
        {playing ? '♫' : '♪'}
      </button>
    </>
  )
}
