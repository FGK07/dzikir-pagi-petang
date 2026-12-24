import { useCallback, useEffect, useState } from 'react'
import DzikirCard from './components/DzikirCard.jsx'
import HeroHeader from './components/HeroHeader.jsx'
import InfaqBanner from './components/InfaqBanner.jsx'
import QrisModal from './components/QrisModal.jsx'
import ScrollNav from './components/ScrollNav.jsx'
import StickyToolbar from './components/StickyToolbar.jsx'
import dzikirData from './data/dzikir-pagi-petang.json'

const STORAGE_KEY = 'dzikir_progress_v1'
const QRIS_SESSION_KEY = 'dzikir_qris_shown_session'
const DEFAULT_FONT_SIZE = 28
const MIN_FONT_SIZE = 20
const MAX_FONT_SIZE = 48
const FONT_STEP = 4

const getToday = () => new Date().toISOString().split('T')[0]

const shouldShowQrisOnLoad = () => {
  try {
    return sessionStorage.getItem(QRIS_SESSION_KEY) !== '1'
  } catch {
    return true
  }
}

const createEmptyProgress = () => ({ pagi: {}, petang: {} })

const loadProgress = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createEmptyProgress()

    const parsed = JSON.parse(raw)
    if (
      !parsed ||
      parsed.date !== getToday() ||
      !parsed.data ||
      typeof parsed.data !== 'object'
    ) {
      return createEmptyProgress()
    }

    return {
      pagi: parsed.data.pagi ?? {},
      petang: parsed.data.petang ?? {},
    }
  } catch {
    return createEmptyProgress()
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('pagi')
  const [progress, setProgress] = useState(loadProgress)
  const [showTranslation, setShowTranslation] = useState(true)
  const [arabicFontSize, setArabicFontSize] = useState(DEFAULT_FONT_SIZE)
  const [showQrisModal, setShowQrisModal] = useState(shouldShowQrisOnLoad)

  const currentList = dzikirData[activeTab] ?? []
  const currentTabProgress = progress[activeTab] ?? {}

  const completedCount = currentList.reduce((total, item) => {
    const count = currentTabProgress[item.id] ?? 0
    return total + (count >= item.repeat ? 1 : 0)
  }, 0)

  // Simpan progres ke localStorage setiap kali berubah
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ date: getToday(), data: progress }),
      )
    } catch {
      // Abaikan bila localStorage tidak tersedia (mis. mode privat)
    }
  }, [progress])

  // Tandai popup QRIS sudah ditampilkan pada sesi kunjungan ini
  useEffect(() => {
    try {
      sessionStorage.setItem(QRIS_SESSION_KEY, '1')
    } catch {
      // Abaikan bila sessionStorage tidak tersedia
    }
  }, [])

  const handleTap = (listKey, item) => {
    setProgress((prev) => {
      const currentCount = prev[listKey]?.[item.id] ?? 0
      if (currentCount >= item.repeat) return prev

      return {
        ...prev,
        [listKey]: {
          ...prev[listKey],
          [item.id]: currentCount + 1,
        },
      }
    })
  }

  const handleReset = () => {
    if (completedCount === 0) return

    const tabLabel = activeTab === 'pagi' ? 'pagi' : 'petang'
    const confirmed = window.confirm(
      `Reset progres dzikir ${tabLabel} hari ini?`,
    )
    if (!confirmed) return

    setProgress((prev) => ({ ...prev, [activeTab]: {} }))
  }

  const handleDecreaseFont = () => {
    setArabicFontSize((size) => Math.max(MIN_FONT_SIZE, size - FONT_STEP))
  }

  const handleIncreaseFont = () => {
    setArabicFontSize((size) => Math.min(MAX_FONT_SIZE, size + FONT_STEP))
  }

  const openQris = useCallback(() => setShowQrisModal(true), [])
  const closeQris = useCallback(() => setShowQrisModal(false), [])

  return (
    <div className="min-h-screen bg-[#fbf9fc]">
      <HeroHeader
        completedCount={completedCount}
        totalCount={currentList.length}
        onReset={handleReset}
        onOpenInfaq={openQris}
      />

      <StickyToolbar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        dzikirData={dzikirData}
        fontSize={arabicFontSize}
        onDecreaseFont={handleDecreaseFont}
        onIncreaseFont={handleIncreaseFont}
        showTranslation={showTranslation}
        onToggleTranslation={() => setShowTranslation((value) => !value)}
      />

      <main className="mx-auto max-w-3xl px-4 pb-28 pt-5">
        <div className="space-y-4">
          {currentList.map((item, index) => (
            <DzikirCard
              key={`${activeTab}-${item.id}`}
              item={item}
              number={index + 1}
              count={currentTabProgress[item.id] ?? 0}
              fontSize={arabicFontSize}
              showTranslation={showTranslation}
              onTap={() => handleTap(activeTab, item)}
            />
          ))}
        </div>

        <div className="mt-6">
          <InfaqBanner onOpenInfaq={openQris} />
        </div>

        <footer className="mt-8 text-center text-xs leading-relaxed text-slate-400">
          <p>
            Dzikir Pagi &amp; Petang &middot; Hisnul Muslim &middot; Benteng
            diri harian sesuai sunnah Rasulullah ﷺ
          </p>
          <p className="mt-1 font-medium text-slate-500">
            &copy; 2026 ngajikita.com
          </p>
        </footer>
      </main>

      {/* Navigasi scroll atas/bawah */}
      <ScrollNav />

      {showQrisModal && <QrisModal onClose={closeQris} />}
    </div>
  )
}
