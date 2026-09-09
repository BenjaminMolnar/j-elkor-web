import type { ServiceBenefit } from '../data/services'

interface ServiceBenefitsProps {
  benefits: ServiceBenefit[]
}

function ServiceBenefits({ benefits }: ServiceBenefitsProps) {
  return (
    <div className="grid gap-10 px-8 sm:grid-cols-2 md:grid-cols-5 md:px-16">
      {benefits.map((benefit) => (
        <div key={benefit.title}>
          <h3 className="font-sans text-sm font-bold uppercase text-gray-900">
            {benefit.title}
          </h3>
          <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-gray-700">
            {benefit.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default ServiceBenefits
