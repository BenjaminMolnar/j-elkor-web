# J-ELKOR web

Webová stránka rodinnej firmy J-ELKOR s.r.o. z Rožňavy, ktorá sa od roku 1993 venuje elektroinštaláciám, bleskozvodom, zabezpečovacím systémom a výkopovým prácam. Stránka predstavuje firmu a jej služby (každá služba má vlastnú podstránku s galériou) a obsahuje kontaktný formulár.

## Technológie

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) (vývojový server a build)
- [Tailwind CSS 4](https://tailwindcss.com) (štýly)
- [React Router](https://reactrouter.com) (podstránky služieb)
- [Web3Forms](https://web3forms.com) (odosielanie kontaktného formulára na e-mail)
- ESLint (kontrola kódu)

## Spustenie

**Potrebujete:** [Node.js](https://nodejs.org) vo verzii 20.19+ alebo 22.12+ (spolu s ním sa nainštaluje aj npm).

1. Nainštalujte závislosti:
   ```bash
   npm install
   ```
2. Skopírujte `.env.example` do súboru `.env` a doplňte doň prístupový kľúč z Web3Forms (bez neho stránka funguje, ale kontaktný formulár neodošle správu):
   ```bash
   cp .env.example .env
   ```
   ```
   VITE_WEB3FORMS_ACCESS_KEY=váš-kľúč
   ```
3. Spustite vývojový server:
   ```bash
   npm run dev
   ```
   Stránka bude dostupná na http://localhost:5173.

### Ďalšie príkazy

| Príkaz            | Čo robí                                          |
| ----------------- | ------------------------------------------------ |
| `npm run build`   | Vytvorí produkčnú verziu stránky do priečinka `dist` vrátane predrenderovaného HTML pre každú stránku (`scripts/prerender.mjs`) |
| `npm run preview` | Spustí lokálny náhľad produkčnej verzie          |
| `npm run lint`    | Skontroluje kód pomocou ESLint                   |
