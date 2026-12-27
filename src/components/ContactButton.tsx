import { useState } from 'react'
import Button from './Button'
import ContactForm from './ContactForm'
import Modal from './Modal'
import SocialLinks from './SocialLinks'

interface ContactButtonProps {
  variant?: 'primary' | 'secondary'
  className?: string
}

function ContactButton({ variant = 'primary', className }: ContactButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant={variant} className={className} onClick={() => setOpen(true)}>
        Kontaktujte nás
      </Button>

      <Modal open={open} onClose={() => setOpen(false)} widthClassName="max-w-4xl">
        <div className="text-center">
          <p className="text-lg">Zavolajte nám na telefónne číslo</p>
          <p className="mt-4 text-xl font-bold uppercase">Jaroslav Korsinszki</p>
          <a href="tel:+421905467929" className="mt-1 block text-xl text-white">
            +421 905 467 929
          </a>

          <p className="mt-4 text-xl font-bold uppercase">Ján Korsinszky</p>
          <a href="tel:+421907991033" className="mt-1 block text-xl text-white">
            +421 907 991 033
          </a>

          <p className="mt-4 text-sm text-white">alebo nám napíšte e-mail</p>
        </div>

        <ContactForm />

        <div className="mt-8 text-center">
          <p className="text-sm text-white">Sledujte nás</p>
          <SocialLinks variant="modal" className="mt-2 justify-center" />
        </div>
      </Modal>
    </>
  )
}

export default ContactButton
