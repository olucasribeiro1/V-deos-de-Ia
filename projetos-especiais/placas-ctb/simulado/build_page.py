import json, html
Q = json.load(open('questoes.json'))
data = json.dumps(Q, ensure_ascii=False).replace('</', '<\\/')
page = r'''<title>Simulado DETRAN A e B</title>
<meta name="claude:search" content="Simulado interativo da prova teórica do DETRAN para primeira habilitação nas categorias A e B, com 120 questões de múltipla escolha divididas em quatro provas diferentes de 30. A pessoa escolhe a prova, marca as respostas num cartão-resposta, corrige e vê a nota, se passaria com 20 acertos e a explicação de cada questão com o artigo do CTB. Parece uma folha de prova impressa com placas de trânsito. Também chamado de prova de legislação, simulado de autoescola ou teste da CNH.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
<style>
/* VOICE everyday (study), a test you take and check
   IDEA the printed DETRAN exam sheet with its answer card (cartão-resposta)
   PICTURE the 30-bubble answer card, live: fills as you answer, turns green/red on correction
   COLOUR white paper, black ink, traffic red #C8102E leads, sign yellow #FFC72C accent, green for correct
   TYPE Oswald (sign lettering) + Roboto
   LAYOUT laptop: header strip, questions column left + sticky answer card right; phone: header, compact card, questions, sticky bottom bar */
:root{color-scheme:light dark;--bg:light-dark(#ffffff,#121418);--paper:light-dark(#ffffff,#1b1e24);--ink:light-dark(#14161a,#eef0f3);--mute:light-dark(#5a606b,#a3a9b4);--line:light-dark(#d9dce2,#30343c);--red:#C8102E;--yel:#FFC72C;--ok:light-dark(#1e8a46,#3be08a);--okbg:light-dark(#e7f7ee,#173325);--bad:light-dark(#c8102e,#ff6b7d);--badbg:light-dark(#fdecef,#3a1a20);--sel:light-dark(#14161a,#eef0f3)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{background:var(--bg);color:var(--ink);font:16px/1.55 Roboto,system-ui,sans-serif;overflow-x:clip;margin:0}
.band{padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}
header.band{background:var(--red);color:#fff;margin-top:calc(-1*env(safe-area-inset-top,0px));padding-top:calc(env(safe-area-inset-top,0px) + 28px);padding-bottom:26px}
.hwrap{max-width:1240px;margin:0 auto;display:flex;gap:24px;align-items:center;flex-wrap:wrap;justify-content:space-between}
h1{font:700 clamp(32px,5vw,50px)/1.05 Oswald,Impact,sans-serif;letter-spacing:-.01em;margin:0}
.sub{margin:6px 0 0;font-size:16px;opacity:.92;max-width:60ch}
.rule{display:flex;gap:10px;flex-wrap:wrap}
.pill{background:#fff;color:var(--red);font:600 18px/1 Oswald,sans-serif;padding:10px 16px;border-radius:12px;white-space:nowrap}
.pill.y{background:var(--yel);color:#14161a}
main.band{max-width:calc(1240px + 10vw);margin:0 auto;padding-block:28px 120px;display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:36px;align-items:start}
.qs{display:grid;gap:18px}
.q{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:20px 22px}
.q.ok{border-color:var(--ok);background:var(--okbg)}.q.bad{border-color:var(--bad);background:var(--badbg)}
.qh{display:flex;gap:12px;align-items:baseline}
.num{font:700 26px/1 Oswald,sans-serif;color:var(--red);flex:none;width:2.2em}
.tema{font-size:13px;color:var(--mute);font-weight:500}
.qt{font-weight:700;font-size:17px;margin:2px 0 12px}
.sign{display:block;width:150px;height:150px;margin:4px 0 14px 2.6em}
.opts{display:grid;gap:8px;margin-left:2.6em}
.opt{display:flex;gap:12px;align-items:flex-start;padding:10px 12px;border:1px solid var(--line);border-radius:12px;cursor:pointer;background:var(--paper);font:inherit;color:inherit;text-align:left;min-height:44px}
.opt:hover{border-color:var(--ink)}
.opt:focus-visible{outline:3px solid var(--yel);outline-offset:2px}
.bub{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid var(--ink);display:grid;place-items:center;font:600 15px/1 Oswald,sans-serif}
.opt[aria-pressed=true] .bub{background:var(--sel);color:var(--bg)}
.opt.right{border-color:var(--ok)}.opt.right .bub{background:var(--ok);border-color:var(--ok);color:#fff}
.opt.wrong{border-color:var(--bad)}.opt.wrong .bub{background:var(--bad);border-color:var(--bad);color:#fff}
.exp{margin:12px 0 0 2.6em;font-size:15px}
.exp b{font-weight:700}
.ref{display:inline-block;margin-top:4px;font-size:13px;color:var(--mute)}
aside{position:sticky;top:calc(env(safe-area-inset-top,0px) + 16px)}
.card{background:var(--paper);border:2px solid var(--ink);border-radius:16px;padding:18px}
.card h2{font:600 22px/1.1 Oswald,sans-serif;margin:0 0 4px}
.prog{font-size:14px;color:var(--mute);margin:0 0 12px}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 10px}
.cell{display:flex;align-items:center;gap:6px;font:500 13px/1 Roboto,sans-serif;color:var(--mute);text-decoration:none}
.cell span{width:1.6em;text-align:right;font-variant-numeric:tabular-nums}
.cell i{display:flex;gap:2px}
.cell i b{width:12px;height:12px;border-radius:50%;border:1.5px solid var(--line)}
.cell i b.on{background:var(--ink);border-color:var(--ink)}
.cell.ok i b.on{background:var(--ok);border-color:var(--ok)}.cell.bad i b.on{background:var(--bad);border-color:var(--bad)}
.cell.bad i b.key{border-color:var(--ok);border-width:2.5px}
.score{margin:14px 0 0;padding:14px;border-radius:12px;text-align:center}
.score .big{font:700 52px/1 Oswald,sans-serif}
.score.pass{background:var(--okbg);color:var(--ok)}.score.fail{background:var(--badbg);color:var(--bad)}
.btns{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.btn{flex:1;font:600 18px/1 Oswald,sans-serif;padding:14px 16px;border-radius:12px;border:2px solid var(--ink);background:var(--ink);color:var(--bg);cursor:pointer;min-height:48px}
.btn.alt{background:transparent;color:var(--ink)}
.btn:disabled{opacity:.4;cursor:not-allowed}
.btn:focus-visible{outline:3px solid var(--yel);outline-offset:2px}
.note{font-size:13px;color:var(--mute);margin:12px 0 0}
.filter{display:flex;gap:8px;align-items:center;font-size:14px;margin-top:10px}
.bar{display:none}
.tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:6px 0 12px}
.tab{font:600 17px/1.1 Oswald,sans-serif;padding:10px 6px;border-radius:10px;border:2px solid var(--line);background:var(--paper);color:var(--ink);cursor:pointer;min-height:48px}
.tab small{display:block;font:500 12px/1.2 Roboto,sans-serif;color:var(--mute)}
.tab[aria-selected=true]{border-color:var(--red);background:var(--red);color:#fff}
.tab[aria-selected=true] small{color:#fff}
.tab:focus-visible{outline:3px solid var(--yel);outline-offset:2px}
@media(max-width:900px){main.band{grid-template-columns:minmax(0,1fr);gap:20px}aside{position:static}.grid{grid-template-columns:repeat(5,minmax(0,1fr))}.cell i b{width:10px;height:10px}
.bar{display:flex;position:fixed;left:0;right:0;bottom:0;gap:10px;align-items:center;background:var(--paper);border-top:2px solid var(--ink);padding:10px max(16px,env(safe-area-inset-right,0px)) calc(10px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));z-index:5}
.bar .t{flex:1;font:600 18px/1.1 Oswald,sans-serif}.bar .btn{flex:none}}
@media(max-width:520px){.opts,.exp{margin-left:0}.sign{margin-left:0}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
</style>

<header class="band"><div class="hwrap">
  <div><h1>Simulado DETRAN-BA · Categorias A e B</h1>
  <p class="sub">Nível prova: artigos do CTB, natureza e medidas das infrações, crimes de trânsito, gestos e apitos do agente, marcas viárias, órgãos do SNT, direção defensiva, socorros, mecânica e meio ambiente.</p></div>
  <div class="rule"><span class="pill">4 PROVAS · 120 QUESTÕES</span><span class="pill y">20 DE 30 PARA PASSAR</span><span class="pill" id="timer">00:00</span></div>
</div></header>

<main class="band">
  <section class="qs" id="qs" aria-label="Questões"></section>
  <aside>
    <div class="card">
      <h2>Cartão-resposta</h2>
      <div class="tabs" id="tabs" role="tablist"><button type="button" class="tab" role="tab" data-m="p1">Prova 1<small>1–30</small></button><button type="button" class="tab" role="tab" data-m="p2">Prova 2<small>31–60</small></button><button type="button" class="tab" role="tab" data-m="p3">Prova 3<small>61–90</small></button><button type="button" class="tab" role="tab" data-m="p4">Prova 4<small>91–120</small></button><button type="button" class="tab" role="tab" data-m="all">Completo<small>120 · passa 80</small></button></div>
      <p class="prog" id="prog"></p>
      <div class="grid" id="grid"></div>
      <div id="score"></div>
      <div class="btns">
        <button class="btn" id="check" type="button">Corrigir prova</button>
        <button class="btn alt" id="reset" type="button">Refazer</button>
      </div>
      <label class="filter" id="flt" hidden><input type="checkbox" id="onlyBad"> Mostrar só as que errei</label>
      <p class="note">Formato atual (Res. CONTRAN 1.020/2025, art. 33 e 34): 30 questões do Banco Nacional, aprovação com 20 acertos, duração mínima de 60 minutos. Aqui são quatro provas diferentes de 30; no completo de 120, a nota de corte proporcional é 80. Questões elaboradas no estilo e nível da prova, com base no CTB e nos manuais do CONTRAN; não são as questões oficiais. Confira o agendamento no DETRAN-BA.</p>
    </div>
  </aside>
</main>
<div class="bar"><span class="t" id="barT"></span><button class="btn" id="check2" type="button">Corrigir</button></div>

<script>
{
const Q = __DATA__;
const L = ['A','B','C','D'];
const SIGNS = {
 'R-1': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa octogonal vermelha escrita PARE"><polygon points="-45,-106 45,-106 106,-45 106,45 45,106 -45,106 -106,45 -106,-45" fill="#fff" stroke="#bbb"/><polygon points="-40,-96 40,-96 96,-40 96,40 40,96 -40,96 -96,40 -96,-40" fill="#C8102E"/><text y="20" text-anchor="middle" font-family="Oswald,Impact,sans-serif" font-weight="700" font-size="60" fill="#fff">PARE</text></svg>',
 'R-6c': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa circular de orla vermelha com a letra E cortada por um X vermelho"><circle r="104" fill="#fff" stroke="#bbb"/><circle r="91" fill="#fff" stroke="#C8102E" stroke-width="22"/><text y="32" text-anchor="middle" font-family="Oswald,Impact,sans-serif" font-weight="700" font-size="96" fill="#14161a">E</text><line x1="-58" y1="-58" x2="58" y2="58" stroke="#C8102E" stroke-width="18"/><line x1="58" y1="-58" x2="-58" y2="58" stroke="#C8102E" stroke-width="18"/></svg>',
 'R-3': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa circular vermelha com uma faixa branca horizontal"><circle r="104" fill="#fff" stroke="#bbb"/><circle r="98" fill="#C8102E"/><rect x="-66" y="-17" width="132" height="34" fill="#fff"/></svg>',
 'R-4a': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa circular de orla vermelha com seta virando à esquerda cortada por tarja vermelha"><circle r="104" fill="#fff" stroke="#bbb"/><circle r="91" fill="#fff" stroke="#C8102E" stroke-width="22"/><path d="M 22,60 L 22,0 Q 22,-26 -6,-26 L -22,-26" fill="none" stroke="#14161a" stroke-width="16"/><polygon points="-18,-50 -54,-26 -18,-2" fill="#14161a"/><line x1="-58" y1="-58" x2="58" y2="58" stroke="#C8102E" stroke-width="18"/></svg>',
 'A-14': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa amarela em losango com um semáforo desenhado"><rect x="-74" y="-74" width="148" height="148" rx="10" transform="rotate(45)" fill="#14161a"/><rect x="-66" y="-66" width="132" height="132" rx="6" transform="rotate(45)" fill="#FFC72C"/><rect x="-20" y="-56" width="40" height="100" rx="8" fill="#14161a"/><circle cy="-34" r="11" fill="#C8102E"/><circle cy="-6" r="11" fill="#FFC72C"/><circle cy="22" r="11" fill="#1e8a46"/></svg>',
 'R-6b': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa circular de orla vermelha com a letra E, sem tarja"><circle r="104" fill="#fff" stroke="#bbb"/><circle r="91" fill="#fff" stroke="#C8102E" stroke-width="22"/><text y="32" text-anchor="middle" font-family="Oswald,Impact,sans-serif" font-weight="700" font-size="96" fill="#14161a">E</text></svg>',
 'R-2': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa triangular com vértice para baixo, branca com orla vermelha"><polygon points="-106,-82 106,-82 0,102" fill="#C8102E"/><polygon points="-70,-60 70,-60 0,62" fill="#fff"/></svg>',
 'R-7': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa circular de orla vermelha com dois carros lado a lado cortados por tarja vermelha"><circle r="104" fill="#fff" stroke="#bbb"/><circle r="91" fill="#fff" stroke="#C8102E" stroke-width="22"/><g transform="translate(-28,0)"><rect x="-17" y="-34" width="34" height="68" rx="11" fill="#C8102E"/><rect x="-12" y="-22" width="24" height="14" rx="4" fill="#fff"/><rect x="-12" y="14" width="24" height="9" rx="3" fill="#fff"/><rect x="-21" y="-24" width="5" height="12" rx="2" fill="#C8102E"/><rect x="16" y="-24" width="5" height="12" rx="2" fill="#C8102E"/><rect x="-21" y="12" width="5" height="12" rx="2" fill="#C8102E"/><rect x="16" y="12" width="5" height="12" rx="2" fill="#C8102E"/></g><g transform="translate(28,0)"><rect x="-17" y="-34" width="34" height="68" rx="11" fill="#14161a"/><rect x="-12" y="-22" width="24" height="14" rx="4" fill="#fff"/><rect x="-12" y="14" width="24" height="9" rx="3" fill="#fff"/><rect x="-21" y="-24" width="5" height="12" rx="2" fill="#14161a"/><rect x="16" y="-24" width="5" height="12" rx="2" fill="#14161a"/><rect x="-21" y="12" width="5" height="12" rx="2" fill="#14161a"/><rect x="16" y="12" width="5" height="12" rx="2" fill="#14161a"/></g><line x1="-58" y1="-58" x2="58" y2="58" stroke="#C8102E" stroke-width="18"/></svg>',
 'A-12': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa amarela em losango com três setas formando um círculo"><rect x="-74" y="-74" width="148" height="148" rx="10" transform="rotate(45)" fill="#14161a"/><rect x="-66" y="-66" width="132" height="132" rx="6" transform="rotate(45)" fill="#FFC72C"/><g fill="none" stroke="#14161a" stroke-width="11"><path d="M 0,-34 A 34,34 0 0 1 29,17"/><path d="M 29,17 A 34,34 0 0 1 -29,17"/><path d="M -29,17 A 34,34 0 0 1 0,-34"/></g><polygon points="22,4 40,22 18,30" fill="#14161a"/><polygon points="-14,30 -40,26 -26,8" fill="#14161a"/><polygon points="-8,-46 14,-34 -8,-22" fill="#14161a"/></svg>',
 'R-28': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa circular de orla vermelha com duas setas em sentidos opostos"><circle r="104" fill="#fff" stroke="#bbb"/><circle r="91" fill="#fff" stroke="#C8102E" stroke-width="22"/><path d="M -24,50 L -24,-36 M -46,-14 L -24,-46 L -2,-14" stroke="#14161a" stroke-width="14" fill="none"/><path d="M 24,-50 L 24,36 M 2,14 L 24,46 L 46,14" stroke="#14161a" stroke-width="14" fill="none"/></svg>',
 'R-37': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa circular de orla vermelha com uma motocicleta cortada por tarja vermelha"><circle r="104" fill="#fff" stroke="#bbb"/><circle r="91" fill="#fff" stroke="#C8102E" stroke-width="22"/><g transform="scale(1.3)" fill="#14161a"><circle cx="-28" cy="16" r="15"/><circle cx="30" cy="16" r="15"/><circle cx="-28" cy="16" r="6" fill="#fff"/><circle cx="30" cy="16" r="6" fill="#fff"/><path d="M -30,10 L -14,-8 L 14,-10 L 22,-4 L 30,14 L 20,16 L 10,2 L -18,6 Z"/><path d="M -10,-8 L -4,-30 L 8,-32 L 10,-14 Z"/><circle cx="2" cy="-40" r="9"/></g><line x1="-58" y1="-58" x2="58" y2="58" stroke="#C8102E" stroke-width="18"/></svg>',
 'A-28': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa amarela em losango com um carro e marcas de derrapagem em S"><rect x="-74" y="-74" width="148" height="148" rx="10" transform="rotate(45)" fill="#14161a"/><rect x="-66" y="-66" width="132" height="132" rx="6" transform="rotate(45)" fill="#FFC72C"/><rect x="-15" y="-44" width="30" height="50" rx="9" fill="#14161a"/><path d="M -10,14 C -24,26 4,34 -10,50 M 10,14 C -4,26 24,34 10,50" fill="none" stroke="#14161a" stroke-width="6"/></svg>',
 'A-18': '<svg class="sign" viewBox="-110 -110 220 220" role="img" aria-label="Placa amarela em losango com o perfil de uma lombada"><rect x="-74" y="-74" width="148" height="148" rx="10" transform="rotate(45)" fill="#14161a"/><rect x="-66" y="-66" width="132" height="132" rx="6" transform="rotate(45)" fill="#FFC72C"/><path d="M -54,24 L -24,24 Q 0,-28 24,24 L 54,24 L 54,36 L -54,36 Z" fill="#14161a"/></svg>'
};
const qs = document.getElementById('qs'), grid = document.getElementById('grid');
const MODES = {p1: [0, 30, 20, 'Prova 1'], p2: [30, 60, 20, 'Prova 2'], p3: [60, 90, 20, 'Prova 3'], p4: [90, 120, 20, 'Prova 4'], all: [0, 120, 80, 'Completo']};
let ans = new Array(Q.length).fill(-1), done = {p1: false, p2: false, p3: false, p4: false, all: false}, mode = 'p1';
try { const s = JSON.parse(localStorage.getItem('simdetran-ba-v4') || 'null'); if (s && Array.isArray(s.ans) && s.ans.length === Q.length) { ans = s.ans; done = Object.assign(done, s.done || {}); mode = MODES[s.mode] ? s.mode : 'p1'; } } catch (e) {}
const save = () => { try { localStorage.setItem('simdetran-ba-v4', JSON.stringify({ans, done, mode})); } catch (e) {} };
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

qs.innerHTML = Q.map((q, i) => `<article class="q" id="q${i+1}">
  <div class="qh"><span class="num">${i+1}</span><div><div class="tema">${esc(q.tema)}</div><div class="qt">${esc(q.q)}</div></div></div>
  ${q.sign ? SIGNS[q.sign] : ''}
  <div class="opts">${q.a.map((t, j) => `<button type="button" class="opt" data-q="${i}" data-o="${j}" aria-pressed="false"><span class="bub">${L[j]}</span><span>${esc(t)}</span></button>`).join('')}</div>
  <div class="exp" hidden></div>
</article>`).join('');
grid.innerHTML = Q.map((q, i) => `<a class="cell" href="#q${i+1}" data-c="${i}"><span>${i+1}</span><i>${L.map((_, j) => `<b data-b="${j}"></b>`).join('')}</i></a>`).join('');

const render = () => {
  const [lo, hi, need, name] = MODES[mode];
  const total = hi - lo, isDone = done[mode];
  let n = 0, right = 0;
  document.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-selected', t.dataset.m === mode ? 'true' : 'false'));
  Q.forEach((q, i) => {
    const inR = i >= lo && i < hi;
    const art = document.getElementById('q' + (i + 1));
    const cell = grid.querySelector(`[data-c="${i}"]`);
    art.dataset.in = inR ? '1' : '0';
    cell.hidden = !inR;
    if (!inR) { art.hidden = true; return; }
    const ok = ans[i] === q.c;
    if (ans[i] >= 0) n++;
    if (isDone && ok) right++;
    art.classList.toggle('ok', isDone && ok);
    art.classList.toggle('bad', isDone && !ok);
    cell.classList.toggle('ok', isDone && ok);
    cell.classList.toggle('bad', isDone && !ok);
    art.querySelectorAll('.opt').forEach((b) => {
      const j = +b.dataset.o;
      b.setAttribute('aria-pressed', ans[i] === j ? 'true' : 'false');
      b.classList.toggle('right', isDone && j === q.c);
      b.classList.toggle('wrong', isDone && j === ans[i] && j !== q.c);
      b.disabled = isDone;
    });
    cell.querySelectorAll('b').forEach((b) => {
      const j = +b.dataset.b;
      b.classList.toggle('on', ans[i] === j);
      b.classList.toggle('key', isDone && !ok && j === q.c);
    });
    const ex = art.querySelector('.exp');
    ex.hidden = !isDone;
    if (isDone) ex.innerHTML = `<b>${ok ? '✓ Correta' : (ans[i] < 0 ? '— Em branco' : '✗ Errada')}: resposta ${L[q.c]}.</b> ${esc(q.e)}<br><span class="ref">${esc(q.ref)}</span>`;
  });
  const pass = right >= need;
  document.getElementById('prog').textContent = isDone ? `${name} corrigida` : `${name}: ${n} de ${total} respondidas · passa com ${need}`;
  document.getElementById('barT').textContent = isDone ? `${right}/${total} · ${pass ? 'APROVADO' : 'REPROVADO'}` : `${name}: ${n}/${total}`;
  document.getElementById('score').innerHTML = isDone ? `<div class="score ${pass ? 'pass' : 'fail'}"><div class="big">${right}/${total}</div><div><b>${pass ? 'Aprovado!' : 'Reprovado'}</b> · mínimo de ${need} acertos${pass ? '' : ` (faltaram ${need - right})`}</div></div>` : '';
  const ck = document.getElementById('check');
  ck.textContent = isDone ? 'Corrigida' : (n < total ? `Corrigir (${total - n} em branco)` : 'Corrigir prova');
  ck.disabled = isDone;
  document.getElementById('check2').disabled = isDone;
  document.getElementById('flt').hidden = !isDone;
  applyFilter();
};
const applyFilter = () => {
  const only = done[mode] && document.getElementById('onlyBad').checked;
  Q.forEach((q, i) => { const art = document.getElementById('q' + (i + 1)); if (art.dataset.in === '1') art.hidden = only && ans[i] === q.c; });
};
qs.addEventListener('click', (e) => {
  const b = e.target.closest('.opt'); if (!b || done[mode]) return;
  const i = +b.dataset.q, j = +b.dataset.o;
  ans[i] = ans[i] === j ? -1 : j; save(); render();
});
document.getElementById('tabs').addEventListener('click', (e) => {
  const t = e.target.closest('.tab'); if (!t) return;
  mode = t.dataset.m; document.getElementById('onlyBad').checked = false; save(); render(); window.scrollTo({top: 0});
});
const check = () => { done[mode] = true; save(); render(); document.getElementById('score').scrollIntoView({block: 'nearest', behavior: 'smooth'}); };
document.getElementById('check').addEventListener('click', check);
document.getElementById('check2').addEventListener('click', check);
document.getElementById('reset').addEventListener('click', () => { const [lo, hi] = MODES[mode]; for (let i = lo; i < hi; i++) ans[i] = -1; done[mode] = false; if (mode === 'all') { done.p1 = done.p2 = done.p3 = done.p4 = false; } else { done.all = false; } document.getElementById('onlyBad').checked = false; save(); render(); window.scrollTo({top: 0}); });
document.getElementById('onlyBad').addEventListener('change', applyFilter);
render();
let start = Date.now();
const tick = () => { if (done[mode]) return; const sec = Math.floor((Date.now() - start) / 1000); document.getElementById('timer').textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); };
setInterval(tick, 1000); tick();
document.getElementById('reset').addEventListener('click', () => { start = Date.now(); tick(); });
document.getElementById('tabs').addEventListener('click', () => { start = Date.now(); tick(); });
}
</script>
'''
open('simulado.html','w').write(page.replace('__DATA__', data))
print('ok', len(page))
