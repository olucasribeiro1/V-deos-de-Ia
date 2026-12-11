import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, easeOut, kf, lerp, shake} from '../lib/anim';
import {CAPTION_FONT, HUD_FONT} from '../lib/fonts';
import {f, at, line, wordIdx} from './timeline';
import type {Lighting} from '../characters/types';

export {Stamp, Chip, HudTag, Stars} from '../ep02qi/partA/kit';
export {BigChip} from '../ep05/partA/kit';
export {SoundWord, Confetti} from '../ep03/partB/kit';
export {Finish} from '../scenes/common';
export {Shockwave} from '../fx/Shockwave';
export {clamp, easeOut, kf, lerp};
export {at, line, wordIdx};

export type ShotP = {from: number; dur: number};
/** Shot-local frame of an absolute second. */
export const lf = (p: ShotP, s: number) => f(s) - p.from;
/** Shot-local frame of a word (by prefix). */
export const ev = (p: ShotP, id: string, prefix: string, nth = 0) => lf(p, at(id, prefix, nth));
export const appear = (fr: number, a: number, len = 8) => kf(fr, [a, a + len], [0, 1], easeOut);
export const pop = (fr: number, a: number) => (fr < a ? 0 : fr < a + 6 ? lerp(0.3, 1.12, easeOut((fr - a) / 6)) : lerp(1.12, 1, clamp((fr - a - 6) / 6)));
export const YEL = '#ffd23a';
export const RED = '#C8102E';
export const GREEN = '#3BE08A';
export const NAVY = '#0e1a2b';

export const DAY: Lighting = {side: -1, rim: '#fff2c4', rimStrength: 0.8, shadeStrength: 0.45};
export const ROOM: Lighting = {side: 1, rim: '#ffe6b0', rimStrength: 0.8, shadeStrength: 0.5};

export const useShot = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  return {frame, fps, dur: durationInFrames, t: frame / fps, p: clamp(frame / Math.max(1, durationInFrames - 1))};
};

/** 16:9 SVG layer. */
export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    {children}
  </svg>
);

/** Landscape camera rig: continuous push + drift + impacts. */
export const Rig: React.FC<{children: React.ReactNode; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; ox?: number; oy?: number; impacts?: {at: number; amp: number; dur?: number; zoom?: number}[]; ease?: (t: number) => number}> = ({children, s0 = 1, s1 = 1.06, x0 = 0, x1 = 0, y0 = 0, y1 = 0, ox = 960, oy = 540, impacts = [], ease}) => {
  const {frame, p} = useShot();
  const e = ease ? ease(p) : 1 - Math.pow(1 - p, 1.6);
  let s = s0 + (s1 - s0) * e;
  let x = x0 + (x1 - x0) * e;
  let y = y0 + (y1 - y0) * e;
  for (const [i, im] of impacts.entries()) {
    const sh = shake(frame, im.at, im.dur ?? 12, im.amp, i + 3);
    x += sh.x;
    y += sh.y;
    if (im.zoom) s *= 1 + kf(frame, [im.at, im.at + 2, im.at + 10], [0, im.zoom, im.zoom * 0.4]);
  }
  s *= 1 + Math.min(0.2, Math.max(0, Math.abs(x) - (s - 1) * 960) / 960) + Math.min(0.2, Math.max(0, Math.abs(y) - (s - 1) * 540) / 540);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Comic speech balloon (HTML). Tail points to (tx,ty). */
export const Bubble: React.FC<{x: number; y: number; w?: number; text: string; k: number; tail?: 'left' | 'right' | 'down'; size?: number; think?: boolean}> = ({x, y, w = 560, text, k, tail = 'down', size = 38, think}) => {
  if (k <= 0) return null;
  const e = easeOut(clamp(k));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translate(-50%,-100%) scale(${lerp(0.5, 1, e)})`, transformOrigin: tail === 'left' ? '0% 100%' : tail === 'right' ? '100% 100%' : '50% 100%', opacity: clamp(k * 2)}}>
      <div style={{background: '#fff', border: '5px solid #141414', borderRadius: think ? 60 : 30, padding: '16px 24px', fontFamily: HUD_FONT, fontWeight: 700, fontSize: size, color: '#141414', lineHeight: 1.15, textAlign: 'center', boxShadow: '0 10px 24px rgba(0,0,0,0.3)'}}>{text}</div>
      {!think && (
        <svg width={60} height={40} style={{position: 'absolute', left: tail === 'left' ? 30 : tail === 'right' ? w - 90 : w / 2 - 30, top: '100%', marginTop: -6, overflow: 'visible'}}>
          <path d={tail === 'right' ? 'M 10,0 L 50,0 L 58,36 Z' : tail === 'left' ? 'M 10,0 L 50,0 L 2,36 Z' : 'M 10,0 L 50,0 L 30,38 Z'} fill="#fff" stroke="#141414" strokeWidth={5} />
          <rect x={12} y={-4} width={36} height={8} fill="#fff" />
        </svg>
      )}
    </div>
  );
};

/** Section title card strip (top-left). */
export const SectionTag: React.FC<{n: number; title: string; k: number}> = ({n, title, k}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: 40, top: 36, display: 'flex', alignItems: 'center', gap: 12, opacity: clamp(k * 2), transform: `translateX(${(1 - easeOut(clamp(k))) * -60}px)`}}>
      <span style={{background: YEL, color: '#141414', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 34, padding: '2px 16px', borderRadius: 10}}>FASE {n}</span>
      <span style={{background: 'rgba(14,26,43,0.85)', color: '#fff', fontFamily: HUD_FONT, fontWeight: 700, fontSize: 30, padding: '6px 18px', borderRadius: 10, letterSpacing: 1}}>{title}</span>
    </div>
  );

/** "ISSO CAI NA PROVA" golden seal. k = frames since. */
export const CaiNaProva: React.FC<{x: number; y: number; k: number; rot?: number}> = ({x, y, k, rot = -8}) => {
  if (k < 0) return null;
  const s = k < 5 ? lerp(2.2, 1, easeOut(k / 5)) : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: clamp(k / 3), width: 230, height: 230, borderRadius: 115, background: 'radial-gradient(circle at 35% 30%, #ffe680, #d9a400 70%)', border: '8px dashed #8a6400', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 40, lineHeight: 1.0, color: '#5a3a00', boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}}>
      ISSO CAI
      <br />
      NA PROVA
    </div>
  );
};

/** "ALERTA DE PEGADINHA" siren banner. k = frames since. */
export const Pegadinha: React.FC<{k: number; len?: number}> = ({k, len = 60}) => {
  if (k < 0 || k > len) return null;
  const blink = Math.floor(k / 4) % 2 === 0;
  const s = k < 5 ? lerp(0.4, 1, easeOut(k / 5)) : 1;
  return (
    <div style={{position: 'absolute', left: 960, top: 140, transform: `translate(-50%,-50%) scale(${s})`, display: 'flex', alignItems: 'center', gap: 16, background: blink ? '#ff2a2a' : '#141414', color: '#fff', padding: '10px 28px', borderRadius: 18, fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 52, letterSpacing: 2, boxShadow: blink ? '0 0 40px #ff2a2a' : 'none', whiteSpace: 'nowrap'}}>
      🚨 ALERTA DE PEGADINHA 🚨
    </div>
  );
};

/** Big title text. */
export const Title: React.FC<{x: number; y: number; text: string; k: number; size?: number; color?: string; bg?: string}> = ({x, y, text, k, size = 70, color = '#fff', bg}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${lerp(0.6, 1, easeOut(clamp(k)))})`, opacity: clamp(k * 2), fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: size, color, background: bg, padding: bg ? '6px 26px' : undefined, borderRadius: 16, whiteSpace: 'nowrap', textShadow: bg ? undefined : '0 4px 0 rgba(0,0,0,0.45), 0 0 4px rgba(0,0,0,0.8)'}}>{text}</div>
  );

/** Row with ✓/✗ (HTML). */
export const Row: React.FC<{x: number; y: number; label: string; ok?: boolean; k: number; size?: number}> = ({x, y, label, ok = true, k, size = 44}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 16, opacity: clamp(k * 2), transform: `translateX(${(1 - easeOut(clamp(k))) * -40}px)`, background: 'rgba(14,26,43,0.88)', padding: '8px 24px 8px 10px', borderRadius: 16, whiteSpace: 'nowrap'}}>
      <span style={{width: size * 1.25, height: size * 1.25, borderRadius: size, background: ok ? GREEN : '#FF5A5A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: size * 0.9, color: '#0b1a10'}}>{ok ? '✓' : '✗'}</span>
      <span style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: size, color: '#fff'}}>{label}</span>
    </div>
  );

