import { useEffect } from 'react'
import { Download, X } from 'lucide-react'

const QRIS_IMAGE_PATH =
  '/images/popup/Arched%20Mosque%20Infaq%20Donation%20Poster.webp'

export default function QrisModal({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={handleBackdropClick}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="qris-modal-title"
        className="relative flex max-h-[92vh] w-full max-w-[340px] flex-col justify-between overflow-hidden rounded-3xl bg-white p-4 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup popup QRIS"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-100 hover:text-slate-800"
        >
          <X size={16} aria-hidden="true" />
        </button>

        {/* Header ringkas */}
        <div className="shrink-0 pr-8 text-center">
          <h2
            id="qris-modal-title"
            className="text-lg font-bold leading-tight text-slate-900"
          >
            Yuk Infaq Terbaik
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Scan QRIS di bawah menggunakan e-Wallet atau Mobile Banking (NGAJI
            KITA / Kita Pejuang Peradaban Foundation).
          </p>
        </div>

        {/* Poster QRIS */}
        <div className="my-3 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-1.5 ring-1 ring-slate-100">
          <img
            src={QRIS_IMAGE_PATH}
            alt="Poster QRIS Infaq Kita Pejuang Peradaban Foundation (NGAJI KITA)"
            className="max-h-[55vh] w-auto max-w-full rounded-xl object-contain"
          />
        </div>

        {/* Tombol download */}
        <div className="shrink-0">
          <a
            href={QRIS_IMAGE_PATH}
            download="QRIS-Infaq-Dzikir.webp"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f97316] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#ea580c] active:scale-[0.98]"
          >
            <Download size={16} aria-hidden="true" />
            Download Gambar QRIS
          </a>
        </div>
      </div>
    </div>
  )
}
