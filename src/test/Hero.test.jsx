import { render, screen, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import Hero from '../components/Hero'

describe('Hero bileşeni', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('Ayşe ve Kemal isimlerini gösterir', () => {
    render(<Hero />)
    expect(screen.getByText(/Ayşe/)).toBeInTheDocument()
    expect(screen.getByText(/Kemal/)).toBeInTheDocument()
  })

  it('Başlangıç tarihini gösterir', () => {
    render(<Hero />)
    expect(screen.getByText('29 Mayıs 2025')).toBeInTheDocument()
  })

  it('Dört sayaç birimi görünür: Gün, Saat, Dakika, Saniye', () => {
    render(<Hero />)
    expect(screen.getByText('Gün')).toBeInTheDocument()
    expect(screen.getByText('Saat')).toBeInTheDocument()
    expect(screen.getByText('Dakika')).toBeInTheDocument()
    expect(screen.getByText('Saniye')).toBeInTheDocument()
  })

  it('1. Yıl Dönümü rozetini gösterir', () => {
    render(<Hero />)
    expect(screen.getByText(/1\. Yıl Dönümü/)).toBeInTheDocument()
  })

  it('Anılarımıza bak bağlantısı gallery bölümüne işaret eder', () => {
    render(<Hero />)
    const link = screen.getByRole('link', { name: /aşağı kaydır/i })
    expect(link).toHaveAttribute('href', '#gallery')
  })

  it('Saniye sayacı her saniye güncellenir', () => {
    render(<Hero />)
    const before = screen.getByText('Saniye').previousSibling?.textContent
    act(() => { vi.advanceTimersByTime(1000) })
    const after = screen.getByText('Saniye').previousSibling?.textContent
    expect(after).not.toBe(before)
  })

  it('Başlangıç tarihinden bu yana geçen gün pozitif veya sıfırdır', () => {
    render(<Hero />)
    const dayText = screen.getByText('Gün').previousSibling?.textContent
    expect(parseInt(dayText, 10)).toBeGreaterThanOrEqual(0)
  })
})
