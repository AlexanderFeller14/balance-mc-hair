# Balance & Mc Hair Website (Next.js + Tailwind)

Modernisierte, conversion-optimierte Unternehmenswebsite für **Balance & Mc Hair (Lyssach)**.

## Tech-Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- Keine zusätzlichen Backend-Services erforderlich

## Lokaler Start
```bash
npm install
npm run dev
```

App läuft dann unter [http://localhost:3000](http://localhost:3000).

## Production Build
```bash
npm run build
npm run start
```

## E2E-Tests mit Playwright
```bash
npx playwright install
npm run test:e2e
npm run test:e2e:report
```

HTML-Report liegt unter `output/playwright/html-report/index.html`.

## Enthaltene Seiten
- `/` Startseite
- `/leistungen`
- `/ueber-uns`
- `/faq`
- `/kontakt`
- `/impressum`
- `/datenschutz`

## Vercel Deploy (exakter Flow)
1. Code in ein GitHub-Repository pushen.
2. Bei [Vercel](https://vercel.com/) auf **New Project** klicken.
3. Das GitHub-Repository importieren.
4. Framework automatisch als **Next.js** erkennen lassen.
5. Falls benötigt, Environment Variables aus `.env.example` setzen (aktuell optional, keine Pflichtvariablen).
6. Auf **Deploy** klicken.
7. Optional eigene Domain verbinden:
   - In Vercel unter **Project > Settings > Domains** Domain hinzufügen.
   - Beim DNS-Provider den von Vercel angegebenen `A`- oder `CNAME`-Record setzen.
   - Nach DNS-Propagation aktiviert Vercel automatisch das TLS-Zertifikat.

## Hinweise zum Kontaktformular
Das Kontaktformular enthält eine vollständige Frontend-Validierung und UI-Status (Erfolg/Fehler), ist aber absichtlich als Stub ohne Serverversand umgesetzt.

## SEO / Local SEO
- Seitenspezifische `metadata`
- Open Graph Tags
- `sitemap.xml` und `robots.txt` via App Router
- `LocalBusiness` JSON-LD (`HairSalon`)
