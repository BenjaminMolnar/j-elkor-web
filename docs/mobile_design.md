# Mobilná verzia webu — implementačná špecifikácia (J-ELKOR)

Vychádza z priameho prieskumu Figma súboru `ln4PKwp7Ce9fts0bSuwQie`, stav k 25. 9. 2026.

---

## 0. Dôležité upozornenie — žiadna stránka "webdesign-mobile" neexistuje

Súbor má vo Figme iba **2 top-level stránky**: `webdesign-desktop` a `components`. Stránka s názvom **"webdesign-mobile" neexistuje** — ani teraz, ani v minulosti (potvrdené priamym výpisom všetkých stránok súboru).

To, čo v súbore existuje, je frame **`mobile - components`** (node `79:196`), umiestnený na ploche `components` vedľa desktopových komponentov. Nejde o zostavenú mobilnú podstránku (nie je to "telefón vedľa telefónu" mockup celého scrollu) — je to **súbor jednotlivých, voľne položených mobilných komponentov** (navbar, hero text, tlačidlo, grid služieb, footer, kontaktný formulár), ktoré treba samostatne poskladať do funkčnej mobilnej stránky.

Toto sa zhoduje s tým, čo je napísané aj v `aktualny-stav.md`: *"Mobilná verzia — celý web je zatiaľ stavaný len s ohľadom na desktop dizajn z Figmy (mobilný dizajn v Figme zatiaľ neexistuje)"* — čiastočne presné: mobilné **komponenty** existujú, ale kompletný mobilný **dizajn stránky** nie.

Tento dokument teda popisuje presne to, čo vo Figme **je** (aby sa to použilo 1:1), a jasne označuje, čo **chýba** (aby sa to muselo domyslieť/postaviť podľa desktop obsahu, alebo počkať na dizajn).

---

## 1. Čo existuje vo Figme — mobilné komponenty (frame `mobile - components`, node `79:196`)

Šírka referenčného mobilného rámu: **~402px** (bežná šírka mobilného viewportu v dizajne, zodpovedá cca iPhone/375-410px triede zariadení).

### 1.1 Navbar (node `79:267`)

Dva stavy toho istého navbaru, 402px široký:

**Zatvorený stav — `Property 1=Default` (`79:266`)**
- Výška 94px
- Vľavo: logo slot, rounded rectangle **40×54px** (rovnaký placeholder štýl ako desktop navbar)
- Vpravo: hamburger ikona, rounded rectangle **40×40px**

**Otvorený stav — `Property 1=Open` (`79:265`)**
- Horná lišta (`top navbar`) — identická s zatvoreným stavom (94px, logo + hamburger, zrejme sa hamburger mení na "X")
- Pod ňou vysúvacie menu (`open menu`, 402×240px) so zoznamom **5 položiek**, každá **48px vysoká**, oddelené deliacimi čiarami (`Line 1`–`Line 6`):
  1. Domov
  2. Ponuka
  3. O nás
  4. Galéria
  5. Kontakt
- Text každej položky zarovnaný vľavo s 10px odsadením, veľkosť riadku 24px

→ Na implementáciu: `mobile-menu` s hamburger toggle, dropdown/slide-down zoznam 5 odkazov (zodpovedá 5 položkám desktop navbaru), rovnaká navigačná logika (scroll-spy nie je potrebný v otvorenom stave — skôr len klik → zavri menu → scrolluj na sekciu, keďže menu zaberá celú obrazovku).

### 1.2 Hero text (node `79:303`, "Frame 14")

Textový blok, 360px široký:
- **Nadpis:** "30 rokov skúseností, na ktoré sa môžete spoľahnúť" (rovnaký text ako desktop hero)
- **Podnadpis:** "Elektroinštalácie, bleskozvody, zabezpečovacie systémy aj výkopové práce — komplexné riešenia na kľúč, s osobným prístupom ku každému klientovi."

Žiadna fotka nie je súčasťou tohto mobilného hero komponentu (pozri sekciu 2 — chýbajúce prvky).

### 1.3 CTA tlačidlo (node `79:318`/`79:317`, "Button mobile")

- Rozmer **218×56px**
- Text: **"ZAVOLAJTE NÁM"**
- Iba jedno tlačidlo je v mobilnom sete (desktop hero má 2 CTA tlačidlá — "Zavolajte nám" + "Kontaktujte nás"/"Napíšte nám"; mobilná verzia rieši zatiaľ len jedno).

### 1.4 Ponuka — mriežka služieb (node `79:360`, "Ponuka")

Rozmer **402×664px**, usporiadané ako **2 stĺpce × 3 riadky** kruhových dlaždíc služieb (rovnaký vizuálny štýl ako desktop — kruhová fotka + text pod ňou):

| Stĺpec 1 | Stĺpec 2 |
|---|---|
| Elektroinštalácie (kruh 140×140px) | Bleskozvody (kruh 140×140px) |
| Zabezpečovacie systémy (kruh 150×150px) | Vrátniky (kruh 150×150px) |
| Výkopové práce (kruh 140×140px) | NN prípojky (kruh 140×140px) |

Poradie zodpovedá presne poradiu na desktope. Každá dlaždica vedie na svoju podstránku služby (rovnaký routing ako desktop `ServicesGrid`).

### 1.5 Footer — PATA mobile (node `79:541`)

Rozmer **403×442px**, zložený zo 4 znovupoužitých komponentov (rovnaké inštancie ako v desktop footeri, len iné poskladanie):
- `Menu päta` (73×164px) + `Kontakt päta` (158×108px) — vedľa seba v hornom riadku
- `Frame 7` (176×70px) — pravdepodobne Adresa
- `Frame 11` (170×108px) — pravdepodobne Info

Usporiadanie je **vertikálne stohované** (namiesto 4 stĺpcov vedľa seba ako na desktope), čo dáva zmysel pre úzky mobilný viewport. Chýba tu samostatné tlačidlo Zavolajte nám/Napíšte nám v päte — pravdepodobne sa použije to isté globálne CTA tlačidlo (1.3) alebo sa doplní.

### 1.6 Kontaktný formulár — "napiste nam mobil" (node `155:802`)

Mobilná verzia modálu "Napíšte nám", rozmer **392×714px**:
- Nadpis: "Pokiaľ máte záujem o naše služby, neváhajte nás kontaktovať"
- 3 jednoriadkové polia, každé **372×44px**: **MENO**, **E-MAIL**, **PREDMET**
- 1 veľké textové pole **VAŠA SPRÁVA**, výška **400px** (podstatne vyššie než jednotlivé polia — zaberá takmer polovicu modálu)
- Tlačidlo **ODOSLAŤ**, **108×48px**, zarovnané na stred

Zhoduje sa s 4-poľovým desktop formulárom (Meno/E-mail/Predmet/Správa) — iba usporiadanie je prispôsobené na úzky mobilný modál (polia pod sebou na celú šírku namiesto vedľa seba).

---

## 2. Čo v mobilnej verzii chýba (nie je navrhnuté vo Figme)

Nasledujúce časti existujú na desktope, ale **nemajú mobilný ekvivalent** v komponentoch:

| Chýbajúca časť | Desktop referencia | Odporúčanie |
|---|---|---|
| **Hero fotka** (bleeding circle efekt) | Hero sekcia, orezaná kruhová fotka presahujúca cez okraj | Navrhnúť jednoduchšiu mobilnú verziu — napr. fotka na celú šírku nad textom, alebo menší kruh bez presahu (presahový efekt je náročný na úzkom viewporte a ľahko orezáva obsah) |
| **"Niečo o nás" sekcia** | Fotka + text + tlačidlo "Kontaktujte nás" | Poskladať z rovnakého textového obsahu, fotku dať nad/pod text na celú šírku namiesto vedľa seba |
| **Galéria služieb** | Mriežka 5 fotiek | Na mobile najčastejšie riešenie: horizontálny scroll (swipe) alebo 1–2 stĺpce namiesto 5 vedľa seba |
| **Modál "Zavolajte nám"** (samostatný, len telefónne číslo) | `zavolajte naam` (`155:533`) na desktope | Chýba mobilná verzia — vzhľadom na to, že mobilná verzia má zatiaľ len jedno CTA tlačidlo (ZAVOLAJTE NÁM), tento modál bude treba postaviť analogicky k mobilnému "napiste nam" modálu (jednoduchší — len číslo + tlačidlo, žiadne polia) |
| **Modál "Kontaktujte nás"** (kombinovaný — telefón + formulár spolu) | `kontaktujte nás` (`184:509`) na desktope | Chýba mobilná verzia — keďže mobilný hero má zatiaľ len jedno CTA, tento modál možno na mobile ani nebude potrebný v prvej verzii, ale odporúčam sa spýtať dizajnérky/klienta, či má mobil mať aj druhé tlačidlo (napr. "Napíšte nám" alebo "Kontaktujte nás") vedľa "Zavolajte nám", tak ako desktop hero má 2 tlačidlá |
| **Podstránky služieb na mobile** (6 formátov: karty/kroky/dvojstĺpec) | `DESIGN_STRUCTURE_SLUZBY.md` | Žiadny z 3 formátov podstránok služieb nemá zatiaľ mobilnú verziu vo Figme — treba ich responzívne prispôsobiť z desktop dizajnu (karty pod sebou namiesto v mriežke, číslované kroky ostávajú väčšinou funkčné aj na mobile bez zmeny, dvojstĺpcový formát → jeden stĺpec) |

---

## 3. Odporúčaný postup pre Claude Code

1. **Navbar** — implementovať mobile breakpoint (napr. Tailwind `md:hidden` / `hidden md:flex` prepínanie medzi mobile hamburger menu a desktop navbarom), s otváraním/zatváraním cez state, 5 položiek presne podľa poradia v 1.1.
2. **Hero** — text 1:1 podľa 1.2, jedno CTA tlačidlo "ZAVOLAJTE NÁM" podľa 1.3 (druhé tlačidlo doplniť po konzultácii, pozri sekciu 2), fotku vyriešiť ako jednoduchšiu mobilnú alternatívu k bleeding-circle efektu.
3. **Ponuka (services grid)** — použiť rovnaký `ServicesGrid` komponent ako desktop, len s CSS Grid/Flexbox zmenou na 2 stĺpce namiesto 6-v-rade (alebo koľko má desktop), rovnaké poradie služieb ako v 1.4.
4. **O nás + Galéria** — keďže mobilný dizajn chýba, poskladať z existujúceho desktop obsahu so štandardným responzívnym prístupom (stack namiesto side-by-side, menšie fotky) — netreba čakať na dizajn, dá sa spraviť rozumným odhadom a doladiť neskôr.
5. **Footer** — poskladať 4 existujúce pod-komponenty (Menu/Kontakt/Adresa/Info) vertikálne podľa 1.5.
6. **Kontaktné modály** — mobilný formulár "Napíšte nám" implementovať 1:1 podľa 1.6 (polia pod sebou, veľké textové pole). Modály "Zavolajte nám" a "Kontaktujte nás" na mobile zatiaľ nie sú navrhnuté — do vyjasnenia odporúčam jednoduchú mobilnú verziu odvodenú z desktop dizajnu (rovnaký obsah, len užšia šírka modálu, cca 360–392px).
7. **Podstránky služieb** — pri každom z 3 formátov (karty/kroky/dvojstĺpec, viď `DESIGN_STRUCTURE_SLUZBY.md`) spraviť responzívny prechod na jeden stĺpec pod breakpointom (napr. `md:`), bez potreby špeciálneho mobilného komponentu.
8. Breakpoint odporúčam nastaviť okolo **768px** (Tailwind `md`), keďže mobilný referenčný rám je 402px široký a desktop dizajn je zjavne stavaný pre šírku okolo 1440px — netreba teda riešiť "tablet" ako samostatný medzikrok, pokiaľ klient nepožiada inak.

---

## 4. Referenčné node ID vo Figme

| Prvok | Node ID |
|---|---|
| Frame "mobile - components" (celý set) | `79:196` |
| Navbar — zatvorený stav | `79:266` |
| Navbar — otvorený stav (s menu) | `79:265` |
| Hero text ("Frame 14") | `79:303` |
| CTA tlačidlo "ZAVOLAJTE NÁM" | `79:317` |
| Ponuka — mriežka služieb | `79:360` |
| Footer — "PATA mobile" | `79:541` |
| Kontaktný formulár — "napiste nam mobil" | `155:802` |

Súbor (fileKey): `ln4PKwp7Ce9fts0bSuwQie`

Pre porovnanie — desktopové ekvivalenty použité pri odvodzovaní chýbajúcich častí (sekcia 2): `zavolajte naam` (`155:533`), `napiste nam` (`155:532`), `kontaktujte nás` (`184:509`), Navigation (`49:62`), PATA (`54:218`).