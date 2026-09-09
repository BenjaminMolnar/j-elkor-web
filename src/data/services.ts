export interface ServiceBenefit {
  title: string
  bullets: string[]
}

export interface ServiceDetail {
  heroTitle: string
  heroSubtitle: string
  benefits: ServiceBenefit[]
  galleryTitle: string
}

export interface Service {
  slug: string
  name: string
  detail?: ServiceDetail
}

export const services: Service[] = [
  {
    slug: 'elektroinstalacie',
    name: 'Elektroinštalácie',
    detail: {
      heroTitle: 'Elektroinštalačné služby',
      heroSubtitle:
        'Od hrubej montáže po revízie — všetko pod jednou strechou',
      benefits: [
        {
          title: 'Oblasť slaboprúd a silnoprúd',
          bullets: [
            'Zabezpečujeme elektroinštalácie bez obmedzenia napätia v objektoch kategórie A aj B, vrátane prostredia s nebezpečenstvom výbuchu.',
          ],
        },
        {
          title: 'Hrubá montáž',
          bullets: [
            'Rezanie a vysekávanie káblových rýh',
            'Zavŕtanie rozvodných a prístrojových krabíc',
            'Osadenie rozvodných a prístrojových krabíc',
            'Montáž rozvodných a prístrojových krabíc',
          ],
        },
        {
          title: 'Kompletizácia elektroinštalácie',
          bullets: [
            'Vypracovanie projektov osvetlenia, predaj a distribúcia svietidiel',
            'Montáž vypínačov a zásuviek',
            'Montáž osvetlenia: svietidlá, lampy, lustre, LED pásy, bodové svetlá',
          ],
        },
        {
          title: 'Montáž rozvádzačov',
          bullets: [
            'Návrh istiacich komponentov',
            'Osadenie a zapojenie rozvádzača',
            'Vydanie atestu',
            'Odskúšanie funkčnosti',
          ],
        },
        {
          title: 'Revízie',
          bullets: [
            'V spolupráci s externou firmou zabezpečujeme revízie domov, bytov a budov, bleskozvodov, náradia aj spotrebičov.',
          ],
        },
      ],
      galleryTitle: 'Galéria elektroinštalácií',
    },
  },
  { slug: 'bleskozvody', name: 'Bleskozvody' },
  { slug: 'zabezpecovacie-systemy', name: 'Zabezpečovacie systémy' },
  { slug: 'vratniky', name: 'Vrátniky' },
  { slug: 'vykopove-prace', name: 'Výkopové práce' },
  { slug: 'nn-pripojky', name: 'NN prípojky' },
]
