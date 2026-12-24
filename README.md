# Dzikir Pagi & Petang

Aplikasi web statis (React + Vite + Tailwind CSS v4) untuk membaca **Dzikir Pagi & Petang** sesuai sunnah Rasulullah ﷺ, lengkap dengan terjemahan, faedah, tap counter, progres harian, dan popup infaq QRIS.

## Fitur

- 25+ dzikir pagi dan 24 dzikir petang dari `src/data/dzikir-pagi-petang.json`
- Tab Pagi/Petang, pengatur ukuran huruf Arab (`A-` / `A+`), dan toggle terjemahan & faedah
- Tap counter interaktif dengan haptic feedback dan status selesai
- Progres tersimpan di `localStorage` dan otomatis reset setiap hari
- Popup QRIS infaq dengan tombol download poster
- Responsif untuk mobile dan desktop

## Menjalankan

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run build
npm run lint
```

## Deployment

Hasil build statis berada di folder `dist/` dan dapat di-deploy ke GitHub Pages, Vercel, atau Cloudflare Pages.

> Catatan: folder `public/` (termasuk poster QRIS di `public/images/popup/`) harus dipertahankan agar aset tersalin ke hasil build.
# dzikir-pagi-petang
