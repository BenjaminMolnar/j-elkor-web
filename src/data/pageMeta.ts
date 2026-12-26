import { services } from './services'

export const SITE_URL = 'https://www.j-elkor.sk'

export type PageMeta = {
  title: string
  description?: string
  /** Cesta stránky, napr. "/" alebo "/sluzby/vratniky". */
  path?: string
}

// Rovnaké texty sú aj v index.html (predvolené hodnoty úvodnej stránky).
export const HOME_META: PageMeta = {
  title: 'J-ELKOR s.r.o. – Elektroinštalácie a bleskozvody Rožňava',
  description:
    'Rodinná elektroinštalačná firma z Rožňavy s viac ako 30-ročnou praxou. Elektroinštalácie, bleskozvody, zabezpečovacie systémy, vrátniky a NN prípojky.',
  path: '/',
}

export const NOT_FOUND_META: PageMeta = {
  title: 'Stránka sa nenašla | J-ELKOR s.r.o.',
}

/** Meta údaje podstránky služby; null, ak služba so slugom neexistuje. */
export function getServiceMeta(slug: string | undefined): PageMeta | null {
  const service = services.find((s) => s.slug === slug)
  if (!service) return null
  return {
    title: `${service.name} Rožňava | J-ELKOR s.r.o.`,
    description: service.detail?.seoDescription,
    path: `/sluzby/${service.slug}`,
  }
}

/** Všetky stránky, ktoré prerender skript vygeneruje pri builde. */
export function getAllPages(): PageMeta[] {
  return [
    HOME_META,
    ...services.map((s) => getServiceMeta(s.slug) as PageMeta),
  ]
}
