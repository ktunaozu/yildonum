import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import VideoGallery from '../components/VideoGallery'

vi.mock('../data/media', () => ({
  videos: [
    { id: 1, src: null, type: 'local', title: 'Birlikte anlar' },
    { id: 2, src: 'VIDEO_ID', type: 'youtube', title: 'Özel gün' },
    { id: 3, src: 'clip.mp4', type: 'local', title: 'Sürpriz' },
  ],
}))

describe('VideoGallery bileşeni', () => {
  it('Bölüm başlığını gösterir', () => {
    render(<VideoGallery />)
    expect(screen.getByText('Videolarımız')).toBeInTheDocument()
  })

  it('Tüm video kartlarını render eder', () => {
    render(<VideoGallery />)
    expect(screen.getAllByRole('button')).toHaveLength(3)
  })

  it('src olmayan kart için placeholder gösterir', () => {
    render(<VideoGallery />)
    expect(screen.getByText('Video Ekle')).toBeInTheDocument()
  })

  it('YouTube kart için thumbnail img render eder', () => {
    render(<VideoGallery />)
    const img = screen.getByAltText('Özel gün')
    expect(img.src).toContain('youtube.com')
  })

  it('Local video kart için video elementi render eder', () => {
    render(<VideoGallery />)
    const video = document.querySelector('video.video-thumb')
    expect(video).toBeInTheDocument()
    expect(video).toHaveAttribute('src', 'clip.mp4')
  })

  it('Karta tıklanınca oynatıcı açılır', () => {
    render(<VideoGallery />)
    fireEvent.click(screen.getByRole('button', { name: 'Birlikte anlar' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('Kapatma butonu oynatıcıyı kapatır', () => {
    render(<VideoGallery />)
    fireEvent.click(screen.getByRole('button', { name: 'Birlikte anlar' }))
    fireEvent.click(screen.getByRole('button', { name: 'Kapat' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('YouTube kart tıklanınca iframe render edilir', () => {
    render(<VideoGallery />)
    fireEvent.click(screen.getByRole('button', { name: 'Özel gün' }))
    const iframe = screen.getByTitle('Özel gün')
    expect(iframe.src).toContain('youtube.com/embed/VIDEO_ID')
  })
})
