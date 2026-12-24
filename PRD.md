# PRD: Website Dzikir Pagi & Petang (`dzikir-pagi-petang-app`)

## 1. Ringkasan Proyek
Membangun aplikasi web **Dzikir Pagi & Petang** berbasis *client-side* (Static SPA tanpa backend/database) yang ringan, cepat, dan responsif untuk **Desktop maupun Mobile**. Desain visual menggunakan gradasi ungu pada *hero header*, kartu putih bersih, tombol *tap counter* berwarna oranye, serta **Popup Modal Infaq** yang menampilkan poster QRIS resmi **Kita Pejuang Peradaban Foundation (NGAJI KITA)**.

## 2. Tech Stack & Konfigurasi
* **Framework:** React (Vite)
* **Linter:** Oxlint (`.oxlintrc.json`)
* **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` di `vite.config.js` dan `@import "tailwindcss";` di `src/index.css`)
  *(Catatan: Jika proyek memakai Tailwind v3, gunakan `tailwind.config.js` dan direktif `@tailwind` seperti biasa)*
* **Icons:** `lucide-react`
* **Fonts (Google Fonts di `index.html`):**
  * Arab: `Amiri` (weight 400, 700) — `line-height: 2.2`
  * Latin/UI: `Plus Jakarta Sans` (weight 400, 500, 600, 700)
* **State & Persistence:** React Hooks (`useState`, `useEffect`) + `localStorage`
* **Deployment Target:** Static hosting (GitHub Pages / Vercel / Cloudflare Pages)

## 3. Struktur Direktori Aktual & Target
```text
dzikir-pagi-petang-app/
├── public/
│   ├── images/
│   │   └── popup/
│   │       └── Arched Mosque Infaq Donation Poster.webp  # Poster QRIS Infaq (sudah tersedia)
│   ├── favicon.svg                                       # Favicon aplikasi (sudah tersedia)
│   └── icons.svg                                         # Ikon statis (sudah tersedia)
├── src/
│   ├── assets/                                           # Aset tambahan Vite
│   ├── components/                                       # Komponen baru yang harus dibuat
│   │   ├── HeroHeader.jsx                                # Header gradasi ungu, badge, tombol Infaq, progres & reset
│   │   ├── StickyToolbar.jsx                             # Tab Pagi/Petang, A-/A+, toggle terjemahan & faedah
│   │   ├── DzikirCard.jsx                                # Kartu dzikir + tap counter interaktif
│   │   ├── InfaqBanner.jsx                               # Banner ajakan infaq di bagian bawah daftar
│   │   └── QrisModal.jsx                                 # Popup modal poster QRIS + tombol download
│   ├── data/
│   │   └── dzikir-pagi-petang.json                       # Data dzikir pagi (25) & petang (24) (sudah tersedia)
│   ├── App.css                                           # Opsional (bisa dikosongkan / dihapus importnya)
│   ├── App.jsx                                           # Komponen utama & state management
│   ├── index.css                                         # Entry CSS Tailwind + class .font-arabic
│   └── main.jsx                                          # Entry point React
├── .gitignore
├── .oxlintrc.json                                        # Konfigurasi Oxlint (sudah tersedia)
├── index.html                                            # Tambahkan Google Fonts & title halaman
├── package.json
├── README.md
└── vite.config.js                                        # Pastikan plugin React (+ Tailwind v4 jika dipakai)
```

## 4. Skema Data (`src/data/dzikir-pagi-petang.json`)
Data terdiri dari dua *root key*:
* `"pagi"`: Array berisi **25** item dzikir.
* `"petang"`: Array berisi **24** item dzikir.

Struktur setiap item:
```json
{
  "id": 1,
  "title": "Ta'awudz",
  "arab": "أَعُوْذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ",
  "latin": null,
  "translation": "Aku berlindung kepada Allah dari godaan syaitan yang terkutuk.",
  "faedah": null,
  "repeat": 1
}
```
**Aturan Rendering:** Field `latin` dan `faedah` dapat bernilai `null`. Jika bernilai `null`, jangan tampilkan elemen UI kosong untuk field tersebut.

## 5. Spesifikasi Fitur & Komponen

### A. `index.html`
* Gunakan `/favicon.svg` sebagai icon tab browser.
* Set `<title>Dzikir Pagi & Petang</title>`.
* Muat Google Fonts `Amiri` dan `Plus Jakarta Sans`.

### B. `src/index.css`
* Muat Tailwind CSS (`@import "tailwindcss";` untuk v4).
* Set `body` font ke `'Plus Jakarta Sans', sans-serif` dengan warna latar `#fbf9fc`.
* Tambahkan class `.font-arabic` dengan `font-family: 'Amiri', serif;` dan `line-height: 2.2;`.

### C. `HeroHeader.jsx`
* **Background:** Gradasi ungu (`#3b0c82` → `#4c109d` → `#6a1cc4`) dengan aksen lingkaran *blur* lembut di latar belakang.
* **Baris Atas:**
  * Kiri: Badge **Hisnul Muslim** dengan ikon `Sparkles`.
  * Kanan: Tombol **Infaq** (ikon `Heart`) untuk membuka `QrisModal`.
* **Konten Utama (Responsif):**
  * **Mobile:** Vertikal (*stack*).
  * **Desktop (`sm:` ke atas):** Horizontal (*flex-row* — judul di kiri, kotak progres di kanan).
  * Judul: **Dzikir Pagi & Petang**
  * Subjudul: *Benteng diri harian sesuai sunnah Rasulullah ﷺ*
  * Kotak Progres: `Progres Hari Ini: {completedCount} / {currentList.length} Selesai`
  * Tombol **Reset**: Mereset progres hanya untuk tab aktif setelah dialog `window.confirm`. Nonaktif (`disabled`) jika `completedCount === 0`.

### D. `StickyToolbar.jsx`
* Posisi `sticky top-0 z-20` dengan latar `#fbf9fc/90` dan `backdrop-blur-md`.
* **Tab Switcher (2 kolom):**
  * `Dzikir Pagi ({dzikirData.pagi.length})` — ikon `Sun`
  * `Dzikir Petang ({dzikirData.petang.length})` — ikon `Moon`
* **Baris Kontrol:**
  * Kiri: Tombol `A-` (min `20px`, step `-4px`) dan `A+` (max `48px`, step `+4px`) untuk ukuran huruf Arab. Default: `28px`.
  * Kanan: Tombol *pill* toggle `Terjemahan & Faedah: On` / `Off`.

### E. `DzikirCard.jsx`
* **Header Kartu:**
  * Nomor urut bulat (berubah menjadi ikon `Check` hijau emerald saat selesai).
  * Judul (`item.title`).
  * Badge oranye lembut di kanan: `Dibaca {item.repeat}×`.
* **Teks Arab:** `dir="rtl"`, rata kanan, class `font-arabic`, ukuran dinamis `fontSize`.
* **Terjemahan & Faedah:** Tampil hanya jika `showTranslation === true`. Tampilkan `item.faedah` hanya jika tidak `null` (dengan latar `#f7f3fc`).
* **Tombol Tap Counter (kanan bawah):**
  * Belum selesai: Warna oranye (`#f97316`, hover `#ea580c`), ikon `Hand`, teks `{count} / {item.repeat}`.
  * Selesai (`count >= item.repeat`): Warna hijau emerald (`bg-emerald-500`), ikon `Check`, teks `Selesai ({count}/{item.repeat})`. Klik berikutnya tidak menambah hitungan.
  * Beri highlight border hijau lembut (`border-emerald-200`) dan latar `bg-emerald-50/20` pada kartu yang sudah selesai.
  * **Haptic Feedback:** Panggil `navigator.vibrate?.(25)` setiap tap.

### F. `InfaqBanner.jsx`
* Banner di bagian bawah daftar dzikir yang mengajak pengguna mendukung pengembangan melalui infaq/sedekah.
* Tombol **Tampilkan QRIS Infaq** membuka `QrisModal`.

### G. `QrisModal.jsx` (Penting — Path Aset Aktual)
* **Trigger:** Tombol Infaq di `HeroHeader` dan tombol di `InfaqBanner`.
* **Backdrop:** `bg-slate-900/60 backdrop-blur-sm`. Menutup modal saat backdrop diklik atau tombol `X` ditekan.
* **Konten Modal:**
  * Judul: **Yuk Infaq Terbaik**
  * Subteks: *Scan QRIS di bawah menggunakan e-Wallet atau Mobile Banking (NGAJI KITA / Kita Pejuang Peradaban Foundation).*
  * **Gambar Poster QRIS:**
    * Gunakan path dengan URL encoding untuk spasi:
      ```jsx
      src="/images/popup/Arched%20Mosque%20Infaq%20Donation%20Poster.webp"
      ```
    * Tampilkan dengan `object-contain max-h-[65vh] w-full rounded-2xl` agar QRIS tetap proporsional, tidak terpotong, dan mudah di-scan.
  * **Tombol Download:**
    ```jsx
    <a
      href="/images/popup/Arched%20Mosque%20Infaq%20Donation%20Poster.webp"
      download="QRIS-Infaq-Dzikir.webp"
    >
      Download Gambar QRIS
    </a>
    ```

### H. Persistensi `localStorage` & Navigasi
* **Key:** `dzikir_progress_v1`
* **Format JSON:**
  ```json
  {
    "date": "YYYY-MM-DD",
    "data": {
      "pagi": { "1": 1 },
      "petang": {}
    }
  }
  ```
* **Auto-Reset Harian:** Saat aplikasi dimuat, bandingkan `parsed.date` dengan tanggal hari ini (`new Date().toISOString().split('T')[0]`). Jika berbeda, reset progres otomatis ke `{ pagi: {}, petang: {} }`.
* **Tanpa Bottom Nav Bar:** Jangan tampilkan navigasi bawah.
* **Floating Scroll-to-Top:** Tombol melayang bulat di kanan bawah (`fixed bottom-6 right-6`) dengan ikon `ArrowUp`.

## 6. Kriteria Penerimaan (Acceptance Criteria)
1. Aplikasi lolos `npm run dev`, `npm run build`, dan `oxlint` tanpa error.
2. Seluruh 25 dzikir pagi dan 24 dzikir petang tampil dari `src/data/dzikir-pagi-petang.json`.
3. Field `latin` dan `faedah` yang bernilai `null` tidak menyebabkan error atau ruang kosong aneh.
4. Poster QRIS di `public/images/popup/Arched Mosque Infaq Donation Poster.webp` tampil tajam di dalam `QrisModal`, tombol close (`X`) & klik *backdrop* berfungsi, serta tombol download berfungsi.
5. Progres tersimpan saat *refresh* dan otomatis reset saat berganti hari.
6. Tampilan responsif rapi di mobile (360px+) maupun desktop (1280px+) dengan container terpusat `max-w-3xl mx-auto`.

## 7. Prompt Eksekusi untuk OpenCode
> "Baca `PRD.md` dan implementasikan seluruh aplikasi sesuai struktur folder yang ada (`src/data/dzikir-pagi-petang.json` dan `public/images/popup/Arched Mosque Infaq Donation Poster.webp`). Pecah komponen dengan rapi di `src/components/` dan pastikan tidak ada error saat `npm run build`."