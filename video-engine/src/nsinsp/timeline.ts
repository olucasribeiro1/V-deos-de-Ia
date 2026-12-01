import timing from './timing.json';
import mouth from './mouth.json';
import {FPS} from '../lib/constants';

export type Word = {w: string; start: number; end: number};
export type Line = {id: string; text: string; start: number; end: number; words: Word[]};
export const LINES = timing.lines as Line[];
export const line = (id: string) => LINES.find((l) => l.id === id)!;
export const wordAt = (id: string, n: number) => line(id).words[n].start;
export const f = (s: number) => Math.round(s * FPS);
/** Narration ends ~107.4 s; then the round seal end card. */
export const END_AT = 107.0;
export const EP_DURATION = f(END_AT + 3.6);
/** Lip-sync: mouth openness 0..1 per absolute frame. */
export const mouthAt = (absFrame: number) => (mouth as number[])[Math.max(0, Math.min((mouth as number[]).length - 1, absFrame))] ?? 0;
