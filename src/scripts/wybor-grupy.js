// „Która grupa jest dla Ciebie?”
const pytania = [...document.querySelectorAll('#quiz button')], odpowiedzi = [...document.querySelectorAll('#answer > div')];
document.querySelector('#quiz').onclick = (e) => {
  const i = pytania.indexOf(e.target);
  if (i < 0) return;
  pytania.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  odpowiedzi.forEach((o, n) => (o.hidden = n !== i));
};
