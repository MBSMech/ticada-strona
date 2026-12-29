// Powiększanie zdjęć w albumie: strzałki, klawiatura, przesuwanie palcem.
const $ = (s) => document.querySelector(s), box = $('#box'), z = [...document.querySelectorAll('#shots button')], n = z.length;
let bi = 0;
const pokaz = (i) => {
  bi = (i + n) % n;
  $('#bimg').src = z[bi].dataset.duze;
  $('#bimg').alt = z[bi].querySelector('img').alt;
  $('#bcap').textContent = `${box.dataset.tytul}, ${bi + 1} z ${n}`;
  $('#bprev').hidden = $('#bnext').hidden = n < 2;
};
z.forEach((b, i) => (b.onclick = () => { pokaz(i); box.showModal(); }));
$('#bprev').onclick = () => pokaz(bi - 1);
$('#bnext').onclick = () => pokaz(bi + 1);
$('#bclose').onclick = () => box.close();
box.onkeydown = (e) => { if (e.key === 'ArrowLeft') pokaz(bi - 1); if (e.key === 'ArrowRight') pokaz(bi + 1); };
let x = 0;
box.ontouchstart = (e) => (x = e.touches[0].clientX);
box.ontouchend = (e) => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 50) pokaz(bi + (d < 0 ? 1 : -1)); };
