import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {PlacedDavi} from '../characters/Davi';
import type {Expression, Lighting, Pose} from '../characters/types';
import {clamp, easeOut, kf, lerp} from '../lib/anim';
import {HUD_FONT, CAPTION_FONT} from '../lib/fonts';
import {f, mouthAt, wordAt} from './timeline';

export {Rig, useShot} from '../ep02/partC/kit';
export {Stamp, Chip, HudTag, Steam, Stars} from '../ep02qi/partA/kit';
export {BigChip} from '../ep05/partA/kit';
export {SoundWord, Paper, Label} from '../ep03/partB/kit';
export {CutFlash, SpeedLines} from '../ep01/partA/kit';
export {Finish} from '../scenes/common';
export {Shockwave} from '../fx/Shockwave';
export {Particles} from '../fx/Particles';
export {walkP, run} from '../ep02qi/partB/kit';
export {Big, Panel} from '../ep06/kit';
export {Svg, Glow} from '../ep07/art';
export {Tint} from '../ep07/kit';
export {clamp, easeOut, kf, lerp};

export type ShotP = {from: number; dur: number};
export const ev = (p: ShotP, id: string, n: number) => f(wordAt(id, n)) - p.from;
export const appear = (fr: number, at: number, len = 8) => kf(fr, [at, at + len], [0, 1], easeOut);
export const YEL = '#ffd23a';
export const NS_BLUE = '#1f6fc4';
export const NS_DARK = '#0d2a52';

export const DAY: Lighting = {side: -1, rim: '#fff2c4', rimStrength: 0.8, shadeStrength: 0.45};
export const SUN: Lighting = {side: 1, rim: '#fff6d8', rimStrength: 0.9, shadeStrength: 0.5};

/* ================================================================== NORTESUL seal badge on Davi's chest (puppet torso units) */
export const SeloBadge: React.FC = () => (
  <g transform="translate(78,-690) rotate(-5)">
    <rect x={-9} y={-56} width={18} height={20} rx={4} fill="#9aa6b2" stroke="#5c6670" strokeWidth={3} />
    <circle r={41} fill="#000" opacity={0.18} transform="translate(2,3)" />
    <image href={staticFile('nsinsp/selo.png')} x={-40} y={-40} width={80} height={80} />
  </g>
);

type DaviProps = React.ComponentProps<typeof PlacedDavi>;
/** USE FOR EVERY DAVI: same API + the NORTESUL round seal badge. */
export const DaviNS: React.FC<DaviProps> = (props) => <PlacedDavi {...props} chestBadge={<SeloBadge />} />;

/** Davi speaking (lip-sync from the narration). `p` gives the absolute frame offset. */
export const Talker: React.FC<{p: ShotP; x: number; y: number; height: number; pose?: Pose; expr?: Expression; light?: Lighting; upperOnly?: boolean; flip?: boolean; sticker?: boolean}> = ({p, x, y, height, pose, expr, light = DAY, upperOnly, flip, sticker}) => {
  const fr = useCurrentFrame();
  const abs = fr + p.from;
  const m = mouthAt(abs);
  const mouth = m < 0.12 ? 0 : Math.min(1, m * 0.9);
  const blink = abs % 110 < 3 ? 1 : 0;
  const el = (
    <DaviNS
      x={x}
      y={y}
      height={height}
      upperOnly={upperOnly}
      flip={flip}
      light={light}
      pose={{facing: 0.05, headTilt: Math.sin(abs / 37) * 2, ...pose}}
      expr={{blink, smile: 0.35, mouthOpen: mouth, browRaise: 0.15 + mouth * 0.2, ...expr}}
    />
  );
  if (!sticker) return el;
  return <Sticker x={x} y={y} w={height * 0.45}>{el}</Sticker>;
};

/** 2D-over-real look: white sticker outline + contact shadow on the real ground. */
export const Sticker: React.FC<{x: number; y: number; w: number; children: React.ReactNode}> = ({x, y, w, children}) => (
  <>
    <div style={{position: 'absolute', left: x - w * 0.55, top: y - w * 0.09, width: w * 1.1, height: w * 0.18, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,0.45), rgba(0,0,0,0))'}} />
    <AbsoluteFill style={{filter: 'drop-shadow(0 0 5px #fff) drop-shadow(0 0 2px #fff) drop-shadow(0 10px 14px rgba(0,0,0,0.35))'}}>{children}</AbsoluteFill>
  </>
);

/* ================================================================== real footage */
/** Full-screen vertical real clip (pre-scaled to 1080×1920 @30fps). `at` = source second to start from. */
export const RealV: React.FC<{src: string; at: number; zoom?: [number, number]; ox?: number; oy?: number; rate?: number; grade?: number}> = ({src, at, zoom = [1.04, 1.12], ox = 540, oy = 960, rate = 1, grade = 1}) => {
  const fr = useCurrentFrame();
  const z = lerp(zoom[0], zoom[1], clamp(fr / 90));
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${ox}px ${oy}px`}}>
        <OffthreadVideo src={staticFile(`nsinsp/${src}`)} startFrom={Math.round(at * 30)} playbackRate={rate} muted style={{width: 1080, height: 1920, objectFit: 'cover', filter: `contrast(${1 + 0.06 * grade}) saturate(${1 + 0.12 * grade})`}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Horizontal robot footage inside a monitor frame over a blurred copy. `crop` zooms into a region (0..1 of source). */
export const RobotMonitor: React.FC<{at: number; y?: number; w?: number; zoom?: [number, number]; ox?: number; oy?: number; label?: string; k?: number; children?: React.ReactNode}> = ({at, y = 760, w = 1020, zoom = [1, 1.08], ox = 0.5, oy = 0.5, label = 'CÂMERA ROBÔ · AO VIVO', k = 1, children}) => {
  const fr = useCurrentFrame();
  const h = (w * 9) / 16;
  const z = lerp(zoom[0], zoom[1], clamp(fr / 90));
  const s = lerp(0.6, 1, easeOut(clamp(k)));
  const vid = (blur: boolean) => (
    <OffthreadVideo src={staticFile('nsinsp/robo.mp4')} startFrom={Math.round(at * 30)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: blur ? 'blur(30px) brightness(0.55)' : 'contrast(1.08) saturate(1.1)'}} />
  );
  return (
    <AbsoluteFill style={{background: '#05080d'}}>
      <AbsoluteFill style={{transform: 'scale(1.6)'}}>{vid(true)}</AbsoluteFill>
      <div style={{position: 'absolute', left: (1080 - w) / 2, top: y - h / 2, width: w, height: h, transform: `scale(${s})`, borderRadius: 26, overflow: 'hidden', border: '10px solid #151a22', boxShadow: '0 24px 60px rgba(0,0,0,0.6), 0 0 0 3px #2b3440'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: `${ox * 100}% ${oy * 100}%`}}>{vid(false)}</div>
        {children}
        <div style={{position: 'absolute', left: 16, top: 14, display: 'flex', alignItems: 'center', gap: 10, fontFamily: HUD_FONT, fontWeight: 700, fontSize: 26, color: '#fff', background: 'rgba(0,0,0,0.55)', padding: '4px 14px', borderRadius: 10}}>
          <span style={{width: 14, height: 14, borderRadius: 7, background: '#ff3a3a', opacity: fr % 30 < 18 ? 1 : 0.2}} />
          {label}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Real photo with Ken Burns. */
export const Photo: React.FC<{src: string; z?: [number, number]; ox?: number; oy?: number; x?: [number, number]; fit?: 'cover' | 'contain'}> = ({src, z = [1.05, 1.15], ox = 50, oy = 50, x = [0, 0], fit = 'cover'}) => {
  const fr = useCurrentFrame();
  const k = clamp(fr / 75);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <Img src={staticFile(`nsinsp/${src}`)} style={{width: '100%', height: '100%', objectFit: fit, transform: `translateX(${lerp(x[0], x[1], k)}px) scale(${lerp(z[0], z[1], k)})`, transformOrigin: `${ox}% ${oy}%`}} />
    </AbsoluteFill>
  );
};

/** Device frame that grows from a tablet-sized window to full screen (2D → real transition). k 0..1 */
export const GrowFrame: React.FC<{k: number; children: React.ReactNode; bg?: React.ReactNode}> = ({k, children, bg}) => {
  const e = easeOut(clamp(k));
  const w = lerp(640, 1080, e);
  const h = lerp(1000, 1920, e);
  const r = lerp(40, 0, e);
  const bez = lerp(22, 0, e);
  return (
    <AbsoluteFill>
      {bg}
      <div style={{position: 'absolute', left: (1080 - w) / 2, top: (1920 - h) / 2, width: w, height: h, borderRadius: r, overflow: 'hidden', border: `${bez}px solid #111821`, boxShadow: e < 1 ? '0 30px 80px rgba(0,0,0,0.5)' : undefined}}>
        <div style={{position: 'absolute', left: -(1080 - w) / 2 - bez, top: -(1920 - h) / 2 - bez, width: 1080, height: 1920}}>{children}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Callout: circle + leader line + label over real footage. */
export const Callout: React.FC<{x: number; y: number; r?: number; tx: number; ty: number; text: string; k: number; color?: string}> = ({x, y, r = 60, tx, ty, text, k, color = YEL}) => {
  if (k <= 0) return null;
  const e = easeOut(clamp(k));
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <circle cx={x} cy={y} r={r * lerp(1.5, 1, e)} fill="none" stroke={color} strokeWidth={8} opacity={e} />
        <line x1={x} y1={y} x2={lerp(x, tx, e)} y2={lerp(y, ty, e)} stroke={color} strokeWidth={6} opacity={e} />
      </svg>
      <div style={{position: 'absolute', left: tx, top: ty, transform: `translate(-50%,-50%) scale(${lerp(0.6, 1, e)})`, opacity: e, background: color, color: '#101418', fontFamily: HUD_FONT, fontWeight: 700, fontSize: 40, letterSpacing: 2, padding: '8px 22px', borderRadius: 16, whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}}>{text}</div>
    </>
  );
};

/** Checklist row ✓. */
export const Check: React.FC<{x: number; y: number; text: string; k: number; ok?: boolean}> = ({x, y, text, k, ok = true}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateX(${(1 - easeOut(clamp(k))) * -60}px)`, opacity: clamp(k * 2), display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(8,20,40,0.78)', border: `3px solid ${ok ? '#3be08a' : '#ff5a5a'}`, borderRadius: 18, padding: '10px 24px 10px 14px'}}>
      <span style={{width: 54, height: 54, borderRadius: 27, background: ok ? '#3be08a' : '#ff5a5a', color: '#0b1a10', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ok ? '✓' : '✗'}</span>
      <span style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 44, color: '#fff', letterSpacing: 1, whiteSpace: 'nowrap'}}>{text}</span>
    </div>
  );
