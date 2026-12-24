import { Moon, Sun } from 'lucide-react'

const MIN_FONT_SIZE = 20
const MAX_FONT_SIZE = 48

export default function StickyToolbar({
  activeTab,
  onChangeTab,
  dzikirData,
  fontSize,
  onDecreaseFont,
  onIncreaseFont,
  showTranslation,
  onToggleTranslation,
}) {
  const tabs = [
    {
      key: 'pagi',
      label: `Dzikir Pagi (${dzikirData.pagi.length})`,
      icon: Sun,
    },
    {
      key: 'petang',
      label: `Dzikir Petang (${dzikirData.petang.length})`,
      icon: Moon,
    },
  ]

  return (
    <div className="sticky top-0 z-20 border-b border-purple-100/80 bg-[#fbf9fc]/90 backdrop-blur-md">
      <div className="mx-auto max-w-3xl px-4 py-3">
        {/* Tab switcher */}
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-purple-100/70 p-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.key

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onChangeTab(tab.key)}
                aria-pressed={isActive}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'bg-linear-to-r from-[#4c109d] to-[#6a1cc4] text-white shadow-md shadow-purple-900/20'
                    : 'text-slate-600 hover:bg-white/70 hover:text-purple-800'
                }`}
              >
                <Icon size={15} aria-hidden="true" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Baris kontrol */}
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDecreaseFont}
              disabled={fontSize <= MIN_FONT_SIZE}
              aria-label="Perkecil ukuran huruf Arab"
              title="Perkecil ukuran huruf Arab"
              className="flex h-9 w-11 items-center justify-center rounded-xl border border-purple-200 bg-white text-sm font-bold text-purple-800 shadow-sm transition hover:bg-purple-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
            >
              A-
            </button>
            <button
              type="button"
              onClick={onIncreaseFont}
              disabled={fontSize >= MAX_FONT_SIZE}
              aria-label="Perbesar ukuran huruf Arab"
              title="Perbesar ukuran huruf Arab"
              className="flex h-9 w-11 items-center justify-center rounded-xl border border-purple-200 bg-white text-sm font-bold text-purple-800 shadow-sm transition hover:bg-purple-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTranslation}
            aria-pressed={showTranslation}
            className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition active:scale-[0.98] ${
              showTranslation
                ? 'border-purple-200 bg-purple-600 text-white shadow-sm hover:bg-purple-700'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            Terjemahan &amp; Faedah: {showTranslation ? 'On' : 'Off'}
          </button>
        </div>
      </div>
    </div>
  )
}
