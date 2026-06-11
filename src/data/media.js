// Fotoğrafları public/photos/ klasörüne şu isimlerle koy:
//   - dikey-6.jpeg      (ortadaki büyük fotoğrafınız)
//   - dikey-1.jpeg
//   - dikey-2.jpeg
//   - dikey-3.jpeg
//   - dikey-4.jpeg
//   - dikey-5.jpeg
//   - yatay-1.jpeg      (yan/yatay görsel)
//
// Dosyaları koyduğunda kod değiştirmene gerek kalmadan galeride görünürler.

export const photos = [
  { id: 'portrait-1', src: '/photos/dikey-1.jpeg', caption: 'Güzel bir an', orientation: 'portrait', slot: 'side-1' },
  { id: 'portrait-2', src: '/photos/dikey-2.jpeg', caption: 'Birlikte konserimiz', orientation: 'portrait', slot: 'side-2' },
  { id: 'portrait-3', src: '/photos/dikey-3.jpeg', caption: 'Keşkek Günü', orientation: 'portrait', slot: 'side-3' },
  { id: 'center', src: '/photos/dikey-6.jpeg', caption: 'Bizim en güzel fotoğrafımız', orientation: 'featured', slot: 'featured' },
  { id: 'portrait-4', src: '/photos/dikey-4.jpeg', caption: 'Belgradda kokteyl zamanı', orientation: 'portrait', slot: 'side-4' },
  { id: 'portrait-5', src: '/photos/dikey-5.jpeg', caption: 'Seninle her yer güzel', orientation: 'portrait', slot: 'side-5' },
  { id: 'landscape-1', src: '/photos/yatay-1.jpeg', caption: 'Yan yana', orientation: 'landscape', slot: 'side-6' },
]

// Video eklemek için:
//   1. Dosyayı src/assets/videos/ klasörüne koy (MP4 önerilir)
//   2. import vid1 from '../assets/videos/video1.mp4' şeklinde import et
//   3. src: null yerine src: vid1 yaz
//   Alternatif: YouTube/Google Drive linki için type: 'youtube', src: 'VIDEO_ID' kullan

export const videos = [
  { id: 1, src: null, type: 'local', title: 'Birlikte anlar' },
  { id: 2, src: null, type: 'local', title: 'Özel bir gün' },
  { id: 3, src: null, type: 'local', title: 'Sürpriz' },
]
