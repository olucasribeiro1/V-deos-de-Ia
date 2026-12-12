// Gera as apostilas em PDF a partir de conteudo.js, apostila/*.js e questoes.js.
// Uso: node tools/gerar-pdfs.js   (gera os arquivos em pdf/)
const fs = require('fs'), path = require('path'), vm = require('vm');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['conteudo.js', ...['port', 'dir', 'hum', 'mat', 'ing', 'inf'].map(m => 'apostila/' + m + '.js'), 'questoes.js', 'questoes-reais.js', 'extra/_base.js', 'extra/port.js', 'extra/dir.js', 'extra/hum.js', 'extra/mat.js', 'extra/ing-inf.js'])
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx);
const { MATERIAS: M, QUESTOES: Q, REDACAO: R, TAF: T, APOSTILA: AP } = ctx.window;
const LET = 'ABCDE';
const DATA = '12/12/2026';
const FILES = { port: 'CFO-PMBA-Portugues.pdf', dir: 'CFO-PMBA-Direito.pdf', hum: 'CFO-PMBA-Ciencias-Humanas.pdf', mat: 'CFO-PMBA-Matematica.pdf', ing: 'CFO-PMBA-Ingles.pdf', inf: 'CFO-PMBA-Informatica.pdf', all: 'CFO-PMBA-Apostila-Completa.pdf', red: 'CFO-PMBA-Redacao-e-TAF.pdf' };

const CSS = `
@page{size:A4;margin:16mm 15mm 18mm}
*{box-sizing:border-box}
body{font:10.6pt/1.55 Inter,"Segoe UI",Arial,sans-serif;color:#111a2b;margin:0}
h1,h2,h3{font-family:"Saira Condensed","Arial Narrow",Arial,sans-serif;line-height:1.15;break-after:avoid}
h1{font-size:30pt;margin:0 0 8px}
h2{font-size:19pt;margin:22px 0 8px;padding-bottom:4px;border-bottom:3px solid var(--c,#1d4fa0)}
h3{font-size:14pt;margin:16px 0 5px;color:#163d7c}
p{margin:6px 0}
ul,ol{margin:6px 0;padding-left:20px}li{margin:2px 0}
table{border-collapse:collapse;width:100%;margin:8px 0;font-size:9.6pt;break-inside:avoid}
th,td{border:1px solid #cfd8e6;padding:5px 7px;text-align:left;vertical-align:top}
th{background:#eef2f9}
.cover{height:276mm;display:flex;flex-direction:column;justify-content:space-between;background:#1d4fa0;color:#fff;padding:22mm 18mm;margin:-16mm -15mm 0;break-after:page;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cover .tag{display:inline-block;background:#c8102e;padding:4px 10px;border-radius:6px;font-weight:700;font-size:10pt}
.cover h1{font-size:44pt;color:#fff;margin:18px 0 6px}
.cover .sub{font-size:15pt;opacity:.92}
.cover .bar{height:10px;background:var(--c,#c8102e);border-radius:5px;width:40%;margin-top:18px}
.box{border-radius:8px;padding:8px 12px;margin:9px 0;break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.bizu{background:#fff6d6;border:1px solid #e9cf74}
.pega{background:#fde8ec;border:1px solid #efb3bf}
.ex{background:#e6f6ec;border-left:5px solid #11713f;border-radius:6px;padding:8px 12px;margin:9px 0;break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.lei{background:#eef2f9;border-left:5px solid #1d4fa0;border-radius:6px;padding:8px 12px;margin:9px 0;font-style:italic;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.warn,.info{background:#fff1e6;border-left:5px solid #c8102e;border-radius:6px;padding:8px 12px;margin:9px 0}
.box b:first-child{display:block;font-family:"Saira Condensed",Arial,sans-serif;font-size:12pt}
.scroll{overflow:visible}
.topic{break-before:page}
.lbl{font-family:"Saira Condensed",Arial,sans-serif;font-size:11pt;letter-spacing:.06em;text-transform:uppercase;color:#4a5670;margin:14px 0 2px}
.toc{columns:2;column-gap:24px}.toc li{break-inside:avoid}
.q{break-inside:avoid;border:1px solid #d9e0ec;border-radius:8px;padding:8px 12px;margin:8px 0}
.q ol{list-style:upper-alpha}
.gab{font-size:9.8pt}.gab .item{break-inside:avoid;border-bottom:1px solid #e3e8f1;padding:6px 0}
.ok{color:#11713f;font-weight:700}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:6px 18px;margin:10px 0}
.part{break-before:page}
`;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const cover = (title, sub, cor) => `<section class="cover" style="--c:${cor}"><div><span class="tag">Pré-edital · atualizado em ${DATA}</span><h1>${title}</h1><div class="sub">${sub}</div><div class="bar"></div></div>
<div style="font-size:11pt;opacity:.9">Águia Aprovado · CFO PMBA, Curso de Formação de Oficiais da Polícia Militar da Bahia<br>Material de estudo pessoal, independente, sem vínculo com a PMBA ou com a banca. Confira tudo no edital oficial.</div></section>`;

function materia(m, opts = {}) {
  const ap = AP[m.id] || [];
  const qs = Q.filter(q => q.m === m.id);
  let h = `<section class="${opts.part ? 'part' : ''}" style="--c:${m.cor}">`;
  if (opts.part) h += `<h1 style="color:${m.cor}">${m.nome}</h1>`;
  h += `<h2>Visão geral</h2><p>${m.resumo}</p>
  <p><b>${m.q} questões</b> na prova objetiva (último edital).</p>
  <h3>O que mais cai</h3><table><tr><th>Assunto</th><th>Incidência</th></tr>${m.incid.map(([t, n]) => `<tr><td>${t}</td><td>${'●'.repeat(n)}${'○'.repeat(5 - n)}</td></tr>`).join('')}</table>
  <h3>Sumário</h3><ol class="toc">${m.topicos.map(t => `<li>${t.t}</li>`).join('')}<li>Questões comentadas</li></ol>`;
  m.topicos.forEach((t, i) => {
    h += `<div class="topic"><h2>${i + 1}. ${t.t}</h2><div class="lbl">Resumo</div>${t.txt}
    ${t.bizu ? `<div class="box bizu"><b>Bizu</b>${t.bizu}</div>` : ''}${t.pega ? `<div class="box pega"><b>Pegadinha da banca</b>${t.pega}</div>` : ''}
    ${ap[i] ? `<div class="lbl" style="margin-top:16px">Aprofundamento</div>${ap[i]}` : ''}</div>`;
  });
  if (qs.length) {
    h += `<div class="topic"><h2>Questões de ${m.nome}</h2><p>Resolva antes de olhar o gabarito comentado, que vem logo depois.</p>`;
    qs.forEach((q, k) => { h += `<div class="q"><b>${k + 1}.</b> ${q.e}<ol>${q.a.map(a => `<li>${a[0]}</li>`).join('')}</ol></div>`; });
    h += `<h2 style="break-before:page">Gabarito comentado</h2><div class="gab">`;
    qs.forEach((q, k) => {
      h += `<div class="item"><b>${k + 1}. Gabarito: <span class="ok">${LET[q.c]}</span></b><br>${q.a.map((a, j) => `<b>${LET[j]})</b> ${j === q.c ? '<span class="ok">Certa.</span>' : 'Errada.'} ${a[1]}`).join('<br>')}${q.p ? `<br><i>Pegadinha:</i> ${q.p}` : ''}</div>`;
    });
    h += `</div></div>`;
  }
  return h + '</section>';
}

function redacaoTaf() {
  return `<section class="part"><h1>Redação</h1><p>${R.regras}</p>
  <h2>Estrutura de 4 parágrafos</h2>${R.estrutura.map(([a, b]) => `<h3>${a}</h3><p>${b}</p>`).join('')}
  <h2>Temas</h2><p><b>Cobrados em 2025:</b></p><ul>${R.temas2025.map(t => `<li>${t}</li>`).join('')}</ul><p><b>Prováveis:</b></p><ul>${R.provaveis.map(t => `<li>${t}</li>`).join('')}</ul>
  <h2>Repertório coringa</h2><ul>${R.repertorio.map(t => `<li>${t}</li>`).join('')}</ul>
  <h2>Bizus de nota</h2><ul>${R.bizus.map(t => `<li>${t}</li>`).join('')}</ul></section>
  <section class="part"><h1>TAF</h1><div class="warn">${T.aviso}</div>
  <table><tr><th>Prova</th><th>Homens</th><th>Mulheres</th><th>Dia</th></tr>${T.provas.map(p => `<tr><td><b>${p[0]}</b></td><td>${p[1]}</td><td>${p[2]}</td><td>${p[3]}</td></tr>`).join('')}</table>
  <h2>Regras importantes</h2><ul>${T.regras.map(t => `<li>${t}</li>`).join('')}</ul>
  <h2>Treino de 12 semanas</h2>${T.treino.map(([a, b]) => `<h3>${a}</h3><p>${b}</p>`).join('')}</section>`;
}

const raioX = `<section><h1>Raio-X do concurso</h1>
<div class="warn"><b>Situação em ${DATA}:</b> concurso autorizado com 2.700 vagas na PMBA, sendo <b>200 para o CFO</b>. Banca ainda não definida (a UNEB fez os dois últimos). Edital esperado entre dez/2026 e fev/2027.</div>
<div class="meta"><div><b>Último edital:</b> DOE 29/11/2024, 100 vagas, taxa R$ 150, prova em 16/02/2025 (5 horas)</div><div><b>Requisitos:</b> ensino médio, 18 a 30 anos, altura mínima 1,60 m (H) e 1,55 m (M), CNH B</div></div>
<table><tr><th>Disciplina</th><th>Questões</th></tr>${M.map(m => `<tr><td>${m.nome}</td><td>${m.q}</td></tr>`).join('')}<tr><td><b>Total</b></td><td><b>80</b> + redação (0 a 100, mínimo 50)</td></tr></table>
<p><b>Etapas:</b> provas objetiva e redação; exame médico-odontológico; TAF; investigação social e exame documental; matrícula no CFO (3 anos na Academia de Polícia Militar).</p>
<p><b>Carreira (soldo + GAP, 2026):</b> aluno-oficial 1º ano R$ 2.630,83; 1º Tenente R$ 6.131,35; Capitão R$ 8.468,12; Major R$ 9.326,98; Coronel (ref. V) R$ 17.395,31.</p></section>`;

const doc = (title, body) => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}</style></head><body>${body}</body></html>`;

(async () => {
  const out = path.join(ROOT, 'pdf'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage();
  const make = async (key, title, body) => {
    await p.setContent(doc(title, body), { waitUntil: 'load' });
    await p.pdf({ path: path.join(out, FILES[key]), format: 'A4', printBackground: true, displayHeaderFooter: true, preferCSSPageSize: true,
      headerTemplate: '<span></span>',
      footerTemplate: `<div style="font:8px Arial;color:#667;width:100%;padding:0 15mm;display:flex;justify-content:space-between"><span>${esc(title)} · Águia Aprovado</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>` });
    console.log('ok', FILES[key]);
  };
  for (const m of M) await make(m.id, 'Apostila de ' + m.nome, cover(m.nome, 'Apostila completa: resumo, bizus, pegadinhas, aprofundamento e questões comentadas', m.cor) + materia(m));
  await make('red', 'Redação e TAF', cover('Redação e TAF', 'Estrutura, temas, repertório e o novo teste físico', '#7a5a1e') + redacaoTaf().replace('class="part"', ''));
  await make('all', 'Apostila completa', cover('Apostila completa', 'Todas as matérias, redação e TAF', '#c8102e') + raioX + M.map(m => materia(m, { part: true })).join('') + redacaoTaf());
  await b.close();
})();
