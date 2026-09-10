import { useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import type { FormEvent } from 'react'

interface ContactButtonProps {
    variant?: 'primary' | 'secondary'
    className?: string
}

function ContactButton({variant = 'primary', className }: ContactButtonProps){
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
            <Button variant={variant} className={className} onClick={() => setOpen(true)}>
                Kontaktujte nás
            </Button>

            <Modal open={open} onClose={handleClose} widthClassName="max-w-4xl">
                <div className="text-center">
                    <p className="text-lg">Zavolajte nám na telefónne číslo</p>
                    <a href="tel:+421905467929" className="mt-1 block text-2xl font-bold">
                        +421 905 467 929
                    </a>
                    <p className="mt-4 text-sm text-white/80">alebo nám napíšte e-mail</p>
                </div>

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

export default ContactButton

