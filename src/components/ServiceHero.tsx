import CallButton from './CallButton'
import EmailButton from './EmailButton'

interface ServiceHeroProps {
  title: string
  subtitle: string
}

function ServiceHero({ title, subtitle }: ServiceHeroProps) {
  return (
    <section className="flex flex-col items-center gap-12 bg-white px-8 py-16 md:flex-row md:justify-between md:px-16">
      <div className="max-w-xl">
        <h1 className="font-sans text-4xl font-bold uppercase text-gray-900 md:text-5xl">
          {title}
        </h1>
        <p className="mt-6 text-gray-600">{subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <CallButton />
          <EmailButton />
        </div>
      </div>

      <div className="h-80 w-80 shrink-0 rounded-full bg-gray-200 md:h-96 md:w-96" />
    </section>
  )
}

export default ServiceHero
