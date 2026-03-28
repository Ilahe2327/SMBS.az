import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

const SHOW_AT_SCROLL_Y = 260

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > SHOW_AT_SCROLL_Y)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type='button'
      aria-label='Yuxarı qalx'
      onClick={scrollToTop}
      className={`group fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-60 flex h-12 w-12 sm:h-13 sm:w-13 cursor-pointer items-center justify-center rounded-2xl border border-blue-200/45 bg-linear-to-br from-blue-700 via-blue-600 to-blue-500 text-white shadow-[0_14px_35px_rgba(30,64,175,0.45)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:scale-105 hover:from-blue-600 hover:via-blue-500 hover:to-cyan-500 hover:shadow-[0_20px_45px_rgba(37,99,235,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
        isVisible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-8 opacity-0'
      }`}
    >
      <span className='absolute inset-0 rounded-2xl bg-blue-300/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
      <ArrowUp className='relative h-5 w-5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-110' />
    </button>
  )
}

export default BackToTop