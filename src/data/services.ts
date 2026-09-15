export interface ServiceBenefit {
  title: string
  bullets: string[]
}

export interface ServiceStep {
  title: string
  description: string
}

export interface ServiceFeatureCard {
  title: string
  brand?: string
  description?: string
  bullets: string[]
}

export interface ServiceDetail {
  heroTitle: string
  heroSubtitle: string
  benefits?: ServiceBenefit[]
  steps?: ServiceStep[]
  featureIntro?: string[]
  featureCards?: ServiceFeatureCard[]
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
  {
    slug: 'bleskozvody',
    name: 'Bleskozvody',
    detail: {
      heroTitle: 'Montáž bleskozvodov',
      heroSubtitle: 'Od uzemnenia po strechu — komplexná ochrana pred bleskom',
      steps: [
        {
          title: 'Montáž uzemnenia',
          description:
            'Vďaka vlastnej mechanizácii (minibager) zrealizujeme výkop a uloženie zemniacej sústavy priamo na mieste, bez čakania na externú techniku.',
        },
        {
          title: 'Meranie zemného odporu',
          description:
            'Špeciálnym meracím prístrojom overíme, či uzemnenie spĺňa požadované hodnoty odporu — základ funkčnej a bezpečnej ochrany pred bleskom.',
        },
        {
          title: 'Odborná konzultácia riešenia zvodu',
          description:
            'Ak existuje projekt bleskozvodu, prekonzultujeme ho a overíme, či navrhnuté riešenie vyhovuje, prípadne navrhneme alternatívu. Ak projekt nie je k dispozícii, spoločne s majiteľom vyberieme najvhodnejší typ zvodu — priznaný na fasáde, priznaný na odkvape, alebo skrytý pod fasádou.',
        },
        {
          title: 'Montáž zberného vedenia na streche',
          description:
            'Osadíme zachytávaciu sústavu na strechu podľa zvoleného riešenia, v súlade s platnými normami pre ochranu pred bleskom.',
        },
        {
          title: 'Revízna správa',
          description:
            'Funkčnosť a bezpečnosť celého systému overí externá revízna firma, ktorá vystaví revíznu správu potvrdzujúcu súlad s predpismi.',
        },
      ],
      galleryTitle: 'Galéria bleskozvodov',
    },
  },
  {
    slug: 'zabezpecovacie-systemy',
    name: 'Zabezpečovacie systémy',
    detail: {
      heroTitle: 'Zabezpečovacie systémy a alarmy',
      heroSubtitle: 'Bezpečnosť, ktorej dôverujeme aj my',
      featureIntro: [
        'Pri výbere partnerov sme nešli na kompromisy — Paradox a Hikvision patria medzi svetovú špičku vo svojom odbore, a presne preto stoja za každou inštaláciou, ktorú u vás realizujeme.',
      ],
      featureCards: [
        {
          title: 'Alarmy',
          brand: 'Paradox',
          description:
            'Zabezpečovacie systémy inštalujeme na značke Paradox — kanadskom výrobcovi s tradíciou od roku 1989.',
          bullets: [
            'Vzdialené ovládanie a sledovanie systému priamo z mobilu',
            'Spoľahlivá bezdrôtová komunikácia so senzormi a sirénami',
            'Riešenie prispôsobené na mieru — pre byty, domy aj firemné priestory',
            'Jednoduché ovládanie cez klávesnicu alebo diaľkový ovládač',
          ],
        },
        {
          title: 'Kamerové systémy',
          brand: 'Hikvision',
          description:
            'Kamerové systémy realizujeme na značke Hikvision — svetovej jednotke vo video-dohliadacích technológiách.',
          bullets: [
            'AI detekcia osôb a vozidiel',
            'Kvalitné farebné nočné videnie',
            'Vzdialený prístup cez mobilnú aplikáciu',
            'Škálovateľné riešenia pre menšie aj väčšie objekty',
          ],
        },
      ],
      galleryTitle: 'Galéria zabezpečovacích systémov',
    },
  },
  {
    slug: 'vratniky',
    name: 'Vrátniky',
    detail: {
      heroTitle: 'Audio a videovrátniky',
      heroSubtitle: 'Prehľad o návštevách, kedykoľvek a odkiaľkoľvek',
      featureIntro: [
        'Vrátniky inštalujeme na systéme ABB-Welcome Midi. Značka ABB vznikla v roku 1988 — dnes ide o globálneho lídra v elektrifikácii a automatizácii, pôsobiaceho vo viac ako 100 krajinách sveta.',
        'Systém Welcome Midi je postavený na jednoduchej dvojžilovej zbernici a vďaka svojej modularite zvládne od jedného rodinného domu až po rozsiahle bytové komplexy s desiatkami vchodov a stovkami účastníkov — bez nutnosti komplikovanej kabeláže.',
      ],
      featureCards: [
        {
          title: 'Technické vlastnosti',
          bullets: [
            'Širokouhlá kamera s automatickým prepnutím do nočného (čiernobieleho) režimu',
            'Zabudované vyhrievanie kamery — ostrý obraz aj pri mraze či hmle',
            'Odolné hliníkové tablo, odolné voči poveternostným vplyvom aj vandalizmu',
            'Možnosť rozšírenia o ďalšie externé kamery pre širšie pokrytie priestoru',
          ],
        },
        {
          title: 'Funkčné výhody',
          bullets: [
            'Kombinácia s bezkontaktnou čítačkou kariet alebo čipov pre pohodlný vstup',
            'Automatické ukladanie fotografií návštevníkov s možnosťou spätného prehľadu',
            'Jednoduché ovládanie zámku, svetla na chodbe či ďalších funkcií priamo z tabla',
            'Vhodné pre rodinné domy, bytové domy aj administratívne budovy',
          ],
        },
      ],
      galleryTitle: 'Galéria vrátnikov',
    },
  },
  {
    slug: 'vykopove-prace',
    name: 'Výkopové práce',
    detail: {
      // Placeholder text — dizajn a reálny obsah ešte nie sú hotové, doplní sa neskôr.
      heroTitle: 'Výkopové a zemné práce',
      heroSubtitle:
        'Rýchlo, čisto a bez zbytočných starostí — vlastnou mechanizáciou',
      benefits: [
        {
          title: 'Výkop pre elektrické rozvody',
          bullets: [
            'Vykonávame výkopové práce pre uloženie NN prípojok a rozvodov priamo na mieste, vlastným minibagrom.',
          ],
        },
        {
          title: 'Uzemnenie a bleskozvody',
          bullets: [
            'Zrealizujeme výkop a uloženie zemniacej sústavy pre bleskozvody a uzemnenia bez čakania na externú techniku.',
          ],
        },
        {
          title: 'Výkopy pre inžinierske siete',
          bullets: [
            'Podľa dohody realizujeme aj výkopové práce pre vodovodné či iné prípojky mimo elektro.',
          ],
        },
        {
          title: 'Terénne úpravy',
          bullets: [
            'Po dokončení prác zabezpečíme spätné zásypanie a základnú úpravu terénu.',
          ],
        },
        {
          title: 'Vlastná mechanizácia',
          bullets: [
            'Vďaka vlastnému minibagru vieme zákazky realizovať rýchlo a bez čakania na externých dodávateľov.',
          ],
        },
      ],
      galleryTitle: 'Galéria výkopových prác',
    },
  },
  {
    slug: 'nn-pripojky',
    name: 'NN prípojky',
    detail: {
      // Nadpis/podnadpis sú z dizajnu hotové, telo (kroky) ešte nie je v dizajne
      // naplnené reálnym obsahom (vo Figme je tam zatiaľ kópia textu Bleskozvodov) —
      // preto steps zatiaľ zámerne chýba, ServicePage zobrazí placeholder.
      heroTitle: 'NN prípojky',
      heroSubtitle: 'Pripojenie k sieti bez zbytočných starostí',
      galleryTitle: 'Galéria NN prípojok',
    },
  },
]
