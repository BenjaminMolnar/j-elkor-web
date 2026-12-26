import ContactButton from './ContactButton'

interface ServiceHeroProps {
  title: string
  subtitle: string
  coverImage?: string
  coverPosition?: string
}

function ServiceHero({
  title,
  subtitle,
  coverImage,
  coverPosition = 'center',
}: ServiceHeroProps) {
  return (
    <section className="relative overflow-hidden bg-white px-8 py-16 md:px-16">
      <div className="flex flex-col items-center gap-12 md:flex-row md:justify-between">
        <div className="max-w-xl">
          <h1 className="wrap-break-word font-sans text-3xl font-bold uppercase text-gray-900 sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-gray-600">{subtitle}</p>

          {coverImage ? (
            <img
              src={coverImage}
              alt={`${title} – J-ELKOR Rožňava`}
              className="mx-auto mt-8 h-48 w-48 shrink-0 rounded-full object-cover sm:h-64 sm:w-64 md:hidden"
              style={{ objectPosition: coverPosition }}
            />
          ) : (
            <div className="mx-auto mt-8 h-48 w-48 shrink-0 rounded-full bg-gray-200 sm:h-64 sm:w-64 md:hidden" />
          )}

          <div className="mt-8 text-center md:text-left">
            <ContactButton variant="primary" />
          </div>
        </div>
      </div>

      <div
        role="img"
        aria-label={`${title} – J-ELKOR Rožňava`}
        className="pointer-events-none absolute -right-12 -top-42 hidden h-80 w-80 rounded-full bg-gray-200 md:block lg:h-176 lg:w-176"
        style={
          coverImage
            ? {
                backgroundImage: `url('${coverImage}')`,
                backgroundSize: 'cover',
                backgroundPosition: coverPosition,
              }
            : undefined
        }
      />
    </section>
  )
}

export default ServiceHero
