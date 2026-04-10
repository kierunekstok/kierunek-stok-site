# kierunek-stok-site

Starter Next.js dla marki `Kierunek: Stok`, przygotowany pod dalsza rozbudowe portalu i wdrozenie na Vercel.

## Struktura projektu

- `app/layout.tsx` - globalny layout, fonty i metadata
- `app/page.tsx` - strona glowna marki
- `app/stoki/[slug]/page.tsx` - pierwszy dynamiczny szablon podstrony stoku
- `app/lib/content.ts` - wspolne dane startowe dla home i podstron
- `app/globals.css` - globalne style interfejsu
- `app/robots.ts` i `app/sitemap.ts` - generowane pliki SEO
- `public/favicon.svg` i `public/og-image.svg` - assety marki dla przegladarki i social preview
- `vercel.json` - podstawowa konfiguracja wdrozenia i naglowkow dla Vercel
- `README.md` - instrukcja lokalnego uruchomienia i publikacji

Pliki `index.html`, `style.css`, `script.js`, `robots.txt`, `sitemap.xml`, `favicon.svg` i `og-image.svg` zostaly zostawione jako poprzednia wersja statyczna i material referencyjny do dalszej migracji.

## Sugestia przyszlych slugow

- `/stoki`
- `/stoki/[nazwa-stoku]`
- `/poczatki-na-nartach`
- `/newsy-i-wydarzenia`
- `/o-projekcie`
- `/kontakt`

## Lokalnie

Po instalacji zaleznosci:

```bash
npm install
npm run dev
```

Nastepnie otworz `http://localhost:3000`.

## GitHub

Repo zdalne:

`https://github.com/kierunekstok/kierunek-stok-site.git`

Przykladowe komendy do pierwszego push:

```bash
git add .
git commit -m "Build Kierunek: Stok landing page"
git branch -M main
git push -u origin main
```

## Vercel

1. Zaloguj sie do Vercel.
2. Kliknij `Add New...` -> `Project`.
3. Wybierz repo `kierunek-stok-site`.
4. Framework ustaw jako `Next.js` albo pozostaw autodetekcje.
5. Deploy.

Repo ma juz dodane:

- `vercel.json` z podstawowymi naglowkami bezpieczenstwa i cache dla assetow
- metadata, Open Graph i Twitter w `app/layout.tsx`
- routing `app/stoki/[slug]` jako baze pod rozwoj podstron SEO
