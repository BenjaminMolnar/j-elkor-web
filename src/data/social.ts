import type { SocialIconName } from '../components/SocialIcon'

export interface SocialLink {
  name: string
  url: string
  icon: SocialIconName
  /** Text pre čítačky obrazovky, odkaz obsahuje len ikonu. */
  ariaLabel: string
}

// Jediné miesto s odkazmi na sociálne siete (päta, modál, JSON-LD v index.html).
export const socialLinks: SocialLink[] = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61597847381202',
    icon: 'facebook',
    ariaLabel: 'J-ELKOR na Facebooku',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/j_elkor/',
    icon: 'instagram',
    ariaLabel: 'J-ELKOR na Instagrame',
  },
]
