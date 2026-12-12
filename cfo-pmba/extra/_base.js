/* Acrescenta tópicos novos (resumo + aprofundamento + questões) às matérias.
   As alternativas de cada questão são embaralhadas aqui, de forma fixa, para o gabarito não ficar sempre na mesma letra. */
window.addTopico = function (mid, tp, qs) {
  const M = window.MATERIAS.find(m => m.id === mid);
  const A = (window.APOSTILA = window.APOSTILA || {})[mid] = (window.APOSTILA[mid] || []);
  const n = M.topicos.length;
  M.topicos.push({ t: tp.t, txt: tp.txt, bizu: tp.bizu, pega: tp.pega });
  A[n] = tp.ap;
  let seed = (n + 7) * 7919 + mid.charCodeAt(0) * 131;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  (qs || []).forEach(q => {
    const idx = q.a.map((_, j) => j);
    for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
    window.QUESTOES.push({ m: mid, t: n, e: q.e, a: idx.map(j => q.a[j]), c: idx.indexOf(q.c || 0), p: q.p });
  });
};
