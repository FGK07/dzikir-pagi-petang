import { HeartHandshake, QrCode } from 'lucide-react'

export default function InfaqBanner({ onOpenInfaq }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-purple-100 bg-linear-to-br from-white to-purple-50/70 p-5 shadow-sm sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-fuchsia-200/40 blur-2xl"
      />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
            <HeartHandshake size={22} aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Dukung Pengembangan Aplikasi Ini
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Semoga dzikir ini bermanfaat. Anda dapat mendukung pengembangan
              dan dakwah melalui infaq atau sedekah terbaik Anda.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenInfaq}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#4c109d] to-[#6a1cc4] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-900/20 transition hover:brightness-110 active:scale-95"
        >
          <QrCode size={16} aria-hidden="true" />
          Tampilkan QRIS Infaq
        </button>
      </div>
    </section>
  )
}
