// Kalendarz: widok tygodnia, miesiąca i roku z filtrami.
// Dane (zajęcia, wyprawy, święta) wstawia komponent Kalendarz.astro z plików w src/content/.
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const dane = JSON.parse($('#kaldane').textContent);
const dz = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const now0 = new Date(), dzis = new Date(now0.getFullYear(), now0.getMonth(), now0.getDate());
const DAYS = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'], HOL = dane.swieta;
const KONIEC = dz(dane.koniec), PO = dane.po; // ostatni dzień stałego grafiku
const W = dane.zajecia.map((w) => ({ ...w, od: dz(w.od), do: w.do && dz(w.do) }));
const FIRST = new Date(Math.min(...W.map((w) => w.od)));
const TR = dane.wyprawy.map((t) => ({ ...t, a: dz(t.a), b: dz(t.b) })).filter((t) => t.b >= dzis).sort((x, z) => x.a - z.a);

const plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),fmt=d=>[d.getDate(),d.getMonth()+1].map(x=>String(x).padStart(2,'0')).join('.')+'.'+d.getFullYear();
const now=new Date(),day0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),from=day0>FIRST?day0:FIRST,last=new Date(Math.max(now.getFullYear()+1,2027),11,31);
const TN={w:'Wyprawa',n:'Nurkowanie',p:'Pływanie',a:'Aquafitness',r:'Ratownictwo',s:'Sauna'},MIES=['Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'],MD=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
let at=from,sel=null,view='t',flt=''; // at = dzień, wokół którego rysujemy kalendarz
const monday=d=>plus(d,-((d.getDay()+6)%7)),same=(a,b)=>a&&b&&fmt(a)==fmt(b);
// zajęcia danego dnia, z uwzględnieniem filtra
const trip=(a,b=a)=>flt&&flt!='w'?[]:TR.filter(t=>t.a<=b&&t.b>=a);
const klub = (d) => W.filter((w) => (!flt || w.typ === flt) && (w.co ? d >= w.od && d <= w.do && Math.round((d - w.od) / 864e5) % (7 * w.co) === 0 : same(d, w.od)))
  .map((w) => [0, w.godz, w.tytul, w.typ, w.zapis, 0, 0, w.krotko, w.pelne]);
const ev=d=>[...trip(d).map(t=>[0,'',`<a href="${t.h}">${t.n}</a>, ${t.t}`,'w',t.j,0,0,t.n]),...klub(d)];
const row=(d,L=ev(d))=>{const dt=fmt(d);return L.length?`<div class="day"><div class="date"><b>${DAYS[(d.getDay()+6)%7]}</b><span>${dt}</span>${HOL[dt]?`<em>${HOL[dt]}, zajęcia do potwierdzenia</em>`:''}</div><div>${L.map(([,h,n,t,j,,,,pelne])=>`<div class="slot"><time>${h}</time><span class="nm">${n}</span><span class="tag ${t}">${TN[t]}</span>${pelne?'<span class="full">Brak miejsc</span>':j&&d>=day0?`<button class="link" data-join="${j}">Zapisz się</button>`:'<span class="link"></span>'}</div>`).join('')}</div></div>`:''};
const days=(y,m)=>Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>new Date(y,m,i+1)),pad=(y,m)=>(new Date(y,m,1).getDay()+6)%7;
// ważne daty: jednorazowe zajęcia i wyprawy, które zaczynają się w okresie a–b
const extra=(a,b,tt)=>{
 const L=[];
 if(!flt||flt=='n'){W.filter(w=>w.wazna).sort((x,y)=>x.od-y.od).forEach(w=>{const o=L.find(l=>l.n==w.tytul);if(w.od<day0)return;const t=fmt(w.od).slice(0,5);if(o)o.t+=', '+t;else L.push({d:w.od,t,n:w.tytul,h:w.link})});
 }
 trip(a,b).forEach(t=>L.push({d:t.a<a?a:t.a,t:t.t,n:'Wyprawa: '+t.n,h:t.h}));
 const Z=L.filter(l=>l.d>=a&&l.d<=b).sort((x,y)=>x.d-y.d);
 return Z.length?`<div class="extra"><h3>${tt}</h3><ul>${Z.map(l=>`<li><b>${l.t}</b>${l.h?`<a href="${l.h}">${l.n}</a>`:`<span>${l.n}</span>`}</li>`).join('')}</ul></div>`:''};
const none=t=>`<p class="none">${t}</p>`;
const draw=()=>{
 const y=at.getFullYear(),m=at.getMonth(),mo=monday(at);let a,b,h;
 if(view=='t'){a=mo;b=plus(mo,6);$('#range').textContent=fmt(a)+' – '+fmt(b);
  const V=trip(a,b),nx=flt=='w'&&TR.find(t=>t.a>b);
  h=DAYS.map((_,i)=>row(plus(mo,i),klub(plus(mo,i)))).join('');
  if(V.length)h=`<div class="day"><div class="date"><b>Wyprawy</b><span>w tym tygodniu</span></div><div>${V.map(t=>`<div class="slot trp"><time>${t.t}</time><span class="nm"><a href="${t.h}">${t.n}</a></span><span class="tag w">Wyprawa</span>${t.b>=day0?`<button class="link" data-join="${t.j}">Zapisz się</button>`:'<span class="link"></span>'}</div>`).join('')}</div></div>`+h;
  h=h?`<div class="week">${h}</div>`:none(nx?`W tym tygodniu nie ma wyprawy. Najbliższa: ${nx.n}, ${nx.t}. <button class="link" data-go="${+nx.a}">Pokaż w kalendarzu</button>`:flt=='w'?'Nie mamy jeszcze kolejnych wypraw.':b>KONIEC?PO:flt=='s'?'W tym tygodniu nie ma sauny. Zapraszamy w następnym, sauna jest co drugi poniedziałek.':'W tym tygodniu nie ma tych zajęć.')}
 else if(view=='m'){a=new Date(y,m,1);b=new Date(y,m+1,0);$('#range').textContent=MIES[m]+' '+y;const D=days(y,m);
  if(!sel||sel<a||sel>b||!ev(sel).length)sel=D.find(d=>d>=day0&&ev(d).length)||null;
  h=`<div class="mon">${['Pn','Wt','Śr','Cz','Pt','So','Nd'].map(x=>`<b>${x}</b>`).join('')}${'<i></i>'.repeat(pad(y,m))}${D.map(d=>{const L=ev(d),c=(d<day0?' past':'')+(same(d,day0)?' today':'');return L.length?`<button class="cell${c}" data-d="${d.getDate()}" aria-pressed="${same(d,sel)}" aria-label="${d.getDate()} ${MD[m]}: ${L.map(w=>w[7]||w[2]).join(', ')}"><strong>${d.getDate()}</strong><div>${L.map(w=>`<span><i class="dot ${w[3]}"></i>${w[1]} ${(w[7]||w[2]).replace(/[,:].*/,'')}</span>`).join('')}</div></button>`:`<div class="cell${c}"><strong>${d.getDate()}</strong></div>`}).join('')}</div>${sel?`<div class="week picked">${row(sel)}</div>`:`<div class="picked">${none(flt=='w'?'W tym miesiącu nie ma wyprawy.':b>KONIEC?PO:'W tym miesiącu nie ma już tych zajęć.')}</div>`}${extra(a,b,'Ważne daty w tym miesiącu')}`}
 else{a=new Date(y,0,1);b=new Date(y,11,31);$('#range').textContent=y;
  h=`<div class="year">${MIES.map((n,i)=>`<button class="ym" data-m="${i}" aria-label="Pokaż ${n.toLowerCase()} ${y}"><b>${n}</b><span>${'<i></i>'.repeat(pad(y,i))}${days(y,i).map(d=>{const t=[...new Set(ev(d).map(w=>w[3]))];return `<i class="${t.length?'on':''}${d<day0?' past':''}">${d.getDate()}<u>${t.map(x=>`<s class="dot ${x}"></s>`).join('')}</u></i>`}).join('')}</span></button>`).join('')}</div>${extra(a,b,'Ważne daty w '+y+' roku')}${flt=='w'?'':`<p class="mini">${PO}</p>`}`}
 if(view!='r'&&b>KONIEC&&flt!='w'&&!h.includes(PO))h+=`<p class="mini">${PO}</p>`;
 $('#cal').innerHTML=h;$('#prev').disabled=a<=from;$('#next').disabled=b>=last;
 $('#calh').textContent={t:'Tydzień',m:'Miesiąc',r:'Rok'}[view]+' w Ticadzie';
 $$('#views button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v==view))};
const move=k=>{const y=at.getFullYear(),m=at.getMonth();at=view=='t'?plus(at,7*k):view=='m'?new Date(y,m+k,1):new Date(y+k,0,1);if(at<from)at=from;if(at>last)at=last;draw()};
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
$('#views').onclick=e=>{const v=e.target.dataset.v;if(v){view=v;draw()}};
$('#cal').onclick=e=>{const go=e.target.dataset.go;if(go){at=new Date(+go);draw();return}
 const c=e.target.closest('[data-d]'),y=e.target.closest('[data-m]');
 if(c){sel=new Date(at.getFullYear(),at.getMonth(),+c.dataset.d);draw();$(`[data-d="${c.dataset.d}"]`).focus({preventScroll:true});$('.picked').scrollIntoView({block:'nearest',behavior:'smooth'})}
 if(y){at=new Date(at.getFullYear(),+y.dataset.m,1);if(at<from)at=from;view='m';draw();$('#terminy').scrollIntoView()}};
$('#filter').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#filter button').forEach(x=>x.setAttribute('aria-pressed',x==b));flt=b.dataset.f;draw()};
draw();
