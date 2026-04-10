# kierunek-stok-site

Statyczna strona startowa marki `Kierunek: Stok`, przygotowana do hostowania na GitHub i wdrozenia na Vercel.

## Struktura projektu

- `index.html` - strona glowna z hero, filarami tresci, przykladowymi opisami stokow, poradnikami i newsami
- `style.css` - layout, responsywnosc, typografia, kolory i efekty hover
- `script.js` - minimalny JavaScript gotowy do dalszej rozbudowy
- `README.md` - instrukcja lokalnego uruchomienia i publikacji

## Sugestia przyszlych slugow

- `/stoki`
- `/stoki/[nazwa-stoku]`
- `/poczatki-na-nartach`
- `/newsy-i-wydarzenia`
- `/o-projekcie`
- `/kontakt`

## Lokalnie

Najprosciej:

```bash
open index.html
```

Albo przez prosty serwer statyczny:

```bash
python3 -m http.server 8000
```

Nastepnie otworz `http://localhost:8000`.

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
4. Framework ustaw jako `Other` albo pozostaw autodetekcje.
5. Deploy.

Poniewaz to projekt statyczny, nie wymaga dodatkowej konfiguracji builda.
