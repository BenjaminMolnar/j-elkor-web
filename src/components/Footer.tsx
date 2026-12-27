import { navLinks } from '../data/navLinks'
import AnchorLink from './AnchorLink'
import CallButton from './CallButton'
import EmailButton from './EmailButton'
import SocialLinks from './SocialLinks'

function Footer() {
  return (
    <footer
      id="kontakt"
      className="scroll-mt-24 bg-footer px-8 py-12 text-white md:px-16"
    >
      <div className="grid grid-cols-1 items-center justify-items-center gap-10 md:grid-cols-[1fr_auto_1fr] md:justify-items-stretch">
        <img
          src="/general/logo-white.svg"
          alt="J-ELKOR"
          className="h-24 w-auto shrink-0 justify-self-center md:justify-self-start"
        />

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <h3 className="font-sans text-sm font-bold uppercase tracking-wide">
              Menu
            </h3>
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <AnchorLink id={id}>{label}</AnchorLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-sm font-bold uppercase tracking-wide">
              Kontakt
            </h3>
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              <li>Jaroslav Korsinszki</li>
              <li>
                <a href="tel:+421905467929">+421 905 467 929</a>
              </li>
              <li className="pt-2">Ján Korsinszky</li>
              <li>
                <a href="tel:+421907991033">+421 907 991 033</a>
              </li>
              <li className="pt-2">
                <a href="mailto:korsinszky.elkor@gmail.com" className="break-all">
                  korsinszky.elkor@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-sm font-bold uppercase tracking-wide">
              Adresa
            </h3>
            <p className="mt-3 text-sm text-white/80">
              J. A. Komenského 2088/26
              <br />
              048 01 Rožňava
            </p>
          </div>

          <div>
            <h3 className="font-sans text-sm font-bold uppercase tracking-wide">
              Info
            </h3>
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              <li>IČO: 31668402</li>
              <li>DIČ: 2020500592</li>
              <li>IČ DPH: SK2020500592</li>
            </ul>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 justify-self-center md:justify-self-end">
          <CallButton />
          <EmailButton/>
          <SocialLinks variant="footer" className="mt-2 justify-center" />
        </div>
      </div>

      <p className="mt-10 text-center text-xs text-white/60">
        Webstránku vytvoril{' '}
        <a
          href="https://bmlnr.com"
          target="_blank"
          rel="noopener"
          className="hover:underline"
        >
          bmlnr.com
        </a>
      </p>
    </footer>
  )
}

export default Footer
