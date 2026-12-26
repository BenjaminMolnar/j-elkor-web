import CallButton from '../components/CallButton'
import EmailButton from '../components/EmailButton'

function Hero() {
  return (
    <section
      id="hero"
      className="scroll-mt-21 relative overflow-hidden bg-white px-8 py-16 md:px-16"
    >
      <div className="flex flex-col items-center gap-12 md:flex-row md:justify-between">
        <div className="max-w-xl">
          <h1 className="wrap-break-word font-sans text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
            30 rokov skúseností, na ktoré sa môžete spoľahnúť
          </h1>
          <p className="mt-6 text-gray-600">
            Elektroinštalácie, bleskozvody, zabezpečovacie systémy aj
            výkopové práce — komplexné riešenia na kľúč, s osobným prístupom
            ku každému klientovi.
          </p>

          <img
            src="/general/spolocna_fotka.jpg"
            alt="Tím J-ELKOR pri služobnom aute s náradím – elektroinštalácie Rožňava"
            className="mx-auto mt-8 h-48 w-48 shrink-0 rounded-full object-cover sm:h-64 sm:w-64 md:hidden"
          />

          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <CallButton />
            <EmailButton />
          </div>
        </div>
      </div>

      <div
        role="img"
        aria-label="Tím J-ELKOR pri služobnom aute s náradím – elektroinštalácie Rožňava"
        className="pointer-events-none absolute -right-30 -top-38 hidden h-200 w-195 rounded-full bg-gray-200 md:block"
        style={{
          backgroundImage: "url('/general/spolocna_fotka.jpg')",
          backgroundSize: '115%',
          backgroundPosition: '15% 0%',
        }}
      />
    </section>
  )
}

export default Hero
