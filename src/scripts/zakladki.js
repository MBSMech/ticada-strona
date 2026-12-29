// Zakładki kursów na stronie Nurkowanie. Adres ?kursy=spec otwiera od razu „Specjalizacje”.
const guziki = [...document.querySelectorAll('#kinds button')], karty = [...document.querySelectorAll('#courses .card')];
const pokaz = (k) => {
  guziki.forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === k));
  karty.forEach((c) => (c.hidden = !c.dataset.k.split(' ').includes(k)));
};
const z = new URLSearchParams(location.search).get('kursy');
if (guziki.some((b) => b.dataset.k === z)) pokaz(z);
document.querySelector('#kinds').onclick = (e) => e.target.dataset.k && pokaz(e.target.dataset.k);
