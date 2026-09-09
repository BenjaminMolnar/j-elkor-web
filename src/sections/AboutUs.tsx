import Button from '../components/Button'
import SectionBadge from '../components/SectionBadge'

function AboutUs() {
  return (
    <section id="o-nas" className="scroll-mt-25 bg-white pb-16">
      <SectionBadge>O nás</SectionBadge>

      <div className="mt-16 flex flex-col items-center gap-12 px-8 md:flex-row md:gap-40 md:px-16">
        <div className="h-80 w-80 shrink-0 rounded-full bg-gray-200 md:h-96 md:w-96" />

        <div className="max-w-xl">
          <h2 className="font-sans text-3xl font-bold text-gray-900">
            Niečo o nás...
          </h2>
          <p className="mt-4 text-gray-600">
            Sme rodinná firma s viac ako 30-ročnou tradíciou v Rožňave.
            Elektrike sa venujeme od roku 1993, pôvodne ako živnostníci, dnes
            fungujeme ako s.r.o. a za ten čas sme sa vypracovali na
            spoľahlivého partnera pre elektroinštalácie, bleskozvody,
            zabezpečovacie systémy aj výkopové práce. Disponujeme osvedčením
            podľa §23 a osvedčením bez obmedzenia napätia v objektoch triedy
            A aj B, takže zvládneme aj náročnejšie a rozsiahlejšie zákazky.
          </p>
          <div className="mt-6">
            <Button
              href="#kontakt"
              variant="primary"
              className="block w-full text-center"
            >
              Kontaktujte nás
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
