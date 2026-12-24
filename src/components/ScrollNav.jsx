import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'

const SCROLL_THRESHOLD = 80

export default function ScrollNav() {
  const [showUp, setShowUp] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowUp(window.scrollY > SCROLL_THRESHOLD)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth',
    })
  }

  return (
    <div className="fixed bottom-6 left-4 z-30 flex flex-col gap-2 sm:left-6">
      {showUp && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll ke atas"
          title="Scroll ke atas"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-purple-800 shadow-lg ring-1 ring-purple-100 backdrop-blur transition hover:bg-purple-50 active:scale-95 sm:h-12 sm:w-12"
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      )}

      <button
        type="button"
        onClick={scrollToBottom}
        aria-label="Scroll ke bawah"
        title="Scroll ke bawah"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-linear-to-br from-[#4c109d] to-[#6a1cc4] text-white shadow-lg shadow-purple-900/25 transition hover:brightness-110 active:scale-95 sm:h-12 sm:w-12"
      >
        <ArrowDown size={20} aria-hidden="true" />
      </button>
    </div>
  )
}
