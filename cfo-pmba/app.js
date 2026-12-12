{
const $=s=>document.querySelector(s);
const main=$('#main');
const M=window.MATERIAS,Q=window.QUESTOES,R=window.REDACAO,T=window.TAF;
const NC={port:'Português',dir:'Direito',hum:'Humanas',mat:'Matemática',ing:'Inglês',inf:'Informática'};
const LET='ABCDE';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ').trim()};
const mat=id=>M.find(m=>m.id===id);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const now=()=>Date.now();
/* questões reais de provas anteriores: mantêm a ordem original das alternativas */
(window.QUESTOES_REAIS||[]).forEach((q,i)=>{const f=q.fonte||{};Q.push(Object.assign({},q,{real:true,id:'r'+(f.ano||'x')+'-'+(f.n||i)}))});
Q.forEach((q,i)=>{if(q.real)return;q.id='b'+i;
 /* embaralha as alternativas de forma fixa por questão, para o gabarito não se concentrar numa letra */
 let x=(i+1)*9301+49297;const rnd=()=>{x=(x*9301+49297)%233280;return x/233280};
 const idx=q.a.map((_,j)=>j);for(let k=idx.length-1;k>0;k--){const j=Math.floor(rnd()*(k+1));[idx[k],idx[j]]=[idx[j],idx[k]]}
 q.c=idx.indexOf(q.c);q.a=idx.map(j=>q.a[j]);});

/* ============ ESTADO (navegador + nuvem privada) ============ */
const LS='cfo2_';
const lsGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(LS+k))??d}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(LS+k,JSON.stringify(v))}catch(e){}};
let S=Object.assign({done:{},ans:{},check:{},gen:[],last:''},lsGet('state',{}));
let notes=lsGet('notes',[]);
/* migra o progresso da versão anterior */
try{const od=JSON.parse(localStorage.getItem('cfo_done')||'{}');for(const k in od)if(od[k]&&!S.done[k])S.done[k]={v:true,t:1}}catch(e){}
const isDone=k=>!!(S.done[k]&&S.done[k].v);
const allQ=()=>Q.concat(S.gen);
let db=null,uid=null,dbChain=Promise.resolve(),stTimer=null;
const noteTimers={};
function saveS(){lsSet('state',S);if(!db)return;clearTimeout(stTimer);stTimer=setTimeout(()=>{const data=JSON.parse(JSON.stringify(S));dbChain=dbChain.then(()=>db.doc('data/users/'+uid+'/state').set(data)).then(()=>syncMsg('Salvo na sua conta')).catch(()=>syncMsg('Salvo neste navegador (falha ao sincronizar)'))},1200)}
function saveNotes(changed){lsSet('notes',notes);if(!db||!changed)return;clearTimeout(noteTimers[changed.id]);noteTimers[changed.id]=setTimeout(()=>{const n=JSON.parse(JSON.stringify(changed));dbChain=dbChain.then(()=>db.doc('data/users/'+uid+'/lists/notes/'+n.id).set(n)).then(()=>syncMsg('Anotações salvas na sua conta')).catch(()=>{})},900)}
function delNoteDb(id){if(!db)return;dbChain=dbChain.then(()=>db.doc('data/users/'+uid+'/lists/notes/'+id).delete()).catch(()=>{})}
function syncMsg(t){$('#sync').textContent=t}
const mergeMap=(a,b)=>{const o={...a};for(const k in b){if(!o[k]||(b[k]&&(b[k].t||0)>(o[k].t||0)))o[k]=b[k]}return o};
(async()=>{
 try{
  if(!window.claude||!window.claude.use)return;
  const [u,d]=await Promise.all([window.claude.use('user'),window.claude.use('db')]);
  if(!u||!d)return;
  uid=await u.id();if(!uid)return;db=d;
  syncMsg('Sincronizando com a sua conta…');
  const snap=await db.doc('data/users/'+uid+'/state').get();
  if(snap.exists){const v=snap.data()||{};S.done=mergeMap(v.done||{},S.done);S.ans=mergeMap(v.ans||{},S.ans);S.check=mergeMap(v.check||{},S.check);
   const ids=new Set(S.gen.map(g=>g.id));(v.gen||[]).forEach(g=>{if(g&&g.id&&!ids.has(g.id))S.gen.push(sanitizeGen(g))});if(!S.last&&v.last)S.last=v.last}
  const ns=await db.collection('data/users/'+uid+'/lists/notes').get();
  const byId={};notes.forEach(n=>byId[n.id]=n);
  ns.docs.forEach(s=>{const n=s.data();if(n&&n.id&&(!byId[n.id]||(n.t||0)>(byId[n.id].t||0)))byId[n.id]={id:String(n.id),title:String(n.title||''),mat:String(n.mat||''),topic:String(n.topic||''),text:String(n.text||''),t:+n.t||0}});
  const remote=new Set(ns.docs.map(s=>s.id));
  notes=Object.values(byId).sort((a,b)=>b.t-a.t);lsSet('notes',notes);
  notes.filter(n=>!remote.has(n.id)).forEach(n=>saveNotes(n));
  saveS();syncMsg('Sincronizado com a sua conta (privado)');
  if(!document.activeElement||!/TEXTAREA|INPUT/.test(document.activeElement.tagName))route();
 }catch(e){syncMsg('Salvando neste navegador')}
})();
let samplerP=null;
const getSampler=()=>{if(!samplerP)samplerP=(window.claude&&window.claude.use)?window.claude.use('sample').catch(()=>null):Promise.resolve(null);return samplerP};

/* ============ NAVEGAÇÃO ============ */
const NAV=[
 ['Comece aqui',[['inicio','Início'],['raio-x','Raio-X do concurso'],['inscricao','Inscrição e edital'],['plano','Plano de estudo']]],
 ['Estudar',[['materias','Matérias e bizus'],['apostilas','Apostilas em PDF'],['revisao','Revisão rápida (flashcards)'],['anotacoes','Minhas anotações']]],
 ['Treinar',[['questoes','Questões comentadas'],['gerador','Gerador de questões'],['simulado','Simulado cronometrado'],['erros','Caderno de erros']]],
 ['Outras etapas',[['redacao','Redação'],['taf','TAF'],['fontes','Fontes']]]
];
$('#nav').innerHTML=NAV.map(([g,items])=>`<div class="grp">${g}</div>`+items.map(([h,n])=>`<a href="#${h}" data-r="${h}">${n}</a>`).join('')).join('');
$('#menuBtn').addEventListener('click',()=>$('#side').classList.toggle('open'));
$('#side').addEventListener('click',e=>{if(e.target.closest('a'))$('#side').classList.remove('open')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#side').classList.remove('open')});

const footer='<footer class="band"><div class="wrap"><b>Águia Aprovado</b> · plataforma de estudos pessoal para o CFO PMBA, pré-edital. Material independente, sem vínculo com a PMBA ou com a banca. Confira tudo no edital oficial.</div></footer>';
let cleanup=null;
function route(){
 if(cleanup){cleanup();cleanup=null}
 const h=decodeURIComponent(location.hash.slice(1))||'inicio';
 let html,after,navKey=h;
 const tm=h.match(/^(port|dir|hum|mat|ing|inf)-(\d+)$/),mm=h.match(/^mat-(\w+)$/),am=h.match(/^ap-(\w+)$/);
 if(tm&&mat(tm[1])&&mat(tm[1]).topicos[+tm[2]]){[html,after]=pgTopic(tm[1],+tm[2]);navKey='materias'}
 else if(mm&&mat(mm[1])){[html,after]=pgMateria(mm[1]);navKey='materias'}
 else if(am&&mat(am[1])){[html,after]=pgApostila(am[1]);navKey='apostilas'}
 else{const P=PAGES[h]||PAGES.inicio;if(!PAGES[h])navKey='inicio';[html,after]=P()}
 main.innerHTML=html+footer;
 document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===navKey));
 window.scrollTo(0,0);
 if(after)after();
}
window.addEventListener('hashchange',route);

/* ============ COMPONENTE DE QUESTÃO ============ */
/* q: {id,m,e,a:[[txt,why]],c,p,base,gen} ; modo: 'treino' (feedback imediato) */
function qTag(q){
 if(q.real){const f=q.fonte||{};return `<span class="qtag" style="background:#11713f">Questão real · ${esc([f.banca,f.prova,f.ano].filter(Boolean).join(' '))}${f.n?' · nº '+esc(f.n):''}</span>`}
 if(q.gen)return '<span class="qtag" style="background:#5b3f8c">Gerada por IA com base no tópico</span>';
 if(q.tpl)return '<span class="qtag" style="background:#5b3f8c">Gerada na hora com base no tópico</span>';
 return '<span class="qtag" style="background:#56627a">Inédita · estilo UNEB</span>';
}
function qHTML(q,res,head){
 const m=mat(q.m)||{cor:'#555'};
 const E=q.gen?esc:(x=>x);
 const answered=!!res;
 return `<div class="qcard">
 <div>${head||''}<span class="qtag" style="background:${m.cor}">${NC[q.m]||''}</span>${qTag(q)}</div>
 <p class="qe">${E(q.e)}</p>
 ${q.a.map((a,j)=>{let c='';if(answered){if(j===q.c)c='right';else if(j===res.pick)c='wrong'}
  return `<button class="alt ${c}" data-j="${j}" ${answered?'disabled':''}><span class="l">${LET[j]}</span><span>${E(a[0])}${answered&&(j===q.c||j===res.pick)?`<span class="why">${j===q.c?'Por que está certa: ':'Por que está errada: '}${E(a[1])}</span>`:''}</span></button>`}).join('')}
 ${answered?`<div class="verdict ${res.ok?'ok':'no'}">${res.ok?'Acertou!':'Errou. O gabarito é a letra '+LET[q.c]+'.'}</div>
  ${q.p?`<div class="pega"><b>Pegadinha da banca</b>${E(q.p)}</div>`:''}
  ${q.base?`<p class="note">Base: ${E(q.base)}</p>`:''}
  <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600;min-height:44px;display:flex;align-items:center">Ver o comentário de todas as alternativas</summary><ol type="A">${q.a.map((a,j)=>`<li><b>${j===q.c?'Certa':'Errada'}:</b> ${E(a[1])}</li>`).join('')}</ol></details>
  <div class="row-btns"><button class="btn ghost" data-act="explain">Explicar de outro jeito (IA)</button><button class="btn ghost" data-act="note">Anotar esta questão</button><button class="btn ghost" data-act="redo">Refazer</button></div>
  <div class="aiout"></div>`:''}
 </div>`;
}
function mountQ(el,q,opts={}){
 const draw=()=>{el.innerHTML=qHTML(q,opts.fresh?null:S.ans[q.id],opts.head)};
 draw();
 el.onclick=async e=>{
  const b=e.target.closest('.alt');
  if(b&&!b.disabled){const j=+b.dataset.j;S.ans[q.id]={ok:j===q.c,pick:j,t:now(),m:q.m};opts.fresh=false;saveS();draw();opts.onAnswer&&opts.onAnswer(q,j===q.c);return}
  const act=e.target.closest('[data-act]');if(!act)return;
  const a=act.dataset.act;
  if(a==='redo'){delete S.ans[q.id];saveS();draw();opts.onAnswer&&opts.onAnswer(q,null)}
  if(a==='note'){const r=S.ans[q.id];const n={id:'n'+now(),title:'Questão: '+strip(q.e).slice(0,60),mat:q.m,topic:'',t:now(),text:strip(q.e)+'\n\n'+q.a.map((x,j)=>LET[j]+') '+strip(x[0])).join('\n')+'\n\nGabarito: '+LET[q.c]+(r?'\nMinha resposta: '+LET[r.pick]:'')+'\nComentário: '+strip(q.a[q.c][1])+'\n\nMinha observação: '};notes.unshift(n);saveNotes(n);act.textContent='Anotada em Minhas anotações'}
  if(a==='explain'){const out=el.querySelector('.aiout');const r=S.ans[q.id];const smp=await getSampler();
   if(!smp){out.innerHTML='<div class="ai">A explicação com IA não está disponível nesta visualização. Abra a plataforma pelo claude.ai.</div>';return}
   act.disabled=true;out.innerHTML='<div class="ai">Pensando…</div>';const box=out.firstChild;
   const prompt=`Você é um professor de cursinho preparatório para o concurso de Oficial da PM da Bahia (banca UNEB). Explique de forma simples, didática e curta (até 180 palavras), em português do Brasil, sem markdown, esta questão. Diga por que a alternativa correta está certa${r&&!r.ok?' e por que a alternativa que o aluno marcou está errada':''}, e termine com um bizu para memorizar. Considere a legislação vigente em dezembro de 2026.\n\nQuestão: ${strip(q.e)}\n${q.a.map((x,j)=>LET[j]+') '+strip(x[0])).join('\n')}\nGabarito: ${LET[q.c]}${r?'\nO aluno marcou: '+LET[r.pick]:''}`;
   try{await smp(prompt,{modelTier:'quick',onText:({text})=>{box.textContent=text}})}catch(err){box.textContent=err&&err.code==='rate_limited'?'Muitos pedidos seguidos. Espere um pouco e tente de novo.':'Não foi possível gerar a explicação agora.'}
   act.disabled=false}
 };
}

/* ============ PÁGINAS ============ */
const PAGES={};
const sal=[['Aluno-Oficial 1º ano',2630.83],['Aluno-Oficial 3º ano',3507.78],['Aspirante (projeção)',4061.54],['1º Tenente',6131.35],['Capitão',8468.12],['Major',9326.98],['Coronel (ref. I)',11190.50],['Coronel (ref. V)',17395.31]];
const fmt=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const real={port:'≈17 de Português',dir:'≈8 de Penal Militar + demais ramos',hum:'≈8 de História + Geografia',mat:'Estatística, trigonometria, sistemas',ing:'Interpretação',inf:'Segurança, ferramentas'};
function progHTML(){return M.map(m=>{const t=m.topicos.length,d=m.topicos.filter((_,i)=>isDone(m.id+i)).length;return `<div class="p"><span>${NC[m.id]}</span><div class="bar"><i style="width:${d/t*100}%;background:${m.cor}"></i></div><b>${d}/${t}</b></div>`}).join('')}
function accHTML(){return M.map(m=>{const r=Object.values(S.ans).filter(a=>a.m===m.id);const c=r.filter(a=>a.ok).length;const pct=r.length?Math.round(c/r.length*100):0;return `<div class="p"><span>${NC[m.id]}</span><div class="bar"><i style="width:${pct}%;background:${pct>=80?'var(--ok)':m.cor}"></i></div><b>${r.length?pct+'%':'–'}</b></div>`}).join('')}
const allTopics=()=>M.flatMap(m=>m.topicos.map((t,i)=>({m:m.id,i,t})));

PAGES.inicio=()=>{
 const tps=allTopics();const withB=tps.filter(x=>x.t.bizu);const bz=withB[Math.floor(Math.random()*withB.length)];
 const lastT=S.last&&S.last.match(/^(\w+)-(\d+)$/)&&mat(S.last.split('-')[0])?S.last:'dir-0';
 const [lm,li]=lastT.split('-');const lt=mat(lm).topicos[+li];
 const nAns=Object.keys(S.ans).length,nOk=Object.values(S.ans).filter(a=>a.ok).length,nErr=nAns-nOk;
 const nDone=tps.filter(x=>isDone(x.m+x.i)).length;
 return [`<div class="band hero"><div class="wrap hgrid">
  <div><span class="flag">Águia Aprovado · pré-edital · atualizado em 12/12/2026</span>
   <h1>Oficial da PM da Bahia: o último CFO com nível médio</h1>
   <p>Concurso <b>autorizado com 200 vagas</b> para o Curso de Formação de Oficiais. Edital esperado entre <b>dez/2026 e fev/2027</b>. Esta é a sua plataforma particular: estude, treine e anote tudo aqui.</p>
   <div class="kpis"><div class="kpi"><strong>${nDone}/${tps.length}</strong><span>tópicos dominados</span></div><div class="kpi"><strong>${nAns}</strong><span>questões feitas</span></div><div class="kpi"><strong>${nAns?Math.round(nOk/nAns*100)+'%':'–'}</strong><span>de acertos</span></div></div>
   <div class="row-btns"><a class="btn red" href="#${lastT}">Continuar: ${lt.t.split(':')[0]}</a><a class="btn ghost" style="background:#fff;color:#163d7c;border:0" href="#gerador">Treino infinito</a></div>
  </div>
  <div class="panel"><h3>Onde estão os pontos da prova</h3><div class="sbar">${M.map(m=>`<div style="width:${m.q/80*100}%;background:${m.cor}">${m.q}</div>`).join('')}</div>
   <div class="legend">${M.map(m=>`<span><i style="background:${m.cor}"></i>${NC[m.id]}: <b>${m.q}</b></span>`).join('')}</div>
   <p style="color:#4a5670;font-size:14px;margin-top:10px">Último edital (CFOPM 2024, banca UNEB). Português, Direito e Humanas somam <b>75%</b> da objetiva.</p></div>
 </div></div>
 <div class="band soft"><div class="wrap g2">
  <div class="card"><h3>Tópicos dominados</h3><div class="prog">${progHTML()}</div></div>
  <div class="card"><h3>Acertos por matéria</h3><div class="prog">${accHTML()}</div><p class="note">Meta: <b>80%</b> em Português e Direito. ${nErr?`Você tem <a href="#erros">${nErr} questões no caderno de erros</a>.`:''}</p></div>
 </div></div>
 <div class="band"><div class="wrap">
  <h2>Bizu do dia</h2>
  <div class="bizu" style="font-size:17px"><b>${esc(bz.t.t)}</b>${bz.t.bizu}</div>
  <p><a href="#${bz.m}-${bz.i}">Abrir o tópico completo</a></p>
  <h2 style="margin-top:28px">Atalhos</h2>
  <div class="g3">
   <a class="card" href="#materias"><h3>Matérias e bizus</h3><p class="note">Conteúdo pelo que mais cai, com pegadinhas.</p></a>
   <a class="card" href="#questoes"><h3>Questões comentadas</h3><p class="note">${Q.length} questões, com explicação de cada alternativa.</p></a>
   <a class="card" href="#gerador"><h3>Gerador de questões</h3><p class="note">Treino infinito por tópico, lotes com IA e matemática na hora.</p></a>
   <a class="card" href="#simulado"><h3>Simulado</h3><p class="note">Prova cronometrada com resultado por matéria.</p></a>
   <a class="card" href="#anotacoes"><h3>Minhas anotações</h3><p class="note">${notes.length} anotação(ões) salvas.</p></a>
   <a class="card" href="#inscricao"><h3>Inscrição e edital</h3><p class="note">Status do concurso e checklist de documentos.</p></a>
  </div>
 </div></div>`];
};

PAGES['raio-x']=()=>[`<div class="band"><div class="wrap">
 <h1>Raio-X do concurso CFO PMBA</h1>
 <p class="note">Base: autorização de jun/2026 e último edital (DOE de 29/11/2024, banca UNEB, prova em 16/02/2025).</p>
 <div class="warn"><b>Situação em 11/12/2026:</b> concurso <b>autorizado</b> com 2.700 vagas: <b>2.500 de Soldado e 200 do CFO</b>. A banca <b>ainda não foi definida</b>; a UNEB fez os dois últimos CFOs. O comandante-geral falou em edital até dez/2026 e o governador, até fev/2027. Previsão de prova: <b>mar a mai/2027</b>.</div>
 <div class="g3" style="margin-top:16px">
  <div class="card"><h3>Último edital (2024)</h3><ul><li>100 vagas, com reserva para candidatos negros (30%)</li><li>Taxa: R$ 150</li><li>Inscrições: 05/12/2024 a 05/01/2025</li><li>Prova: 16/02/2025, com 5 horas</li><li>Banca: UNEB</li></ul></div>
  <div class="card"><h3>Requisitos (edital anterior)</h3><ul><li>Ensino médio completo</li><li>Idade de <b>18 a 30 anos</b></li><li>Altura mínima: <b>1,60 m (homens) e 1,55 m (mulheres)</b></li><li>CNH categoria <b>B</b></li><li>Idoneidade moral e quitação eleitoral e militar</li></ul></div>
  <div class="card"><h3>O novo concurso</h3><ul><li><b>200 vagas</b>, o dobro do anterior</li><li>Banca a definir</li><li>Novo TAF com 6 provas</li><li>Provavelmente um dos últimos com nível médio</li></ul></div>
 </div></div></div>
 <div class="band soft"><div class="wrap"><h2>Etapas</h2><div class="steps">
  <div class="step"><div class="n"></div><div><b>Provas de Conhecimentos</b>: 80 questões objetivas + redação, no mesmo dia. Eliminatória e classificatória.</div></div>
  <div class="step"><div class="n"></div><div><b>Exame médico-odontológico</b>. Eliminatório.</div></div>
  <div class="step"><div class="n"></div><div><b>TAF</b>: 6 provas em 2 dias. Veja a página <a href="#taf">TAF</a>.</div></div>
  <div class="step"><div class="n"></div><div><b>Investigação social e exame documental</b>. A avaliação psicológica deve ser conferida no novo edital.</div></div>
  <div class="step"><div class="n"></div><div><b>Matrícula no CFO</b>: 3 anos na Academia de Polícia Militar, em Salvador, com remuneração desde o 1º ano.</div></div>
 </div></div></div>
 <div class="band"><div class="wrap"><h2>A prova objetiva</h2>
  <div class="scroll"><table class="stack"><thead><tr><th>Disciplina</th><th>Questões</th><th>%</th><th>Na prova de 2025</th></tr></thead><tbody>
  ${M.map(m=>`<tr><td><a href="#mat-${m.id}"><b>${m.nome}</b></a></td><td>${m.q}</td><td>${Math.round(m.q/80*100)}%</td><td>${real[m.id]}</td></tr>`).join('')}<tr><td><b>Total</b></td><td><b>80</b></td><td>100%</td><td>+ redação (0 a 100)</td></tr></tbody></table></div>
  <p class="note">"Na prova de 2025": levantamento de terceiros, não oficial.</p>
  <div class="g2" style="margin-top:12px"><div class="card"><h3>Redação</h3><p>Dissertativa, <b>20 a 30 linhas</b>, de 0 a 100. Elimina quem tirar <b>menos de 50</b>. Temas de 2025: tecnologia na segurança pública; fake news em emergências.</p></div>
  <div class="card"><h3>Estilo da UNEB</h3><ul><li>Muita interpretação de texto (1/3 de Português)</li><li>Matemática direta e curta</li><li>História e Geografia da <b>Bahia</b></li><li>Letra da lei com casos de policiamento</li></ul></div></div>
 </div></div>
 <div class="band khaki"><div class="wrap"><h2>Carreira e salários (2026)</h2>
  <p>A remuneração na PMBA é <b>soldo + GAP</b> (Gratificação de Atividade Policial), que sobe de referência (I a V) ao longo da carreira (Lei estadual 14.890/2025). Os valores vêm de sites de concursos, não da tabela oficial.</p>
  <div class="hours" style="margin-top:12px">${sal.map(([n,v])=>`<div class="h"><span>${n}</span><div class="b" style="width:${v/17395.31*100}%;background:var(--blue)"></div><b>${fmt(v)}</b></div>`).join('')}</div>
  <p class="note" style="color:inherit;opacity:.85">Aspirante: soldo R$ 1.772,26 + GAP R$ 2.289,28 (projeção). Não encontrei um valor confiável para o 2º Tenente.</p>
  <div class="g3" style="margin-top:12px"><div class="card"><h3>Hierarquia</h3><p>Aluno-Oficial → Aspirante → <b>2º Ten → 1º Ten</b> → <b>Capitão</b> → <b>Major → Ten-Cel → Coronel</b>.</p></div>
  <div class="card"><h3>O que o oficial faz</h3><p>Comanda pelotões, companhias e batalhões, planeja operações e conduz processos e IPMs.</p></div>
  <div class="card"><h3>Por que é a hora</h3><p>A <b>Lei 14.751/2023</b> exige nível superior no ingresso até dez/2029, e Direito para o Quadro de Oficiais de Estado-Maior.</p></div></div>
 </div></div>`];

const CHECK=[
 ['doc1','Separar RG e CPF'],['doc2','Título de eleitor e comprovante de quitação eleitoral'],['doc3','Certificado de reservista (homens)'],['doc4','Certificado de conclusão do ensino médio (ou declaração)'],['doc5','CNH categoria B válida (se não tiver, comece a autoescola já)'],['doc6','Conferir a idade (18 a 30 anos) e a altura mínima'],['doc7','Verificar se tem direito à isenção da taxa (regras no edital)'],['doc8','Reservar o valor da taxa (R$ 150 no edital de 2024)'],['doc9','Criar cadastro no site da banca assim que for anunciada'],['doc10','Escolher a cidade de prova e conferir o cartão de inscrição'],['doc11','Agendar exame cardiológico para o atestado do TAF (até 30 dias antes)'],['doc12','Começar natação e corrida (o TAF novo tem natação e circuito)']];
PAGES.inscricao=()=>{
 const st=[['ok','Concurso autorizado','Jun/2026: 2.700 vagas, sendo 200 para o CFO.'],['wait','Contratação da banca','Em andamento. A UNEB fez os dois últimos CFOs.'],['wait','Publicação do edital','Esperado entre dez/2026 e fev/2027, no Diário Oficial da Bahia.'],['wait','Inscrições','Pela internet, no site da banca. Em 2024 ficaram abertas por cerca de 1 mês.'],['wait','Prova objetiva + redação','Cerca de 2,5 meses depois do edital (previsão: mar a mai/2027).'],['wait','Exames, TAF e investigação social','Depois do resultado da objetiva.']];
 const done=CHECK.filter(([k])=>S.check[k]&&S.check[k].v).length;
 return [`<div class="band"><div class="wrap">
 <h1>Inscrição e edital</h1>
 <div class="info"><b>As inscrições ainda não abriram.</b> Quando o edital sair, o botão de inscrição vai apontar para o site oficial da banca. Até lá, use o checklist para chegar pronto.</div>
 <div class="g2" style="margin-top:14px">
  <div><h2>Linha do tempo</h2><div class="steps">${st.map(([c,a,b])=>`<div class="step ${c}"><div class="n"></div><div><b>${a}</b><br><span class="note">${b}</span></div></div>`).join('')}</div></div>
  <div class="card"><h2>Checklist da inscrição</h2><p class="note">${done} de ${CHECK.length} concluídos. Clique para marcar.</p><div id="chk">${CHECK.map(([k,t])=>`<label class="check"><input type="checkbox" data-k="${k}" ${S.check[k]&&S.check[k].v?'checked':''}> <span>${t}</span></label>`).join('')}</div></div>
 </div>
 <h2 style="margin-top:24px">Links oficiais</h2>
 <div class="g3">
  <a class="card" href="https://www.cfopmbm2024.uneb.br/"><h3>Site do último CFO (UNEB)</h3><p class="note">Edital, provas e gabaritos de 2024/2025.</p></a>
  <a class="card" href="https://www.cfopmbm2024.uneb.br/documentos/Edital_CFOPM-BM-2025-DOE.pdf"><h3>Edital de 2024 (PDF)</h3><p class="note">Base do conteúdo deste curso.</p></a>
  <a class="card" href="https://www.pm.ba.gov.br/"><h3>Polícia Militar da Bahia</h3><p class="note">Notícias oficiais da corporação.</p></a>
  <a class="card" href="https://dool.egba.ba.gov.br/"><h3>Diário Oficial da Bahia</h3><p class="note">Onde o edital é publicado.</p></a>
 </div>
 <div class="row-btns"><button class="btn" disabled>Fazer inscrição (aguardando edital)</button></div>
 </div></div>`,()=>{$('#chk').addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;S.check[k]={v:e.target.checked,t:now()};saveS();route()})}];
};

PAGES.plano=()=>{
 const tl=[['12 a 20/dez','Bloco 0 · Diagnóstico',0,'Leia o Raio-X, monte sua rotina e resolva <b>todas as questões do banco</b> sem estudar, para medir o ponto de partida. Comece o treino físico e a natação.'],
  ['21/dez a 17/jan','Bloco 1 · Fundação',0,'<b>Português</b>: interpretação, conectivos, concordância. <b>Direito</b>: CF arts. 5º, 37, 42 e 144. <b>Matemática</b>: porcentagem, regra de três, funções. <b>Informática</b>: segurança. Primeira redação.'],
  ['18/jan a 14/fev','Bloco 2 · Núcleo duro',0,'<b>Direito Penal Militar</b> completo (art. 9º, Lei 13.491/2017, Lei 14.688/2023, crimes). <b>Direitos Humanos</b>. <b>História da Bahia</b>. Trigonometria e estatística. Inglês.'],
  ['15/fev até o edital','Bloco 3 · Expansão',0,'<b>Estatuto PMBA</b> (arts. 1º a 92) e <b>Lei 14.751/2023</b>. Administrativo, Penal e Processo Penal. Geografia, História do Brasil e Geral. Sistemas, combinatória, geometria. Crase, regência, pontuação, colocação.'],
  ['Edital + 2 semanas','Pós-edital A · Verticalizar',1,'Compare o edital novo com esta plataforma, ajuste os pesos e estude a banca escolhida.'],
  ['Edital + 3 a 8 semanas','Pós-edital B · Questões e simulados',1,'60% do tempo em questões, 1 <a href="#simulado">simulado</a> por semana e 2 redações por semana. Revise o <a href="#erros">caderno de erros</a>.'],
  ['Últimos 15 dias','Reta final',1,'Só revisão: <a href="#revisao">flashcards</a>, lei seca, caderno de erros e 2 simulados. Nada de assunto novo.']];
 const horas=[['port',5],['dir',6],['hum',4],['mat',3],['ing',1],['inf',1]];
 return [`<div class="band"><div class="wrap"><h1>Plano de estudo até a prova</h1>
 <p>Organizado em <b>blocos</b>. Ritmo de referência: <b>20 horas por semana</b>.</p>
 <div class="tl" style="margin-top:14px">${tl.map((r,i)=>`<div class="row ${r[2]?'pos':''} ${i===0?'now':''}"><div><div class="when">${r[0]}</div><b>${r[1]}</b>${i===0?'<div class="note" style="color:var(--red)">Você está aqui</div>':''}</div><div>${r[3]}</div></div>`).join('')}</div></div></div>
 <div class="band soft"><div class="wrap g2"><div><h2>Ciclo semanal (20 h)</h2><div class="hours">${horas.map(([id,h])=>`<div class="h"><span>${NC[id]}</span><div class="b" style="width:${h/6*100}%;background:${mat(id).cor}"></div><b>${h} h</b></div>`).join('')}</div><p class="note">+ 1 redação por semana.</p></div>
 <div><h2>Rotina de um dia</h2><div class="steps"><div class="step"><div class="n"></div><div><b>15 min de revisão</b> do dia anterior.</div></div><div class="step"><div class="n"></div><div><b>Teoria de 1 tópico</b> (50 min).</div></div><div class="step"><div class="n"></div><div><b>Questões do tópico</b> (40 min) e erros no caderno.</div></div><div class="step"><div class="n"></div><div><b>Lei seca</b> (20 min).</div></div><div class="step"><div class="n"></div><div><b>Treino físico</b>.</div></div></div>
 <div class="bizu"><b>Bizu de revisão</b>Revise cada assunto em <b>24 horas, 7 dias e 30 dias</b>.</div></div></div></div>`];
};

PAGES.materias=()=>[`<div class="band"><div class="wrap"><h1>Matérias e bizus</h1><p class="note">Escolha uma matéria. Dentro dela, os tópicos estão na ordem do que mais cai.</p>
 <div class="g3">${M.map(m=>{const d=m.topicos.filter((_,i)=>isDone(m.id+i)).length;return `<a class="card" href="#mat-${m.id}" style="border-top:6px solid ${m.cor}"><h3 style="color:${m.cor}">${m.nome}</h3><p class="note">${m.q} questões na prova · ${m.topicos.length} tópicos</p><div class="bar" style="height:10px"><i style="width:${d/m.topicos.length*100}%;background:${m.cor}"></i></div><p class="note">${d} de ${m.topicos.length} dominados</p></a>`}).join('')}</div></div></div>`];

function pgMateria(id){const m=mat(id);
 return [`<div class="band"><div class="wrap"><div class="crumb"><a href="#materias">Matérias</a> › ${m.nome}</div>
 <h1 style="color:${m.cor}">${m.nome}</h1><p>${m.resumo}</p>
 <div class="g2"><div class="card"><h3>O que mais cai</h3><div class="rank">${m.incid.map(([t,n])=>`<div class="r"><span>${t}</span><div class="bar"><i style="width:${n*20}%"></i></div></div>`).join('')}</div></div>
 <div class="card"><h3>Treinar ${NC[id]}</h3><p class="note">${allQ().filter(q=>q.m===id).length} questões disponíveis nesta matéria.</p><div class="row-btns"><a class="btn" href="#questoes" data-setf="${id}">Fazer questões</a><a class="btn ghost" href="#ap-${id}">Ler a apostila completa</a><button class="btn ghost" data-pdf="${id}">Baixar PDF</button><a class="btn ghost" href="#gerador" data-setg="${id}">Gerar com IA</a></div></div></div>
 <h2 style="margin-top:22px">Tópicos</h2>
 <div class="tlist">${m.topicos.map((t,i)=>`<a href="#${id}-${i}"><span class="tick ${isDone(id+i)?'ok':''}">${isDone(id+i)?'✓':''}</span>${t.t}<span class="q">${Q.filter(q=>q.m===id&&q.t===i).length} questões</span></a>`).join('')}</div>
 </div></div>`,()=>{main.addEventListener('click',setPresets,{once:false});bindPdf()}];
}
function setPresets(e){const a=e.target.closest('[data-setf],[data-setg]');if(!a)return;if(a.dataset.setf){qState.m=a.dataset.setf;qState.t='';qState.i=0}if(a.dataset.setg){genState.m=a.dataset.setg;genState.t=a.dataset.sett||''}}

function pgTopic(id,i){const m=mat(id),t=m.topicos[i],k=id+i;S.last=id+'-'+i;saveS();
 const flat=allTopics();const pos=flat.findIndex(x=>x.m===id&&x.i===i);const prev=flat[pos-1],next=flat[pos+1];
 const qs=Q.filter(q=>q.m===id&&q.t===i);
 const nid='t-'+id+'-'+i;const note=notes.find(n=>n.id===nid);
 return [`<div class="band"><div class="wrap"><div class="crumb"><a href="#materias">Matérias</a> › <a href="#mat-${id}">${m.nome}</a> › Tópico ${i+1} de ${m.topicos.length}</div>
 <h1>${t.t}</h1>
 <div class="topic-body">${t.txt}</div>
 ${t.bizu?`<div class="bizu"><b>Bizu</b>${t.bizu}</div>`:''}
 ${t.pega?`<div class="pega"><b>Pegadinha da banca</b>${t.pega}</div>`:''}
 ${apHTML(id,i)?`<section class="ap"><div class="aphead"><h2 style="margin:8px 0">Aprofundamento</h2><span class="note">Teoria completa, tabelas e exemplos resolvidos</span></div>${apHTML(id,i)}</section>`:''}
 <label class="check" style="border:0;margin-top:14px;font-weight:700"><input type="checkbox" id="domin" ${isDone(k)?'checked':''}> Dominei este tópico</label>
 <div class="card" style="margin-top:14px"><h3>Minha anotação deste tópico</h3><textarea id="tnote" placeholder="Escreva aqui seus resumos, dúvidas e macetes. Salva sozinho.">${esc(note?note.text:'')}</textarea><p class="note" id="tnoteSt">${note?'Salva':'Ainda sem anotação'}</p></div>
 <h2 style="margin-top:24px">Treine este tópico</h2>
 ${qs.length?'':'<p class="note">Ainda não há questões do banco neste tópico. Use o gerador com IA.</p>'}
 <div id="tq"></div>
 <div class="row-btns"><a class="btn ghost" href="#gerador" data-setg="${id}" data-sett="${i}">Gerar questões novas deste tópico com IA</a></div>
 <div class="pager">${prev?`<a class="btn ghost" href="#${prev.m}-${prev.i}">← ${prev.t.t.split(':')[0]}</a>`:'<span></span>'}${next?`<a class="btn" href="#${next.m}-${next.i}">${next.t.t.split(':')[0]} →</a>`:''}</div>
 </div></div>`,()=>{
  $('#domin').addEventListener('change',e=>{S.done[k]={v:e.target.checked,t:now()};saveS()});
  const ta=$('#tnote');ta.addEventListener('input',()=>{let n=notes.find(x=>x.id===nid);if(!n){n={id:nid,title:'Tópico: '+strip(t.t),mat:id,topic:id+'-'+i,text:'',t:now()};notes.unshift(n)}n.text=ta.value;n.t=now();saveNotes(n);$('#tnoteSt').textContent='Salva'});
  const box=$('#tq');qs.forEach(q=>{const d=document.createElement('div');d.style.marginBottom='14px';box.appendChild(d);mountQ(d,q)});
  main.addEventListener('click',setPresets);
 }];
}


/* ---------- Apostilas e PDFs ---------- */
const AP=()=>window.APOSTILA||{};
const apHTML=(id,i)=>(AP()[id]||[])[i]||'';
const PDF={port:'CFO-PMBA-Portugues.pdf',dir:'CFO-PMBA-Direito.pdf',hum:'CFO-PMBA-Ciencias-Humanas.pdf',mat:'CFO-PMBA-Matematica.pdf',ing:'CFO-PMBA-Ingles.pdf',inf:'CFO-PMBA-Informatica.pdf',all:'CFO-PMBA-Apostila-Completa.pdf',red:'CFO-PMBA-Redacao-e-TAF.pdf'};
let dlP=null;const getDl=()=>{if(!dlP)dlP=(window.claude&&window.claude.use)?window.claude.use('downloads').catch(()=>null):Promise.resolve(null);return dlP};
async function savePdf(k,btn){
 const name=PDF[k];if(!name)return;const old=btn.textContent;
 const out=btn.closest('.card,.row-btns,.aphead')||btn.parentNode;let msg=out.querySelector('.dlmsg');if(!msg){msg=document.createElement('p');msg.className='note dlmsg';out.appendChild(msg)}
 btn.disabled=true;btn.textContent='Preparando…';msg.textContent='';
 try{
  const dl=await getDl();
  if(!dl){msg.innerHTML='O download não está disponível nesta visualização. Use "Abrir PDF" ou leia a apostila na própria plataforma.';return}
  const r=await fetch('pdf/'+name);if(!r.ok)throw new Error('fetch');
  const blob=await r.blob();
  await dl.save({filename:name,data:new Blob([blob],{type:'application/pdf'})});
  msg.textContent='PDF enviado para download.';
 }catch(e){msg.textContent=e&&/declin|cancel|denied|reject/i.test(String(e.code||e.message||''))?'Download cancelado.':'Não foi possível baixar agora. Tente "Abrir PDF".'}
 finally{btn.disabled=false;btn.textContent=old}
}
function bindPdf(){main.querySelectorAll('[data-pdf]').forEach(b=>b.addEventListener('click',()=>savePdf(b.dataset.pdf,b)))}
const pdfBtns=(k,x='')=>`<div class="row-btns"><button class="btn" data-pdf="${k}">Baixar PDF</button><a class="btn ghost" href="pdf/${PDF[k]}" target="_blank" rel="noopener">Abrir PDF</a>${x}</div>`;
const PDFINFO={port:'9 tópicos: interpretação, conectivos, concordância, crase, regência, pontuação, colocação, que/se, semântica.',dir:'10 tópicos: CPM (art. 9º e reforma de 2023), crimes militares, CF (arts. 5º, 42, 142, 144), Direitos Humanos, Estatuto, Administrativo, Penal e IPM.',hum:'6 tópicos: história da Bahia, Colônia e Império, República, História Geral, Geografia da Bahia e do Brasil.',mat:'7 tópicos: porcentagem, regra de três, funções, trigonometria, estatística, sistemas e combinatória, geometria.',ing:'2 tópicos: técnica de leitura, vocabulário policial, falsos cognatos e conectivos.',inf:'2 tópicos: segurança da informação e golpes, planilhas, e-mail e internet.'};
PAGES.apostilas=()=>[`<div class="band"><div class="wrap">
 <h1>Apostilas em PDF</h1>
 <p>Uma apostila por matéria, com o resumo, os bizus, as pegadinhas, o <b>aprofundamento completo</b> de cada tópico e, no final, as <b>questões com gabarito comentado</b>. Baixe para estudar offline, imprimir ou ler no celular.</p>
 <div class="pdfs" style="margin-top:14px">
  <div class="card" style="border-top:6px solid var(--red)"><h3>Apostila completa</h3><p class="note">Todas as matérias, redação e TAF num único arquivo.</p>${pdfBtns('all')}</div>
  ${M.map(m=>`<div class="card" style="border-top:6px solid ${m.cor}"><h3 style="color:${m.cor}">${m.nome}</h3><p class="note">${m.q} questões na prova. ${PDFINFO[m.id]}</p>${pdfBtns(m.id,`<a class="btn ghost" href="#ap-${m.id}">Ler aqui</a>`)}</div>`).join('')}
  <div class="card" style="border-top:6px solid #7a5a1e"><h3>Redação e TAF</h3><p class="note">Estrutura da redação, temas, repertório e o novo TAF com plano de treino.</p>${pdfBtns('red')}</div>
 </div>
 <p class="note" style="margin-top:14px">Na primeira vez, o Claude pode pedir para você confirmar o download. Se o botão não funcionar no seu aparelho, use "Abrir PDF".</p>
</div></div>`,bindPdf];

function pgApostila(id){const m=mat(id);
 return [`<div class="band"><div class="wrap" style="max-width:900px"><div class="crumb"><a href="#apostilas">Apostilas</a> › ${m.nome}</div>
 <div class="aphead" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h1 style="color:${m.cor};margin:0">Apostila de ${m.nome}</h1></div>
 ${pdfBtns(id)}
 <p>${m.resumo}</p>
 <div class="card"><h3>Sumário</h3><ol class="toc">${m.topicos.map((t,i)=>`<li><a href="#${id}-${i}">${t.t}</a></li>`).join('')}</ol><p class="note">Clique num tópico para abrir a página dele com questões e anotações.</p></div>
 ${m.topicos.map((t,i)=>`<section style="margin-top:30px"><h2 style="border-bottom:3px solid ${m.cor};padding-bottom:4px">${i+1}. ${t.t}</h2>
  <div class="topic-body">${t.txt}</div>
  ${t.bizu?`<div class="bizu"><b>Bizu</b>${t.bizu}</div>`:''}${t.pega?`<div class="pega"><b>Pegadinha da banca</b>${t.pega}</div>`:''}
  ${apHTML(id,i)?`<div class="ap">${apHTML(id,i)}</div>`:''}
  <p style="margin-top:12px"><a class="btn ghost" href="#${id}-${i}">Treinar este tópico</a></p></section>`).join('')}
 </div></div>`,bindPdf];
}

/* ---------- Questões ---------- */
const qState={m:'',t:'',only:'todas',i:0};
PAGES.questoes=()=>{
 const pool=()=>allQ().filter(q=>(!qState.m||q.m===qState.m)&&(qState.t===''||String(q.t)===String(qState.t))&&(qState.only==='todas'||(qState.only==='novas'&&!S.ans[q.id])||(qState.only==='geradas'&&q.gen)||(qState.only==='reais'&&q.real)||(qState.only==='ineditas'&&!q.real&&!q.gen)||(qState.only==='erradas'&&S.ans[q.id]&&!S.ans[q.id].ok)));
 return [`<div class="band"><div class="wrap" style="max-width:880px">
 <h1>Questões comentadas</h1>
 <p class="note">Clique numa alternativa: a plataforma mostra se você acertou, <b>por que a sua resposta está errada</b>, por que a certa está certa e a pegadinha da banca. Cada questão tem uma etiqueta: <b style="color:#11713f">Questão real</b> (cobrada em prova, com banca e ano), <b>Inédita · estilo UNEB</b> (escrita para esta plataforma) ou <b style="color:#5b3f8c">Gerada com base no tópico</b> (criada pela IA ou pelo gerador de matemática).</p>
 <div class="g3" style="margin:10px 0 6px">
  <label class="f">Matéria<select id="fm"><option value="">Todas</option>${M.map(m=>`<option value="${m.id}" ${qState.m===m.id?'selected':''}>${m.nome}</option>`).join('')}</select></label>
  <label class="f">Tópico<select id="ft"></select></label>
  <label class="f">Mostrar<select id="fo"><option value="todas">Todas</option><option value="novas">Só as não respondidas</option><option value="erradas">Só as que errei</option><option value="reais">Só questões reais de prova</option><option value="ineditas">Só inéditas do banco</option><option value="geradas">Só as geradas por IA</option></select></label>
 </div>
 <p class="note" id="qcount"></p>
 <div id="qbox"></div>
 <div class="pager"><button class="btn ghost" id="qprev">← Anterior</button><button class="btn" id="qnext">Próxima →</button></div>
 </div></div>`,()=>{
  const fm=$('#fm'),ft=$('#ft'),fo=$('#fo');fo.value=qState.only;
  const fillT=()=>{const m=mat(qState.m);ft.innerHTML='<option value="">Todos</option>'+(m?m.topicos.map((t,i)=>`<option value="${i}" ${String(qState.t)===String(i)?'selected':''}>${t.t}</option>`).join(''):'');ft.disabled=!m};
  const draw=()=>{const P=pool();$('#qcount').textContent=P.length?`Questão ${qState.i+1} de ${P.length}`:'';if(!P.length){$('#qbox').innerHTML=qState.only==='reais'?'<div class="qcard empty"><h3>Ainda não há questões reais cadastradas</h3><p>A plataforma já está pronta para recebê-las: cada questão real entra com banca, ano e número, e aparece com a etiqueta verde "Questão real". Enquanto isso, treine com as inéditas e com o <a href="#gerador">treino infinito</a>.</p></div>':'<div class="qcard empty">Nenhuma questão com esses filtros. <a href="#gerador">Use o treino infinito</a>.</div>';return}if(qState.i>=P.length)qState.i=0;mountQ($('#qbox'),P[qState.i])};
  fillT();draw();
  fm.addEventListener('change',()=>{qState.m=fm.value;qState.t='';qState.i=0;fillT();draw()});
  ft.addEventListener('change',()=>{qState.t=ft.value;qState.i=0;draw()});
  fo.addEventListener('change',()=>{qState.only=fo.value;qState.i=0;draw()});
  $('#qnext').addEventListener('click',()=>{const n=pool().length;if(n){qState.i=(qState.i+1)%n;draw();window.scrollTo({top:0})}});
  $('#qprev').addEventListener('click',()=>{const n=pool().length;if(n){qState.i=(qState.i-1+n)%n;draw();window.scrollTo({top:0})}});
 }];
};

/* ---------- Gerador ---------- */
const genState={tab:'inf',m:'dir',t:'',dif:'médio',n:3,mt:'mix'};
function sanitizeGen(g){const s=x=>String(x??'').slice(0,1200);return {id:s(g.id),gen:true,m:M.some(m=>m.id===g.m)?g.m:'dir',t:g.t===''||g.t==null?'':+g.t,e:s(g.e),a:(Array.isArray(g.a)?g.a:[]).slice(0,5).map(x=>[s(x&&x[0]),s(x&&x[1])]),c:Math.max(0,Math.min(4,+g.c||0)),p:s(g.p),base:s(g.base),t0:+g.t0||0}}
const MATH=[
 ['pct','Porcentagem sucessiva'],['r3','Regra de três inversa'],['med','Mediana'],['vert','Vértice da parábola'],['pa','Progressão aritmética'],['comb','Combinação'],['pit','Pitágoras'],['sis','Sistema linear']];
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
function mk(e,ok,okWhy,ds,p,fmtv=v=>String(v)){
 const used=new Set([fmtv(ok)]);const alts=[[fmtv(ok),okWhy,true]];
 for(const [v,w] of ds){const f=fmtv(v);if(!used.has(f)&&alts.length<5){used.add(f);alts.push([f,w,false])}}
 let k=1;while(alts.length<5){const v=typeof ok==='number'?ok+(k%2?k:-k)*(Number.isInteger(ok)?1:0.5):ok;k++;const f=fmtv(v);if(!used.has(f)){used.add(f);alts.push([f,'Não confere: o cálculo correto dá '+fmtv(ok)+'.',false])}}
 const sh=shuffle(alts);return {id:'m'+now()+ri(0,999),m:'mat',tpl:true,e,a:sh.map(x=>[x[0],x[1]]),c:sh.findIndex(x=>x[2]),p}
}
const br=v=>String(Math.round(v*100)/100).replace('.',',');
function genMath(type){
 if(type==='mix')type=pick(MATH)[0];
 if(type==='pct'){const a=pick([10,15,20,25,30,40,50]),b=pick([10,20,25,30,40,50]);const f=(1+a/100)*(1-b/100);const v=Math.round((f-1)*10000)/100;
  return mk(`Um produto sofreu aumento de ${a}% e, em seguida, desconto de ${b}%. Em relação ao preço inicial, a variação final foi de`,v,`Correta. Fator: ${br(1+a/100)} × ${br(1-b/100)} = ${br(f)}, ou seja, ${v>=0?'+':''}${br(v)}%.`,[[a-b,`Erro clássico: somou ${a}% − ${b}%. Porcentagens sucessivas se MULTIPLICAM.`],[-v,'Sinal invertido.'],[v+(a*b/100)*(v<0?1:-1)/2,'Conta incompleta do fator.'],[0,'Aumento e desconto não se anulam.']],'Porcentagens sucessivas: multiplique os fatores (1 + x) e (1 − y). Nunca some.',x=>(x>0?'+':'')+br(x)+'%')}
 if(type==='r3'){let p1,d1,p2,d2;do{p1=pick([4,5,6,8,10,12]);d1=pick([6,8,9,10,12,15,18,20]);const tot=p1*d1;const ds=[2,3,4,5,6,8,9,10,12,15,16,18,20,24,30].filter(x=>x!==p1&&tot%x===0&&tot/x>=2);p2=ds.length?pick(ds):0;d2=p2?tot/p2:0}while(!p2);
  return mk(`${p1} policiais realizam uma tarefa em ${d1} dias. Mantido o mesmo ritmo, ${p2} policiais realizarão a mesma tarefa em`,d2,`Correta. É inversa: ${p1} × ${d1} = ${p2} × x, então x = ${d2}.`,[[Math.round(d1*p2/p1*100)/100,'Montou como regra de três DIRETA. Mais policiais = menos dias.'],[d1+(p2-p1),'Somou a diferença de policiais: sem base.'],[Math.abs(d1-(p2-p1)),'Subtraiu a diferença: sem base.'],[d1,'Ignorou a mudança no número de policiais.']],'Mais trabalhadores, menos tempo: grandezas INVERSAS. Multiplique na horizontal.',x=>br(x)+' dias')}
 if(type==='med'){const n=pick([5,6,7]);const arr=Array.from({length:n},()=>ri(1,10));const s=arr.slice().sort((a,b)=>a-b);const med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;const mean=Math.round(arr.reduce((a,b)=>a+b,0)/n*100)/100;const unsorted=n%2?arr[(n-1)/2]:(arr[n/2-1]+arr[n/2])/2;
  return mk(`As notas de ${n} alunos-oficiais foram: ${arr.join(', ')}. A mediana dessas notas é`,med,`Correta. Ordenando: ${s.join(', ')}. ${n%2?'O termo central é '+br(med):'Média dos dois centrais: '+br(med)}.`,[[unsorted,'Pegou o termo central SEM ordenar os dados.'],[mean,'Essa é a média, não a mediana.'],[s[0],'Esse é o menor valor.'],[s[n-1],'Esse é o maior valor.']],'Mediana: SEMPRE ordene antes.',br)}
 if(type==='vert'){const xv=ri(2,9),c=-ri(1,xv*xv-1);const b=2*xv;
  return mk(`O lucro de uma operação é dado por L(x) = −x² + ${b}x ${c<0?'− '+(-c):'+ '+c}. O valor de x que torna o lucro máximo é`,xv,`Correta. x = −b/2a = −${b}/(2·(−1)) = ${xv}.`,[[b,'Esse é o valor de b, não o vértice.'],[xv*2+1,'Sem base no cálculo.'],[-xv,'Sinal trocado no −b/2a.'],[xv*xv+c,'Esse é o lucro máximo (y do vértice), não o x.']],'Máximo/mínimo = VÉRTICE: x = −b/2a.')}
 if(type==='pa'){const a1=ri(1,12),r=ri(2,7),n=ri(8,20);const an=a1+(n-1)*r;
  return mk(`Numa progressão aritmética, o 1º termo é ${a1} e a razão é ${r}. O ${n}º termo é`,an,`Correta. a${n} = ${a1} + (${n} − 1)·${r} = ${an}.`,[[a1+n*r,'Usou n·r em vez de (n − 1)·r.'],[(n-1)*r,'Esqueceu de somar o 1º termo.'],[a1*r*(n-1),'Multiplicou tudo: fórmula errada.'],[an+r,'Um termo à frente.']],'aₙ = a₁ + (n − 1)·r. O "−1" é a pegadinha.')}
 if(type==='comb'){const n=ri(5,10),p=ri(2,4);const f=x=>x<=1?1:x*f(x-1);const C=f(n)/(f(p)*f(n-p)),A=f(n)/f(n-p);
  return mk(`De um grupo de ${n} policiais, deseja-se formar uma comissão de ${p} integrantes. O número de comissões diferentes é`,C,`Correta. Comissão: a ordem não importa. C(${n},${p}) = ${C}.`,[[A,'Isso é ARRANJO (a ordem importaria, como em cargos diferentes).'],[n*p,'Multiplicou n × p: sem base.'],[f(p),'Isso é só a permutação dos escolhidos.'],[C*2,'Sem base no cálculo.']],'Comissão/grupo = COMBINAÇÃO. Cargos distintos = ARRANJO.')}
 if(type==='pit'){const [a,b,c]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);const k=pick([1,2,3,5,10]);
  return mk(`Um terreno retangular mede ${a*k} m por ${b*k} m. A medida da diagonal desse terreno é`,c*k,`Correta. Pitágoras: d² = ${a*k}² + ${b*k}² → d = ${c*k} m (terno ${a}-${b}-${c} × ${k}).`,[[(a+b)*k,'Somou os lados: isso não é a diagonal.'],[(b-a)*k,'Subtraiu os lados: sem base.'],[a*b*k*k,'Isso é a área.'],[2*(a+b)*k,'Isso é o perímetro.']],'Procure ternos pitagóricos (3-4-5, 5-12-13) antes de fazer contas.',x=>x+' m')}
 const x=ri(2,12),y=ri(1,x-1);
 return mk(`Resolvendo o sistema x + y = ${x+y} e x − y = ${x-y}, o valor de x · y é`,x*y,`Correta. Somando: 2x = ${2*x}, então x = ${x} e y = ${y}. Produto: ${x*y}.`,[[x+y,'Esse é x + y, não o produto.'],[x,'Esse é só o x.'],[2*x,'Esse é 2x.'],[x*y+x,'Sem base no cálculo.']],'Sistemas com x + y e x − y: SOME as equações e o y some.');
}
function aiPrompt(m,ti,n,dif){
 const ref=ti==null?m.topicos.map(t=>t.t).join('; '):strip(m.topicos[ti].t+'. '+m.topicos[ti].txt+' '+(m.topicos[ti].bizu||'')+' '+(m.topicos[ti].pega||'')).slice(0,1800);
 return `Você é um professor experiente de cursinho preparatório para o concurso de Oficial (CFO) da Polícia Militar da Bahia, cuja última banca foi a UNEB.
Crie ${n} questão(ões) INÉDITA(S) de múltipla escolha, com 5 alternativas (A a E) e apenas UMA correta, no estilo das provas da UNEB para o CFO PMBA: enunciados objetivos, alternativas plausíveis, ${m.id==='dir'?'cobrança da letra da lei aplicada a casos práticos de policiamento':m.id==='port'?'frases ou trechos curtos para análise, como a banca faz':m.id==='hum'?'valorizando a História e a Geografia da Bahia quando couber':m.id==='ing'?'um trecho curto em inglês seguido da pergunta':'cálculos diretos e curtos'}.
Matéria: ${m.nome}. ${ti==null?'Tópicos possíveis: '+ref:'Tópico: '+ref}
Dificuldade: ${dif}.
Use somente informações corretas e verificáveis e a legislação vigente em dezembro de 2026 (considere, quando pertinente: Lei 14.688/2023 que reformou o CPM, Lei 13.491/2017, Lei 14.751/2023, Lei 14.230/2021, Lei 14.532/2023, Lei 14.994/2024, Decreto 12.341/2024, Lei 13.869/2019, Lei 9.455/97). Se não tiver certeza de um dado, não o use. Não copie questões existentes e não diga que a questão caiu em prova.
REGRAS CONTRA PISTAS (obrigatórias): as 5 alternativas devem ter tamanho e nível de detalhe parecidos; a correta NÃO pode ser a mais longa, a mais completa nem a única com ressalvas ("em regra", "salvo"); as erradas devem ser plausíveis e errar só um detalhe (prazo, número, órgão, exceção, autor, data), como faz a banca, nunca absurdas; palavras como "sempre", "nunca", "apenas" podem aparecer também na correta; não use "todas as anteriores" nem "nenhuma das anteriores".
Para CADA alternativa, explique em uma frase curta por que ela está certa ou errada. Indique a pegadinha da banca e a base legal ou fonte.
Responda SOMENTE com JSON válido, sem texto fora dele, neste formato:
{"questoes":[{"enunciado":"...","alternativas":[{"texto":"...","correta":false,"explicacao":"..."},{"texto":"...","correta":true,"explicacao":"..."}],"pegadinha":"...","base":"..."}]}
Escreva em português do Brasil.`;
}
function aiParse(res,m,ti){
 const arr=(res&&Array.isArray(res.questoes))?res.questoes:[];const ok=[];
 arr.forEach((x,k)=>{const alts=Array.isArray(x&&x.alternativas)?x.alternativas.slice(0,5):[];if(alts.length!==5)return;const ci=alts.findIndex(a=>a&&a.correta===true);if(ci<0||alts.filter(a=>a&&a.correta===true).length!==1)return;
  const mix=shuffle(alts.map((a,j)=>({a,j})));
  ok.push(sanitizeGen({id:'g'+now()+k+ri(0,999),m:m.id,t:ti==null?'':ti,e:x.enunciado,a:mix.map(o=>[o.a.texto,o.a.explicacao]),c:mix.findIndex(o=>o.j===ci),p:x.pegadinha,base:x.base,t0:now()}))});
 return ok;
}
const aiErr=err=>err&&err.code==='rate_limited'?'Muitos pedidos seguidos. Espere um minuto e tente de novo.':err&&err.code==='not_granted'?'Você precisa permitir que a página use o Claude para gerar questões.':'Não consegui gerar questões válidas desta vez. Tente de novo.';

/* ---------- Treino infinito ---------- */
const inf={m:'all',t:'',dif:'médio',q:null,next:null,ok:0,tot:0,seen:new Set(),tok:0,ai:null,src:''};
function infTopic(){
 let mid=inf.m;
 if(mid==='all'){let r=Math.random()*80;for(const m of M){r-=W[m.id];if(r<=0){mid=m.id;break}}if(mid==='all')mid='port'}
 const m=mat(mid);const ti=inf.m!=='all'&&inf.t!==''?+inf.t:Math.floor(Math.random()*m.topicos.length);
 return [m,ti];
}
function infFallback(m,ti){
 const fits=q=>q.m===m.id&&(ti==null||String(q.t)===String(ti));
 let pool=allQ().filter(q=>fits(q)&&!inf.seen.has(q.id));
 if(!pool.length&&allQ().some(fits)){allQ().filter(fits).forEach(q=>inf.seen.delete(q.id));pool=allQ().filter(fits)}
 if(m.id==='mat'&&(!pool.length||Math.random()<.5))return genMath('mix');
 if(!pool.length)pool=allQ().filter(q=>q.m===m.id&&!inf.seen.has(q.id));
 if(!pool.length)pool=allQ().filter(q=>q.m===m.id);
 return pick(pool);
}
async function infMake(){
 const tok=inf.tok;const [m,ti]=infTopic();
 const smp=await getSampler();inf.ai=!!smp;
 let q=null;
 if(smp){try{const ok=aiParse(await smp.json(aiPrompt(m,ti,1,inf.dif),{modelTier:'default'}),m,ti);if(ok.length){q=ok[0];if(tok===inf.tok){S.gen=[q].concat(S.gen).slice(0,300);saveS()}}}catch(e){inf.src=aiErr(e)}}
 if(!q)q=infFallback(m,ti);
 if(tok!==inf.tok)return null;
 inf.seen.add(q.id);q._topic=m.topicos[ti]?m.topicos[ti].t:'';return q;
}
function infPrefetch(){if(!inf.next)inf.next=infMake()}
async function infShow(){
 const box=$('#iout'),btn=$('#ibtn');if(!box)return;
 btn.disabled=true;btn.innerHTML='<span class="spin"></span> Preparando a questão…';
 box.innerHTML='<div class="info">Preparando uma questão nova com base no tópico…</div>';
 infPrefetch();const p=inf.next;inf.next=null;const q=await p;
 if(!q||!$('#iout'))return;
 inf.q=q;drawInf();
}
function drawInf(){
 const box=$('#iout'),btn=$('#ibtn');if(!box||!inf.q)return;const q=inf.q;
 btn.disabled=false;btn.textContent='Próxima questão →';
 $('#iscore').innerHTML=inf.tot?`Nesta sessão: <b>${inf.ok}/${inf.tot}</b> (${Math.round(inf.ok/inf.tot*100)}%)`:'Nesta sessão: nenhuma respondida ainda';
 $('#iinfo').innerHTML=(q._topic?`Tópico: <b>${esc(q._topic)}</b>. `:'')+(inf.ai===false?'A IA não está disponível nesta visualização: o treino usa o banco e o gerador de matemática.':inf.src?esc(inf.src)+' Mostrando uma questão do banco.':'');inf.src='';
 mountQ(box,q,{fresh:true,onAnswer:(qq,ok)=>{if(ok==null)return;inf.tot++;if(ok)inf.ok++;$('#iscore').innerHTML=`Nesta sessão: <b>${inf.ok}/${inf.tot}</b> (${Math.round(inf.ok/inf.tot*100)}%)`;infPrefetch()}});
}

PAGES.gerador=()=>{
 const m=mat(genState.m),im=inf.m==='all'?null:mat(inf.m);
 return [`<div class="band"><div class="wrap" style="max-width:900px">
 <h1>Gerador de questões</h1>
 <div class="chips"><button class="chip ${genState.tab==='inf'?'on':''}" data-tab="inf">Treino infinito</button><button class="chip ${genState.tab==='ia'?'on':''}" data-tab="ia">Lote com IA</button><button class="chip ${genState.tab==='mat'?'on':''}" data-tab="mat">Matemática na hora</button></div>
 ${genState.tab==='inf'?`
 <p>Uma questão atrás da outra, <b>sem fim</b>, criada na hora com base nos tópicos do conteúdo programático. Escolha a matéria e o tópico, responda e siga. Enquanto você lê o comentário, a próxima já está sendo preparada.</p>
 <div class="g3"><label class="f">Matéria<select id="im"><option value="all" ${inf.m==='all'?'selected':''}>Todas (no peso da prova)</option>${M.map(x=>`<option value="${x.id}" ${x.id===inf.m?'selected':''}>${x.nome}</option>`).join('')}</select></label>
 <label class="f">Tópico<select id="it" ${im?'':'disabled'}><option value="">Todos os tópicos</option>${im?im.topicos.map((t,i)=>`<option value="${i}" ${String(inf.t)===String(i)?'selected':''}>${t.t}</option>`).join(''):''}</select></label>
 <label class="f">Dificuldade<select id="id">${['fácil','médio','difícil'].map(d=>`<option ${inf.dif===d?'selected':''}>${d}</option>`).join('')}</select></label></div>
 <div class="row-btns" style="align-items:center"><button class="btn red" id="ibtn">${inf.q?'Próxima questão →':'Começar treino'}</button><span class="note" id="iscore"></span></div>
 <p class="note" id="iinfo"></p>
 <div id="iout" style="margin-top:10px"></div>
 <p class="note">As questões geradas recebem a etiqueta <b>"Gerada com base no tópico"</b> e ficam salvas no seu banco. Questões feitas por IA podem conter erros: confira na lei ou na apostila e use "Explicar de outro jeito".</p>`:''}
 ${genState.tab==='ia'?`
 <p>A IA cria um lote de questões <b>inéditas no estilo UNEB</b>, com explicação de cada alternativa, pegadinha e base legal. Elas ficam salvas no seu banco de questões e no caderno de erros.</p>
 <div class="g3"><label class="f">Matéria<select id="gm">${M.map(x=>`<option value="${x.id}" ${x.id===genState.m?'selected':''}>${x.nome}</option>`).join('')}</select></label>
 <label class="f">Tópico<select id="gt"><option value="">Qualquer tópico da matéria</option>${m.topicos.map((t,i)=>`<option value="${i}" ${String(genState.t)===String(i)?'selected':''}>${t.t}</option>`).join('')}</select></label>
 <label class="f">Dificuldade<select id="gd">${['fácil','médio','difícil'].map(d=>`<option ${genState.dif===d?'selected':''}>${d}</option>`).join('')}</select></label>
 <label class="f">Quantidade<select id="gn">${[1,3,5].map(n=>`<option ${genState.n===n?'selected':''}>${n}</option>`).join('')}</select></label></div>
 <div class="row-btns"><button class="btn red" id="gbtn">Gerar questões</button></div>
 <p class="note">Questões geradas por IA podem ter erros. Na dúvida, confira na lei e use o botão "Explicar de outro jeito".</p>
 <div id="gout" style="display:grid;gap:14px;margin-top:14px"></div>
 ${S.gen.length?`<p class="note" style="margin-top:14px">Você já tem <b>${S.gen.length}</b> questões geradas salvas. <a href="#questoes" id="seeGen">Ver todas no banco</a>.</p>`:''}`:''}
 ${genState.tab==='mat'?`
 <p>Questões de matemática criadas na hora, com números diferentes a cada clique e alternativas montadas a partir dos erros mais comuns. Funciona mesmo sem IA.</p>
 <div class="g3"><label class="f">Assunto<select id="mt"><option value="mix">Misturado</option>${MATH.map(([k,n])=>`<option value="${k}" ${genState.mt===k?'selected':''}>${n}</option>`).join('')}</select></label></div>
 <div class="row-btns"><button class="btn red" id="mbtn">Nova questão</button></div>
 <div id="mout" style="margin-top:14px"></div>`:''}
 </div></div>`,()=>{
  main.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{genState.tab=b.dataset.tab;route()}));
  if(genState.tab==='inf'){
   const reset=()=>{inf.tok++;inf.q=null;inf.next=null};
   $('#im').addEventListener('change',e=>{inf.m=e.target.value;inf.t='';reset();route()});
   $('#it').addEventListener('change',e=>{inf.t=e.target.value;reset();$('#iout').innerHTML='';$('#ibtn').textContent='Começar treino'});
   $('#id').addEventListener('change',e=>{inf.dif=e.target.value;inf.next=null;inf.tok++});
   $('#ibtn').addEventListener('click',()=>{infShow();window.scrollTo({top:0})});
   if(inf.q)drawInf();else $('#iscore').innerHTML=inf.tot?`Nesta sessão: <b>${inf.ok}/${inf.tot}</b>`:'';
  }
  if(genState.tab==='ia'){
   $('#gm').addEventListener('change',e=>{genState.m=e.target.value;genState.t='';route()});
   $('#gt').addEventListener('change',e=>genState.t=e.target.value);
   $('#gd').addEventListener('change',e=>genState.dif=e.target.value);
   $('#gn').addEventListener('change',e=>genState.n=+e.target.value);
   const sg=$('#seeGen');if(sg)sg.addEventListener('click',()=>{qState.only='geradas';qState.m='';qState.i=0});
   $('#gbtn').addEventListener('click',genIA);
  }
  if(genState.tab==='mat'){const draw=()=>{genState.mt=$('#mt').value;mountQ($('#mout'),genMath(genState.mt),{fresh:true})};$('#mbtn').addEventListener('click',draw);draw()}
 }];
};
let genBusy=false;
async function genIA(){
 if(genBusy)return;const out=$('#gout'),btn=$('#gbtn');
 const smp=await getSampler();
 if(!smp){out.innerHTML='<div class="warn">O gerador com IA não está disponível nesta visualização. Abra a plataforma pelo claude.ai, conectado à sua conta. O "Treino infinito" e a "Matemática na hora" funcionam mesmo assim.</div>';return}
 genBusy=true;btn.disabled=true;btn.innerHTML='<span class="spin"></span> Gerando…';out.innerHTML='<div class="info">A IA está escrevendo as questões. Isso leva alguns segundos.</div>';
 const m=mat(genState.m);const ti=genState.t===''?null:+genState.t;
 try{
  const ok=aiParse(await smp.json(aiPrompt(m,ti,genState.n,genState.dif),{modelTier:'default'}),m,ti);
  if(!ok.length)throw {code:'parse'};
  S.gen=ok.concat(S.gen).slice(0,300);saveS();
  out.innerHTML='';ok.forEach((q,k)=>{const d=document.createElement('div');out.appendChild(d);mountQ(d,q,{head:`<span class="note">Questão gerada ${k+1} de ${ok.length} · </span>`})});
 }catch(err){
  out.innerHTML='';const w=document.createElement('div');w.className='warn';w.textContent=aiErr(err);out.appendChild(w);
 }
 genBusy=false;btn.disabled=false;btn.textContent='Gerar mais questões';
}

/* ---------- Simulado ---------- */
let sim=null,simTimer=null;
const W={port:20,dir:20,hum:20,mat:10,ing:5,inf:5};
PAGES.simulado=()=>{
 if(!sim)return [`<div class="band"><div class="wrap" style="max-width:880px"><h1>Simulado cronometrado</h1>
  <p>Monte um simulado no peso da prova real. As respostas só são corrigidas no fim, como no dia da prova. Na prova real, você terá cerca de <b>3 minutos e 45 segundos por questão</b>, contando a redação.</p>
  <div class="g3"><label class="f">Número de questões<select id="sn"><option>10</option><option selected>20</option><option>40</option><option value="80">80 (prova completa)</option></select></label>
  <label class="f">Tempo<select id="stm"><option value="3">3 min por questão</option><option value="2.5" selected>2,5 min por questão</option><option value="0">Sem cronômetro</option></select></label></div>
  <p class="note">O simulado usa as ${Q.length} questões do banco, as ${S.gen.length} que você gerou com IA e completa com questões de matemática criadas na hora, se faltar.</p>
  <div class="row-btns"><button class="btn red" id="sgo">Começar simulado</button></div></div></div>`,()=>{$('#sgo').addEventListener('click',()=>{const n=+$('#sn').value,tm=+$('#stm').value;startSim(n,tm)})}];
 if(!sim.done){const q=sim.qs[sim.i];
  return [`<div class="band"><div class="wrap" style="max-width:880px">
  <div class="qhead" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h2 style="margin:0">Simulado · ${sim.i+1}/${sim.qs.length}</h2><span class="timer" id="tmr"></span></div>
  <div class="chips">${sim.qs.map((x,j)=>`<button class="chip ${j===sim.i?'on':''}" data-go="${j}" style="min-width:44px;padding:9px 0;${sim.pick[j]!=null&&j!==sim.i?'border-color:var(--blue);font-weight:800':''}">${j+1}</button>`).join('')}</div>
  <div class="qcard"><span class="qtag" style="background:${mat(q.m).cor}">${NC[q.m]}</span>${qTag(q)}<p class="qe">${q.gen?esc(q.e):q.e}</p>
  ${q.a.map((a,j)=>`<button class="alt ${sim.pick[sim.i]===j?'picked':''}" data-sp="${j}"><span class="l">${LET[j]}</span><span>${q.gen?esc(a[0]):a[0]}</span></button>`).join('')}</div>
  <div class="pager"><button class="btn ghost" id="sprev">← Anterior</button><button class="btn" id="snext">Próxima →</button><button class="btn red" id="send">Entregar simulado</button></div>
  </div></div>`,()=>{
   main.querySelectorAll('[data-sp]').forEach(b=>b.addEventListener('click',()=>{sim.pick[sim.i]=+b.dataset.sp;route()}));
   main.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{sim.i=+b.dataset.go;route()}));
   $('#sprev').addEventListener('click',()=>{if(sim.i>0){sim.i--;route()}});
   $('#snext').addEventListener('click',()=>{if(sim.i<sim.qs.length-1){sim.i++;route()}});
   $('#send').addEventListener('click',()=>{const falt=sim.pick.filter(x=>x==null).length;const b=$('#send');if(falt&&b.dataset.c!=='1'){b.dataset.c='1';b.textContent=`Faltam ${falt}. Clique de novo para entregar`;return}finishSim()});
   tick();
  }];}
 const tot=sim.qs.length,ok=sim.qs.filter((q,j)=>sim.pick[j]===q.c).length;
 const per=M.map(m=>{const idx=sim.qs.map((q,j)=>j).filter(j=>sim.qs[j].m===m.id);return [m,idx.length,idx.filter(j=>sim.pick[j]===sim.qs[j].c).length]}).filter(x=>x[1]);
 return [`<div class="band"><div class="wrap" style="max-width:880px">
 <h1>Resultado do simulado</h1>
 <div class="g2"><div class="card"><div class="big">${ok}/${tot}</div><p>${Math.round(ok/tot*100)}% de acertos · tempo: ${Math.floor(sim.used/60)} min</p><p class="note">${ok/tot>=.7?'Ótimo! Ritmo de aprovação. Agora foque nos erros.':'Continue: revise os erros abaixo e refaça pelo caderno de erros.'}</p></div>
 <div class="card"><h3>Por matéria</h3><div class="prog">${per.map(([m,n,c])=>`<div class="p"><span>${NC[m.id]}</span><div class="bar"><i style="width:${c/n*100}%;background:${m.cor}"></i></div><b>${c}/${n}</b></div>`).join('')}</div></div></div>
 <h2 style="margin-top:22px">Correção comentada</h2><div id="srev" style="display:grid;gap:14px"></div>
 <div class="row-btns"><button class="btn red" id="snew">Novo simulado</button><a class="btn ghost" href="#erros">Ir para o caderno de erros</a></div>
 </div></div>`,()=>{
  const box=$('#srev');sim.qs.forEach((q,j)=>{const d=document.createElement('div');box.appendChild(d);d.innerHTML=qHTML(q,sim.pick[j]==null?{ok:false,pick:-1}:{ok:sim.pick[j]===q.c,pick:sim.pick[j]},`<span class="note">Questão ${j+1}${sim.pick[j]==null?' · em branco':''} · </span>`)});
  $('#snew').addEventListener('click',()=>{sim=null;route()});
 }];
};
function startSim(n,tm){
 const pool=allQ();const qs=[];const totW=80;
 M.forEach(m=>{const want=Math.max(1,Math.round(n*W[m.id]/totW));const got=shuffle(pool.filter(q=>q.m===m.id)).slice(0,want);qs.push(...got);if(m.id==='mat')for(let k=got.length;k<want;k++)qs.push(genMath('mix'))});
 while(qs.length<n)qs.push(genMath('mix'));
 const fin=shuffle(qs).slice(0,n);
 sim={qs:fin,pick:fin.map(()=>null),i:0,start:now(),lim:tm?Math.round(tm*n*60):0,done:false,used:0};route();
}
function tick(){clearInterval(simTimer);const el=$('#tmr');const upd=()=>{if(!sim||sim.done){clearInterval(simTimer);return}const el2=$('#tmr');const used=Math.floor((now()-sim.start)/1000);if(sim.lim){const left=sim.lim-used;if(left<=0){finishSim();return}if(el2)el2.textContent='⏱ '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}else if(el2)el2.textContent='⏱ '+Math.floor(used/60)+' min'};upd();simTimer=setInterval(upd,1000);cleanup=()=>clearInterval(simTimer)}
function finishSim(){clearInterval(simTimer);sim.used=Math.floor((now()-sim.start)/1000);sim.done=true;sim.qs.forEach((q,j)=>{if(sim.pick[j]!=null&&!q.tpl)S.ans[q.id]={ok:sim.pick[j]===q.c,pick:sim.pick[j],t:now(),m:q.m}});saveS();route()}

/* ---------- Caderno de erros ---------- */
PAGES.erros=()=>{
 const wrong=allQ().filter(q=>S.ans[q.id]&&!S.ans[q.id].ok);
 return [`<div class="band"><div class="wrap" style="max-width:880px">
 <h1>Caderno de erros</h1>
 <p>Toda questão que você erra vem para cá automaticamente. Refaça até acertar: ao acertar, ela sai do caderno.</p>
 ${wrong.length?`<div class="g3" style="margin-bottom:16px">${M.map(m=>{const n=wrong.filter(q=>q.m===m.id).length;return n?`<div class="card"><b style="color:${m.cor}">${NC[m.id]}</b><div class="big" style="font-size:40px;color:${m.cor}">${n}</div><span class="note">erro(s)</span></div>`:''}).join('')}</div>
 <div id="elist" style="display:grid;gap:14px"></div>`:`<div class="card empty"><h3>Nenhum erro por enquanto</h3><p>Faça <a href="#questoes">questões</a> ou um <a href="#simulado">simulado</a>. O que você errar aparece aqui.</p></div>`}
 </div></div>`,()=>{const box=$('#elist');if(!box)return;wrong.forEach(q=>{const d=document.createElement('div');box.appendChild(d);mountQ(d,q,{fresh:true,head:'<span class="note">Refaça · </span>'})})}];
};

/* ---------- Revisão (flashcards) ---------- */
const fc={m:'',i:0,back:false,list:null};
PAGES.revisao=()=>{
 if(!fc.list)fc.list=shuffle(allTopics().filter(x=>x.t.bizu&&(!fc.m||x.m===fc.m)));
 const c=fc.list[fc.i%fc.list.length];
 return [`<div class="band"><div class="wrap" style="max-width:760px">
 <h1>Revisão rápida</h1><p class="note">Leia o tema, tente lembrar o bizu e vire o cartão. Ideal para os 15 minutos de revisão diária e para a reta final.</p>
 <div class="chips">${[['','Todas']].concat(M.map(m=>[m.id,NC[m.id]])).map(([id,n])=>`<button class="chip ${fc.m===id?'on':''}" data-fm="${id}">${n}</button>`).join('')}</div>
 <button class="flash ${fc.back?'back':''}" id="card">${fc.back?`<div><b>${esc(strip(c.t.t))}</b><div style="margin-top:10px;text-align:left">${c.t.bizu}${c.t.pega?`<div class="pega" style="margin-top:10px"><b>Pegadinha</b>${c.t.pega}</div>`:''}</div></div>`:`<div><span style="font-size:14px;opacity:.8">${mat(c.m).nome} · cartão ${fc.i%fc.list.length+1} de ${fc.list.length}</span><div style="font-family:'Saira Condensed';font-size:30px;margin-top:8px">${esc(strip(c.t.t))}</div><div style="margin-top:10px;opacity:.85">Clique para ver o bizu</div></div>`}</button>
 <div class="pager"><button class="btn ghost" id="fprev">← Anterior</button><a class="btn ghost" href="#${c.m}-${c.i}">Abrir tópico</a><button class="btn" id="fnext">Próximo →</button></div>
 </div></div>`,()=>{
  $('#card').addEventListener('click',()=>{fc.back=!fc.back;route()});
  $('#fnext').addEventListener('click',()=>{fc.i++;fc.back=false;route()});
  $('#fprev').addEventListener('click',()=>{fc.i=Math.max(0,fc.i-1);fc.back=false;route()});
  main.querySelectorAll('[data-fm]').forEach(b=>b.addEventListener('click',()=>{fc.m=b.dataset.fm;fc.i=0;fc.back=false;fc.list=null;route()}));
 }];
};

/* ---------- Anotações ---------- */
const nState={sel:null,q:'',m:''};
PAGES.anotacoes=()=>[`<div class="band"><div class="wrap">
 <h1>Minhas anotações</h1>
 <p class="note">Seu caderno particular. Salva sozinho enquanto você digita. As anotações feitas dentro dos tópicos e das questões também aparecem aqui.</p>
 <div class="ngrid">
  <div><div class="row-btns" style="margin:0 0 10px"><button class="btn red" id="nnew">+ Nova anotação</button></div>
   <input type="search" id="nq" placeholder="Buscar nas anotações" value="${esc(nState.q)}">
   <select id="nm" style="margin-top:8px"><option value="">Todas as matérias</option>${M.map(m=>`<option value="${m.id}" ${nState.m===m.id?'selected':''}>${m.nome}</option>`).join('')}<option value="geral" ${nState.m==='geral'?'selected':''}>Geral</option></select>
   <div class="nlist" id="nlist" style="margin-top:10px"></div></div>
  <div class="card" id="ned"></div>
 </div></div></div>`,()=>{
  const list=$('#nlist'),ed=$('#ned');
  const filt=()=>notes.filter(n=>(!nState.m||(n.mat||'geral')===nState.m)&&(!nState.q||(n.title+' '+n.text).toLowerCase().includes(nState.q.toLowerCase())));
  const drawList=()=>{const F=filt();list.innerHTML=F.length?F.map(n=>`<button class="nitem ${n.id===nState.sel?'on':''}" data-id="${esc(n.id)}"><b>${esc(n.title||'Sem título')}</b><span>${esc(NC[n.mat]||'Geral')} · ${new Date(n.t).toLocaleDateString('pt-BR')}</span></button>`).join(''):'<div class="empty">Nenhuma anotação.</div>'};
  const drawEd=()=>{const n=notes.find(x=>x.id===nState.sel);if(!n){ed.innerHTML='<div class="empty"><h3>Escolha ou crie uma anotação</h3><p>Use para resumos, mapas mentais em texto, dúvidas para pesquisar e macetes próprios.</p></div>';return}
   ed.innerHTML=`<label class="f">Título<input type="text" id="ntitle"></label><label class="f" style="margin-top:10px">Matéria<select id="nmat"><option value="">Geral</option>${M.map(m=>`<option value="${m.id}">${m.nome}</option>`).join('')}</select></label><label class="f" style="margin-top:10px">Texto<textarea id="ntext" style="min-height:300px"></textarea></label><div class="row-btns" style="justify-content:space-between"><span class="note" id="nst">Salva</span><span>${n.topic?`<a class="btn ghost" href="#${esc(n.topic)}">Abrir tópico</a> `:''}<button class="btn ghost" id="ndel">Excluir</button></span></div>`;
   $('#ntitle').value=n.title;$('#nmat').value=n.mat||'';$('#ntext').value=n.text;
   const up=()=>{n.title=$('#ntitle').value;n.mat=$('#nmat').value;n.text=$('#ntext').value;n.t=now();saveNotes(n);$('#nst').textContent='Salva';const b=list.querySelector(`[data-id="${CSS.escape(n.id)}"] b`);if(b)b.textContent=n.title||'Sem título'};
   ['ntitle','ntext'].forEach(i=>$('#'+i).addEventListener('input',up));$('#nmat').addEventListener('change',()=>{up();drawList()});
   $('#ndel').addEventListener('click',e=>{const b=e.target;if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Clique de novo para excluir';return}notes=notes.filter(x=>x.id!==n.id);lsSet('notes',notes);delNoteDb(n.id);nState.sel=null;drawList();drawEd()});
  };
  drawList();drawEd();
  list.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b)return;nState.sel=b.dataset.id;drawList();drawEd()});
  $('#nnew').addEventListener('click',()=>{const n={id:'n'+now(),title:'Nova anotação',mat:nState.m&&nState.m!=='geral'?nState.m:'',topic:'',text:'',t:now()};notes.unshift(n);saveNotes(n);nState.sel=n.id;drawList();drawEd();$('#ntitle').select()});
  $('#nq').addEventListener('input',e=>{nState.q=e.target.value;drawList()});
  $('#nm').addEventListener('change',e=>{nState.m=e.target.value;drawList()});
 }];

/* ---------- Redação ---------- */
PAGES.redacao=()=>[`<div class="band"><div class="wrap">
 <h1>Redação: mínimo de 50 de 100</h1><p>${R.regras}</p>
 <div class="g2" style="margin-top:12px"><div class="card"><h3>Estrutura de 4 parágrafos</h3><div class="steps">${R.estrutura.map(([a,b])=>`<div class="step"><div class="n"></div><div><b>${a}</b><br>${b}</div></div>`).join('')}</div></div>
 <div class="card"><h3>Temas</h3><p><b>Cobrados em 2025:</b></p><ul>${R.temas2025.map(t=>`<li>${t}</li>`).join('')}</ul><p><b>Prováveis em 2027:</b></p><ul>${R.provaveis.map(t=>`<li>${t}</li>`).join('')}</ul></div></div></div></div>
 <div class="band soft"><div class="wrap"><h2>Treino cronometrado</h2>
 <p class="note">Escolha um tema, escreva em até 40 minutos e salve nas suas anotações. O contador estima as linhas da folha (cerca de 75 caracteres por linha).</p>
 <div class="g3"><label class="f">Tema<select id="rtema">${R.temas2025.concat(R.provaveis).map(t=>`<option>${t}</option>`).join('')}</select></label></div>
 <div class="row-btns" style="align-items:center"><button class="btn red" id="rgo">Iniciar 40 min</button><span class="timer" id="rtm"></span><span class="note" id="rlin">0 linhas</span></div>
 <textarea id="rtxt" style="min-height:360px;margin-top:10px" placeholder="Escreva sua redação aqui."></textarea>
 <div class="row-btns"><button class="btn" id="rsave">Salvar nas anotações</button><button class="btn ghost" id="rai">Pedir correção à IA</button></div><div id="rout"></div></div></div>
 <div class="band"><div class="wrap g2"><div class="card"><h3>Repertório coringa</h3><ul>${R.repertorio.map(t=>`<li>${t}</li>`).join('')}</ul></div><div class="card"><h3>Bizus de nota</h3><ul>${R.bizus.map(t=>`<li>${t}</li>`).join('')}</ul></div></div></div>`,()=>{
  const ta=$('#rtxt'),dr=lsGet('redacao','');ta.value=dr;
  const lines=()=>{const n=ta.value.split('\n').reduce((s,l)=>s+Math.max(1,Math.ceil(l.length/75)),0);$('#rlin').textContent=(ta.value.trim()?n:0)+' linhas (20 a 30)'};lines();
  ta.addEventListener('input',()=>{lsSet('redacao',ta.value);lines()});
  let t0=0,iv=null;$('#rgo').addEventListener('click',()=>{t0=now();clearInterval(iv);iv=setInterval(()=>{const left=2400-Math.floor((now()-t0)/1000);const el=$('#rtm');if(!el){clearInterval(iv);return}el.textContent=left>0?'⏱ '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'Tempo esgotado';if(left<=0)clearInterval(iv)},1000)});
  cleanup=()=>clearInterval(iv);
  $('#rsave').addEventListener('click',e=>{if(!ta.value.trim())return;const n={id:'n'+now(),title:'Redação: '+$('#rtema').value,mat:'port',topic:'',text:ta.value,t:now()};notes.unshift(n);saveNotes(n);e.target.textContent='Salva em Minhas anotações'});
  $('#rai').addEventListener('click',async e=>{const out=$('#rout');if(ta.value.trim().length<200){out.innerHTML='<div class="warn">Escreva pelo menos alguns parágrafos antes de pedir a correção.</div>';return}const smp=await getSampler();if(!smp){out.innerHTML='<div class="warn">A correção com IA não está disponível nesta visualização. Abra pelo claude.ai.</div>';return}
   e.target.disabled=true;out.innerHTML='<div class="ai">Corrigindo…</div>';const box=out.firstChild;
   try{await smp(`Você é corretor de redação de concursos militares (banca UNEB, CFO PMBA). A redação é dissertativa, de 20 a 30 linhas, nota de 0 a 100 (mínimo 50). Tema: "${$('#rtema').value}". Corrija em português do Brasil, sem markdown, com: 1) nota estimada de 0 a 100; 2) pontos fortes; 3) problemas de estrutura, argumentação e gramática, citando trechos; 4) três ações concretas para melhorar. Seja direto e didático.\n\nRedação:\n${ta.value.slice(0,6000)}`,{modelTier:'default',onText:({text})=>{box.textContent=text}})}catch(err){box.textContent='Não foi possível corrigir agora. Tente de novo em instantes.'}
   e.target.disabled=false});
 }];

PAGES.taf=()=>[`<div class="band"><div class="wrap"><h1>TAF: o novo teste de 6 provas</h1>
 <div class="warn">${T.aviso}</div>
 <div class="scroll"><table class="stack"><thead><tr><th>Prova</th><th>Homens</th><th>Mulheres</th><th>Dia</th></tr></thead><tbody>${T.provas.map(p=>`<tr><td><b>${p[0]}</b></td><td>${p[1]}</td><td>${p[2]}</td><td>${p[3]}</td></tr>`).join('')}</tbody></table></div>
 <div class="g2" style="margin-top:16px"><div class="card"><h3>Regras importantes</h3><ul>${T.regras.map(t=>`<li>${t}</li>`).join('')}</ul></div>
 <div class="card"><h3>Treino de 12 semanas</h3><div class="steps">${T.treino.map(([a,b])=>`<div class="step"><div class="n"></div><div><b>${a}</b><br>${b}</div></div>`).join('')}</div><div class="bizu"><b>Bizu</b>Se você não nada bem, matricule-se na natação já. Natação não se resolve em 4 semanas.</div></div></div></div></div>`];

PAGES.fontes=()=>{const src=[['Gran Cursos: PM BA Oficial, 200 vagas','https://blog.grancursosonline.com.br/concurso-pm-ba-oficial/'],['Gran Cursos: PM BA, 2.700 vagas autorizadas','https://blog.grancursosonline.com.br/concurso-pm-ba/'],['Direção Concursos: edital até fev/2027','https://www.direcaoconcursos.com.br/noticias/concurso-pm-ba-edital-ate-fevereiro-2027'],['Estratégia: edital PM BA Oficial 2024','https://www.estrategiaconcursos.com.br/blog/concurso-pm-ba-edital-publicado-oficial-2024/'],['Edital CFOPM/BM 2024 (UNEB)','https://www.cfopmbm2024.uneb.br/documentos/Edital_CFOPM-BM-2025-DOE.pdf'],['Rumo Concursos: prova de oficial da PMBA','https://rumoconcursos.com.br/blog/concurso-cfo-pmba/'],['QConcursos: prova UNEB 2025','https://www.qconcursos.com/questoes-militares/provas/uneb-2025-pm-ba-oficial-da-policia-militar'],['Rumo Concursos: salário PMBA por patente','https://rumoconcursos.com.br/blog/salario-pmba-por-patente/'],['Correio: novo TAF da PMBA','https://www.correio24horas.com.br/bahia/pm-da-bahia-aumenta-exigencias-do-teste-fisico-e-inclui-novas-provas-no-taf-veja-mudancas-1226'],['Mais Oeste: índices do novo TAF','https://maisoeste.com.br/policia-militar-da-bahia-define-novas-regras-para-concursos-e-estabelece-seis-provas-no-taf'],['Lei 14.751/2023 (Planalto)','https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14751.htm'],['Senado: nova lei orgânica das PMs','https://www12.senado.leg.br/noticias/infomaterias/2023/12/entenda-a-nova-lei-organica-das-pms-e-dos-bombeiros-militares'],['Migalhas: Lei 14.688/2023 e o CPM','https://www.migalhas.com.br/depeso/395684/a-lei-14-688-23-e-a-compatibilizacao-do-cp-militar-com-o-cp-comum'],['Lei 7.990/2001, Estatuto da PMBA (SAEB)','https://www.ba.gov.br/administracao/sites/site-saeb/files/migracao_2024/uploads/lei_est_7_990_27-12-01_dispoe-sobreestatutodos.pdf']];
 return [`<div class="band"><div class="wrap"><h1>Fontes e transparência</h1><p>Conteúdo montado com notícias e cursinhos de dezembro de 2026. O PDF do edital da UNEB não pôde ser aberto diretamente, então o conteúdo programático segue os trechos encontrados do edital de 2024. <b>Quando o novo edital sair, confira cada tópico.</b> As questões do banco ("Inédita · estilo UNEB") e as geradas ("Gerada com base no tópico") não reproduzem provas. Questões reais só aparecem com a etiqueta verde "Questão real", com banca, ano e número.</p>
 <p>Seus dados (progresso, respostas e anotações) ficam na sua conta, num espaço privado, e também neste navegador.</p>
 <ul>${src.map(([n,u])=>`<li style="margin:6px 0"><a href="${u}">${n}</a></li>`).join('')}</ul></div></div>`]};

route();
}
