import { Heart, RotateCcw, Sparkles } from 'lucide-react'

export default function HeroHeader({
  completedCount,
  totalCount,
  onReset,
  onOpenInfaq,
}) {
  const progressPercent =
    totalCount > 0 ? Math.min(100, (completedCount / totalCount) * 100) : 0
  const isResetDisabled = completedCount === 0

  return (
    <header
      className="relative overflow-hidden text-white"
      style={{
        background:
          'linear-gradient(135deg, #3b0c82 0%, #4c109d 50%, #6a1cc4 100%)',
      }}
    >
      {/* Aksen lingkaran blur lembut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-fuchsia-400/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-violet-300/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-4 pb-8 pt-6 sm:pb-10 sm:pt-8">
        {/* Baris atas */}
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-purple-50 backdrop-blur-sm">
            <Sparkles size={14} aria-hidden="true" />
            Hisnul Muslim
          </span>

          <button
            type="button"
            onClick={onOpenInfaq}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/25 active:scale-95"
          >
            <Heart size={15} aria-hidden="true" />
            Infaq
          </button>
        </div>

        {/* Konten utama */}
        <div className="mt-7 flex flex-col gap-6 sm:mt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Dzikir Pagi &amp; Petang
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-purple-100/90 sm:text-base">
              Benteng diri harian sesuai sunnah Rasulullah ﷺ
            </p>
          </div>

          {/* Kotak progres */}
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:min-w-[240px]">
            <p className="text-sm font-semibold text-purple-50">
              Progres Hari Ini:{' '}
              <span className="font-bold text-white">
                {completedCount} / {totalCount}
              </span>{' '}
              Selesai
            </p>

            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <button
              type="button"
              onClick={onReset}
              disabled={isResetDisabled}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white/10"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
