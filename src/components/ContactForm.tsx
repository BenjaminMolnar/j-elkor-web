import { useState } from 'react'
import type { FormEvent } from 'react'

type Status = 'idle' | 'sending' | 'success' | 'error'

function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('sending')

    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const result = await response.json()

      if (result.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          name="name"
          placeholder="MENO *"
          required
          className="flex-1 rounded-full bg-white px-4 py-2 text-sm text-gray-900 placeholder:text-gray-500"
        />
        <input
          type="email"
          name="email"
          placeholder="E-MAIL *"
          required
          className="flex-1 rounded-full bg-white px-4 py-2 text-sm text-gray-900 placeholder:text-gray-500"
        />
        <input
          type="text"
          name="subject"
          placeholder="PREDMET *"
          required
          className="flex-1 rounded-full bg-white px-4 py-2 text-sm text-gray-900 placeholder:text-gray-500"
        />
      </div>
      <textarea
        name="message"
        placeholder="VAŠA SPRÁVA *"
        rows={6}
        required
        className="w-full rounded-2xl bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500"
      />
      <p className="text-left text-xs text-white/70">* povinné pole</p>
      <div className="flex flex-col items-center gap-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-full border-2 border-white px-6 py-2 text-sm font-semibold uppercase text-white transition-colors hover:bg-white/10 disabled:opacity-50"
        >
          {status === 'sending' ? 'Odosiela sa…' : 'Odoslať'}
        </button>
        {status === 'success' && (
          <p className="text-center text-sm text-white">
            Ďakujeme, správa bola odoslaná! Ozveme sa čo najskôr.
          </p>
        )}
        {status === 'error' && (
          <p className="text-center text-sm text-white">
            Odoslanie sa nepodarilo. Skúste to prosím znova, alebo nám
            napíšte priamo na e-mail.
          </p>
        )}
      </div>
    </form>
  )
}

export default ContactForm
