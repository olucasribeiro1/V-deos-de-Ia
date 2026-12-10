import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {Bust} from '../ep02qi/characters';
import {DAVI_OUTFIT} from '../characters/Davi';
import {CAPTION_FONT, HUD_FONT} from '../lib/fonts';
import {BigChip, Chip, Finish, Rig, Stamp, useShot, clamp, easeOut, kf, lerp} from '../ep07/kit';
import {Svg} from '../ep07/art';
import {INK, RED, SIGN_NAME, Sign, SignCode, SignPost, YELLOW} from './signs';
import {at, f, line} from './timeline';

export type ShotP = {from: number; dur: number};
/** Shot-local frame of an absolute second. */
const lf = (p: ShotP, s: number) => f(s) - p.from;
const appear = (fr: number, a: number, len = 8) => kf(fr, [a, a + len], [0, 1], easeOut);
const pop = (fr: number, a: number) => (fr < a ? 0 : fr < a + 6 ? lerp(0.3, 1.12, easeOut((fr - a) / 6)) : lerp(1.12, 1, clamp((fr - a - 6) / 6)));

const BG = 'radial-gradient(ellipse 90% 70% at 50% 45%, #1a2c46, #0e1a2b 75%)';
const Grid: React.FC = () => <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.04) 2px, transparent 2px)', backgroundSize: '90px 90px'}} />;
const Stage: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = BG}) => (
  <AbsoluteFill style={{background: bg}}>
    <Grid />
    {children}
  </AbsoluteFill>
);

/** Sign card: big sign + code badge + official name. */
const SignCard: React.FC<{code: SignCode; x: number; y: number; s: number; k: number; name?: boolean; value?: number}> = ({code, x, y, s, k, name = true, value}) => {
  if (k <= 0) return null;
  const isR = code.startsWith('R');
  return (
    <>
      <Svg>
        <g transform={`translate(${x},${y}) scale(${k}) translate(${-x},${-y})`}>
          <Sign code={code} x={x} y={y} s={s} value={value} />
        </g>
      </Svg>
      <div style={{position: 'absolute', left: x, top: y + s * 0.62, transform: `translate(-50%,0) scale(${clamp(k)})`, textAlign: 'center', width: 520}}>
        <span style={{display: 'inline-block', background: isR ? RED : YELLOW, color: isR ? '#fff' : INK, fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 46, padding: '2px 20px', borderRadius: 12}}>{code.endsWith('mold') ? SIGN_NAME[code] : code}</span>
        {name && <div style={{marginTop: 8, fontFamily: HUD_FONT, fontWeight: 700, fontSize: 28, color: '#fff', letterSpacing: 1, lineHeight: 1.15, textShadow: '0 2px 6px rgba(0,0,0,0.6)'}}>{SIGN_NAME[code]}</div>}
      </div>
    </>
  );
};

/** ✓ / ✗ stamp. */
const Mark: React.FC<{x: number; y: number; ok: boolean; k: number; size?: number}> = ({x, y, ok, k, size = 120}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, width: size, height: size, borderRadius: size / 2, background: ok ? '#3BE08A' : '#FF5A5A', color: '#0b1a10', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: size * 0.7, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 24px rgba(0,0,0,0.45)'}}>{ok ? '✓' : '✗'}</div>
  );

/* ------------------------------------------------------------------ vehicles */
export const CarTop: React.FC<{x: number; y: number; rot?: number; color?: string; s?: number}> = ({x, y, rot = 0, color = '#2f8ae0', s = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-46} y={-80} width={92} height={160} rx={26} fill={color} stroke="#0b2a4a" strokeWidth={5} />
    <rect x={-34} y={-46} width={68} height={40} rx={10} fill="#bfe3ff" />
    <rect x={-34} y={26} width={68} height={28} rx={8} fill="#9fcff0" />
    <rect x={-40} y={-82} width={20} height={8} rx={3} fill="#fff6b0" />
    <rect x={20} y={-82} width={20} height={8} rx={3} fill="#fff6b0" />
  </g>
);
export const MotoTop: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-10} y={-70} width={20} height={140} rx={10} fill="#2a2a30" />
    <rect x={-40} y={-44} width={80} height={10} rx={5} fill="#55555e" />
    <circle cy={-4} r={26} fill="#e0a92a" />
    <circle cy={-10} r={18} fill="#1f6fc4" stroke="#fff" strokeWidth={3} />
  </g>
);
export const MotoSide: React.FC<{x: number; y: number; lean?: number; s?: number}> = ({x, y, lean = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${lean})`}>
    <circle cx={-70} cy={-40} r={40} fill="#1a1a1e" />
    <circle cx={-70} cy={-40} r={16} fill="#8a8f98" />
    <circle cx={75} cy={-40} r={40} fill="#1a1a1e" />
    <circle cx={75} cy={-40} r={16} fill="#8a8f98" />
    <path d="M -70,-40 L -20,-100 L 40,-100 L 75,-40" stroke="#c8102e" strokeWidth={16} fill="none" strokeLinejoin="round" />
    <rect x={-40} y={-120} width={90} height={34} rx={14} fill="#c8102e" />
    <path d="M 40,-100 L 56,-140 L 76,-140" stroke="#2a2a30" strokeWidth={10} fill="none" />
    {/* rider */}
    <path d="M -10,-118 L 10,-190 L 40,-150 L 50,-130" stroke="#e0a92a" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -10,-118 L 20,-70" stroke="#3f5f93" strokeWidth={26} strokeLinecap="round" />
    <circle cx={14} cy={-218} r={30} fill="#1f6fc4" stroke="#fff" strokeWidth={4} />
    <rect x={20} y={-228} width={22} height={14} rx={6} fill="#bfe3ff" />
  </g>
);
export const CarSide: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#2f8ae0'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -150,-30 L -140,-70 L -80,-80 L -40,-130 L 70,-130 L 110,-80 L 150,-70 L 160,-30 Z" fill={color} stroke="#0b2a4a" strokeWidth={6} />
    <path d="M -30,-120 L 60,-120 L 90,-84 L -60,-84 Z" fill="#bfe3ff" />
    {[-90, 100].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-26} r={34} fill="#1a1a1e" />
        <circle cx={wx} cy={-26} r={14} fill="#8a8f98" />
      </g>
    ))}
  </g>
);

/* ------------------------------------------------------------------ road pieces */
const Asphalt: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: '#3f8f4a'}}>
    <Svg>{children}</Svg>
  </AbsoluteFill>
);
export const Speedo: React.FC<{x: number; y: number; v: number; max?: number; limit?: number}> = ({x, y, v, max = 120, limit}) => {
  const a = (vv: number) => -210 + (240 * vv) / max;
  const p = (vv: number, r: number) => [x + Math.cos((a(vv) * Math.PI) / 180) * r, y + Math.sin((a(vv) * Math.PI) / 180) * r];
  const [nx, ny] = p(v, 110);
  return (
    <g>
      <circle cx={x} cy={y} r={140} fill="#0b1422" stroke="#fff" strokeWidth={6} />
      {limit !== undefined && <path d={`M ${p(limit, 124)[0]},${p(limit, 124)[1]} A 124 124 0 0 1 ${p(max, 124)[0]},${p(max, 124)[1]}`} stroke={RED} strokeWidth={14} fill="none" />}
      {Array.from({length: 7}).map((_, i) => {
        const [a1, b1] = p((i * max) / 6, 130);
        const [a2, b2] = p((i * max) / 6, 108);
        return <line key={i} x1={a1} y1={b1} x2={a2} y2={b2} stroke="#fff" strokeWidth={5} />;
      })}
      <line x1={x} y1={y} x2={nx} y2={ny} stroke="#ff5a3a" strokeWidth={9} strokeLinecap="round" />
      <circle cx={x} cy={y} r={14} fill="#fff" />
      <text x={x} y={y + 80} textAnchor="middle" fontFamily={CAPTION_FONT} fontWeight={700} fontSize={56} fill="#fff">{Math.round(v)}</text>
    </g>
  );
};

/* =================================================================== C1 gancho */
export const C1Gancho: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const kR = appear(fr, 4, 10);
  const kA = appear(fr, lf(p, at('hook', 'fundo')), 10);
  const ordem = lf(p, at('hook', 'Vermelho'));
  const alerta = lf(p, at('hook', 'Amarelo'));
  return (
    <Rig s0={1.0} s1={1.06}>
      <Stage>
        <div style={{position: 'absolute', left: 0, top: 0, width: 540, height: 1920, background: `rgba(200,16,46,${0.12 + (fr >= ordem ? 0.12 : 0)})`}} />
        <div style={{position: 'absolute', left: 540, top: 0, width: 540, height: 1920, background: `rgba(255,199,44,${0.1 + (fr >= alerta ? 0.12 : 0)})`}} />
        <Svg>
          <g transform={`translate(270,980) scale(${kR * (1 + 0.04 * Math.sin(t * 6))}) translate(-270,-980)`}>
            <Sign code="R-mold" x={270} y={980} s={380} />
          </g>
          <g transform={`translate(810,980) rotate(${Math.sin(t * 3) * 4}) scale(${kA}) translate(-810,-980)`}>
            <Sign code="A-mold" x={810} y={980} s={380} />
          </g>
          <circle cx={540} cy={980} r={70} fill="#fff" />
          <text x={540} y={1002} textAnchor="middle" fontFamily={CAPTION_FONT} fontWeight={700} fontSize={64} fill={INK}>VS</text>
        </Svg>
        <Chip x={540} y={640} text="PROVA DETRAN · CATEGORIA AB 🚗🏍" k={appear(fr, 2)} size={42} />
        {fr >= ordem && <BigChip x={270} y={1290} label="REGULAMENTAÇÃO" value="ORDEM" k={appear(fr, ordem)} color={RED} fg="#fff" />}
        {fr >= alerta && <BigChip x={810} y={1290} label="ADVERTÊNCIA" value="ALERTA" k={appear(fr, alerta)} color={YELLOW} fg={INK} />}
        <Finish vignette={0.35} grain={0.04} />
      </Stage>
    </Rig>
  );
};

/* =================================================================== C2 R-1 × R-2 */
const Junction: React.FC<{carY: number; code: 'R-1' | 'R-2'; look?: number; t: number}> = ({carY, code, look = 0}) => (
  <Asphalt>
    <rect x={0} y={700} width={1080} height={300} fill="#3a3d44" />
    <rect x={390} y={1000} width={300} height={920} fill="#3a3d44" />
    {Array.from({length: 7}).map((_, i) => (
      <rect key={i} x={i * 170} y={845} width={90} height={10} fill="#f0e6a0" />
    ))}
    <rect x={390} y={1010} width={300} height={16} fill="#fff" />
    {code === 'R-2' && Array.from({length: 6}).map((_, i) => <polygon key={i} points={`${400 + i * 50},1036 ${440 + i * 50},1036 ${420 + i * 50},1066`} fill="#fff" />)}
    <SignPost code={code} x={760} y={1090} s={200} h={60} />
    <CarTop x={540} y={carY} />
    {look > 0 && (
      <g opacity={look}>
        <path d={`M 540,${carY - 90} L 120,860`} stroke="#ffd23a" strokeWidth={6} strokeDasharray="16 12" />
        <path d={`M 540,${carY - 90} L 960,860`} stroke="#ffd23a" strokeWidth={6} strokeDasharray="16 12" />
      </g>
    )}
  </Asphalt>
);
export const C2R1: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const stopAt = lf(p, at('r1r2', 'totalmente'));
  const carY = lerp(1900, 1110, kf(fr, [0, stopAt], [0, 1], easeOut));
  const v = Math.round(lerp(40, 0, kf(fr, [0, stopAt], [0, 1], easeOut)));
  return (
    <Rig s0={1.04} s1={1.0}>
      <Junction carY={carY} code="R-1" t={t} />
      <Svg>
        <Speedo x={220} y={1560} v={v} />
      </Svg>
      <Chip x={540} y={600} text="R-1 · PARE SEMPRE (VELOCIDADE 0)" k={appear(fr, 4)} color={RED} fg="#fff" size={40} />
      <Stamp x={760} y={1500} text="PAROU" k={fr - stopAt} size={90} color="#1e9a4a" />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
export const C2R2: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const slow = lf(p, at('r1r2', 'reduz'));
  const go = lf(p, at('r1r2', 'vier'));
  const carY = fr < go ? lerp(1900, 1170, kf(fr, [0, slow + 6], [0, 1], easeOut)) : lerp(1170, 760, kf(fr, [go, go + 20], [0, 1]));
  const v = fr < go ? Math.round(lerp(40, 10, kf(fr, [0, slow + 6], [0, 1]))) : Math.round(lerp(10, 30, kf(fr, [go, go + 20], [0, 1])));
  return (
    <Rig s0={1.04} s1={1.0}>
      <Junction carY={carY} code="R-2" look={kf(fr, [slow, slow + 6, go, go + 6], [0, 1, 1, 0])} t={t} />
      <Svg>
        <Speedo x={220} y={1560} v={v} />
      </Svg>
      <Chip x={540} y={600} text="R-2 · REDUZ, OLHA E CEDE" k={appear(fr, 2)} color="#fff" fg={RED} size={40} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== C3 R-6a × R-6c */
const Curb: React.FC<{code: 'R-6a' | 'R-6c'; carX: number; person?: number}> = ({code, carX, person = 0}) => (
  <AbsoluteFill style={{background: 'linear-gradient(#9fd3f5, #d9efff 50%)'}}>
    <Svg>
      {Array.from({length: 6}).map((_, i) => (
        <rect key={i} x={-40 + i * 200} y={560 + (i % 2) * 80} width={170} height={760 - (i % 2) * 80} fill={i % 2 ? '#e8e2d4' : '#d8d0bc'} stroke="#a89c80" strokeWidth={4} />
      ))}
      <rect x={0} y={1320} width={1080} height={90} fill="#c8c2b4" />
      <rect x={0} y={1405} width={1080} height={20} fill="#8a857a" />
      <rect x={0} y={1425} width={1080} height={500} fill="#3a3d44" />
      <SignPost code={code} x={780} y={1330} s={230} h={300} />
      <CarSide x={carX} y={1580} s={1.3} />
      {person > 0 && (
        <g transform={`translate(${carX + 20 + person * 120},${1330})`} opacity={clamp(person * 3)}>
          <circle cy={-150} r={26} fill="#a86a43" />
          <rect x={-22} y={-124} width={44} height={80} rx={14} fill="#7a4ab8" />
          <rect x={-18} y={-46} width={14} height={46} fill="#2a2a30" />
          <rect x={4} y={-46} width={14} height={46} fill="#2a2a30" />
        </g>
      )}
    </Svg>
  </AbsoluteFill>
);
export const C3R6a: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const park = kf(fr, [0, 16], [0, 1], easeOut);
  const leave = kf(fr, [lf(p, at('r6', 'embarque')) + 14, p.dur], [0, 1], (x) => x * x);
  const carX = lerp(-300, 330, park) + leave * 1000;
  const person = kf(fr, [lf(p, at('r6', 'parar')), lf(p, at('r6', 'embarque')) + 10], [0, 1]);
  return (
    <Rig s0={1.04} s1={1.0}>
      <Curb code="R-6a" carX={carX} person={person} />
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 60, top: 560}}>
          <Row label="PARAR" ok k={appear(fr, lf(p, at('r6', 'parar')))} />
          <Row label="ESTACIONAR" ok={false} k={appear(fr, lf(p, at('r6', 'estacionar')))} />
        </div>
      </AbsoluteFill>
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
export const C3R6c: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const carX = lerp(-300, 300, kf(fr, [0, 18], [0, 1], easeOut));
  const no = lf(p, at('r6', 'parar', 1));
  return (
    <Rig s0={1.04} s1={1.0} impacts={[{at: no, amp: 8}]}>
      <Curb code="R-6c" carX={carX} />
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 60, top: 560}}>
          <Row label="PARAR" ok={false} k={appear(fr, no)} />
          <Row label="ESTACIONAR" ok={false} k={appear(fr, no + 4)} />
        </div>
        <Mark x={330} y={1250} ok={false} k={pop(fr, no)} size={150} />
        <Stamp x={700} y={1720} text="NEM 1 SEGUNDO" k={fr - lf(p, at('r6', 'Nem'))} size={70} />
      </AbsoluteFill>
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
const Row: React.FC<{label: string; ok: boolean; k: number}> = ({label, ok, k}) =>
  k <= 0 ? null : (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, margin: '10px 0', opacity: clamp(k * 2), transform: `translateX(${(1 - k) * -40}px)`, background: 'rgba(14,26,43,0.85)', padding: '8px 22px 8px 10px', borderRadius: 16, width: 'fit-content'}}>
      <span style={{width: 56, height: 56, borderRadius: 28, background: ok ? '#3BE08A' : '#FF5A5A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 40, color: '#0b1a10'}}>{ok ? '✓' : '✗'}</span>
      <span style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 48, color: '#fff'}}>{label}</span>
    </div>
  );

/* =================================================================== C4 R-19, R-7, R-37 */
export const C4R19: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  const v = Math.min(60, lerp(20, 78, kf(fr, [6, 30], [0, 1]))) - (fr > 30 ? Math.abs(Math.sin(fr * 1.7)) * 1.2 : 0);
  return (
    <Rig s0={1.0} s1={1.06}>
      <Stage>
        <SignCard code="R-19" x={540} y={760} s={360} k={pop(fr, 0)} />
        <Svg>
          <Speedo x={540} y={1610} v={v} limit={60} />
        </Svg>
        <Chip x={540} y={1830} text="MÁXIMO 60 km/h" k={appear(fr, 20)} color={RED} fg="#fff" size={44} />
      </Stage>
    </Rig>
  );
};
export const C4R7: React.FC<ShotP> = () => {
  const {frame: fr, t} = useShot();
  const tryK = kf(fr, [8, 22, 34], [0, 1, 0]);
  return (
    <Rig s0={1.0} s1={1.04}>
      <Asphalt>
        <rect x={250} y={0} width={580} height={1920} fill="#3a3d44" />
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={533} y={((i * 260 + t * 600) % 2080) - 160} width={14} height={140} fill="#f2b200" />)}
        <rect x={520} y={0} width={10} height={1920} fill="#f2b200" />
        <rect x={550} y={0} width={10} height={1920} fill="#f2b200" />
        <CarTop x={690} y={1000} color="#e0a92a" />
        <CarTop x={690 - tryK * 290} y={1330} rot={-tryK * 18} />
        {tryK > 0.2 && <path d="M 600,1250 C 480,1150 420,1050 420,900" stroke={RED} strokeWidth={14} fill="none" strokeDasharray="20 14" />}
      </Asphalt>
      <SignCard code="R-7" x={200} y={700} s={240} k={pop(fr, 0)} name={false} />
      <Mark x={420} y={900} ok={false} k={pop(fr, 22)} />
      <Chip x={700} y={620} text="NÃO ULTRAPASSE" k={appear(fr, 6)} color={RED} fg="#fff" size={42} />
    </Rig>
  );
};
export const C4R37: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const back = lf(p, at('r19', 'nem'));
  const y = fr < back ? lerp(1900, 1300, kf(fr, [0, 20], [0, 1], easeOut)) : lerp(1300, 1700, kf(fr, [back, back + 16], [0, 1]));
  return (
    <Rig s0={1.04} s1={1.0}>
      <Asphalt>
        <rect x={330} y={0} width={420} height={1920} fill="#3a3d44" />
        <rect x={330} y={1180} width={420} height={18} fill="#fff" />
        <MotoTop x={540} y={y} rot={fr < back ? 0 : 180 * kf(fr, [back, back + 10], [0, 1])} />
      </Asphalt>
      <SignCard code="R-37" x={540} y={760} s={300} k={pop(fr, 0)} />
      <Mark x={540} y={1180} ok={false} k={pop(fr, 18)} size={130} />
      <Chip x={540} y={1720} text="🏍 MOTO NÃO ENTRA" k={appear(fr, 20)} color={RED} fg="#fff" size={44} />
    </Rig>
  );
};

/* =================================================================== C5 A-18 × A-19 */
const Profile: React.FC<{kind: 'bump' | 'dip'; t: number; mx: number; brake: number}> = ({kind, mx, brake}) => {
  const gy = 1500;
  const shape = kind === 'bump' ? `M 0,${gy} L 560,${gy} Q 640,${gy - 90} 720,${gy} L 1080,${gy} L 1080,1920 L 0,1920 Z` : `M 0,${gy} L 560,${gy} Q 640,${gy + 90} 720,${gy} L 1080,${gy} L 1080,1920 L 0,1920 Z`;
  const yAt = (x: number) => (x > 560 && x < 720 ? gy + (kind === 'bump' ? -1 : 1) * 90 * 2 * ((x - 560) / 160) * (1 - (x - 560) / 160) : gy);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#9fd3f5, #d9efff 60%)'}}>
      <Svg>
        <path d={shape} fill="#3a3d44" />
        <rect x={0} y={gy + 40} width={1080} height={400} fill="#6a5a44" />
        <rect x={260} y={gy - 8} width={280} height={8} fill="#3BE08A" opacity={brake} />
        <text x={400} y={gy + 100} textAnchor="middle" fontFamily={HUD_FONT} fontWeight={700} fontSize={34} fill="#3BE08A" opacity={brake}>FREIE AQUI</text>
        <SignPost code={kind === 'bump' ? 'A-18' : 'A-19'} x={180} y={gy} s={230} h={320} />
        <MotoSide x={mx} y={yAt(mx)} s={1.0} />
      </Svg>
    </AbsoluteFill>
  );
};
export const C5A18: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const mx = lerp(-200, 900, kf(fr, [0, p.dur], [0, 1], (x) => x * (2 - x)));
  return (
    <Rig s0={1.05} s1={1.0}>
      <Profile kind="bump" t={t} mx={mx} brake={appear(fr, lf(p, at('a18', 'Reduza')))} />
      <Chip x={540} y={620} text="A-18 · SALIÊNCIA OU LOMBADA" k={appear(fr, 2)} color={YELLOW} fg={INK} size={42} />
      <Finish vignette={0.25} grain={0.04} />
    </Rig>
  );
};
export const C5A19: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const mx = lerp(-200, 900, kf(fr, [0, p.dur], [0, 1], (x) => x * (2 - x)));
  return (
    <Rig s0={1.05} s1={1.0}>
      <Profile kind="dip" t={t} mx={mx} brake={appear(fr, lf(p, at('a18', 'Reduza')))} />
      <Chip x={540} y={620} text="A-19 · DEPRESSÃO" k={appear(fr, 2)} color={YELLOW} fg={INK} size={42} />
      <Chip x={540} y={1720} text="REDUZA ANTES · MOTO RETA" k={appear(fr, lf(p, at('a18', 'Reduza')))} color="#3BE08A" size={42} />
      <Finish vignette={0.25} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== C6 A-28 × A-29 */
export const C6A28: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const grip = lerp(1, 0.35, kf(fr, [lf(p, at('a28', 'aderência')), lf(p, at('a28', 'aderência')) + 20], [0, 1]));
  const lean = -18 + Math.sin(t * 2) * 3;
  return (
    <Rig s0={1.0} s1={1.06}>
      <AbsoluteFill style={{background: 'linear-gradient(#5a6a80, #8a9ab0 50%)'}}>
        <Svg>
          <rect x={0} y={1300} width={1080} height={620} fill="#2a2e36" />
          {Array.from({length: 18}).map((_, i) => (
            <rect key={i} x={random(`wr${i}`) * 1080} y={1330 + random(`wy${i}`) * 560} width={80 + random(`ww${i}`) * 120} height={6} rx={3} fill="#9fd3ff" opacity={0.35} />
          ))}
          {Array.from({length: 40}).map((_, i) => (
            <line key={i} x1={(random(`rn${i}`) * 1200 + t * 300) % 1200} y1={(random(`ry${i}`) * 1300 + t * 900) % 1300} x2={(random(`rn${i}`) * 1200 + t * 300) % 1200 - 10} y2={(random(`ry${i}`) * 1300 + t * 900) % 1300 + 40} stroke="#cfe6ff" strokeWidth={3} opacity={0.5} />
          ))}
          <SignPost code="A-28" x={200} y={1300} s={240} h={300} />
          <MotoSide x={640} y={1600} lean={lean} s={1.1} />
        </Svg>
      </AbsoluteFill>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 640, top: 560, width: 380, background: 'rgba(14,26,43,0.85)', borderRadius: 18, padding: '12px 18px', color: '#fff', fontFamily: HUD_FONT, fontWeight: 700}}>
          <div style={{fontSize: 26, letterSpacing: 2}}>ADERÊNCIA DO PNEU</div>
          <div style={{height: 26, borderRadius: 13, background: 'rgba(255,255,255,0.15)', overflow: 'hidden', marginTop: 8}}>
            <div style={{width: `${grip * 100}%`, height: '100%', background: grip > 0.6 ? '#3BE08A' : '#FFC72C'}} />
          </div>
        </div>
        <Chip x={540} y={1760} text="FREIO SUAVE · NÃO FREIE INCLINADO" k={appear(fr, lf(p, at('a28', 'freie')))} color="#3BE08A" size={38} />
      </AbsoluteFill>
      <Finish vignette={0.35} grain={0.05} />
    </Rig>
  );
};
export const C6A29: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const gap = lerp(260, 560, kf(fr, [lf(p, at('a28', 'aumente')), p.dur], [0, 1]));
  return (
    <Rig s0={1.0} s1={1.04}>
      <AbsoluteFill style={{background: 'linear-gradient(#9fd3f5, #d9efff 50%)'}}>
        <Svg>
          <rect x={0} y={1300} width={1080} height={620} fill="#7a6a58" />
          {Array.from({length: 60}).map((_, i) => <circle key={i} cx={random(`gx${i}`) * 1080} cy={1310 + random(`gy${i}`) * 600} r={4 + random(`gr${i}`) * 5} fill="#a89880" />)}
          <SignPost code="A-29" x={160} y={1300} s={220} h={280} />
          <CarSide x={860} y={1560} s={0.9} />
          {Array.from({length: 10}).map((_, i) => {
            const u = (t * 1.8 + i / 10) % 1;
            return <circle key={i} cx={760 - u * gap} cy={1530 - Math.sin(u * Math.PI) * 160} r={7} fill="#6a5a44" />;
          })}
          <MotoSide x={860 - gap - 140} y={1600} s={0.9} />
          <line x1={860 - gap - 60} y1={1700} x2={760} y2={1700} stroke="#3BE08A" strokeWidth={8} />
          <text x={(860 - gap - 60 + 760) / 2} y={1750} textAnchor="middle" fontFamily={HUD_FONT} fontWeight={700} fontSize={34} fill="#fff">MAIS DISTÂNCIA</text>
        </Svg>
      </AbsoluteFill>
      <Chip x={540} y={620} text="A-29 · PROJEÇÃO DE CASCALHO" k={appear(fr, 2)} color={YELLOW} fg={INK} size={42} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== C7 curva, estreitamento, rotatória */
export const C7Curva: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  const u = kf(fr, [0, 48], [0, 1], (x) => x);
  const path = (v: number) => {
    // straight up then hard left
    if (v < 0.5) return {x: 700, y: lerp(1900, 1100, v / 0.5), r: 0};
    const a = ((v - 0.5) / 0.5) * (Math.PI / 2);
    return {x: 400 + Math.cos(a) * 300, y: 1100 - Math.sin(a) * 300, r: -(a * 180) / Math.PI};
  };
  const c = path(u);
  return (
    <Rig s0={1.0} s1={1.05}>
      <Asphalt>
        <path d="M 700,1960 L 700,1100 A 300 300 0 0 0 400,800 L -100,800" stroke="#3a3d44" strokeWidth={260} fill="none" />
        <path d="M 700,1960 L 700,1100 A 300 300 0 0 0 400,800 L -100,800" stroke="#f0e6a0" strokeWidth={8} fill="none" strokeDasharray="40 30" />
        <CarTop x={c.x + 60 * (c.r === 0 ? 1 : Math.cos((-c.r * Math.PI) / 180))} y={c.y} rot={c.r} s={0.8} />
        <SignPost code="A-1a" x={960} y={1300} s={220} h={60} />
      </Asphalt>
      <Chip x={540} y={620} text="A-1a · CURVA ACENTUADA À ESQUERDA" k={appear(fr, 2)} color={YELLOW} fg={INK} size={38} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
export const C7Estreito: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  const y = lerp(1900, 900, kf(fr, [0, 50], [0, 1], (x) => x));
  return (
    <Rig s0={1.0} s1={1.05}>
      <Asphalt>
        <path d="M 160,1920 L 160,1300 L 360,1000 L 360,0 L 720,0 L 720,1000 L 920,1300 L 920,1920 Z" fill="#3a3d44" />
        <path d="M 160,1920 L 160,1300 L 360,1000 L 360,0 M 920,1920 L 920,1300 L 720,1000 L 720,0" stroke="#fff" strokeWidth={10} fill="none" />
        <rect x={535} y={0} width={10} height={1920} fill="#f0e6a0" />
        <CarTop x={630} y={y} s={0.8} />
        <SignPost code="A-21a" x={1000} y={1650} s={200} h={60} />
      </Asphalt>
      <Chip x={540} y={620} text="A-21a · ESTREITAMENTO AO CENTRO" k={appear(fr, 2)} color={YELLOW} fg={INK} size={40} />
      <Chip x={540} y={1760} text="REDUZA · MANTENHA SUA FAIXA" k={appear(fr, 16)} color="#3BE08A" size={40} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
export const C7Rotatoria: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const pref = lf(p, at('a12', 'preferência'));
  const other = (fr / 30) * 1.4;
  const ox = 540 + Math.cos(other + 1.2) * 300;
  const oy = 1100 + Math.sin(other + 1.2) * 300;
  const mine = fr < pref + 24 ? lerp(1900, 1520, kf(fr, [0, 24], [0, 1], easeOut)) : lerp(1520, 1420, kf(fr, [pref + 24, pref + 40], [0, 1]));
  return (
    <Rig s0={1.0} s1={1.04}>
      <Asphalt>
        <circle cx={540} cy={1100} r={380} fill="#3a3d44" />
        <rect x={420} y={1440} width={240} height={480} fill="#3a3d44" />
        <rect x={420} y={0} width={240} height={760} fill="#3a3d44" />
        <circle cx={540} cy={1100} r={200} fill="#4caa4a" stroke="#fff" strokeWidth={8} />
        <rect x={420} y={1460} width={240} height={10} fill="#fff" />
        {Array.from({length: 5}).map((_, i) => <polygon key={i} points={`${430 + i * 46},1478 ${466 + i * 46},1478 ${448 + i * 46},1504`} fill="#fff" />)}
        <CarTop x={ox} y={oy} rot={((other + 1.2) * 180) / Math.PI + 180} color="#e0a92a" s={0.7} />
        <CarTop x={540} y={mine} s={0.7} />
        <SignPost code="A-12" x={880} y={1720} s={220} h={60} />
      </Asphalt>
      <Chip x={540} y={620} text="A-12 · ROTATÓRIA À FRENTE" k={appear(fr, 2)} color={YELLOW} fg={INK} size={42} />
      <Chip x={420} y={1760} text="PREFERÊNCIA: QUEM JÁ CIRCULA" k={appear(fr, pref)} color="#3BE08A" size={38} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== C8 quiz */
const Quiz: React.FC<{p: ShotP; q: string; code: SignCode; a: string; b: string; right: 'A' | 'B'; revealAt: number; askAt: number}> = ({q, code, a, b, right, revealAt, askAt}) => {
  const {frame: fr} = useShot();
  const shown = fr >= revealAt;
  const cd = Math.max(0, Math.ceil((revealAt - fr) / 30));
  const ring = clamp((revealAt - fr) / 90);
  const btn = (label: string, txt: string, ok: boolean) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, margin: '18px 0', padding: '18px 24px', borderRadius: 20, border: `4px solid ${shown ? (ok ? '#3BE08A' : '#d0d4da') : '#0e1a2b'}`, background: shown ? (ok ? '#e6fbef' : '#f2f3f5') : '#fff', opacity: shown && !ok ? 0.5 : 1}}>
      <span style={{width: 64, height: 64, borderRadius: 32, background: shown && ok ? '#3BE08A' : '#0e1a2b', color: '#fff', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{shown && ok ? '✓' : label}</span>
      <span style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 44, color: '#0e1a2b'}}>{txt}</span>
    </div>
  );
  return (
    <Stage>
      <div style={{position: 'absolute', left: 60, right: 60, top: 520, background: '#fff', borderRadius: 30, padding: '30px 40px 34px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', transform: `scale(${appear(fr, 0, 8)})`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '3px solid #e2e5ea', paddingBottom: 12}}>
          <span style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: RED}}>SIMULADO DETRAN</span>
          {!shown && fr >= askAt && (
            <span style={{position: 'relative', width: 80, height: 80}}>
              <svg width={80} height={80} style={{position: 'absolute', left: 0, top: 0}}>
                <circle cx={40} cy={40} r={34} stroke="#e2e5ea" strokeWidth={8} fill="none" />
                <circle cx={40} cy={40} r={34} stroke={RED} strokeWidth={8} fill="none" strokeDasharray={`${214 * ring} 214`} transform="rotate(-90 40 40)" />
              </svg>
              <span style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 40, color: '#0e1a2b'}}>{cd}</span>
            </span>
          )}
        </div>
        <div style={{display: 'flex', gap: 24, alignItems: 'center', marginTop: 20}}>
          <svg width={220} height={240} viewBox="-120 -120 240 260">
            <Sign code={code} x={0} y={0} s={200} />
          </svg>
          <div style={{flex: 1, fontFamily: HUD_FONT, fontWeight: 700, fontSize: 44, color: '#0e1a2b', lineHeight: 1.15}}>{q}</div>
        </div>
        {btn('A', a, right === 'A')}
        {btn('B', b, right === 'B')}
        {shown && <div style={{marginTop: 10, fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 48, color: '#1e9a4a', textAlign: 'center'}}>{code} · {SIGN_NAME[code]}</div>}
      </div>
    </Stage>
  );
};
export const C8Q1: React.FC<ShotP> = (p) => <Quiz p={p} q="Placa octogonal vermelha escrita PARE é…" code="R-1" a="REGULAMENTAÇÃO" b="ADVERTÊNCIA" right="A" askAt={lf(p, at('q1', 'Placa'))} revealAt={lf(p, at('q1', 'Regulamentação:'))} />;
export const C8Q2: React.FC<ShotP> = (p) => <Quiz p={p} q="De moto, ao ver esta placa, você deve…" code="A-28" a="ACELERAR PRA PASSAR LOGO" b="REDUZIR E FREAR SUAVE" right="B" askAt={0} revealAt={lf(p, at('q2', 'Reduzir'))} />;

/* =================================================================== C9 regra de ouro */
export const C9Ouro: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.05}>
      <Stage>
        <SignCard code="R-mold" x={290} y={900} s={340} k={pop(fr, 0)} name={false} />
        <SignCard code="A-mold" x={790} y={900} s={340} k={pop(fr, 6)} name={false} />
        <BigChip x={290} y={1290} label="BORDA VERMELHA" value="ORDEM" k={appear(fr, 10)} color={RED} fg="#fff" />
        <BigChip x={790} y={1290} label="FUNDO AMARELO" value="ALERTA" k={appear(fr, 20)} color={YELLOW} fg={INK} />
        <Stamp x={540} y={620} text="GUARDA ESSA" k={fr - 30} size={100} color="#1e9a4a" />
        <Bust outfit={DAVI_OUTFIT} cx={540} cy={1690} r={110} pose={{headTilt: -4}} expr={{smile: 0.8, halfSmile: 0.3}} />
      </Stage>
    </Rig>
  );
};

export {line};
