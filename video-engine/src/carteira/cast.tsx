import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import type {Outfit, Pose, Tone} from '../characters/types';
import {PuppetProps} from '../characters/Puppet';
import {PlacedWide} from '../ep03/characters';
import {DAVI_OUTFIT} from '../characters/Davi';
import {CAPTION_FONT, HUD_FONT} from '../lib/fonts';
import {Sign} from '../placas/signs';
import {Svg} from './kit';

const T = (base: string, shade: string, light: string): Tone => ({base, shade, light});
const headG = (pose: Pose = {}) => `translate(0,${pose.bob ?? 0}) rotate(${pose.lean ?? 0} 0 -480) rotate(${pose.headTilt ?? 0} 0 -772) translate(0,-884)`;

/* ================================================================== outfits */
export const JUCA: Outfit = {
  skin: T('#d9a27a', '#a8714e', '#f0c29c'),
  torso: 'hoodie',
  top: T('#1f5fbf', '#123f86', '#3d82e0'),
  legs: T('#b8a57a', '#8a7a52', '#d6c49a'),
  shoes: 'dress',
  shoeColor: T('#4a2e1a', '#2a180c', '#6a4a30'),
  gloves: false,
  head: {hair: 'buzz', hairColor: '#9a9aa2', browWidth: 18},
  armW: 74,
  legW: 74,
};
export const LUCAS: Outfit = {...DAVI_OUTFIT, skin: T('#f1c9a5', '#c99a76', '#ffe2c8'), top: T('#3a9a5a', '#246a3a', '#5ac07a'), head: {hair: 'messy', hairColor: '#6a3a1a'}};
export const ANA: Outfit = {skin: T('#8a5536', '#603823', '#a87252'), torso: 'hoodie', top: T('#e0447a', '#a82a58', '#ff7aa0'), legs: T('#2a3a6a', '#16224a', '#4a5a9a'), shoes: 'sneaker', shoeColor: T('#f2f2f2', '#c8c8c8', '#fff'), gloves: false, head: {hair: 'curlyBun', hairColor: '#1a1008', lashes: true, browWidth: 12}, armW: 56, legW: 60};
export const AGENTE: Outfit = {skin: T('#a86a43', '#7a4529', '#c98b5f'), torso: 'suit', top: T('#2a3a5a', '#16223a', '#4a5a80'), legs: T('#2a3a5a', '#16223a', '#4a5a80'), shoes: 'dress', shoeColor: T('#111', '#000', '#444'), gloves: true, head: {hair: 'buzz', hairColor: '#1a1008'}, armW: 78, legW: 76};
export const VOVO: Outfit = {skin: T('#f1c9a5', '#c99a76', '#ffe2c8'), torso: 'dress', top: T('#8a5ab8', '#5a3a86', '#b08ae0'), legs: T('#f1c9a5', '#c99a76', '#ffe2c8'), shoes: 'dress', shoeColor: T('#4a2e1a', '#2a180c', '#6a4a30'), gloves: false, head: {hair: 'curlyBun', hairColor: '#e8e8ee', lashes: true, browWidth: 10}, armW: 50, legW: 52};
export const DOC: Outfit = {skin: T('#c98d62', '#97613e', '#e6ad84'), torso: 'suit', top: T('#f4f6f8', '#c8ccd4', '#ffffff'), legs: T('#3a4a6a', '#22304a', '#5a6a8a'), shoes: 'dress', shoeColor: T('#111', '#000', '#444'), gloves: false, head: {hair: 'quiff', hairColor: '#2a1a10', browWidth: 14}};

type Place = {x: number; y: number; height: number; flip?: boolean; wide?: number; children?: React.ReactNode};
type Base = Omit<PuppetProps, 'outfit'> & Place;

/** Seu Juca: grey buzz, big grey moustache, blue polo, clipboard optional, glasses. */
export const Juca: React.FC<Base & {clipboard?: boolean; sigh?: number}> = ({pose, clipboard, sigh = 0, children, ...p}) => (
  <PlacedWide outfit={JUCA} pose={pose} {...p}>
    <g transform={headG(pose)}>
      <path d="M -62,46 Q -34,24 0,40 Q 34,24 62,46 Q 40,62 0,52 Q -40,62 -62,46 Z" fill="#c8c8d0" stroke="#8a8a96" strokeWidth={4} />
      <g fill="none" stroke="#2a2a30" strokeWidth={6}>
        <circle cx={-42} cy={-4} r={26} />
        <circle cx={42} cy={-4} r={26} />
        <line x1={-16} y1={-4} x2={16} y2={-4} />
      </g>
      {sigh > 0 && (
        <g opacity={sigh} transform={`translate(${90 + sigh * 30},${-150 - sigh * 60})`}>
          <ellipse rx={50} ry={34} fill="#fff" stroke="#9aa" strokeWidth={4} />
          <ellipse cx={-50} cy={34} rx={14} ry={10} fill="#fff" stroke="#9aa" strokeWidth={3} />
          <text y={12} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={40} fill="#556">…</text>
        </g>
      )}
    </g>
    {clipboard && (
      <g transform="translate(-170,-560) rotate(-8)">
        <rect x={-70} y={-100} width={140} height={190} rx={10} fill="#a8743a" />
        <rect x={-58} y={-82} width={116} height={160} fill="#fff" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-46} y={-62 + i * 34} width={92} height={8} fill="#9aa3ad" />)}
        <rect x={-24} y={-112} width={48} height={24} rx={6} fill="#8a8f98" />
      </g>
    )}
    {children}
  </PlacedWide>
);

export const DaviC: React.FC<Base & {glasses?: boolean; pad?: boolean; helmet?: boolean}> = ({pose, glasses, pad, helmet, children, ...p}) => (
  <PlacedWide outfit={DAVI_OUTFIT} pose={pose} {...p}>
    {glasses && (
      <g transform={headG(pose)}>
        <rect x={-80} y={-26} width={68} height={40} rx={12} fill="#141414" />
        <rect x={12} y={-26} width={68} height={40} rx={12} fill="#141414" />
        <rect x={-14} y={-14} width={28} height={8} fill="#141414" />
      </g>
    )}
    {helmet && (
      <g transform={headG(pose)}>
        <path d="M -140,10 Q -140,-150 0,-152 Q 140,-150 140,10 L 140,40 L -140,40 Z" fill="#1f6fc4" stroke="#123a86" strokeWidth={6} />
        <rect x={-110} y={-30} width={220} height={70} rx={20} fill="#9fd3ff" opacity={0.55} stroke="#123a86" strokeWidth={4} />
      </g>
    )}
    {pad && (
      <g transform="translate(150,-560)">
        <rect x={-70} y={-40} width={140} height={80} rx={36} fill="#2a2a30" />
        <circle cx={-34} cy={-4} r={14} fill="#55555e" />
        <circle cx={34} cy={-12} r={8} fill="#e8443a" />
        <circle cx={48} cy={2} r={8} fill="#3be08a" />
      </g>
    )}
    {children}
  </PlacedWide>
);

export const Person: React.FC<Base & {outfit: Outfit; cap?: boolean; whistle?: boolean}> = ({outfit, pose, cap, whistle, children, ...p}) => (
  <PlacedWide outfit={outfit} pose={pose} {...p}>
    {cap && (
      <g transform={headG(pose)}>
        <path d="M -120,-50 Q -110,-140 0,-142 Q 110,-140 120,-50 Z" fill="#2a3a5a" />
        <rect x={-130} y={-60} width={260} height={24} rx={8} fill="#141c2e" />
        <circle cy={-100} r={18} fill="#ffd23a" />
      </g>
    )}
    {whistle && (
      <g transform={headG(pose)}>
        <rect x={10} y={56} width={70} height={22} rx={10} fill="#c8ccd4" stroke="#5a5e66" strokeWidth={4} />
      </g>
    )}
    {children}
  </PlacedWide>
);

/* ================================================================== sets (1920×1080) */
/** Autoescola classroom: wall, sign posters, whiteboard. floor at `floor`. */
export const Autoescola: React.FC<{px?: number; floor?: number; board?: React.ReactNode}> = ({px = 0, floor = 900, board}) => (
  <AbsoluteFill style={{background: '#f1e7d2', overflow: 'hidden'}}>
    <Svg>
      <g transform={`translate(${px},0)`}>
        <rect x={-400} y={0} width={2800} height={120} fill="#e2d4b6" />
        <rect x={520} y={150} width={880} height={480} rx={12} fill="#fbfbf8" stroke="#8a8f98" strokeWidth={16} />
        <rect x={520} y={630} width={880} height={18} fill="#8a8f98" />
        {board}
        {(['R-1', 'R-19', 'A-18', 'A-12'] as const).map((c, i) => (
          <g key={c}>
            <rect x={-60 + (i % 2) * 220 + (i > 1 ? 1500 : 0)} y={200 + Math.floor((i % 2) * 0) * 0} width={180} height={240} rx={8} fill="#fff" stroke="#c8b898" strokeWidth={6} />
            <Sign code={c} x={30 + (i % 2) * 220 + (i > 1 ? 1500 : 0)} y={300} s={130} />
          </g>
        ))}
        <text x={960} y={92} textAnchor="middle" fontFamily={CAPTION_FONT} fontWeight={700} fontSize={56} fill="#1f5fbf">AUTOESCOLA DO SEU JUCA</text>
      </g>
      <rect x={0} y={floor} width={1920} height={1080 - floor} fill="#b48a5a" />
      {Array.from({length: 10}).map((_, i) => <rect key={i} x={i * 200} y={floor} width={4} height={1080 - floor} fill="#9a7448" />)}
    </Svg>
  </AbsoluteFill>
);

/** Dark "lousa" board for infographics. */
export const Lousa: React.FC<{title?: string; children?: React.ReactNode; color?: string}> = ({title, children, color = '#163a2e'}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 70% at 50% 45%, ${color}, #0b1a14 80%)`}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.035) 2px, transparent 2px)', backgroundSize: '80px 80px'}} />
    {title && <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 64, color: '#fff', letterSpacing: 2}}>{title}</div>}
    {children}
  </AbsoluteFill>
);

/** Street seen from the side (for side-view car/moto scenes). ground at gy. */
export const StreetSide: React.FC<{gy?: number; t: number; px?: number; night?: boolean; rain?: number}> = ({gy = 740, t, px = 0, night, rain = 0}) => (
  <AbsoluteFill style={{background: night ? 'linear-gradient(#0e1530, #2a2350 70%)' : rain > 0 ? 'linear-gradient(#5a6a80, #8a9ab0 60%)' : 'linear-gradient(#8fcff5, #d9efff 65%)'}}>
    <Svg>
      <g transform={`translate(${(px * 0.4) % 2400},0)`}>
        {Array.from({length: 16}).map((_, i) => {
          const h = 220 + random(`bs${i}`) * 300;
          const x = -2400 + i * 300;
          return (
            <g key={i}>
              {[0, 2400].map((o) => (
                <g key={o}>
                  <rect x={x + o} y={gy - 120 - h} width={260} height={h} fill={night ? '#1d1f3c' : i % 2 ? '#e6dfd0' : '#d6ccb8'} stroke={night ? '#2a2c50' : '#a89c80'} strokeWidth={4} />
                  {Array.from({length: Math.floor(h / 80)}).map((__, j) => (
                    <rect key={j} x={x + o + 30} y={gy - 100 - h + j * 80} width={200} height={40} fill={night ? (random(`w${i}${j}`) > 0.5 ? '#ffd98a' : '#2a2c50') : '#8fc4e8'} opacity={0.8} />
                  ))}
                </g>
              ))}
            </g>
          );
        })}
      </g>
      <rect x={0} y={gy - 120} width={1920} height={120} fill={night ? '#3a3a48' : '#c8c2b4'} />
      <rect x={0} y={gy - 8} width={1920} height={16} fill="#8a857a" />
      <rect x={0} y={gy} width={1920} height={1080 - gy} fill={rain > 0 ? '#2a2e36' : '#3a3d44'} />
      {Array.from({length: 8}).map((_, i) => <rect key={i} x={((i * 260 + px) % 2080) - 160} y={gy + 120} width={140} height={12} fill="#f0e6a0" opacity={0.85} />)}
      {rain > 0 &&
        Array.from({length: 70}).map((_, i) => {
          const x = (random(`rx${i}`) * 2100 + t * 300) % 2100;
          const y = (random(`ry${i}`) * 1100 + t * 1100) % 1100;
          return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 46} stroke="#cfe6ff" strokeWidth={3} opacity={0.5 * rain} />;
        })}
    </Svg>
  </AbsoluteFill>
);

/** Small label pill in SVG coordinates. */
export const PillSvg: React.FC<{x: number; y: number; text: string; color?: string; fg?: string; size?: number}> = ({x, y, text, color = '#ffd23a', fg = '#141414', size = 30}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-(text.length * size * 0.32) - 18} y={-size * 0.8} width={text.length * size * 0.64 + 36} height={size * 1.5} rx={size * 0.6} fill={color} />
    <text y={size * 0.32} textAnchor="middle" fontFamily={HUD_FONT} fontWeight={700} fontSize={size} fill={fg}>{text}</text>
  </g>
);
