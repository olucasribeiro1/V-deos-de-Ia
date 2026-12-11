// Aplica tools/revisao-alternativas.js em questoes.js e reescreve o arquivo no mesmo formato.
const fs=require('fs'),path=require('path'),vm=require('vm');
const F=path.join(__dirname,'..','questoes.js');const src=fs.readFileSync(F,'utf8');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(src,ctx);const Q=ctx.window.QUESTOES;
const R=require('./revisao-alternativas.js');
for(const [k,alts] of Object.entries(R)){const q=Q[+k];const [ok,...wrong]=alts;const a=[];let w=0;
 for(let j=0;j<5;j++)a.push(j===q.c?ok:wrong[w++]);q.a=a;}
const S=JSON.stringify;const head=src.slice(0,src.indexOf('window.QUESTOES'));
let out=head+'window.QUESTOES = [\n';let lastM='';
const NAMES={port:'PORTUGUÊS',dir:'DIREITO',hum:'CIÊNCIAS HUMANAS',mat:'MATEMÁTICA',ing:'INGLÊS',inf:'INFORMÁTICA'};
Q.forEach((q,i)=>{if(q.m!==lastM){out+=`// ===================== ${NAMES[q.m]} =====================\n`;lastM=q.m}
 out+=`{m:${S(q.m)},t:${q.t},e:${S(q.e)},a:[\n${q.a.map(a=>' ['+S(a[0])+','+S(a[1])+']').join(',\n')}],c:${q.c}${q.p?',p:'+S(q.p):''}}${i<Q.length-1?',':''}\n`});
fs.writeFileSync(F,out+'];\n');console.log('ok',Object.keys(R).length,'questões revisadas');
