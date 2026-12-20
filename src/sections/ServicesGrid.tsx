import { Link } from 'react-router-dom'
import SectionBadge from '../components/SectionBadge'
import { services } from '../data/services'

function ServicesGrid() {
  return (
    <section id="ponuka" className="scroll-mt-25 bg-section-alt pb-16">
      <SectionBadge>Ponúkame vám</SectionBadge>

      <div className="mt-16 grid grid-cols-2 justify-items-center gap-x-8 gap-y-10 px-8 md:flex md:flex-wrap md:justify-center md:gap-x-25 md:px-8">
        {services.map((service) => (
          <Link
            key={service.slug}
            to={`/sluzby/${service.slug}`}
            className="group flex w-32 flex-col items-center gap-3 text-center"
          >
            <div className="relative h-40 w-40 overflow-hidden rounded-full">
              {service.detail?.coverImage ? (
                <img
                  src={service.detail.coverImage}
                  alt=""
                  className="h-full w-full object-cover"
                  style={{ objectPosition: service.detail.coverPosition ?? 'center' }}
                />
              ) : (
                <div className="h-full w-full bg-gray-200" />
              )}
              <div className="absolute inset-0 bg-primary opacity-0 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-100" />
            </div>
            <span className="text-base font-semibold text-gray-900">
              {service.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ServicesGrid
