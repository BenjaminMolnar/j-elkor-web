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
  // Text do <meta name="description"> podstránky (pre Google), do ~155 znakov.
  seoDescription: string
  benefits?: ServiceBenefit[]
  steps?: ServiceStep[]
  featureIntro?: string[]
  featureCards?: ServiceFeatureCard[]
  coverImage?: string
  // Výrez cover fotky v kruhu: 'X Y' v percentách (napr. '50% 30%').
  // X: 0% = ľavý okraj fotky, 100% = pravý. Y: 0% = vrch, 100% = spodok.
  // Platí pre kruh v sekcii „Ponúkame vám“ aj pre hero na podstránke.
  coverPosition?: string
  galleryTitle: string
  galleryImages?: string[]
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
        'Od hrubej montáže po revízie — všetko pod jednou strechou, v Rožňave a okolí',
      seoDescription:
        'Elektroinštalácie od hrubej montáže po revízie — silnoprúd aj slaboprúd bez obmedzenia napätia, montáž rozvádzačov a osvetlenia. Rožňava a okolie.',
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
      coverImage: '/ponuky/elektroinstalacie/cover.jpg',
      coverPosition: '55% 20%',
      galleryTitle: 'Galéria elektroinštalácií',
      galleryImages: [
        '/ponuky/elektroinstalacie/cover.jpg',
        '/ponuky/elektroinstalacie/1000019672.jpg',
        '/ponuky/elektroinstalacie/1000019673.jpg',
        '/ponuky/elektroinstalacie/1000019677.jpg',
        '/ponuky/elektroinstalacie/1000019680.jpg',
        '/ponuky/elektroinstalacie/1000019681.jpg',
        '/ponuky/elektroinstalacie/1000019682.jpg',
        '/ponuky/elektroinstalacie/1000019683.jpg',
        '/ponuky/elektroinstalacie/1000019684.jpg',
        '/ponuky/elektroinstalacie/elektro.jpg',
        '/ponuky/elektroinstalacie/elektroinsatalacia2_prax.jpg',
      ],
    },
  },
  {
    slug: 'bleskozvody',
    name: 'Bleskozvody',
    detail: {
      heroTitle: 'Montáž bleskozvodov',
      heroSubtitle: 'Od uzemnenia po strechu — komplexná ochrana pred bleskom v Rožňave a okolí',
      seoDescription:
        'Montáž bleskozvodov od uzemnenia po strechu — výkop, meranie zemného odporu, zberné vedenie aj revízna správa. Rožňava a okolie.',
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
      coverImage: '/ponuky/bleskozvody/cover.jpg',
      galleryTitle: 'Galéria bleskozvodov',
      galleryImages: [
        '/ponuky/bleskozvody/cover.jpg',
        '/ponuky/bleskozvody/1000019678.jpg',
      ],
    },
  },
  {
    slug: 'zabezpecovacie-systemy',
    name: 'Zabezpečovacie systémy',
    detail: {
      heroTitle: 'Zabezpečovacie systémy a alarmy',
      heroSubtitle: 'Bezpečnosť, ktorej dôverujeme aj my — pre domácnosti aj firmy v Rožňave a okolí',
      seoDescription:
        'Alarmy Paradox a kamerové systémy Hikvision s ovládaním z mobilu — pre byty, domy aj firmy. Montáž v Rožňave a okolí.',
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
            'Kvalitné farebné nočné videnie (technológia ColorVu)',
            'Vzdialený prístup cez mobilnú aplikáciu',
            'Škálovateľné riešenia pre menšie aj väčšie objekty',
            'Odolné vyhotovenie s krytím IP66/67 — spoľahlivá prevádzka vonku za každého počasia',
          ],
        },
      ],
      coverImage: '/ponuky/zabezpecovacie_systemy/cover.png',
      // Galéria zatiaľ zámerne bez galleryImages — len cover fotka (v Ponuke
      // aj v hero). Keď pribudnú fotky realizácií, doplniť galleryImages a
      // sekcia galérie sa na stránke automaticky znova zobrazí.
      galleryTitle: 'Galéria zabezpečovacích systémov',
    },
  },
  {
    slug: 'vratniky',
    name: 'Vrátniky',
    detail: {
      heroTitle: 'Audio a videovrátniky',
      heroSubtitle: 'Prehľad o návštevách, kedykoľvek a odkiaľkoľvek — montáž v Rožňave a okolí',
      seoDescription:
        'Audio a videovrátniky ABB-Welcome Midi pre rodinné domy, bytové domy aj administratívne budovy. Montáž v Rožňave a okolí.',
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
      coverImage: '/ponuky/vratniky/cover.jpg',
      coverPosition: '55% 20%',
      galleryImages: [
        '/ponuky/vratniky/cover.jpg',
        '/ponuky/vratniky/78b9f2fe-acfa-480b-affd-b38b1e442019.jpg',
        '/ponuky/vratniky/e5e33bd7-15c3-4473-bcc9-f5fd1ea30895.jpg',
      ],
      galleryTitle: 'Galéria vrátnikov',
    },
  },
  {
    slug: 'vykopove-prace',
    name: 'Výkopové práce',
    detail: {
      heroTitle: 'Výkopové a zemné práce',
      heroSubtitle:
        'Minibager, preprava aj hydraulická ruka — vlastnou mechanizáciou v Rožňave a okolí',
      seoDescription:
        'Výkopové a zemné práce vlastným minibagrom, preprava materiálu do 2 ton a hydraulická ruka. Rožňava a okolie.',
      benefits: [
        {
          title: 'Minibager',
          bullets: [
            'Kopeme lopatami v šírke 20, 40 alebo 60 cm — podľa toho, aký výkop práve potrebujete',
            'Pozemok vieme šikovne vyrovnať aj svahovou lyžicou',
            'Bager má šírku len 140 cm (po stiahnutí dokonca 100 cm), takže sa spoľahlivo zmestí aj do úzkych priestorov, kam sa bežná technika nedostane',
          ],
        },
        {
          title: 'Preprava materiálu',
          bullets: [
            'Prevezieme sypké aj iné materiály a bremená s nosnosťou od 1 do 2 ton',
            'Malé auto s korbou 2 × 2 m a vyklápaním dozadu (nosnosť 1 t) je ideálne do úzkych priestorov',
            'Veľké auto s korbou 3 × 2 m a vyklápaním na tri strany (nosnosť 2 t) zvládne aj väčšie objemy',
            'Radi pomôžeme aj pri sťahovaní',
          ],
        },
        {
          title: 'Hydraulická ruka',
          bullets: [
            'Poslúži na prenášanie bremien, ale aj ako pomocná ruka pri prácach na streche',
            'Naložíme aj vyložíme materiál priamo na strechu',
            'Nakrátko, cca 2 m vedľa auta, zvládne bremeno až 800 – 900 kg',
            'Pri najdlhšom výsuve 8,2 m unesie do 200 kg',
          ],
        },
      ],
      coverImage: '/ponuky/vykopove_prace/cover.jpg',
      galleryTitle: 'Galéria výkopových prác',
      galleryImages: [
        '/ponuky/vykopove_prace/cover.jpg',
        '/ponuky/vykopove_prace/1000019686.jpg',
        '/ponuky/vykopove_prace/20260422_124244.jpg',
        '/ponuky/vykopove_prace/20260701_131014.jpg',
        '/ponuky/vykopove_prace/20260701_131022.jpg',
        '/ponuky/vykopove_prace/20260702_160830.jpg',
        '/ponuky/vykopove_prace/20260702_161730%20(1).jpg',
        '/ponuky/vykopove_prace/20260702_161730.jpg',
        '/ponuky/vykopove_prace/20260702_161741.jpg',
        '/ponuky/vykopove_prace/20260703_165138.jpg',
        '/ponuky/vykopove_prace/20260703_165623.jpg',
        '/ponuky/vykopove_prace/20260703_170003.jpg',
        '/ponuky/vykopove_prace/20260703_170101.jpg',
        '/ponuky/vykopove_prace/20260711_121459.jpg',
        '/ponuky/vykopove_prace/sluzobne_auto.jpg',
      ],
    },
  },
  {
    slug: 'nn-pripojky',
    name: 'NN prípojky',
    detail: {
      heroTitle: 'NN prípojky',
      heroSubtitle: 'Pripojenie k sieti v Rožňave a okolí bez zbytočných starostí',
      seoDescription:
        'NN prípojky od žiadosti a stanoviska VSD cez projekt a realizáciu až po revíznu správu a odovzdanie. Rožňava a okolie.',
      steps: [
        {
          title: 'Obhliadka a konzultácia',
          description:
            'Posúdime miesto pripojenia priamo na mieste a navrhneme optimálny spôsob napojenia na verejnú sieť podľa konkrétnych podmienok pozemku.',
        },
        {
          title: 'Žiadosť a stanovisko VSD',
          description:
            'Vybavíme žiadosť o pripojenie na strane distribučnej spoločnosti (VSD) a zabezpečíme záväzné stanovisko k pripojeniu.',
        },
        {
          title: 'Projekt spôsobu pripojenia',
          description:
            'Na základe stanoviska navrhneme konkrétne technické riešenie — napríklad vzdušnú prípojku zo stĺpa, závesným káblom na fasádu, alebo zemnú prípojku vedenú popod cestu až k elektromerovému rozvádzaču.',
        },
        {
          title: 'Realizácia prípojky',
          description:
            'Zrealizujeme samotné pripojenie — od bodu napojenia na verejnú sieť, cez osadenie elektromerového rozvádzača, až po prepojenie s vnútornou inštaláciou domu.',
        },
        {
          title: 'Revízna správa a odovzdanie',
          description:
            'Po dokončení zabezpečíme revíznu správu a prípojku odovzdáme do prevádzky, pripravenú na pripojenie elektromera.',
        },
      ],
      coverImage: '/ponuky/nn_pripojky/cover.jpg',
      coverPosition: '55% 30%',
      galleryTitle: 'Galéria NN prípojok',
      galleryImages: [
        '/ponuky/nn_pripojky/cover.jpg',
        '/ponuky/nn_pripojky/1000019688.jpg',
        '/ponuky/nn_pripojky/1000019689.jpg',
      ],
    },
  },
]
