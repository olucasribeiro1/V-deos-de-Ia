import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CAPTION_FONT} from '../lib/fonts';
import {LINES, displayWords, f} from './timeline';

/** Keywords in yellow (compared uppercase, no punctuation). Codes (R-1, A-28…) always yellow. */
const KEY = new Set(
  'DAVI JUCA LEI IMPUTÁVEL DEZOITO LER ESCREVER IDENTIDADE EXAMES PSICOLÓGICA LEGISLAÇÃO DETRAN CATEGORIAS A B TRICICLO CARRO MOTO PERMISSÃO DEFINITIVA GRAVE GRAVÍSSIMA REINCIDENTE MÉDIA LUCAS LEVE TRÊS QUATRO CINCO SETE VINTE TRINTA QUARENTA AGENTE SEMÁFORO PLACAS REGULAMENTAÇÃO VERMELHA ORDEM PROIBIÇÃO INFRAÇÃO TOTALMENTE PREFERÊNCIA ESTACIONAR EMBARQUE DESCER VELOCIDADE ULTRAPASSAR DUPLO MOTOCICLETAS ADVERTÊNCIA AMARELA REDUZIR SALIÊNCIA LOMBADA DEPRESSÃO ANTES RETA ESCORREGADIA CASCALHO ÓLEO SUAVIDADE INCLINADO DISTÂNCIA CURVA ESTREITAMENTO ROTATÓRIA DIREITA PEDESTRE PRIORIDADE OITENTA SESSENTA LOCAL CEM CELULAR SEGURANDO ÁLCOOL CRIME CINTO CRIANÇA CAPACETE VISEIRA FAROL DEFENSIVA SEGUNDOS SINALIZE SAMU BOMBEIROS CAPACETE SIMULADO RESUMO'.split(' '),
);
const norm = (w: string) => w.replace(/[.,?!:;]/g, '').toUpperCase();
const isKey = (w: string) => KEY.has(norm(w)) || /^[RA]-\d/.test(norm(w)) || /^\d/.test(w);

type Cue = {words: string[]; from: number; to: number};
const buildCues = (): Cue[] => {
  const chunks: {words: string[]; start: number; end: number}[] = [];
  for (const l of LINES) {
    const ws = displayWords(l.words);
    let cur: typeof ws = [];
    const flush = () => {
      if (!cur.length) return;
      chunks.push({words: cur.map((w) => w.w), start: cur[0].start, end: cur[cur.length - 1].end});
      cur = [];
    };
    for (const w of ws) {
      cur.push(w);
      const len = cur.map((x) => x.w).join(' ').length;
      if (/[.,?!:]$/.test(w.w) || cur.length >= 5 || len >= 28) flush();
    }
    flush();
  }
  return chunks.map((c, i) => {
    const next = chunks[i + 1];
    const to = next ? Math.min(f(next.start), f(c.end + 0.5)) : f(c.end + 0.8);
    return {words: c.words, from: f(c.start), to: Math.max(to, f(c.start) + 5)};
  });
};

const Cap: React.FC<Cue> = ({words, from, to}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < from || frame >= to) return null;
  const s = spring({frame: frame - from, fps, config: {damping: 12, stiffness: 260, mass: 0.5}});
  const scale = interpolate(s, [0, 1], [0.6, 1]);
  const op = interpolate(frame - from, [0, 3], [0, 1], {extrapolateRight: 'clamp'}) * interpolate(frame, [to - 3, to], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 120, right: 120, top: 935, transform: `translateY(-50%) scale(${scale})`, textAlign: 'center', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 68, lineHeight: 1.05, textTransform: 'uppercase', opacity: op, textShadow: '0 0 3px rgba(0,0,0,0.9), 0 4px 0 rgba(0,0,0,0.6), 0 8px 20px rgba(0,0,0,0.55)', WebkitTextStroke: '2px rgba(10,8,12,0.6)', paintOrder: 'stroke fill'}}>
      {words.map((w, i) => (
        <span key={i} style={{color: isKey(w) ? '#ffd23a' : '#ffffff'}}>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </div>
  );
};

const CUES = buildCues();
export const CarteiraCaptions: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {CUES.map((c, i) => (
      <Cap key={i} {...c} />
    ))}
  </AbsoluteFill>
);
