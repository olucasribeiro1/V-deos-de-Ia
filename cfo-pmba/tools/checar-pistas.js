// Mede pistas no banco de questões: tamanho da certa e posição do gabarito.
// Uso: node tools/checar-pistas.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['conteudo.js','questoes.js','questoes-reais.js','extra/_base.js','extra/port.js','extra/dir.js','extra/hum.js','extra/mat.js','extra/ing-inf.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx);
const Q=ctx.window.QUESTOES,strip=s=>s.replace(/<[^>]+>/g,''),rk=[0,0,0,0,0];let ratio=0,n=0;
Q.forEach(q=>{const L=q.a.map(a=>strip(a[0]).length);if(Math.max(...L)<15)return;n++;rk[L.filter(x=>x>L[q.c]).length]++;const o=L.filter((_,j)=>j!==q.c);ratio+=L[q.c]/(o.reduce((a,b)=>a+b,0)/4)});
console.log(`Questões de texto: ${n}. Tamanho da certa / média das erradas: ${(ratio/n).toFixed(2)}`);
console.log('Posição da certa no ranking de tamanho: '+rk.map((k,i)=>`${i+1}ª: ${k}`).join(', '));
const mx=Math.max(...rk);if(mx>n*0.4||ratio/n>1.15){console.log('ATENÇÃO: o tamanho ainda pode entregar a resposta.');process.exitCode=1}
