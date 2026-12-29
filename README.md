# Ticada – nowa strona

Strona szkoły nurkowania i pływania Ticada w Gdyni. Statyczna, w [Astro](https://astro.build), treści w plikach Markdown.

## Uruchomienie

```bash
npm install
npm run dev      # podgląd na http://localhost:4321
npm run build    # gotowa strona w dist/
```

Wymaga Node.js 22 (wersja w `.nvmrc`).

## Struktura

- `src/content/` – treści, jeden plik na pozycję: `kursy`, `grupy` (pływanie), `wyprawy`, `kalendarz`, `galeria`, `kadra`.
- `src/assets/` – zdjęcia. Album galerii to folder `src/assets/galeria/<album>/`.
- `src/pages/` – adresy stron, `src/components/` i `src/layouts/` – wspólne części.
- `src/site.ts` – telefon, adresy, menu, koniec grafiku, święta.
- `.github/workflows/pages.yml` – publikacja po każdej zmianie na `main`.
- `ticada-makieta.html`, `index.html`, `zdjecia/`, `wyprawy/` – poprzednia makieta w jednym pliku.

## Dokumenty

- [docs/dodawanie-tresci.md](docs/dodawanie-tresci.md) – jak dodać kurs, wyprawę, termin, album
- [CLAUDE.md](CLAUDE.md) – ustalenia
