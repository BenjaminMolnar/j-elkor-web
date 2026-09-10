import type { ReactNode } from 'react'

interface BaseProps {
  variant?: 'primary' | 'secondary'
  className?: string
  children: ReactNode
}

type ButtonProps = BaseProps &
  ({ href: string; onClick?: undefined } | { href?: undefined; onClick: () => void })

function Button({
  variant = 'primary',
  className = '',
  children,
  ...action
}: ButtonProps) {
  const variantStyles =
    variant === 'primary'
      ? 'bg-primary text-white hover:bg-primary/90'
      : 'border-2 border-primary bg-white text-primary hover:bg-primary/10'

  const fullClassName =
    `rounded-full px-6 py-3 font-sans font-semibold transition-colors ${variantStyles} ${className}`.trim()

  if (action.href) {
    return (
      <a href={action.href} className={fullClassName}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" onClick={action.onClick} className={fullClassName}>
      {children}
    </button>
  )
}

export default Button
