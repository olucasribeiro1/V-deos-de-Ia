import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {clamp, easeOut, lerp} from '../lib/anim';
import {CAPTION_FONT, HUD_FONT} from '../lib/fonts';
import type {Outfit, Pose} from '../characters/types';
import {PlacedWide} from '../ep03/characters';
import {Svg} from '../ep07/art';

/* ================================================================== palette */
export const C = {
  sky0: '#7cc4f2',
  sky1: '#cfeaff',
  asphalt: '#3a3d44',
  walk: '#b9b4a8',
  soil0: '#8a6440',
  soil1: '#5e4128',
  rock: '#4a3420',
  pipe: '#9aa3ad',
  pipeDark: '#5f6872',
  sewage: '#6b5a2a',
  water: '#2f9be0',
  sea: '#1f86c8',
  blue: '#1f6fc4',
  hiVis: '#c9d2dc',
};

/* ================================================================== worker (blue uniform + helmet) */
export const WORKER: Outfit = {
  skin: {base: '#a86a43', shade: '#7a4529', light: '#c98b5f'},
  torso: 'hoodie',
  top: {base: '#1f5fbf', shade: '#123f86', light: '#3d82e0'},
  legs: {base: '#1f5fbf', shade: '#123f86', light: '#3d82e0'},
  shoes: 'dress',
  shoeColor: {base: '#1a1a1e', shade: '#000', light: '#44444c'},
  gloves: true,
  head: {hair: 'buzz', hairColor: '#1a1008', beard: true},
  armW: 70,
  legW: 72,
};
const headG = (pose: Pose = {}) => `translate(0,${pose.bob ?? 0}) rotate(${pose.lean ?? 0} 0 -480) rotate(${pose.headTilt ?? 0} 0 -772) translate(0,-884)`;
export const Helmet: React.FC<{pose?: Pose; color?: string}> = ({pose, color = '#2a6ad8'}) => (
  <g transform={headG(pose)}>
    <path d="M -128,-30 Q -128,-150 0,-152 Q 128,-150 128,-30 Z" fill={color} stroke="#123a86" strokeWidth={6} />
    <rect x={-150} y={-40} width={300} height={22} rx={10} fill={color} stroke="#123a86" strokeWidth={5} />
    <path d="M -20,-150 L 20,-150 L 16,-40 L -16,-40 Z" fill="#fff" opacity={0.2} />
  </g>
);
/** Reflective stripes on the uniform (torso units). */
const Stripes: React.FC = () => (
  <g opacity={0.85}>
    <rect x={-120} y={-560} width={240} height={14} fill="#dfe6ee" />
  </g>
);
export const Worker: React.FC<{x: number; y: number; height: number; pose?: Pose; expr?: object; flip?: boolean; light?: object}> = ({pose, ...p}) => (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  <PlacedWide outfit={WORKER} pose={pose} {...(p as any)}>
    <Stripes />
    <Helmet pose={pose} />
  </PlacedWide>
);

/* ================================================================== street cross-section (x-ray) */
/**
 * Street on top (ground line at `gy`), cut-away soil below with a sewer main + a manhole shaft.
 * leak 0..1: crack in the pipe and a dark plume flowing to the sea on the right. clean 0..1 turns everything clean.
 * xray 0..1: reveals the underground (0 = only the street + solid ground).
 */
export const StreetSection: React.FC<{gy?: number; t: number; xray?: number; leak?: number; clean?: number; sea?: boolean; px?: number; pipeY?: number; house?: number}> = ({gy = 1050, t, xray = 1, leak = 0, clean = 0, sea = true, px = 0, pipeY = 1480, house = 0}) => {
  const pr = 70;
  return (
    <AbsoluteFill style={{background: `linear-gradient(${C.sky0}, ${C.sky1} ${gy / 19.2}%)`}}>
      <Svg>
        <g transform={`translate(${px},0)`}>
          {/* skyline */}
          {Array.from({length: 9}).map((_, i) => {
            const h = 260 + random(`sk${i}`) * 380;
            const x = -160 + i * 150;
            return (
              <g key={i}>
                <rect x={x} y={gy - 70 - h} width={130} height={h} fill={i % 2 ? '#e8eef4' : '#d6dee8'} stroke="#a8b4c2" strokeWidth={3} />
                {Array.from({length: Math.floor(h / 70)}).map((__, j) => (
                  <rect key={j} x={x + 18} y={gy - 50 - h + j * 70} width={94} height={30} fill="#7fb6e0" opacity={0.7} />
                ))}
              </g>
            );
          })}
          {/* palm trees */}
          {[120, 520].map((x, i) => (
            <g key={i} transform={`translate(${x},${gy - 70})`}>
              <path d="M 0,0 Q 12,-160 -6,-300" stroke="#7a5a3a" strokeWidth={18} fill="none" />
              {[-60, -20, 20, 60, 100].map((a, j) => (
                <path key={j} d={`M -6,-300 q ${Math.cos(((a - 90) * Math.PI) / 180) * 80},${-30 + Math.sin(t * 2 + j) * 6} ${Math.cos(((a - 90) * Math.PI) / 180) * 150},40`} stroke="#3a9a4a" strokeWidth={16} fill="none" strokeLinecap="round" />
              ))}
            </g>
          ))}
          {house > 0 && (
            <g transform={`translate(330,${gy - 70})`} opacity={house}>
              <rect x={-90} y={-170} width={180} height={170} fill="#f4e6c8" stroke="#8a6a44" strokeWidth={6} />
              <path d="M -110,-170 L 0,-260 L 110,-170 Z" fill="#c8543a" stroke="#7a2a1a" strokeWidth={6} />
              <rect x={-30} y={-90} width={60} height={90} fill="#8a5a36" />
            </g>
          )}
        </g>
        {/* sidewalk + road */}
        <rect x={0} y={gy - 70} width={1080} height={30} fill={C.walk} />
        <rect x={0} y={gy - 40} width={1080} height={40} fill={C.asphalt} />
        {Array.from({length: 6}).map((_, i) => (
          <rect key={i} x={((i * 220 + px * 0.5) % 1320) - 120} y={gy - 24} width={110} height={8} fill="#f0e6a0" />
        ))}
        {/* sea on the right */}
        {sea && (
          <g>
            <path d={`M 820,${gy - 40} L 1080,${gy - 40} L 1080,${gy + 140} L 820,${gy + 140} Z`} fill={C.sea} />
            {Array.from({length: 3}).map((_, i) => (
              <path key={i} d={`M ${830 + i * 80 + Math.sin(t * 2 + i) * 10},${gy - 20 + i * 40} q 20,-12 40,0`} stroke="#bfe6ff" strokeWidth={5} fill="none" />
            ))}
            {leak > 0 && <ellipse cx={900 + leak * 40} cy={gy + 20} rx={160 * leak * (1 - clean)} ry={60 * leak * (1 - clean)} fill="#5a4a1a" opacity={0.75} />}
          </g>
        )}
        {/* underground */}
        <g opacity={xray}>
          <rect x={0} y={gy} width={sea ? 820 : 1080} height={1920 - gy} fill={C.soil0} />
          {sea && <rect x={820} y={gy + 140} width={260} height={1920 - gy} fill={C.soil1} />}
          {Array.from({length: 40}).map((_, i) => (
            <circle key={i} cx={random(`st${i}`) * 1080} cy={gy + 60 + random(`sy${i}`) * (1900 - gy)} r={6 + random(`sr${i}`) * 12} fill={C.rock} opacity={0.35} />
          ))}
          {/* manhole shaft */}
          <rect x={180} y={gy - 40} width={140} height={pipeY - gy + 40} fill="#2b2620" />
          <rect x={172} y={gy - 44} width={156} height={14} fill="#55504a" />
          {/* main pipe */}
          <rect x={0} y={pipeY - pr} width={1080} height={pr * 2} fill={C.pipeDark} />
          <rect x={0} y={pipeY - pr + 10} width={1080} height={pr * 2 - 20} fill="#3a3530" />
          <rect x={0} y={pipeY + 10} width={1080} height={pr - 20} fill={C.sewage} opacity={0.9} />
          {Array.from({length: 8}).map((_, i) => (
            <rect key={i} x={((i * 150 + t * 120) % 1200) - 60} y={pipeY + 24} width={40} height={6} rx={3} fill="#8a7a3a" />
          ))}
          {/* service laterals to buildings */}
          {[420, 640].map((x, i) => (
            <path key={i} d={`M ${x},${gy} L ${x},${pipeY - pr}`} stroke={C.pipeDark} strokeWidth={26} />
          ))}
          {/* crack + leak */}
          {leak > 0 && (
            <g opacity={1 - clean}>
              <path d={`M 700,${pipeY - pr} l 14,26 l -10,18 l 16,24 l -8,22`} stroke="#140c04" strokeWidth={8} fill="none" />
              <path d={`M 712,${pipeY - pr + 30} C 760,${pipeY - 160} 820,${gy + 300} 860,${gy + 150}`} stroke="#4a3a12" strokeWidth={lerp(4, 46, leak)} fill="none" strokeLinecap="round" opacity={0.85} />
            </g>
          )}
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

/* ================================================================== manhole shaft (side view) */
export const ShaftSection: React.FC<{t: number; gas?: number; light?: number}> = ({t, gas = 0, light = 0.3}) => (
  <AbsoluteFill style={{background: '#1a1612'}}>
    <Svg>
      <rect x={0} y={0} width={1080} height={420} fill={C.sky0} />
      <rect x={0} y={360} width={1080} height={60} fill={C.asphalt} />
      <rect x={0} y={420} width={1080} height={1500} fill={C.soil1} />
      <rect x={330} y={380} width={420} height={1440} fill="#2a241e" />
      <rect x={320} y={380} width={20} height={1440} fill="#4a4038" />
      <rect x={740} y={380} width={20} height={1440} fill="#4a4038" />
      {/* ladder */}
      {Array.from({length: 16}).map((_, i) => (
        <rect key={i} x={640} y={480 + i * 80} width={90} height={10} rx={5} fill="#8a8f98" />
      ))}
      <rect x={636} y={460} width={8} height={1300} fill="#8a8f98" />
      <rect x={726} y={460} width={8} height={1300} fill="#8a8f98" />
      {/* light cone from the top */}
      <path d="M 360,400 L 720,400 L 840,1820 L 240,1820 Z" fill="#fff6d0" opacity={light * 0.18} />
      {/* bottom sewage */}
      <rect x={330} y={1740} width={420} height={80} fill={C.sewage} />
      {/* gas */}
      {gas > 0 &&
        Array.from({length: 14}).map((_, i) => {
          const y = 1700 - (((t * 60 + i * 110) % 1200));
          return <ellipse key={i} cx={540 + Math.sin(t * 1.5 + i) * 120} cy={y} rx={150} ry={60} fill="#9ac83a" opacity={0.22 * gas} style={{filter: 'blur(14px)'}} />;
        })}
    </Svg>
  </AbsoluteFill>
);

/* ================================================================== pipe side cutaway */
/** Horizontal pipe cutaway spanning the screen. cy centre, r inner radius. `skin` 0..1 = new liner covering (from x0 to front). */
export const PipeCut: React.FC<{cy: number; r: number; t: number; cracks?: boolean; liner?: {front: number; cure: number}; sewage?: number; flow?: number; clog?: {x: number; k: number}; roots?: boolean; grease?: boolean; offset?: boolean}> = ({cy, r, t, cracks, liner, sewage = 0.35, flow = 1, clog, roots, grease, offset}) => {
  const top = cy - r;
  const bot = cy + r;
  return (
    <g>
      <rect x={-20} y={top - 34} width={1120} height={2 * r + 68} fill={C.pipeDark} />
      <rect x={-20} y={top - 34} width={1120} height={10} fill="#7a838d" />
      <rect x={-20} y={top} width={1120} height={2 * r} fill="#26221e" />
      <rect x={-20} y={top} width={1120} height={22} fill="#3a342e" />
      {/* sewage */}
      <rect x={-20} y={bot - 2 * r * sewage} width={1120} height={2 * r * sewage} fill={C.sewage} opacity={0.95} />
      {Array.from({length: 7}).map((_, i) => (
        <rect key={i} x={((i * 170 + t * 140 * flow) % 1280) - 100} y={bot - 2 * r * sewage + 14} width={50} height={7} rx={3} fill="#9a8a4a" />
      ))}
      {cracks && (
        <g stroke="#0a0604" strokeWidth={7} fill="none">
          <path d={`M 260,${top - 34} l 14,30 l -12,24 l 18,30`} />
          <path d={`M 620,${bot + 34} l -10,-30 l 14,-22 l -8,-26`} />
          <path d={`M 860,${top - 34} l -16,26 l 10,22`} />
        </g>
      )}
      {roots && (
        <g stroke="#a8743a" strokeWidth={6} fill="none" strokeLinecap="round">
          {Array.from({length: 7}).map((_, i) => (
            <path key={i} d={`M ${300 + i * 8},${top} q ${10 - i * 3},${40 + i * 6} ${-20 + i * 8},${70 + i * 10}`} />
          ))}
        </g>
      )}
      {grease && <path d={`M 520,${bot} q 60,-70 140,-60 q 70,10 100,60 Z`} fill="#e8d89a" stroke="#b8a45a" strokeWidth={4} />}
      {offset && <rect x={800} y={top - 34 + 26} width={16} height={2 * r + 68} fill="#1a1612" />}
      {clog && clog.k > 0 && (
        <g>
          {Array.from({length: 22}).map((_, i) => {
            const rx = clog.x + (random(`cg${i}`) - 0.5) * 120 * clog.k;
            const ry = bot - random(`ch${i}`) * 2 * r * 0.85 * clog.k;
            return <circle key={i} cx={rx} cy={ry} r={20 + random(`cr${i}`) * 26} fill={['#6a5a2a', '#4a3a1a', '#8a7a4a', '#3a2a12'][i % 4]} />;
          })}
        </g>
      )}
      {liner && liner.front > 0 && (
        <g>
          <rect x={-20} y={top} width={liner.front + 20} height={2 * r} fill="none" />
          <rect x={-20} y={top + 4} width={liner.front + 20} height={22} fill={liner.cure > 0.9 ? '#e8eef4' : '#5ab0e8'} />
          <rect x={-20} y={bot - 26} width={liner.front + 20} height={22} fill={liner.cure > 0.9 ? '#e8eef4' : '#5ab0e8'} />
          {liner.cure > 0 && liner.cure < 1 && (
            <rect x={-20} y={top} width={liner.front + 20} height={2 * r} fill="#ff8a3a" opacity={0.18 * Math.sin(liner.cure * Math.PI)} />
          )}
          {/* inversion nose */}
          {liner.front < 1080 && <path d={`M ${liner.front},${top + 4} Q ${liner.front + 70},${cy} ${liner.front},${bot - 4}`} fill="none" stroke="#5ab0e8" strokeWidth={22} />}
        </g>
      )}
    </g>
  );
};

/* ================================================================== robot crawler (side view) */
export const Robot: React.FC<{x: number; y: number; s?: number; t: number; beam?: number}> = ({x, y, s = 1, t, beam = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {beam > 0 && <path d="M 120,-70 L 520,-170 L 520,60 Z" fill="#fff6c8" opacity={0.22 * beam} />}
    <rect x={-120} y={-60} width={220} height={60} rx={14} fill="#d8343a" stroke="#7a1a1a" strokeWidth={5} />
    <rect x={40} y={-110} width={90} height={70} rx={14} fill="#2a2e36" />
    <circle cx={118} cy={-75} r={22} fill="#9fe6ff" stroke="#fff" strokeWidth={4} />
    <circle cx={118} cy={-75} r={8} fill="#123" />
    {[-90, -10, 70].map((wx, i) => (
      <g key={i} transform={`translate(${wx},6) rotate(${t * 400})`}>
        <circle r={26} fill="#1a1a1e" />
        <rect x={-4} y={-22} width={8} height={44} fill="#5a5a66" />
      </g>
    ))}
    <path d="M -120,-30 C -300,-40 -500,-10 -900,-20" stroke="#f2b200" strokeWidth={8} fill="none" />
    <circle cx={130} cy={-30} r={6} fill="#ff2a2a" />
    <line x1={136} y1={-30} x2={520} y2={-30} stroke="#ff2a2a" strokeWidth={3} opacity={0.8} />
  </g>
);

/* ================================================================== combined truck (side view, facing right). (x,y) = ground under rear wheel */
export const ComboTruck: React.FC<{x: number; y: number; s?: number; t?: number; xray?: number; clean?: number; waste?: number; boom?: number; hose?: number}> = ({x, y, s = 1, t = 0, xray = 0, clean = 0.85, waste = 0.15, boom = 0, hose = 0}) => {
  const tx0 = -60;
  const tw = 620;
  const ty = -420;
  const th = 300;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={330} cy={0} rx={560} ry={22} fill="#000" opacity={0.25} />
      {/* chassis */}
      <rect x={-120} y={-120} width={1040} height={50} rx={8} fill="#2a2e36" />
      {/* cab */}
      <path d="M 700,-110 L 700,-430 L 860,-430 L 930,-300 L 940,-110 Z" fill="#f4f4f6" stroke="#9aa3ad" strokeWidth={6} />
      <path d="M 720,-410 L 850,-410 L 905,-300 L 720,-300 Z" fill="#3a5a7a" />
      <rect x={700} y={-230} width={240} height={30} fill="#1f6fc4" />
      {/* tank */}
      <rect x={tx0} y={ty} width={tw} height={th} rx={140} fill="#f4f4f6" stroke="#9aa3ad" strokeWidth={8} />
      <rect x={tx0} y={ty + th / 2 - 20} width={tw} height={40} fill="#1f6fc4" />
      <text x={tx0 + tw / 2} y={ty + th / 2 + 14} textAnchor="middle" fontFamily={CAPTION_FONT} fontWeight={700} fontSize={36} fill="#fff">
        NORTESUL
      </text>
      {/* x-ray compartments */}
      {xray > 0 && (
        <g opacity={xray}>
          <rect x={tx0 + 14} y={ty + 14} width={tw - 28} height={th - 28} rx={126} fill="#0e1a2a" />
          {/* left: waste ; right: clean water */}
          <clipPath id="tankclip">
            <rect x={tx0 + 14} y={ty + 14} width={tw - 28} height={th - 28} rx={126} />
          </clipPath>
          <g clipPath="url(#tankclip)">
            <rect x={tx0 + 14} y={ty + 14 + (th - 28) * (1 - waste)} width={(tw - 28) * 0.55} height={(th - 28) * waste} fill="#7a5a2a" />
            <rect x={tx0 + 14 + (tw - 28) * 0.55} y={ty + 14 + (th - 28) * (1 - clean)} width={(tw - 28) * 0.45} height={(th - 28) * clean} fill="#2f9be0" />
            {Array.from({length: 3}).map((_, i) => (
              <path key={i} d={`M ${tx0 + 20},${ty + 14 + (th - 28) * (1 - waste) + Math.sin(t * 3 + i) * 4} q 40,-8 80,0 t 80,0 t 80,0 t 80,0`} stroke="#9a7a4a" strokeWidth={4} fill="none" />
            ))}
          </g>
          <rect x={tx0 + 14 + (tw - 28) * 0.55 - 6} y={ty + 14} width={12} height={th - 28} fill="#cfd6de" />
        </g>
      )}
      {/* rear door + hose reel */}
      <circle cx={tx0 + 10} cy={ty + th / 2} r={110} fill="#e2e6ea" stroke="#9aa3ad" strokeWidth={8} />
      <circle cx={tx0 + 10} cy={ty + th / 2} r={60} fill="#2a2e36" />
      {/* boom */}
      {boom > 0 && <path d={`M ${tx0 + 300},${ty} L ${tx0 + 300 - 400 * boom},${ty - 160 * boom} L ${tx0 + 300 - 400 * boom},${ty - 100 * boom + 60}`} stroke="#ffb000" strokeWidth={22} fill="none" strokeLinejoin="round" />}
      {hose > 0 && <path d={`M ${tx0 + 300 - 400 * boom},${ty - 100 * boom + 60} L ${tx0 + 300 - 400 * boom},${ty - 100 * boom + 60 + 600 * hose}`} stroke="#1a1a1e" strokeWidth={26} />}
      {/* wheels */}
      {[0, 160, 820].map((wx, i) => (
        <g key={i} transform={`translate(${wx},-50) rotate(${t * 200})`}>
          <circle r={64} fill="#1a1a1e" />
          <circle r={30} fill="#8a8f98" />
          <rect x={-5} y={-28} width={10} height={56} fill="#5a5e66" />
        </g>
      ))}
    </g>
  );
};

/* ================================================================== excavator (for the "vala" comparison) */
export const Excavator: React.FC<{x: number; y: number; s?: number; arm?: number}> = ({x, y, s = 1, arm = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-160} y={-60} width={320} height={60} rx={26} fill="#2a2a2e" />
    <rect x={-130} y={-200} width={240} height={140} rx={10} fill="#f2b200" stroke="#8a6a00" strokeWidth={6} />
    <rect x={-110} y={-260} width={110} height={80} fill="#3a5a7a" stroke="#8a6a00" strokeWidth={6} />
    <g transform={`rotate(${-20 + arm * 40} 100 -170)`}>
      <rect x={100} y={-190} width={300} height={36} rx={14} fill="#f2b200" stroke="#8a6a00" strokeWidth={6} />
      <g transform={`translate(390,-172) rotate(${50 + arm * 30})`}>
        <rect x={0} y={-16} width={220} height={32} rx={12} fill="#f2b200" stroke="#8a6a00" strokeWidth={6} />
        <path d="M 210,-30 L 290,10 L 220,60 Z" fill="#5a5e66" />
      </g>
    </g>
  </g>
);

/** Shovel / hoe icon (crossed out). */
export const ToolIcon: React.FC<{x: number; y: number; kind: 'pa' | 'enxada'; cross: number; s?: number}> = ({x, y, kind, cross, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={120} fill="#fff" stroke="#c8ccd4" strokeWidth={6} />
    <g transform="rotate(-30)">
      <rect x={-8} y={-100} width={16} height={150} rx={6} fill="#8a5a2a" />
      {kind === 'pa' ? <path d="M -40,40 L 40,40 L 30,100 Q 0,120 -30,100 Z" fill="#8a8f98" /> : <path d="M -60,40 L 30,40 L 30,70 L -60,70 Z" fill="#8a8f98" />}
    </g>
    {cross > 0 && (
      <g stroke="#e8443a" strokeWidth={22} strokeLinecap="round" opacity={clamp(cross * 2)}>
        <line x1={-80} y1={-80} x2={lerp(-80, 80, easeOut(clamp(cross)))} y2={lerp(-80, 80, easeOut(clamp(cross)))} />
        <circle r={110} fill="none" strokeWidth={16} />
      </g>
    )}
  </g>
);

/** Down-arrow metric tile. */
export const DownTile: React.FC<{x: number; y: number; icon: string; label: string; k: number}> = ({x, y, icon, label, k}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: 430, transform: `translate(-50%,-50%) scale(${lerp(0.6, 1, easeOut(clamp(k)))})`, opacity: clamp(k * 2), background: 'rgba(255,255,255,0.95)', borderRadius: 26, padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 18, boxShadow: '0 12px 30px rgba(0,0,0,0.3)'}}>
      <span style={{fontSize: 70}}>{icon}</span>
      <span style={{flex: 1, fontFamily: HUD_FONT, fontWeight: 700, fontSize: 42, color: '#0d2a52'}}>{label}</span>
      <span style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 80, color: '#1e9a4a'}}>↓</span>
    </div>
  );
