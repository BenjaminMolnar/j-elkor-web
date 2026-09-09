import { Link } from 'react-router-dom'
import SectionBadge from '../components/SectionBadge'
import { services } from '../data/services'

function ServicesGrid() {
  return (
    <section id="ponuka" className="scroll-mt-25 bg-section-alt pb-16">
      <SectionBadge>Ponúkame vám</SectionBadge>

      <div className="mt-16 flex flex-wrap justify-center gap-x-20 gap-y-10 px-8 md:px-16">
        {services.map((service) => (
          <Link
            key={service.slug}
            to={`/sluzby/${service.slug}`}
            className="flex w-32 flex-col items-center gap-3 text-center"
          >
            <div className="h-32 w-32 rounded-full bg-gray-200" />
            <span className="text-sm font-semibold text-gray-900">
              {service.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ServicesGrid
