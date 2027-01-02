# Jak dodawać treści

Każda pozycja to jeden plik `.md`. Najprościej skopiować podobny i zmienić pola. Jeśli czegoś brakuje albo pole ma błąd, `npm run build` powie, w którym pliku.

## Termin w kalendarzu
Plik w `src/content/kalendarz/`, np. `2027-02-19-scuba-ladies.md`:

```yaml
---
tytul: "SCUBA LADIES: zajęcia nurkowe dla kobiet"
krotko: "SCUBA LADIES"        # nazwa w widoku miesiąca (opcjonalnie)
dzial: nurkowanie             # nurkowanie | plywanie | aquafitness | ratownictwo | sauna
dzien: 2027-02-19
godzina: "19:00"
zapis: "SCUBA LADIES"         # pozycja w formularzu; bez tego nie ma „Zapisz się”
waznaData: true               # pokaż na liście „Ważne daty”
brakMiejsc: true              # „Brak miejsc” zamiast „Zapisz się” (opcjonalnie)
---
```

Zajęcia stałe mają `dzien` pierwszych zajęć i powtarzanie:

```yaml
powtarzanie:
  coIleTygodni: 1             # 2 = co drugi tydzień
  do: 2027-06-30
```

Wypraw nie wpisuj do kalendarza, pojawiają się same. Nowy sezon: zmień też `KONIEC_GRAFIKU` w `src/site.ts`.

## Wyprawa
Plik w `src/content/wyprawy/` i cztery zdjęcia w `src/assets/wyprawy/<nazwa>/`. Pola: `od`, `do`, `cena`, `fakty`, `plan`, `wCenie`, `osobno`, opcjonalnie `prowadzacy` (pomarańczowe oznaczenie ze zdjęciami z kadry, wzór: `egipt-centralne.md`) i `lodz` (nazwa pliku z `src/content/lodzie/`, pokazuje opis łodzi pod wyprawą). Opis pod nagłówkiem. Wyprawa z wieloma terminami ma zamiast tego listę `terminy` (pola: `od`, `do`, `lodz`, `cena`, `przelot`, `wolne`) i `naKarcie`. Po zakończeniu sama znika z listy, kalendarza i formularza.

## Kurs
Plik w `src/content/kursy/`. Góra pliku to karta, fakty i panel zapisów, dół to opis: najpierw wstęp, potem części od `##`, a po linii `---` dopisek na koniec.

Kurs jest od razu na liście, w cenniku i w formularzu. Pole `standardy` z adresem strony SSI dodaje przycisk „Standardy SSI”. Pole `wiecej` dodaje na dole rozwijane „Więcej informacji” (wzór: `open-water-diver.md`).

## Album w galerii
1. Zdjęcia do `src/assets/galeria/<album>/` jako `01.jpg`, `02.jpg`… Pierwsze jest okładką.
2. Plik `src/content/galeria/<album>.md` z tytułem, kategoriami i hasztagami.

## Osoba w kadrze
Zdjęcie do `src/assets/kadra/`, plik w `src/content/kadra/`.
