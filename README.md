# Proefpad

> **Stap voor stap, smaak voor smaak.**
> Een Nederlandse, geruststellende metgezel voor de eerste hapjes.

Proefpad helpt ouders met vertrouwen door de start van vaste voeding — door bij te
houden wat hun kindje al proefde, allergenen veilig te helpen introduceren, en het
overzicht deelbaar te maken met oppas, opvang of oma. **Geen receptenapp**: de kern
is bijhouden + geruststellen + delen.

> Proefpad biedt **begeleiding, geen medisch advies**. Bij zorgen over de gezondheid
> van je kindje neem je contact op met je consultatiebureau of huisarts. De
> begeleiding is afgestemd op de richtlijnen van het Voedingscentrum.

## Wat het doet

- **Proeflijst + reactielogboek** — per kindje bijhouden wat geproefd is en hoe het reageerde (geen / mild / opvallend).
- **Allergenen-tracker** — de 9 hoofdallergenen met introductie- én onderhoudsstatus, plus korte begeleiding per allergeen.
- **"Is dit normaal?"-laag** — normaliserende, niet-medische geruststelling op basis van de eigen data.
- **Deelbaar profiel** — een alleen-lezen link voor oppas/opvang/grootouders (geen account nodig aan hun kant).
- **Partner-meekijken** — via een deelcode kijkt je partner mee in hetzelfde pad.

## Techniek

Bewust een minimale dependency-voetafdruk: alléén `next`, `react` en `react-dom`.

- **Next.js 16** (App Router, Server Actions) — als **PWA** (manifest, service worker, eigen icoon, standalone).
- **`node:sqlite`** (Node's ingebouwde SQLite) voor server-side opslag — alle data leeft server-side, de browser is enkel cache.
- **`node:crypto`** (scrypt) voor wachtwoord-hashing + server-side sessies via een httpOnly-cookie.
- App-iconen worden dependency-vrij gegenereerd met een pure-`node:zlib` PNG-encoder (`scripts/gen-icons.mjs`).

> Vereist **Node.js 24+** (voor het stabiele `node:sqlite`). Getest op Node 26.

## Aan de slag

```bash
npm install
npm run dev        # http://localhost:3000
```

Productie:

```bash
npm run build
npm run start
```

De database wordt automatisch aangemaakt en gevuld (catalogus + allergenen) in
`data/proefpad.db` bij de eerste start. Iconen hergenereren kan met `npm run icons`.

## Projectstructuur

```
src/
  app/                 # routes (App Router) + globals.css + server actions
    (app)/             # ingelogde schermen met onderbalk (home, loggen, proeflijst, …)
    p/[token]/         # publieke alleen-lezen deel-link
  components/          # UI-componenten (BottomNav, LogForm, het pad-element, …)
  lib/                 # db (node:sqlite), auth, repository, leeftijd, begeleiding, seed-data
public/                # manifest, service worker, iconen
scripts/gen-icons.mjs  # dependency-vrije PNG-icoongenerator
```

## Schermen

Onboarding · Home/dashboard · Hapje loggen · Proeflijst · Allergenen-tracker ·
Voedingsmiddel-detail · Deelbaar profiel · Instellingen — plus een publieke deel-link.

## Merk

Nuchter-warm en geruststellend. Palet: room `#FAF6F0`, salie `#8BA888` (primair),
terracotta `#D98E73` (accent). Gedempte statuskleuren, nooit alarmrood. Het
gestippelde **pad** is het kenmerkende beeldelement — elk stipje een geproefd hapje.

---

*Proefpad is een v1-prototype. Begeleiding, geen medisch advies.*
