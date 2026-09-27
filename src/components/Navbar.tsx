import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../data/navLinks'
import { services } from '../data/services'
import AnchorLink from './AnchorLink'

function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrollActiveId, setScrollActiveId] = useState('hero')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const activeId = isHome ? scrollActiveId : 'ponuka'

  const closeMobileMenu = () => {
    setMobileOpen(false)
    setMobileServicesOpen(false)
  }

  useEffect(() => {
    if (!isHome) return

    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const updateActive = () => {
      // Vyber sekciu, ktorej je aktuálne na obrazovke vidno najviac pixelov —
      // odolné voči krátkym sekciám (napr. Galéria), ktoré by pri pevnej
      // "spúšťacej čiare" nikdy nemuseli dostať šancu stať sa aktívnymi.
      let bestId = sections[0].id
      let bestVisible = -Infinity

      for (const section of sections) {
        const rect = section.getBoundingClientRect()
        const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
        if (visible > bestVisible) {
          bestVisible = visible
          bestId = section.id
        }
      }

      setScrollActiveId(bestId)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [isHome])

  return (
    <nav className="sticky top-0 z-50 bg-white shadow">
      <div className="flex items-center justify-between px-8 py-4">
        <Link
          to="/"
          onClick={() => {
            closeMobileMenu()
            if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img src="/general/logo.svg" alt="J-ELKOR" className="h-12 w-auto" />
        </Link>

        {/* Desktop menu */}
        <ul className="hidden gap-6 font-sans text-sm font-medium md:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id} className="group relative py-2">
              <AnchorLink id={id} className="transition-colors hover:text-primary">
                {label}
              </AnchorLink>
              {activeId === id && (
                <span className="absolute -bottom-0.5 left-0 h-0.5 w-full bg-primary" />
              )}

              {id === 'ponuka' && (
                <div className="invisible absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="overflow-hidden rounded-lg border border-gray-100 bg-white py-2 shadow-lg">
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          to={`/sluzby/${service.slug}`}
                          className="block px-4 py-2 text-gray-700 hover:bg-section-alt hover:text-primary"
                        >
                          {service.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Mobilný hamburger */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen((open) => !open)
            setMobileServicesOpen(false)
          }}
          aria-label={mobileOpen ? 'Zavrieť menu' : 'Otvoriť menu'}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center md:hidden"
        >
          {mobileOpen ? (
            <span className="text-2xl leading-none text-gray-900">✕</span>
          ) : (
            <span className="flex flex-col gap-1.5">
              <span className="h-0.5 w-6 bg-gray-900" />
              <span className="h-0.5 w-6 bg-gray-900" />
              <span className="h-0.5 w-6 bg-gray-900" />
            </span>
          )}
        </button>
      </div>

      {/* Mobilné vysúvacie menu */}
      {mobileOpen && (
        <ul className="border-t border-gray-100 font-sans text-sm font-medium md:hidden">
          {navLinks.map(({ id, label }) =>
            id === 'ponuka' ? (
              <li key={id} className="border-b border-gray-100">
                {mobileServicesOpen ? (
                  <>
                    <div onClick={closeMobileMenu}>
                      <AnchorLink id={id} className="block px-4 py-3">
                        {label}
                      </AnchorLink>
                    </div>
                    <ul className="bg-section-alt pb-2">
                      {services.map((service) => (
                        <li key={service.slug} onClick={closeMobileMenu}>
                          <Link
                            to={`/sluzby/${service.slug}`}
                            className="block px-8 py-2 text-gray-700"
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen(true)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left"
                  >
                    {label}
                    <span aria-hidden="true">▾</span>
                  </button>
                )}
              </li>
            ) : (
              <li key={id} className="border-b border-gray-100" onClick={closeMobileMenu}>
                <AnchorLink id={id} className="block px-4 py-3">
                  {label}
                </AnchorLink>
              </li>
            ),
          )}
        </ul>
      )}
    </nav>
  )
}

export default Navbar
