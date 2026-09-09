import CallButton from '../components/CallButton'
import EmailButton from '../components/EmailButton'

function Hero() {
  return (
    <section
      id="hero"
      className="scroll-mt-21 flex flex-col items-center gap-12 bg-white px-8 py-16 md:flex-row md:justify-between md:px-16"
    >
      <div className="max-w-xl">
        <h1 className="font-sans text-4xl font-bold text-gray-900 md:text-5xl">
          30 rokov skúseností, na ktoré sa môžete spoľahnúť
        </h1>
        <p className="mt-6 text-gray-600">
          Elektroinštalácie, bleskozvody, zabezpečovacie systémy aj výkopové
          práce — komplexné riešenia na kľúč, s osobným prístupom ku každému
          klientovi.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <CallButton />
          <EmailButton />
        </div>
      </div>

      <div className="h-80 w-80 shrink-0 rounded-full bg-gray-200 md:h-96 md:w-96" />
    </section>
  )
}

export default Hero
