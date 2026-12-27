import { useEffect } from 'react'
import type { ReactNode } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  widthClassName?: string
  children: ReactNode
}

function Modal({ open, onClose, widthClassName = 'max-w-md', children }: ModalProps) {
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  // m-auto vycentruje okno, kým sa zmestí; keď je vyššie ako obrazovka
  // (mobil), overflow-y-auto dovolí posúvať ho a nič sa neoreže.
  return (
    <div
      className="fixed inset-0 z-[100] flex overflow-y-auto bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className={`relative m-auto w-full ${widthClassName} rounded-2xl bg-primary p-8 text-white shadow-xl`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Zavrieť"
          className="absolute right-4 top-4 text-2xl leading-none text-white/80 hover:text-white"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  )
}

export default Modal
