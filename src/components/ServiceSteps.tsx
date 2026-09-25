import type { ServiceStep } from '../data/services'

interface ServiceStepsProps {
  steps: ServiceStep[]
}

function ServiceSteps({ steps }: ServiceStepsProps) {
  return (
    <div className="relative mx-auto max-w-4xl px-8 md:px-16">
      <div className="absolute bottom-0 left-9 top-0 hidden w-0.5 bg-primary/40 md:block" />

      <div className="relative z-10 flex flex-col gap-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="relative rounded-2xl bg-primary py-6 pl-20 pr-6 text-white"
          >
            <span className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-lg font-bold text-primary">
              {index + 1}
            </span>
            <h3 className="font-sans text-sm font-bold uppercase tracking-wide">
              {step.title}
            </h3>
            <p className="mt-1 text-sm text-white/90">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ServiceSteps
