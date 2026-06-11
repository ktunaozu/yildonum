import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Gallery from '../components/Gallery'

vi.mock('../data/media', () => ({
  photos: [
    { id: 1, src: null, caption: 'İlk günümüz' },
    { id: 2, src: 'foto.jpg', caption: 'Birlikte' },
  ],
}))

describe('Gallery bileşeni', () => {
  it('Bölüm başlığını gösterir', () => {
    render(<Gallery />)
    expect(screen.getByText('Fotoğraflarımız')).toBeInTheDocument()
  })

  it('Tüm fotoğraf kartlarını render eder', () => {
    render(<Gallery />)
    expect(screen.getAllByRole('button')).toHaveLength(2)
  })

  it('src olmayan kart için placeholder gösterir', () => {
    render(<Gallery />)
    expect(screen.getByText('Fotoğraf Ekle')).toBeInTheDocument()
  })

  it('src olan kart için img elementi render eder', () => {
    render(<Gallery />)
    const img = screen.getByAltText('Birlikte')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', 'foto.jpg')
  })

  it('Bir karta tıklanınca lightbox açılır', () => {
    render(<Gallery />)
    fireEvent.click(screen.getByRole('button', { name: 'İlk günümüz' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('Lightbox kapatma butonu çalışır', () => {
    render(<Gallery />)
    fireEvent.click(screen.getByRole('button', { name: 'İlk günümüz' }))
    fireEvent.click(screen.getByRole('button', { name: 'Kapat' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('Overlay tıklanınca lightbox kapanır', () => {
    render(<Gallery />)
    fireEvent.click(screen.getByRole('button', { name: 'İlk günümüz' }))
    fireEvent.click(screen.getByRole('dialog'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
