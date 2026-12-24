import { Check, Hand } from 'lucide-react'

export default function DzikirCard({
  item,
  number,
  count,
  fontSize,
  showTranslation,
  onTap,
}) {
  const isDone = count >= item.repeat

  const handleTap = () => {
    navigator.vibrate?.(25)
    onTap()
  }

  return (
    <article
      className={`rounded-2xl border p-4 shadow-sm transition-colors sm:p-5 ${
        isDone
          ? 'border-emerald-200 bg-emerald-50/20'
          : 'border-purple-100 bg-white'
      }`}
    >
      {/* Header kartu */}
      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
            isDone
              ? 'bg-emerald-500 text-white'
              : 'bg-purple-100 text-purple-800'
          }`}
        >
          {isDone ? (
            <Check size={16} strokeWidth={3} aria-hidden="true" />
          ) : (
            number
          )}
        </span>

        <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
          <h2 className="text-base font-bold leading-snug text-slate-900 sm:text-[17px]">
            {item.title}
          </h2>
          <span className="shrink-0 rounded-full bg-orange-100 px-2.5 py-1 text-[11px] font-semibold text-orange-700 ring-1 ring-orange-200/70">
            Dibaca {item.repeat}×
          </span>
        </div>
      </div>

      {/* Teks Arab */}
      <p
        dir="rtl"
        lang="ar"
        className="font-arabic mt-4 text-right text-slate-900"
        style={{ fontSize: `${fontSize}px` }}
      >
        {item.arab}
      </p>

      {/* Teks Latin (hanya jika tersedia) */}
      {item.latin && (
        <p className="mt-2 text-sm italic leading-relaxed text-slate-500">
          {item.latin}
        </p>
      )}

      {/* Terjemahan & Faedah */}
      {showTranslation && (
        <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
          <p className="text-sm leading-relaxed text-slate-600">
            {item.translation}
          </p>

          {item.faedah && (
            <div className="rounded-xl bg-[#f7f3fc] px-3.5 py-2.5 text-xs leading-relaxed text-purple-900">
              <span className="font-semibold">Faedah: </span>
              {item.faedah}
            </div>
          )}
        </div>
      )}

      {/* Tombol tap counter */}
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={handleTap}
          aria-label={
            isDone
              ? `${item.title} selesai dibaca ${count} kali`
              : `Hitung bacaan ${item.title}, ${count} dari ${item.repeat}`
          }
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-white shadow-sm transition active:scale-95 ${
            isDone
              ? 'cursor-default bg-emerald-500 shadow-emerald-500/20'
              : 'bg-[#f97316] shadow-orange-500/20 hover:bg-[#ea580c]'
          }`}
        >
          {isDone ? (
            <Check size={16} strokeWidth={3} aria-hidden="true" />
          ) : (
            <Hand size={16} aria-hidden="true" />
          )}
          <span>
            {isDone
              ? `Selesai (${count}/${item.repeat})`
              : `${count} / ${item.repeat}`}
          </span>
        </button>
      </div>
    </article>
  )
}
