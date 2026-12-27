import { socialLinks } from '../data/social'
import SocialIcon from './SocialIcon'

interface SocialLinksProps {
  /** footer = biele ikony na tmavozelenej; modal = biele kruhy so zelenou ikonou. */
  variant: 'footer' | 'modal'
  className?: string
}

const styles = {
  footer: {
    link: 'text-white opacity-90 transition hover:scale-110 hover:opacity-100',
    icon: 'h-7 w-7',
  },
  modal: {
    link: 'flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary transition hover:scale-110 hover:bg-white/90',
    icon: 'h-5 w-5',
  },
}

function SocialLinks({ variant, className = '' }: SocialLinksProps) {
  const { link, icon } = styles[variant]

  return (
    <ul className={`flex items-center gap-4 ${className}`.trim()}>
      {socialLinks.map((social) => (
        <li key={social.name}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.ariaLabel}
            className={`block ${link}`}
          >
            <SocialIcon name={social.icon} className={icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks
