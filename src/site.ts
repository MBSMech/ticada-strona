/** Dane Ticady, używane na wszystkich stronach. */
export const TELEFON = '509 412 001';
export const TEL = 'tel:+48509412001';
export const BASEN = ['Akademickie Centrum Sportowe AMW', 'ul. Grudzińskiego 1, 81-103 Gdynia'];
export const BIURO = 'ul. Stanisława Lema 20A, Suchy Dwór';

export const MENU = [
  ['Nurkowanie', '/nurkowanie/'], ['Wyprawy', '/wyprawy/'], ['Pływanie', '/plywanie/'], ['Kalendarz', '/kalendarz/'],
  ['Cennik', '/cennik/'], ['Galeria', '/galeria/'], ['O nas', '/o-nas/'], ['Kontakt', '#kontakt'],
] as const;

export const GRUPY_KURSOW = { start: 'Zaczynam', dalej: 'Mam certyfikat', spec: 'Specjalizacje', dzieci: 'Dla dzieci', klub: 'Zajęcia stałe' } as const;

/** Ostatni dzień obecnego grafiku stałych zajęć i dopisek, który się po nim pokazuje. */
export const KONIEC_GRAFIKU = '2027-06-30';
export const PO_GRAFIKU = 'Stałe zajęcia trwają do 30.06.2027. Od września będzie nowy kalendarz.';
export const SWIETA: Record<string, string> = {
  '29.03.2027': 'Poniedziałek Wielkanocny', '03.05.2027': 'Święto Konstytucji', '27.05.2027': 'Boże Ciało',
  '01.11.2027': 'Wszystkich Świętych', '11.11.2027': 'Święto Niepodległości',
};
