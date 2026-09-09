import { useState } from 'react'
import type { FormEvent } from 'react'
import Button from './Button'
import Modal from './Modal'

interface EmailButtonProps {
  variant?: 'primary' | 'secondary'
}

function EmailButton({ variant = 'secondary' }: EmailButtonProps) {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleClose = () => {
    setOpen(false)
    setSubmitted(false)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Button variant={variant} onClick={() => setOpen(true)}>
        Napíšte nám
      </Button>

      <Modal open={open} onClose={handleClose} widthClassName="max-w-4xl">
        <p className="text-center text-lg">
          Napíšte nám mail na{' '}
          <a href="mailto:jkorsinszki4@gmail.com" className="underline">
            jkorsinszki4@gmail.com
          </a>
          , alebo vyplňte tento formulár:
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              placeholder="MENO"
              required
              className="flex-1 rounded-full bg-white px-4 py-2 text-sm text-gray-900 placeholder:text-gray-500"
            />
            <input
              type="email"
              placeholder="E-MAIL"
              required
              className="flex-1 rounded-full bg-white px-4 py-2 text-sm text-gray-900 placeholder:text-gray-500"
            />
            <input
              type="text"
              placeholder="PREDMET"
              className="flex-1 rounded-full bg-white px-4 py-2 text-sm text-gray-900 placeholder:text-gray-500"
            />
          </div>
          <textarea
            placeholder="VAŠA SPRÁVA"
            rows={6}
            required
            className="w-full rounded-2xl bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500"
          />
          <div className="flex flex-col items-center gap-2">
            <button
              type="submit"
              className="rounded-full border-2 border-white px-6 py-2 text-sm font-semibold uppercase text-white transition-colors hover:bg-white/10"
            >
              Odoslať
            </button>
            {submitted && (
              <p className="text-center text-sm text-white/80">
                Odosielanie formulára zatiaľ nie je napojené na e-mailovú
                službu — dorobíme, keď bude pripravená.
              </p>
            )}
          </div>
        </form>
      </Modal>
    </>
  )
}

export default EmailButton
