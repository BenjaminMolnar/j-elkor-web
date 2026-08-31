# J-ELKOR — Project Context

## 1. O klientovi

- **Firma:** J-ELKOR, s.r.o. (rodinná firma, predtým ŽELKOV s.r.o.)
- **IČO:** 31668402 · **DIČ:** 2020500592 · **IČ DPH:** SK2020500592
- **Vznik:** 10. 3. 1993 (30+ rokov tradície)
- **Sídlo:** J. A. Komenského 2088/26, 048 01 Rožňava
- **Kontakt (podľa dizajnu):** Jaroslav Korsinszki, +421 905 467 929, jkorsinszki4@gmail.com
- **Obor:** elektroinštalácie (aj bez obmedzenia napätia, kategórie A aj B vrátane výbušného prostredia), bleskozvody, zabezpečovacie systémy a kamery (Paradox, Hikvision), zemné/výkopové práce (vlastný minibager), audio/video vrátniky, NN prípojky

## 2. Cieľ projektu

Jednoduchá, rýchla, jednostránková (scroll-down) prezentačná webstránka pre rodinnú elektrikársku firmu. Primárny cieľ konverzie: **telefonát alebo e-mail** od zákazníka. Žiadny e-shop, žiadny login, žiadny CMS backend — obsah sa mení priamo v kóde/gite.

Vedľajší cieľ: stránka slúži zároveň ako **ukážka do portfólia** vývojára (dockerizovaná aplikácia, CI setup).

## 3. Zdroj dizajnu

Figma: https://www.figma.com/design/ln4PKwp7Ce9fts0bSuwQie/J-Elkor?node-id=29-115

> Dizajn pripravuje priateľka projektového vlastníka. **Dizajn sa v kóde nemení** — implementácia ho iba verne prekonvertuje na kód. Prípadné odchýlky/nejasnosti sa najprv overia s dizajnérkou, nikdy sa "po svojom" neupravujú.

### 3.1 Štruktúra — Domov (Home, jedna scroll stránka)

Sekcie zhora nadol:

1. **Navbar** (sticky) — logo J-ELKOR, odkazy: Domov / Ponuka / O nás / Galéria / Kontakt (anchor linky, scroll-to-section, s aktívnym stavovým indikátorom pod aktuálnou položkou — zelený pásik, farba `#8DC63F`)
2. **Hero** — nadpis "30 rokov skúseností, na ktoré sa môžete spoľahnúť", podnadpis, 2 CTA tlačidlá: **Zavolajte nám** (primary, zelené) a **Napíšte nám** (secondary, outline) + fotka
3. **Ponúkame vám** — grid 6 služieb v kruhových obrázkoch s popiskom: Elektroinštalácie, Bleskozvody, Zabezpečovacie systémy, Vrátniky, Výkopové práce, NN prípojky — každá dlaždica vedie na svoju podstránku (`/sluzby/...`)
4. **Niečo o nás** — foto + text (30-ročná história, prechod zo živnosti na s.r.o., osvedčenie §23 a bez obmedzenia napätia v triede A/B) + CTA "Kontaktujte nás"
5. **Galéria služieb** — pás fotiek z realizácií
6. **Footer (PATA)** — 4 stĺpce: Menu (Domov/Ponuka/O nás/Galéria/Kontakt), Kontakt (meno, telefón, email), Adresa, Info (IČO/DIČ/IČ DPH) + logo

### 3.2 Podstránky služieb (`/sluzby/:slug`)

Každá zo 6 služieb z gridu má **vlastnú podstránku** v rovnakom vizuálnom jazyku (hero s CTA, blok s bodovými výhodami/rozpisom prác, vlastná galéria, footer).

**Hotovo v dizajne:** len `Elektroinštalácie` (node `68:577`) — hero "Elektroinštalačné služby", 5 kariet výhod (Oblasť slaboprúd a silnoprúd / Hrubá montáž / Kompletizácia elektroinštalácie / Montáž rozvádzačov / Revízie), galéria, footer.

**Zatiaľ NEHOTOVO** (dizajn ani texty): Bleskozvody, Zabezpečovacie systémy, Vrátniky, Výkopové práce, NN prípojky. Predbežné texty pre časť z nich (Bleskozvody, Zabezpečovacie systémy a kamery, Zemné a výkopové práce, Audio a video vrátniky) vznikli skôr v konverzácii pri tvorbe copy pre "O nás"/pôvodný jednoduchší návrh sekcie Služby — **je treba ich overiť/dopracovať oproti aktuálnej štruktúre podstránok**, keďže dizajn sa odvtedy zmenil (samostatné podstránky namiesto dropdownu).

➡️ **Postup:** postaviť kostru routingu pre všetkých 6 podstránok podľa vzoru Elektroinštalácie, s placeholder obsahom tam, kde dizajn/texty ešte nie sú — aby sa dali doplniť bez zásahu do štruktúry.

## 4. Funkcionalita

- **Scroll-spy navigácia** na hlavnej stránke — aktívna položka v navbare sa mení podľa viditeľnej sekcie pri scrollovaní (vizuál pripravený vo Figme cez zelený pásik).
- **Plynulý scroll** na anchor odkazy (`scroll-behavior: smooth` alebo JS ekvivalent).
- **CTA "Zavolajte nám"** → `tel:+421905467929`
- **CTA "Napíšte nám"** → `mailto:jkorsinszki4@gmail.com`
  - **Žiadny kontaktný formulár, žiadny backend, žiadna emailová služba.** Iba priame presmerovanie na klienta e-mailu/telefón.
- Responzívne zobrazenie (mobil/tablet) — dizajn zatiaľ existuje len pre desktop, mobilná verzia sa musí odvodiť/dorobiť.
- Bez CMS, bez databázy, bez autentifikácie, bez e-shopu.

## 5. Tech stack

| Vrstva | Voľba |
|---|---|
| Frontend framework | **React** |
| Build tool / dev server | **Vite** |
| Routing | React Router (statické routy pre `/` a 6× `/sluzby/:slug`) |
| Styling | **Tailwind CSS** — opakujúce sa komponenty (tlačidlá, karty služieb) naprieč 6 podstránkami, + design tokeny (`#8DC63F`, Montserrat) natvrdo v `tailwind.config.js`. Doplnené o pár CSS custom properties pre farby, aby boli na jednom mieste nezávisle od configu. |
| Backend | **Žiadny** — čisto statický frontend |
| Obsah | Natvrdo v kóde (JSON/TS konštanty alebo MDX pre texty služieb), žiadny headless CMS |

## 6. Infraštruktúra a nasadenie

- **Live hosting:** Cloudflare Pages — statický build (`vite build` → `dist/`) nasadzovaný priamo z gitu (git-connected deploy, každý push na `main` = nový deploy, preview deploys na PR).
- **Doména:** zatiaľ **nie je zaregistrovaná**. Krok v projekte: zaregistrovať doménu (odporúčanie: cez **Cloudflare Registrar**, aby DNS aj hosting boli v jednom účte) a napojiť ju na Cloudflare Pages projekt.
- **Docker:** aplikácia sa **dockerizuje**, ale **výhradne pre portfóliové/CI účely** (napr. multi-stage Dockerfile: build → nginx/static serve), **nie je to produkčný deployment target**. Live stránka beží cez Cloudflare Pages, nie z kontajnera.
  - Docker image sa môže použiť napr. na lokálne spustenie identické s produkciou, alebo v GitHub Actions ako demonštrácia CI/CD zručností.
- **CI/CD:** odporúčanie — GitHub repo + GitHub Actions (lint/build/test na PR, prípadne aj build & push Docker image do GHCR ako portfóliový artefakt) + Cloudflare Pages natívna git integrácia pre samotný deploy.
- **Náklady:** cieľ minimalizovať — Cloudflare Pages free tier pokrýva hosting aj SSL zadarmo, jediný reálny náklad je cena domény.

## 7. Čo NIE je súčasťou projektu (explicitne mimo scope)

- Kontaktný formulár s odosielaním dát / emailová služba (Resend, Formspree a pod.)
- Backend API, databáza
- CMS alebo admin rozhranie pre klienta na úpravu obsahu
- Viacjazyčnosť (predpoklad: len slovenčina)
- Docker ako produkčný hosting

## 8. Otvorené otázky / TODO

- [ ] **"Napíšte nám" — mailto odkaz, alebo skutočný formulár?** Zatiaľ rozhodnuté ako mailto (viď sekcia 4), ale zvažuje sa aj formulár s odoslaním na email majiteľa **bez vlastného backendu** — cez serverless form službu (napr. Formspree, Web3Forms) alebo Cloudflare Pages Functions + emailová API (Resend/MailChannels). Toto je stále externá závislosť/služba navyše, nie "vlastný" backend — rozhodne sa neskôr.
- [ ] Dizajn a texty pre 5 zostávajúcich podstránok služieb (Bleskozvody, Zabezpečovacie systémy, Vrátniky, Výkopové práce, NN prípojky)
- [ ] Mobilná verzia dizajnu (zatiaľ len desktop vo Figme)
- [ ] Finálne fotky do galérie a hero sekcií (vo Figme zatiaľ placeholder/reálne fotky klienta — overiť použiteľnosť/práva)
- [ ] Názov domény
- [ ] Favicon / metadáta pre SEO (title, description, OG obrázok) — nespomenuté v dizajne, doplniť

## 9. Referenčné dizajnové hodnoty (z doterajšej práce vo Figme)

- **Font:** Montserrat
- **Brand farba (zelená):** `#8DC63F` (odvodená od farby firemného vozidla) — kontrast textu na nej overený, spĺňa **AAA**
- **Navbar:** fixná výška položiek 59px, aktívny stav = zelený pásik pod textom (absolute position, mimo Auto Layout toku)