import {FPS} from '../lib/constants';

/**
 * Placas R × A — timeline.
 * PREVIEW MODE: no narration yet. Each block's locução is spread evenly over its time window
 * (≈3.1 words/s) so the captions and cuts already follow the script. When the narration is approved and
 * generated, replace LOC by the real word timings (timing.json) — the scenes read times only from here.
 */
export type Word = {w: string; start: number; end: number};
export type Line = {id: string; text: string; start: number; end: number; words: Word[]};

const LOC: [string, number, number, string][] = [
  ['hook', 0.3, 9.8, 'Borda vermelha ou fundo amarelo? Essa diferença derruba muita gente na prova do DETRAN. Vermelho é ordem: desrespeitou, é infração. Amarelo é alerta: tem perigo à frente, reduza e redobre a atenção.'],
  ['r1r2', 10.0, 16.9, 'Começa pela pegadinha clássica. A R-1, octogonal, manda parar totalmente. A R-2, triângulo invertido, manda dar a preferência: reduz e só para se vier alguém.'],
  ['r6', 17.0, 24.8, 'R-6a: proibido estacionar, mas pode parar pra embarque e desembarque. R-6c: proibido parar e estacionar. Nem um segundo.'],
  ['r19', 25.0, 34.8, 'R-19 é velocidade máxima permitida. R-7 proíbe ultrapassar. E a R-37 proíbe o trânsito de motocicletas, motonetas e ciclomotores: de moto, nem entra.'],
  ['a18', 35.0, 41.8, 'Agora o amarelo. A-18 avisa saliência ou lombada. A-19, depressão. Reduza antes, não em cima. De moto, passe com a moto reta.'],
  ['a28', 42.0, 49.8, 'A-28: pista escorregadia. A-29: projeção de cascalho. A aderência cai: freie com suavidade, sem frear inclinado na curva, e aumente a distância do veículo da frente.'],
  ['a12', 50.0, 59.8, 'Curva acentuada e estreitamento de pista, A-21a: reduza antes e mantenha sua faixa. A-12 avisa rotatória à frente: prepare-se pra dar a preferência a quem já está circulando.'],
  ['q1', 60.0, 67.8, 'Teste rápido! Placa octogonal, vermelha, escrito PARE: regulamentação ou advertência? Regulamentação: R-1.'],
  ['q2', 68.0, 73.8, 'Placa amarela com carro derrapando. De moto, o que fazer? Reduzir e frear com suavidade. É a A-28, pista escorregadia.'],
  ['gold', 74.0, 76.8, 'Regra de ouro: borda vermelha é ordem. Amarelo é alerta.'],
];

const spread = (id: string, a: number, b: number, text: string): Line => {
  const ws = text.split(' ');
  const weights = ws.map((w) => Math.max(2, w.replace(/[^\wÀ-ú-]/g, '').length) + (/[.?!:]$/.test(w) ? 4 : /,$/.test(w) ? 2 : 0));
  const tot = weights.reduce((x, y) => x + y, 0);
  let t = a;
  const words = ws.map((w, i) => {
    const d = ((b - a) * weights[i]) / tot;
    const o = {w, start: +t.toFixed(3), end: +(t + d * 0.85).toFixed(3)};
    t += d;
    return o;
  });
  return {id, text, start: a, end: b, words};
};
export const LINES: Line[] = LOC.map(([id, a, b, t]) => spread(id, a, b, t));
export const line = (id: string) => LINES.find((l) => l.id === id)!;
export const wordAt = (id: string, n: number) => line(id).words[n].start;
export const f = (s: number) => Math.round(s * FPS);
export const DURATION_S = 77.4;
export const EP_DURATION = f(DURATION_S);
/** Find the n-th occurrence index of a word (prefix match, case-insensitive) inside a line — keeps scenes robust to retiming. */
export const wordIdx = (id: string, prefix: string, nth = 0) => {
  const ws = line(id).words;
  let c = 0;
  for (let i = 0; i < ws.length; i++) if (ws[i].w.toLowerCase().startsWith(prefix.toLowerCase()) && c++ === nth) return i;
  throw new Error(`word ${prefix} not in ${id}`);
};
export const at = (id: string, prefix: string, nth = 0) => wordAt(id, wordIdx(id, prefix, nth));
