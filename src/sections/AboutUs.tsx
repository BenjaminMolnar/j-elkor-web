import SectionBadge from '../components/SectionBadge'
import ContactButton from '../components/ContactButton'

function AboutUs() {
  return (
    <section id="o-nas" className="scroll-mt-25 bg-white pb-16">
      <SectionBadge>O nás</SectionBadge>

      <div className="mt-16 flex flex-col items-center gap-12 px-8 md:flex-row md:gap-40 md:px-16">
        <div className="h-48 w-48 shrink-0 overflow-hidden rounded-full bg-section-alt sm:h-64 sm:w-64 md:h-96 md:w-96">
          <img
            src="/general/o_nas.jpg"
            alt="Tím J-ELKOR pri služobnom aute – rodinná elektroinštalačná firma z Rožňavy"
            className="h-full w-full scale-125 object-cover object-[50%_50%] origin-[50%_75%]"
          />
        </div>

        <div className="max-w-xl">
          <h2 className="wrap-break-word font-sans text-3xl font-bold text-gray-900">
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
            <ContactButton variant="primary" className="block w-full text-center" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
