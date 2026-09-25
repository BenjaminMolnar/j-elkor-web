import type { CSSProperties } from 'react'
import type { ServiceBenefit } from '../data/services'

interface ServiceBenefitsProps {
  benefits: ServiceBenefit[]
}

function ServiceBenefits({ benefits }: ServiceBenefitsProps) {
  return (
    <div
      className="mx-auto grid max-w-[100rem] grid-cols-1 gap-x-10 gap-y-10 px-8 md:grid-cols-[repeat(var(--benefit-cols),minmax(0,1fr))] md:px-16"
      style={{ '--benefit-cols': benefits.length } as CSSProperties}
    >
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
