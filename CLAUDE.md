# Ticada – nowa strona

Zastąpi https://ticada.pl. Dwa działy: nurkowanie i pływanie, do tego wyprawy, kalendarz, cennik i galeria. Tylko ciemna wersja, tylko po polsku.

## Konwencje
- Treści i komunikacja po polsku, prostym językiem.
- Nazwa pliku w `src/content/` = końcówka adresu. Pola i ich opis: `src/content.config.ts`, przykłady: `docs/dodawanie-tresci.md`.
- Dane firmy tylko w `src/site.ts`.
- Linki wewnętrzne zawsze przez `l()` z `src/pomoc.ts`, w Markdown jako `/nurkowanie/…/` (prefiks dodaje `linki()`).
- Zdjęcia do `src/assets/`, najwyżej 1600 px, bez danych GPS. Repozytorium jest publiczne: przy zdjęciach osób, zwłaszcza dzieci, potrzebna zgoda.
- Czcionka nagłówków: `@fontsource-variable/jost` w wersji 5. Wersja 6 źle rysuje ś, ć, ń.
- Przed commitem `npm run build` musi przejść.

## Ustalenia
- Opisy kursów opieramy na divessi.com, własnymi słowami. Ceny z ticada.pl.
- Kurs OWD: do 4 osób na instruktora. Opłata certyfikacyjna specjalizacji 250 zł.
- Grupa początkująca nie przyjmuje osób, które nie umieją pływać.
- Stałe zajęcia do 30.06.2027, od września nowy kalendarz.
- Formularz zapisów to na razie makieta, niczego nie wysyła.
