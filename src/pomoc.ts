import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Adres wewnętrzny z prefiksem (np. /ticada-strona). Linki do podstron buduj zawsze przez tę funkcję. */
export const l = (p: string) => (p.startsWith('/') ? BASE + p : p);
/** To samo dla linków w gotowym HTML z plików Markdown. */
export const linki = (html: string) => html.replace(/href="\/(?!\/)/g, `href="${BASE}/`);

export const iso = (d: Date) => d.toISOString().slice(0, 10);
export const data = (d: Date) => iso(d).split('-').reverse().join('.');
/** 24.01–05.02.2027 */
export const zakres = (a: Date, b: Date) => `${data(a).slice(0, 5)}–${data(b)}`;

export const ileZdjec = (n: number) => `${n} ${n === 1 ? 'zdjęcie' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? 'zdjęcia' : 'zdjęć'}`;

/** Zdjęcia albumu: wszystkie pliki z folderu src/assets/galeria/<album>/, według nazw. Pierwsze to okładka. */
const pliki = import.meta.glob<{ default: ImageMetadata }>('./assets/galeria/*/*.{jpg,jpeg,png}', { eager: true });
export const zdjecia = (album: string) =>
  Object.keys(pliki).filter((k) => k.startsWith(`./assets/galeria/${album}/`)).sort().map((k) => pliki[k].default);

const wgKolejnosci = (a: any, b: any) => a.data.kolejnosc - b.data.kolejnosc;
export const kursy = async () => (await getCollection('kursy')).sort(wgKolejnosci);
export const grupy = async () => (await getCollection('grupy')).sort(wgKolejnosci);
export const wyprawy = async () => (await getCollection('wyprawy')).sort(wgKolejnosci);
export const albumy = async () => (await getCollection('galeria')).sort(wgKolejnosci);
export const kadra = async () => (await getCollection('kadra')).sort(wgKolejnosci);

/** Opis z pliku .md podzielony na: wstęp, części (od nagłówków ##) i dopisek na koniec (po linii ---). */
export const czesci = (html = '') => {
  const [glowna, koniec = ''] = linki(html).split(/<hr\s*\/?>/);
  const [wstep, ...reszta] = glowna.split(/(?=<h2)/);
  return { wstep, czesci: reszta.map((c) => c.replace(/<h2[^>]*>/, '<h3>').replace('</h2>', '</h3>').replaceAll('<ul>', '<ul class="ticks">')), koniec };
};
