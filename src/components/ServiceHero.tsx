import ContactButton from './ContactButton'

interface ServiceHeroProps {
  title: string
  subtitle: string
  coverImage?: string
}

function ServiceHero({ title, subtitle, coverImage }: ServiceHeroProps) {
  return (
    <section className="flex flex-col items-center gap-12 bg-white px-8 py-16 md:flex-row md:justify-between md:px-16">
      <div className="max-w-xl">
        <h1 className="wrap-break-word font-sans text-3xl font-bold uppercase text-gray-900 sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <p className="mt-6 text-gray-600">{subtitle}</p>
        <div className="mt-8 text-center md:text-left">
          <ContactButton variant="primary" />
        </div>
      </div>

      {coverImage ? (
        <img
          src={coverImage}
          alt={title}
          className="h-48 w-48 shrink-0 rounded-full object-cover sm:h-64 sm:w-64 md:h-96 md:w-96"
        />
      ) : (
        <div className="h-48 w-48 shrink-0 rounded-full bg-gray-200 sm:h-64 sm:w-64 md:h-96 md:w-96" />
      )}
    </section>
  )
}

export default ServiceHero
