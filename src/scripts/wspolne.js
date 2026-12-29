// Działa na każdej stronie: menu, okno zapisów, znikanie przeterminowanych informacji.
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];

// data-do="2027-01-14": element znika po tym dniu
$$('[data-do]').forEach((x) => new Date() > new Date(x.dataset.do + 'T23:59:59') && x.remove());

$('#burger').onclick = () => $('#burger').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
$('#nav').onclick = () => { $('#nav').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); };

// panel z wyborem ceny (np. kurs Open Water Diver)
const licz = (f) => {
  const o = f.querySelector(':checked[type=radio]'), t = f.querySelector('select')?.value || f.dataset.t || 'Do ustalenia';
  f.querySelector('output').textContent = o.value + ' zł';
  $('#sum').textContent = `${o.dataset.n}, ${o.value} zł. Termin: ${t[0].toLowerCase() + t.slice(1)}`;
};
$$('form.in').forEach((f) => { f.onchange = () => licz(f); f.onsubmit = (e) => e.preventDefault(); licz(f); });

// okno zapisów: otwiera je każdy element z data-join="nazwa z listy"
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-join]');
  if (!b) return;
  $('#what').value = b.dataset.join || 'Jeszcze nie wiem';
  $('#jt').textContent = /^(Serwis|Zakup)/.test(b.dataset.join) ? 'Zapytaj o sprzęt' : 'Zapisz się';
  $('#ok').hidden = true;
  const f = b.closest('form.in');
  $('#sum').hidden = !f;
  if (f) licz(f);
  $('#join').showModal();
});
$('#what').onchange = () => ($('#sum').hidden = true);
$('#close').onclick = () => $('#join').close();
$('#form').onsubmit = (e) => { e.preventDefault(); $('#ok').hidden = false; };
