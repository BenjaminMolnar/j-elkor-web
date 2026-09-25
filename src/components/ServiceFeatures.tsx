import type { ServiceFeatureCard } from '../data/services'

interface ServiceFeaturesProps {
  intro: string[]
  cards: ServiceFeatureCard[]
}

function ServiceFeatures({ intro, cards }: ServiceFeaturesProps) {
  return (
    <div className="mx-auto max-w-6xl px-8 md:px-16">
      <div className="mx-auto max-w-3xl space-y-4 text-center text-gray-700">
        {intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {cards.map((card) => (
          <div key={card.title} className="rounded-2xl bg-primary p-5 text-white">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-sans text-sm font-bold uppercase tracking-wide">
                {card.title}
              </h3>
              {card.brand && (
                <span className="shrink-0 text-sm font-bold uppercase tracking-widest text-white/90">
                  {card.brand}
                </span>
              )}
            </div>
            {card.description && (
              <p className="mt-2 text-sm text-white/90">{card.description}</p>
            )}
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-white/90">
              {card.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ServiceFeatures
