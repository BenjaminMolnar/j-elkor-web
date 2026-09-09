import type { ReactNode } from 'react'

interface SectionBadgeProps {
  children: ReactNode
}

function SectionBadge({ children }: SectionBadgeProps) {
  return (
    <div className="relative w-full border-t border-primary">
      <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-full rounded-full bg-primary" />
      <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-primary px-6 py-2 font-sans text-sm font-bold uppercase text-white">
        {children}
      </span>
    </div>
  )
}

export default SectionBadge
