import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../data/navLinks'
import { services } from '../data/services'
import AnchorLink from './AnchorLink'

function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrollActiveId, setScrollActiveId] = useState('hero')
  const activeId = isHome ? scrollActiveId : 'ponuka'

  useEffect(() => {
    if (!isHome) return

    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const TRIGGER_LINE = 150 // px od vrchu viewportu, tesne pod Navbarom

    const updateActive = () => {
      let current = sections[0].id
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= TRIGGER_LINE) {
          current = section.id
        }
      }
      setScrollActiveId(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [isHome])

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between bg-white px-8 py-4 shadow">
      <img src="/logo.png" alt="J-ELKOR" className="h-12 w-auto" />
      <ul className="flex gap-6 font-sans text-sm font-medium">
        {navLinks.map(({ id, label }) => (
          <li key={id} className="group relative py-2">
            <AnchorLink id={id}>{label}</AnchorLink>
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
    </nav>
  )
}

export default Navbar
