# Oficjalne dane o stokach

## Architektura

Moduł aktualizacji działa w oparciu o pliki danych w repozytorium:

- `scripts/slope-data/sources.mjs` - konfiguracja oficjalnych źródeł per ośrodek
- `scripts/slope-data/http.mjs` - fetch z timeoutem, retry, rate limitingiem i obsługą `robots.txt`
- `scripts/slope-data/parsers.mjs` - parsery per ośrodek
- `scripts/slope-data/validators.mjs` - walidacja końcowego modelu
- `scripts/slope-data/persist.mjs` - zapis wyników, stan źródeł i historia zmian
- `data/slope-resorts.json` - aktualny stan rekordów wykorzystywany przez UI
- `data/slope-history.json` - historia zmian per ośrodek
- `data/slope-source-state.json` - stan źródeł, hash treści, ETag i błędy

## Jak dodać nowy stok

1. Dodaj nową konfigurację do `scripts/slope-data/sources.mjs`.
2. Dodaj parser dla nowego `slug` w `scripts/slope-data/parsers.mjs`.
3. Uruchom `npm run refresh:slopes`.
4. Sprawdź wynik w `data/slope-resorts.json`.

## Jak dodać nowe oficjalne źródło

1. Dopisz URL w `sources.mjs` przy odpowiednim ośrodku.
2. Zmapuj pole w parserze dla danego `slug`.
3. Jeśli struktura strony jest krucha, dopisz komentarz i utrzymuj parser tylko dla tej jednej strony.

## Ręczny refresh

```bash
npm run refresh:slopes
```

Wersja bez zapisu:

```bash
npm run refresh:slopes:dry
```

## Harmonogram

Scheduler działa przez GitHub Actions:

- plik: `.github/workflows/refresh-slope-data.yml`
- tryby: `workflow_dispatch` i codzienny cron

Workflow:

1. instaluje zależności,
2. uruchamia refresh,
3. robi build,
4. commit/pushuje zmienione pliki danych.

## Gdzie sprawdzać błędy

- `data/slope-source-state.json` - błędy fetchowania źródeł
- `data/slope-resorts.json` - `sourceStatus`, `notes`, `errorMessage`
- GitHub Actions - log joba `Refresh Slope Data`

## Uwagi o parserach

Parsery są celowo wydzielone per ośrodek. Jeśli oficjalna strona zmieni strukturę:

1. najpierw sprawdź meta description i główne nagłówki,
2. potem popraw reguły w `parsers.mjs`,
3. nie rozszerzaj parsera globalnego, jeśli problem dotyczy tylko jednego resortu.
