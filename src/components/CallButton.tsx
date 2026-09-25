import { useState } from 'react'
import Button from './Button'
import Modal from './Modal'

interface CallButtonProps {
  variant?: 'primary' | 'secondary'
}

function CallButton({ variant = 'primary' }: CallButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant={variant} onClick={() => setOpen(true)}>
        Zavolajte nám
      </Button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <div className="text-center">
          <p className="text-lg">
            Pokiaľ máte záujem o naše služby, neváhajte nás kontaktovať
          </p>
          <p className="mt-4 text-xl font-bold uppercase">
            Jaroslav Korsinszki
          </p>
          <a href="tel:+421905467929" className="mt-1 block text-xl text-white">
            +421 905 467 929
          </a>

          <p className="mt-4 text-xl font-bold uppercase">Ján Korsinszky</p>
          <a href="tel:+421907991033" className="mt-1 block text-xl text-white">
            +421 907 991 033
          </a>
        </div>
      </Modal>
    </>
  )
}

export default CallButton
