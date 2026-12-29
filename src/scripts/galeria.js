// Lista albumów: filtr po kategorii albo hasztagu. Adres ?temat=#basen ustawia go od razu.
const taby = document.querySelector('#gtabs'), karty = [...document.querySelectorAll('#glist .card')];
const pokaz = (t) => {
  if (t[0] === '#' && ![...taby.children].some((b) => b.dataset.g === t)) {
    taby.querySelector('[data-g^="#"]')?.remove();
    const b = document.createElement('button');
    b.dataset.g = b.textContent = t;
    taby.append(b);
  }
  [...taby.children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.g === t));
  karty.forEach((k) => (k.hidden = t !== 'Wszystkie' && !k.dataset.t.split('|').includes(t)));
};
const t = new URLSearchParams(location.search).get('temat');
if (t && karty.some((k) => k.dataset.t.split('|').includes(t))) pokaz(t);
taby.onclick = (e) => e.target.dataset.g && pokaz(e.target.dataset.g);
