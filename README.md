# REMAS — Website Remaja Masjid

Website resmi organisasi Remaja Masjid (REMAS), dibangun dengan Vite + React,
React Router DOM, Tailwind CSS, Lucide React, dan Framer Motion.

## Instalasi

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

## Build untuk production

```bash
npm run build
npm run preview
```

## Struktur Project

```
src/
├── components/   # Komponen reusable (Navbar, Footer, Hero, Card, Modal, dst.)
├── pages/        # Halaman: Home, About, Activities, Members, Programs,
│                 # Gallery, News, NewsDetail, Contact, NotFound
├── data/         # Data dummy: activities, members, programs, gallery, news, events
├── hooks/        # ThemeContext (dark mode), ToastContext, useReveal/useCountUp
├── App.jsx       # Routing
├── main.jsx      # Entry point
└── index.css     # Global styles & design tokens
```

## Fitur

- 9 halaman dengan React Router (Home, Tentang, Kegiatan, Pengurus, Program,
  Galeri, Berita + detail, Kontak)
- Dark mode dengan localStorage
- Filter kategori berfungsi penuh (Kegiatan, Program, Galeri)
- Search berita
- Form "Gabung Bersama Kami" dengan validasi + simpan ke localStorage
- Form kontak dengan validasi
- Lightbox galeri dengan navigasi next/previous & keyboard Escape
- Animasi scroll-reveal, counter statistik, hover, transisi halaman
- Fully responsive (mobile hamburger menu, grid adaptif)
- Palet warna: Dark Green (#0F3D2E) + Emerald (#146B50) + Gold (#D4AF37) + White

## Catatan

- Tidak menggunakan backend — semua data dummy disimpan di folder `src/data/`.
- Data pendaftaran anggota baru disimpan di `localStorage` key
  `remas-members-registration`.
- Preferensi dark/light mode disimpan di `localStorage` key `remas-theme`.
- Peta pada halaman Kontak masih berupa placeholder (belum terhubung ke
  Google Maps API sungguhan).
