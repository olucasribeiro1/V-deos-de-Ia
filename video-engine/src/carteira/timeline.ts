import timing from './timing.json';
import {FPS} from '../lib/constants';

export type Word = {w: string; start: number; end: number};
export type Line = {id: string; text: string; start: number; end: number; words: Word[]};
export const LINES = timing.lines as Line[];
export const line = (id: string) => LINES.find((l) => l.id === id)!;
export const f = (s: number) => Math.round(s * FPS);
export const END_CARD = 2.2;
export const EP_DURATION = f(timing.duration + END_CARD);
export const W = 1920;
export const H = 1080;

const norm = (w: string) => w.toLowerCase().replace(/[.,?!:;]/g, '');
/** Index of the n-th word starting with `prefix` (case-insensitive, punctuation ignored). */
export const wordIdx = (id: string, prefix: string, nth = 0) => {
  const ws = line(id).words;
  let c = 0;
  const exact = prefix.startsWith('=');
  const pre = (exact ? prefix.slice(1) : prefix).toLowerCase();
  for (let i = 0; i < ws.length; i++) if ((exact ? norm(ws[i].w) === pre : norm(ws[i].w).startsWith(pre)) && c++ === nth) return i;
  throw new Error(`"${prefix}"#${nth} not in ${id}`);
};
/** Absolute second of a word (by prefix). */
export const at = (id: string, prefix: string, nth = 0) => line(id).words[wordIdx(id, prefix, nth)].start;

/** Spoken → displayed (captions show the official codes and digits). */
const MAP: [string[], string][] = [
  [['r', 'trinta', 'e', 'sete'], 'R-37'],
  [['r', 'vinte', 'e', 'oito'], 'R-28'],
  [['r', 'dezenove'], 'R-19'],
  [['r', 'seis', 'a'], 'R-6a'],
  [['erre', 'seis', 'a'], 'R-6a'],
  [['r', 'seis', 'c'], 'R-6c'],
  [['r', 'sete'], 'R-7'],
  [['r', 'um'], 'R-1'],
  [['r', 'dois'], 'R-2'],
  [['a', 'vinte', 'e', 'um', 'a'], 'A-21a'],
  [['a', 'vinte', 'e', 'oito'], 'A-28'],
  [['a', 'vinte', 'e', 'nove'], 'A-29'],
  [['a', 'dezoito'], 'A-18'],
  [['a', 'dezenove'], 'A-19'],
  [['a', 'um', 'a'], 'A-1a'],
  [['a', 'doze'], 'A-12'],
  [['cento', 'e', 'noventa', 'e', 'dois'], '192'],
  [['cento', 'e', 'noventa', 'e', 'três'], '193'],
  [['cento', 'e', 'dez'], '110'],
  [['três', 'mil', 'e', 'quinhentos', 'quilos'], '3.500 KG'],
  [['um', 'metro', 'e', 'quarenta', 'e', 'cinco'], '1,45 M'],
];
export const displayWords = (ws: Word[]): Word[] => {
  const out: Word[] = [];
  for (let i = 0; i < ws.length; ) {
    let hit = false;
    for (const [seq, rep] of MAP) {
      if (i + seq.length <= ws.length && seq.every((s, k) => norm(ws[i + k].w) === s)) {
        const last = ws[i + seq.length - 1].w;
        const punct = (last.match(/[.,?!:;]+$/) || [''])[0];
        out.push({w: rep + punct, start: ws[i].start, end: last ? ws[i + seq.length - 1].end : ws[i].end});
        i += seq.length;
        hit = true;
        break;
      }
    }
    if (!hit) out.push(ws[i++]);
  }
  return out;
};
