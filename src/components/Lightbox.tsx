import { useEffect } from 'react'

interface LightboxProps {
  images: string[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const goPrev = () => onNavigate((index - 1 + images.length) % images.length)
  const goNext = () => onNavigate((index + 1) % images.length)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') goPrev()
      if (event.key === 'ArrowRight') goNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Zavrieť"
        className="absolute right-4 top-4 text-3xl leading-none text-white/80 hover:text-white"
      >
        ✕
      </button>

      {images.length > 1 && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            goPrev()
          }}
          aria-label="Predchádzajúca fotka"
          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white sm:left-4"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7 sm:h-9 sm:w-9 md:h-11 md:w-11"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      )}

      <img
        src={images[index]}
        alt=""
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] max-w-[90vw] rounded-[26px] border border-primary object-contain"
      />

      {images.length > 1 && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            goNext()
          }}
          aria-label="Nasledujúca fotka"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white sm:right-4"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7 sm:h-9 sm:w-9 md:h-11 md:w-11"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default Lightbox
