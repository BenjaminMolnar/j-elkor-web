import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'

interface AnchorLinkProps {
  id: string
  className?: string
  children: ReactNode
}

function AnchorLink({ id, className, children }: AnchorLinkProps) {
  const location = useLocation()
  const isHome = location.pathname === '/'

  if (isHome) {
    return (
      <a href={`#${id}`} className={className}>
        {children}
      </a>
    )
  }

  return (
    <Link to={`/#${id}`} className={className}>
      {children}
    </Link>
  )
}

export default AnchorLink
