import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Nazwa pliku .md = końcówka adresu strony. Jak dodawać treści: folder docs/.
const pliki = (folder: string) => glob({ pattern: '*.md', base: `./src/content/${folder}` });

/** Panel zapisów z prawej strony opisu. */
const zapisy = z.object({
  tytul: z.string(),
  punkty: z.array(z.string()).default([]),
  /** Ceny do wyboru, np. kurs w grupie albo indywidualny. */
  opcje: z.array(z.object({ nazwa: z.string(), pelnaNazwa: z.string().optional(), opis: z.string(), cena: z.number() })).default([]),
  terminy: z.array(z.object({ nazwa: z.string(), doDnia: z.coerce.date().optional() })).default([]),
  termin: z.string().optional(),
  /** Składniki ceny nad sumą, np. kurs i opłata certyfikacyjna. */
  wiersze: z.array(z.object({ nazwa: z.string(), kwota: z.string() })).default([]),
  suma: z.string(),
  kwota: z.string().optional(),
  przycisk: z.string(),
  pytanie: z.string(),
});

/** Pola strony z pełnym opisem (kursy i zajęcia). Opis jest pod nagłówkiem pliku. */
const strona = (image: any) => ({
  naglowek: z.string().optional(),
  zdjecie: image().optional(),
  zdjecieAlt: z.string().default(''),
  /** Nazwa pliku albumu z galerii, bez .md */
  album: z.string().optional(),
  albumTekst: z.string().optional(),
  /** `doDnia`: po tym dniu informacja sama znika. */
  fakty: z.array(z.object({ nazwa: z.string(), wartosc: z.string(), doDnia: z.coerce.date().optional() })).default([]),
  /** Adres strony ze standardami kursu, pokazuje przycisk „Standardy SSI”. */
  standardy: z.string().url().optional(),
  /** Rozwijane „Więcej informacji” na dole strony. */
  wiecej: z.array(z.object({ tytul: z.string(), opis: z.string().optional(), punkty: z.array(z.string()).default([]), link: z.string().url().optional(), linkTekst: z.string().optional() })).default([]),
  zapisy: zapisy.optional(),
});

const kursy = defineCollection({
  loader: pliki('kursy'),
  schema: ({ image }) => z.object({
    tytul: z.string(),
    grupa: z.enum(['start', 'dalej', 'spec', 'dzieci', 'klub']),
    /** Pokaż też w zakładce „Zaczynam”. */
    takzeNaStart: z.boolean().default(false),
    kolejnosc: z.number(),
    krotko: z.string(),
    opis: z.string(),
    cena: z.string(),
    okladka: image(),
    ...strona(image),
  }),
});

const grupy = defineCollection({
  loader: pliki('grupy'),
  schema: ({ image }) => z.object({
    tytul: z.string(),
    kolejnosc: z.number(),
    kiedy: z.string(),
    opis: z.string(),
    cena: z.string(),
    /** Komplet: zamiast „Zapisz się” pokazuje „Lista rezerwowa”. */
    brakMiejsc: z.boolean().default(false),
    /** Odpowiedź w „Która grupa jest dla Ciebie?”. */
    pytanie: z.string().optional(),
    okladka: image(),
    ...strona(image),
  }),
});

const wyprawy = defineCollection({
  loader: pliki('wyprawy'),
  schema: ({ image }) => z.object({
    tytul: z.string(),
    kraj: z.string(),
    kolejnosc: z.number(),
    /** Jeden termin: `od`, `do`, `cena`. Kilka terminów: lista `terminy`. */
    od: z.coerce.date().optional(),
    do: z.coerce.date().optional(),
    cena: z.string().optional(),
    cenaOpis: z.string().optional(),
    terminy: z.array(z.object({ od: z.coerce.date(), do: z.coerce.date(), lodz: z.string(), cena: z.string(), przelot: z.string(), wolne: z.boolean() })).default([]),
    uwaga: z.string().optional(),
    naKarcie: z.object({ tytul: z.string(), kiedy: z.string(), opis: z.string(), cena: z.string() }).optional(),
    fakty: z.array(z.string()),
    organizator: z.string(),
    /** Kto z Ticady prowadzi wyprawę, pokazuje pomarańczowe oznaczenie. `osoby` to pliki z kadry, z nich są zdjęcia. */
    prowadzacy: z.object({ kto: z.string(), osoby: z.array(reference('kadra')).min(1) }).optional(),
    /** Plik z `lodzie`, pokazuje pod wyprawą opis łodzi. */
    lodz: reference('lodzie').optional(),
    zdjecia: z.array(z.union([z.string().startsWith('https://'), image()])).length(4),
    zdjeciaAlt: z.array(z.string()).default([]),
    zdjeciaZrodlo: z.string().optional(),
    album: z.string().optional(),
    albumTekst: z.string().optional(),
    plan: z.array(z.object({ dzien: z.string(), opis: z.string() })),
    wCenie: z.array(z.string()),
    osobno: z.array(z.string()),
    zasady: z.array(z.string()).default([]),
  }),
});

const lodzie = defineCollection({
  loader: pliki('lodzie'),
  schema: ({ image }) => z.object({
    nazwa: z.string(),
    fakty: z.array(z.string()),
    /** Pierwsze zdjęcie jest duże, trzy kolejne małe. */
    zdjecia: z.array(image()).length(4),
    zdjeciaAlt: z.array(z.string()).default([]),
    zdjeciaZrodlo: z.string().optional(),
    /** Rozwijane listy, pierwsza jest otwarta. */
    listy: z.array(z.object({ tytul: z.string(), punkty: z.array(z.string()) })),
  }),
});

const kalendarz = defineCollection({
  loader: pliki('kalendarz'),
  schema: z.object({
    tytul: z.string(),
    /** Krótsza nazwa w widoku miesiąca. */
    krotko: z.string().optional(),
    dzial: z.enum(['nurkowanie', 'plywanie', 'aquafitness', 'ratownictwo', 'sauna']),
    /** Dzień zajęć, a przy powtarzaniu: pierwszy dzień. */
    dzien: z.coerce.date(),
    godzina: z.string().default(''),
    powtarzanie: z.object({ coIleTygodni: z.number().int().min(1).default(1), do: z.coerce.date() }).optional(),
    /** Co wybrać w formularzu zapisów. Bez tego pola nie ma przycisku „Zapisz się”. */
    zapis: z.string().optional(),
    /** Komplet: zamiast „Zapisz się” pokazuje „Brak miejsc”. */
    brakMiejsc: z.boolean().default(false),
    /** Pokaż na liście „Ważne daty”. */
    waznaData: z.boolean().default(false),
    link: z.string().optional(),
  }),
});

const galeria = defineCollection({
  loader: pliki('galeria'),
  schema: z.object({
    tytul: z.string(),
    opis: z.string(),
    kolejnosc: z.number(),
    kategorie: z.array(z.string()),
    hasztagi: z.array(z.string().startsWith('#')),
    link: z.string(),
    linkTekst: z.string(),
    zapis: z.string().optional(),
  }),
});

const kadra = defineCollection({
  loader: pliki('kadra'),
  schema: ({ image }) => z.object({ imie: z.string(), rola: z.string(), kolejnosc: z.number(), zdjecie: image() }),
});

export const collections = { kursy, grupy, wyprawy, lodzie, kalendarz, galeria, kadra };
