import { useState } from 'react'
import Button from './Button'
import ContactForm from './ContactForm'
import Modal from './Modal'

interface EmailButtonProps {
  variant?: 'primary' | 'secondary'
}

function EmailButton({ variant = 'secondary' }: EmailButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant={variant} onClick={() => setOpen(true)}>
        Napíšte nám
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        widthClassName="max-w-4xl"
      >
        <p className="text-center text-lg">
          Napíšte nám mail na{' '}
          <a href="mailto:korsinszky.elkor@gmail.com" className="underline">
            korsinszky.elkor@gmail.com
          </a>
          , alebo vyplňte tento formulár:
        </p>

        <ContactForm />
      </Modal>
    </>
  )
}

export default EmailButton
