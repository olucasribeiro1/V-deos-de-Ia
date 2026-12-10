import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {CAPTION_FONT, HUD_FONT} from '../lib/fonts';
import {Sign, SignCode, SignPost, SIGN_NAME, RED as SRED, YELLOW, INK} from '../placas/signs';
import {CarSide, CarTop, MotoSide, MotoTop, Speedo} from '../placas/scenes';
import {ANA, DaviC, Juca, Lousa, Person, StreetSide, VOVO} from './cast';
import {Bubble, CaiNaProva, Chip, DAY, Finish, GREEN, Pegadinha, Rig, Row, SectionTag, ShotP, SoundWord, Stamp, Svg, Title, YEL, appear, clamp, easeOut, ev, kf, lerp, pop, useShot} from './kit';

const GRASS = '#3f8f4a';
const ASPH = '#3a3d44';

/** Code + name chip (HTML) next to a sign. */
const CodeTag: React.FC<{x: number; y: number; code: SignCode; k: number}> = ({x, y, code, k}) => {
  if (k <= 0) return null;
  const isR = code.startsWith('R');
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,0) scale(${clamp(k)})`, textAlign: 'center', width: 520}}>
      <span style={{display: 'inline-block', background: isR ? SRED : YELLOW, color: isR ? '#fff' : INK, fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 52, padding: '2px 22px', borderRadius: 12}}>{code}</span>
      <div style={{marginTop: 6, fontFamily: HUD_FONT, fontWeight: 700, fontSize: 30, color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,0.8)'}}>{SIGN_NAME[code]}</div>
    </div>
  );
};
/** Big sign popping (SVG) + tag. */
const BigSign: React.FC<{code: SignCode; x: number; y: number; s: number; k: number; value?: number; tag?: boolean}> = ({code, x, y, s, k, value, tag = true}) =>
  k <= 0 ? null : (
    <>
      <Svg>
        <g transform={`translate(${x},${y}) scale(${k}) translate(${-x},${-y})`}>
          <Sign code={code} x={x} y={y} s={s} value={value} />
        </g>
      </Svg>
      {tag && <CodeTag x={x} y={y + s * 0.6} code={code} k={k} />}
    </>
  );

/* =================================================================== 5 · regulamentação */

/** "Agora, as placas. Regulamentação tem borda vermelha…" */
export const S16Reg: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.05}>
      <Lousa color="#4a1020">
        <BigSign code="R-mold" x={560} y={470} s={420} k={pop(fr, 2)} tag={false} />
        <Row x={900} y={300} label="BORDA VERMELHA" k={appear(fr, ev(p, 'b5a', 'borda'))} />
        <Row x={900} y={420} label="ORDEM OU PROIBIÇÃO" k={appear(fr, ev(p, 'b5a', 'ordem'))} />
        <Row x={900} y={540} label="DESRESPEITOU = INFRAÇÃO" ok={false} k={appear(fr, ev(p, 'b5a', 'desrespeitar'))} />
      </Lousa>
      <SectionTag n={5} title="PLACAS DE REGULAMENTAÇÃO · MBST Vol. I" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** Top-down T junction for R-1 / R-2 (landscape). Car comes from the bottom. */
const Junction: React.FC<{code: 'R-1' | 'R-2'; carY: number; night?: boolean; look?: number}> = ({code, carY, night, look = 0}) => (
  <AbsoluteFill style={{background: night ? '#16301c' : GRASS}}>
    <Svg>
      <rect x={0} y={260} width={1920} height={300} fill={ASPH} />
      <rect x={810} y={560} width={300} height={520} fill={ASPH} />
      {Array.from({length: 12}).map((_, i) => <rect key={i} x={i * 170} y={405} width={90} height={10} fill="#f0e6a0" />)}
      <rect x={810} y={570} width={300} height={16} fill="#fff" />
      {code === 'R-2' && Array.from({length: 6}).map((_, i) => <polygon key={i} points={`${820 + i * 50},596 ${860 + i * 50},596 ${840 + i * 50},626`} fill="#fff" />)}
      <SignPost code={code} x={1200} y={680} s={170} h={50} />
      <CarTop x={960} y={carY} s={0.9} />
      {look > 0 && (
        <g opacity={look}>
          <path d={`M 960,${carY - 80} L 300,410`} stroke="#ffd23a" strokeWidth={6} strokeDasharray="16 12" />
          <path d={`M 960,${carY - 80} L 1620,410`} stroke="#ffd23a" strokeWidth={6} strokeDasharray="16 12" />
        </g>
      )}
      {night && <rect x={0} y={0} width={1920} height={1080} fill="#0a1030" opacity={0.45} />}
    </Svg>
  </AbsoluteFill>
);
/** "A R-1, octogonal, manda parar totalmente, mesmo às três da manhã…" — night, empty street, Davi stops; cricket; Juca thumbs up. */
export const S17R1: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const stop = ev(p, 'b5b', 'totalmente');
  const carY = lerp(1200, 700, kf(fr, [0, stop], [0, 1], easeOut));
  return (
    <Rig s0={1.04} s1={1.0}>
      <Junction code="R-1" carY={carY} night={fr >= ev(p, 'b5b', 'mesmo')} />
      <Svg>
        <Speedo x={260} y={760} v={Math.round(lerp(40, 0, kf(fr, [0, stop], [0, 1], easeOut)))} />
      </Svg>
      <Stamp x={1500} y={300} text="PAROU TOTALMENTE" k={fr - stop} size={70} color="#1e9a4a" />
      {fr >= ev(p, 'b5b', 'mesmo') && <Chip x={1500} y={160} text="🌙 3H DA MANHÃ · RUA VAZIA" k={1} size={36} color="#fff" />}
      {fr >= ev(p, 'b5b', 'vazia') && <SoundWord x={560} y={180} text="cri… cri…" k={fr - ev(p, 'b5b', 'vazia')} size={60} color="#fff" />}
      <Finish vignette={0.35} grain={0.04} />
    </Rig>
  );
};
/** "A R-2, o triângulo de ponta pra baixo, manda dar a preferência…" */
export const S18R2: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const slow = ev(p, 'b5b', 'reduz');
  const go = ev(p, 'b5b', 'vier');
  const carY = fr < go ? lerp(1200, 740, kf(fr, [0, slow + 6], [0, 1], easeOut)) : lerp(740, 300, kf(fr, [go, go + 24], [0, 1]));
  return (
    <Rig s0={1.04} s1={1.0}>
      <Junction code="R-2" carY={carY} look={kf(fr, [slow, slow + 6, go, go + 6], [0, 1, 1, 0])} />
      <CaiNaProva x={1700} y={250} k={fr - 10} />
      <Chip x={420} y={120} text="R-2 · REDUZ, OLHA E CEDE" k={appear(fr, 2)} color="#fff" fg={SRED} size={40} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** Curb scene, side view. */
const Curb: React.FC<{code: 'R-6a' | 'R-6c'; carX: number; t: number; children?: React.ReactNode}> = ({code, carX, t, children}) => (
  <AbsoluteFill>
    <StreetSide t={t} gy={740} />
    <Svg>
      <SignPost code={code} x={1500} y={620} s={200} h={260} />
      <CarSide x={carX} y={880} s={1.2} />
      {children}
    </Svg>
  </AbsoluteFill>
);
/** "R-6a é proibido estacionar, mas pode parar pra embarque e desembarque." — Ana gets out in 3 s ✓. */
export const S19R6a: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const park = kf(fr, [0, 16], [0, 1], easeOut);
  const leave = kf(fr, [ev(p, 'b5c', 'desembarque') + 10, p.dur], [0, 1], (x) => x * x);
  return (
    <Rig s0={1.04} s1={1.0}>
      <Curb code="R-6a" carX={lerp(-300, 760, park) + leave * 1400} t={t} />
      <Person outfit={ANA} x={lerp(860, 1100, kf(fr, [ev(p, 'b5c', 'parar'), ev(p, 'b5c', 'desembarque') + 6], [0, 1]))} y={690} height={330} light={DAY} pose={{facing: 0.5}} expr={{smile: 0.7}} />
      <Row x={60} y={150} label="PARAR (EMBARQUE/DESEMBARQUE)" k={appear(fr, ev(p, 'b5c', 'parar'))} />
      <Row x={60} y={260} label="ESTACIONAR" ok={false} k={appear(fr, ev(p, 'b5c', 'estacionar'))} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "R-6c é proibido parar e estacionar: nem pra deixar alguém descer." — the pastel gag. */
export const S20R6c: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const no = ev(p, 'b5c', 'parar', 1);
  const carX = lerp(-300, 760, kf(fr, [0, 14], [0, 1], easeOut));
  const drop = kf(fr, [no + 6, no + 20], [0, 1], (x) => x * x);
  return (
    <Rig s0={1.04} s1={1.0} impacts={[{at: no, amp: 10}]}>
      <Curb code="R-6c" carX={carX} t={t}>
        <g transform={`translate(1180,${lerp(540, 760, drop)}) rotate(${drop * 120})`}>
          <path d="M -60,0 Q 0,-50 60,0 Z" fill="#e8b04a" stroke="#a8742a" strokeWidth={5} />
        </g>
        <text x={1180} y={510} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={34} fill="#fff" opacity={1 - drop}>PASTEL 🥟</text>
      </Curb>
      <Row x={60} y={150} label="PARAR" ok={false} k={appear(fr, no)} />
      <Row x={60} y={260} label="ESTACIONAR" ok={false} k={appear(fr, no + 4)} />
      <Stamp x={760} y={480} text="✗" k={fr - no} size={160} />
      <Title x={1200} y={170} text="NEM PRA DEIXAR DESCER" k={appear(fr, ev(p, 'b5c', 'nem'))} size={58} color="#ff5a5a" />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "R-19 é a velocidade máxima permitida." */
export const S21R19: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  const v = Math.min(60, lerp(20, 78, kf(fr, [6, 30], [0, 1]))) - (fr > 30 ? Math.abs(Math.sin(fr * 1.7)) * 1.2 : 0);
  return (
    <Rig s0={1.0} s1={1.05}>
      <Lousa color="#4a1020">
        <BigSign code="R-19" x={600} y={440} s={360} k={pop(fr, 0)} />
        <Svg>
          <Speedo x={1300} y={480} v={v} limit={60} />
        </Svg>
      </Lousa>
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "R-7 proíbe ultrapassar." — two-lane road, rear car gives up. */
export const S22R7: React.FC<ShotP> = () => {
  const {frame: fr, t} = useShot();
  const tryK = kf(fr, [6, 18, 30], [0, 1, 0]);
  return (
    <Rig s0={1.0} s1={1.04}>
      <AbsoluteFill style={{background: GRASS}}>
        <Svg>
          <rect x={0} y={330} width={1920} height={420} fill={ASPH} />
          <rect x={0} y={532} width={1920} height={8} fill="#f2b200" />
          <rect x={0} y={548} width={1920} height={8} fill="#f2b200" />
          <g transform="translate(900,640) rotate(90)"><CarTop x={0} y={0} color="#e0a92a" s={0.8} /></g>
          <g transform={`translate(560,${640 - tryK * 210}) rotate(${90 - tryK * 18})`}><CarTop x={0} y={0} s={0.8} /></g>
          {tryK > 0.2 && <path d="M 640,620 C 760,520 860,450 1020,440" stroke="#ff3a3a" strokeWidth={14} fill="none" strokeDasharray="20 14" />}
        </Svg>
      </AbsoluteFill>
      <BigSign code="R-7" x={1500} y={230} s={220} k={pop(fr, 0)} />
      <Stamp x={1000} y={440} text="✗" k={fr - 16} size={120} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "R-28 avisa duplo sentido de circulação." */
export const S23R28: React.FC<ShotP> = () => {
  const {frame: fr, t} = useShot();
  return (
    <Rig s0={1.0} s1={1.04}>
      <AbsoluteFill style={{background: GRASS}}>
        <Svg>
          <rect x={0} y={330} width={1920} height={420} fill={ASPH} />
          {Array.from({length: 12}).map((_, i) => <rect key={i} x={i * 170} y={536} width={90} height={10} fill="#f0e6a0" />)}
          <g transform={`translate(${((t * 300) % 2300) - 200},640) rotate(90)`}><CarTop x={0} y={0} s={0.8} /></g>
          <g transform={`translate(${1920 - (((t * 260) % 2300) - 200)},440) rotate(-90)`}><CarTop x={0} y={0} color="#e0a92a" s={0.8} /></g>
          <g transform={`translate(1500,230) scale(${pop(fr, 0)})`}>
            <circle r={110} fill="#fff" stroke="#d8d8d8" strokeWidth={2} />
            <circle r={97} fill="#fff" stroke={SRED} strokeWidth={22} />
            <path d="M -24,50 L -24,-40 M -46,-18 L -24,-48 L -2,-18" stroke={INK} strokeWidth={14} fill="none" />
            <path d="M 24,-50 L 24,40 M 2,18 L 24,48 L 46,18" stroke={INK} strokeWidth={14} fill="none" />
          </g>
        </Svg>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 1500, top: 360, transform: `translateX(-50%) scale(${pop(fr, 0)})`, textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: SRED, color: '#fff', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 52, padding: '2px 22px', borderRadius: 12}}>R-28</span>
        <div style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 30, color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,0.8)'}}>DUPLO SENTIDO DE CIRCULAÇÃO</div>
      </div>
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "E a R-37 proíbe o trânsito de motocicletas…: de moto, nem entra." */
export const S24R37: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const back = ev(p, 'b5d', 'nem');
  const x = fr < back ? lerp(-200, 700, kf(fr, [0, 20], [0, 1], easeOut)) : lerp(700, 200, kf(fr, [back, back + 16], [0, 1]));
  return (
    <Rig s0={1.04} s1={1.0}>
      <AbsoluteFill style={{background: GRASS}}>
        <Svg>
          <rect x={0} y={350} width={1920} height={380} fill={ASPH} />
          <rect x={860} y={350} width={18} height={380} fill="#fff" />
          <g transform={`translate(${x},540) rotate(${fr < back ? 90 : 90 + 180 * kf(fr, [back, back + 10], [0, 1])})`}><MotoTop x={0} y={0} /></g>
        </Svg>
      </AbsoluteFill>
      <BigSign code="R-37" x={1350} y={260} s={260} k={pop(fr, 0)} />
      <Stamp x={860} y={540} text="✗" k={fr - 16} size={120} />
      <Title x={1350} y={900 - 200} text="🏍 MOTO NÃO ENTRA" k={appear(fr, back)} size={60} color="#ff5a5a" />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== 6 · advertência */

/** "Advertência é a placa amarela em losango…" */
export const S25Adv: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.05}>
      <Lousa color="#4a3a08">
        <BigSign code="A-mold" x={560} y={470} s={440} k={pop(fr, 2)} tag={false} />
        <Row x={900} y={300} label="AMARELA, EM LOSANGO" k={appear(fr, ev(p, 'b6a', 'amarela'))} />
        <Row x={900} y={420} label="AVISA PERIGO À FRENTE" k={appear(fr, ev(p, 'b6a', 'avisa'))} />
        <Row x={900} y={540} label="REDUZA E REDOBRE A ATENÇÃO" k={appear(fr, ev(p, 'b6a', 'reduzir'))} />
      </Lousa>
      <SectionTag n={6} title="PLACAS DE ADVERTÊNCIA · MBST Vol. II" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** Road profile with bump / dip. */
const Profile: React.FC<{kind: 'bump' | 'dip'; mx: number; brake: number; dummy?: number}> = ({kind, mx, brake, dummy = -1}) => {
  const gy = 760;
  const sign = kind === 'bump' ? -1 : 1;
  const shape = `M 0,${gy} L 1000,${gy} Q 1120,${gy + sign * 110} 1240,${gy} L 1920,${gy} L 1920,1080 L 0,1080 Z`;
  const yAt = (x: number) => (x > 1000 && x < 1240 ? gy + sign * 110 * 2 * ((x - 1000) / 240) * (1 - (x - 1000) / 240) : gy);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#8fcff5, #d9efff 70%)'}}>
      <Svg>
        <path d={shape} fill={ASPH} />
        <rect x={0} y={gy + 50} width={1920} height={400} fill="#6a5a44" />
        <rect x={620} y={gy - 8} width={360} height={8} fill={GREEN} opacity={brake} />
        <text x={800} y={gy + 110} textAnchor="middle" fontFamily={HUD_FONT} fontWeight={700} fontSize={40} fill={GREEN} opacity={brake}>FREIE AQUI</text>
        <SignPost code={kind === 'bump' ? 'A-18' : 'A-19'} x={400} y={gy} s={190} h={240} />
        <MotoSide x={mx} y={yAt(mx)} s={0.9} />
        {dummy >= 0 && (
          <g transform={`translate(${lerp(900, 1900, dummy)},${gy - 120 - Math.sin(dummy * Math.PI) * 320}) rotate(${dummy * 540})`}>
            <circle cy={-50} r={26} fill="#f2c200" />
            <rect x={-20} y={-24} width={40} height={60} rx={10} fill="#f2c200" />
            <path d="M -20,0 L -50,-30 M 20,0 L 50,-30 M -10,36 L -30,70 M 10,36 L 30,70" stroke="#f2c200" strokeWidth={12} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};
/** "A-18 é saliência ou lombada. A-19 é depressão. Freie antes, não em cima. De moto, passe com a moto reta." */
export const S26Lombada: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const dip = fr >= ev(p, 'b6b', 'a', 1);
  const brakeAt = ev(p, 'b6b', 'freie');
  const mx = lerp(-200, 1700, kf(fr, [0, p.dur], [0, 1], (x) => x * (2 - x)));
  const gag = ev(p, 'b6b', 'cima');
  const dummy = fr >= gag && fr < gag + 30 ? (fr - gag) / 30 : -1;
  return (
    <Rig s0={1.04} s1={1.0}>
      <Profile kind={dip ? 'dip' : 'bump'} mx={mx} brake={appear(fr, brakeAt)} dummy={dummy} />
      {dummy >= 0 && <Chip x={1500} y={200} text="COMO NÃO FAZER 🎭" k={1} color="#ff5a5a" fg="#fff" size={40} />}
      <Chip x={960} y={120} text={dip ? 'A-19 · DEPRESSÃO' : 'A-18 · SALIÊNCIA OU LOMBADA'} k={1} color={YELLOW} fg={INK} size={44} />
      <Chip x={1500} y={330} text="🏍 MOTO RETA" k={appear(fr, ev(p, 'b6b', 'reta'))} color={GREEN} size={40} />
      <Finish vignette={0.25} grain={0.04} />
    </Rig>
  );
};

/** "A-28 é pista escorregadia." — rain, moto leaning, grip meter falls. */
export const S27A28: React.FC<ShotP> = () => {
  const {frame: fr, t} = useShot();
  const grip = lerp(1, 0.35, kf(fr, [10, 40], [0, 1]));
  return (
    <Rig s0={1.0} s1={1.05}>
      <StreetSide t={t} rain={1} px={-fr * 18} />
      <Svg>
        <SignPost code="A-28" x={300} y={620} s={190} h={240} />
        <MotoSide x={1100} y={860} lean={-16 + Math.sin(t * 2) * 3} s={0.95} />
      </Svg>
      <div style={{position: 'absolute', left: 1420, top: 60, width: 440, background: 'rgba(14,26,43,0.88)', borderRadius: 18, padding: '14px 20px', color: '#fff', fontFamily: HUD_FONT, fontWeight: 700}}>
        <div style={{fontSize: 30, letterSpacing: 2}}>ADERÊNCIA DO PNEU</div>
        <div style={{height: 30, borderRadius: 15, background: 'rgba(255,255,255,0.15)', overflow: 'hidden', marginTop: 8}}>
          <div style={{width: `${grip * 100}%`, height: '100%', background: grip > 0.6 ? GREEN : YEL}} />
        </div>
      </div>
      <Chip x={420} y={120} text="A-28 · PISTA ESCORREGADIA" k={1} color={YELLOW} fg={INK} size={42} />
      <Finish vignette={0.35} grain={0.05} />
    </Rig>
  );
};
/** "A-29 é projeção de cascalho." — gravel flies from the car ahead into Davi's helmet: "plim". */
export const S28A29: React.FC<ShotP> = () => {
  const {frame: fr, t} = useShot();
  return (
    <Rig s0={1.0} s1={1.04}>
      <AbsoluteFill style={{background: 'linear-gradient(#8fcff5, #d9efff 65%)'}}>
        <Svg>
          <rect x={0} y={660} width={1920} height={420} fill="#7a6a58" />
          {Array.from({length: 70}).map((_, i) => <circle key={i} cx={random(`gx${i}`) * 1920} cy={670 + random(`gy${i}`) * 400} r={4 + random(`gr${i}`) * 5} fill="#a89880" />)}
          <SignPost code="A-29" x={260} y={660} s={180} h={220} />
          <CarSide x={1450} y={840} s={0.9} />
          {Array.from({length: 10}).map((_, i) => {
            const u = (t * 1.8 + i / 10) % 1;
            return <circle key={i} cx={1340 - u * 420} cy={810 - Math.sin(u * Math.PI) * 200} r={8} fill="#6a5a44" />;
          })}
          <MotoSide x={820} y={860} s={0.9} />
        </Svg>
      </AbsoluteFill>
      <SoundWord x={840} y={500} text="PLIM!" k={(fr % 30) - 10} size={70} color="#fff" />
      <Chip x={420} y={120} text="A-29 · PROJEÇÃO DE CASCALHO" k={1} color={YELLOW} fg={INK} size={42} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "Na primeira chuva depois de dias secos, o asfalto fica ensaboado de óleo: freie com suavidade…" */
export const S29Chuva: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const gap = lerp(300, 620, kf(fr, [ev(p, 'b6c', 'aumente'), p.dur], [0, 1]));
  return (
    <Rig s0={1.0} s1={1.04}>
      <StreetSide t={t} rain={1} px={-fr * 18} />
      <Svg>
        {Array.from({length: 6}).map((_, i) => <ellipse key={i} cx={200 + i * 320} cy={800 + (i % 2) * 50} rx={120} ry={16} fill="url(#oil)" opacity={0.7} />)}
        <defs>
          <linearGradient id="oil" x1="0" x2="1">
            <stop offset="0" stopColor="#ff4a9a" />
            <stop offset="0.5" stopColor="#4affd0" />
            <stop offset="1" stopColor="#ffd23a" />
          </linearGradient>
        </defs>
        <CarSide x={1500} y={860} s={0.9} />
        <MotoSide x={1500 - gap - 180} y={860} s={0.9} />
        <line x1={1500 - gap - 80} y1={900} x2={1350} y2={900} stroke={GREEN} strokeWidth={8} />
      </Svg>
      <Chip x={960} y={120} text="🛢 1ª CHUVA = ÓLEO NO ASFALTO" k={appear(fr, 2)} color="#fff" size={42} />
      <Row x={60} y={220} label="FREIO SUAVE" k={appear(fr, ev(p, 'b6c', 'freie'))} />
      <Row x={60} y={330} label="FREAR INCLINADO NA CURVA" ok={false} k={appear(fr, ev(p, 'b6c', 'inclinado'))} />
      <Row x={60} y={440} label="MAIS DISTÂNCIA" k={appear(fr, ev(p, 'b6c', 'aumente'))} />
      <Finish vignette={0.35} grain={0.05} />
    </Rig>
  );
};

/** "A-1a avisa curva acentuada à esquerda." */
export const S30Curva: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  const u = kf(fr, [0, 60], [0, 1], (x) => x);
  const pt = (v: number) => (v < 0.45 ? {x: 1100, y: lerp(1150, 640, v / 0.45), r: 0} : (() => { const a = ((v - 0.45) / 0.55) * (Math.PI / 2); return {x: 800 + Math.cos(a) * 300, y: 640 - Math.sin(a) * 300, r: -(a * 180) / Math.PI}; })());
  const c = pt(u);
  return (
    <Rig s0={1.0} s1={1.05}>
      <AbsoluteFill style={{background: GRASS}}>
        <Svg>
          <path d="M 1100,1200 L 1100,640 A 300 300 0 0 0 800,340 L -100,340" stroke={ASPH} strokeWidth={240} fill="none" />
          <path d="M 1100,1200 L 1100,640 A 300 300 0 0 0 800,340 L -100,340" stroke="#f0e6a0" strokeWidth={8} fill="none" strokeDasharray="40 30" />
          <CarTop x={c.x + 55 * Math.cos((-c.r * Math.PI) / 180)} y={c.y + 55 * Math.sin((-c.r * Math.PI) / 180) * (c.r === 0 ? 0 : 1)} rot={c.r} s={0.7} />
          <SignPost code="A-1a" x={1450} y={760} s={200} h={60} />
        </Svg>
      </AbsoluteFill>
      <Chip x={1450} y={160} text="A-1a · CURVA ACENTUADA À ESQUERDA" k={1} color={YELLOW} fg={INK} size={38} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "A-21a, estreitamento de pista ao centro." */
export const S31Estreito: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  const x = lerp(-100, 1900, kf(fr, [0, 60], [0, 1], (v) => v));
  return (
    <Rig s0={1.0} s1={1.05}>
      <AbsoluteFill style={{background: GRASS}}>
        <Svg>
          <path d="M 0,240 L 700,240 L 1000,400 L 1920,400 L 1920,680 L 1000,680 L 700,840 L 0,840 Z" fill={ASPH} />
          <path d="M 0,240 L 700,240 L 1000,400 L 1920,400 M 0,840 L 700,840 L 1000,680 L 1920,680" stroke="#fff" strokeWidth={10} fill="none" />
          <rect x={0} y={535} width={1920} height={10} fill="#f0e6a0" />
          <g transform={`translate(${x},${x < 700 ? 690 : x < 1000 ? lerp(690, 610, (x - 700) / 300) : 610}) rotate(90)`}><CarTop x={0} y={0} s={0.7} /></g>
          <SignPost code="A-21a" x={420} y={180} s={170} h={30} />
        </Svg>
      </AbsoluteFill>
      <Chip x={1350} y={160} text="A-21a · ESTREITAMENTO AO CENTRO" k={1} color={YELLOW} fg={INK} size={40} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** Top-down roundabout. */
const Roundabout: React.FC<{fr: number; mineX: number}> = ({fr, mineX}) => {
  const a = (fr / 30) * 1.3;
  return (
    <AbsoluteFill style={{background: GRASS}}>
      <Svg>
        <circle cx={960} cy={540} r={360} fill={ASPH} />
        <rect x={0} y={420} width={1920} height={240} fill={ASPH} />
        <circle cx={960} cy={540} r={190} fill="#4caa4a" stroke="#fff" strokeWidth={8} />
        <rect x={560} y={420} width={10} height={240} fill="#fff" />
        <g transform={`translate(${960 + Math.cos(a + 2.4) * 275},${540 + Math.sin(a + 2.4) * 275}) rotate(${((a + 2.4) * 180) / Math.PI + 180})`}><CarTop x={0} y={0} color="#e0a92a" s={0.6} /></g>
        <g transform={`translate(${mineX},600) rotate(90)`}><CarTop x={0} y={0} s={0.6} /></g>
        <SignPost code="A-12" x={300} y={360} s={170} h={30} />
      </Svg>
    </AbsoluteFill>
  );
};
/** "E a A-12, interseção em círculo: a famosa rotatória." */
export const S32A12: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.04}>
      <Roundabout fr={fr} mineX={lerp(-100, 480, kf(fr, [0, 24], [0, 1], easeOut))} />
      <Chip x={1500} y={120} text="A-12 · INTERSEÇÃO EM CÍRCULO" k={1} color={YELLOW} fg={INK} size={40} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== 7 · preferência e pedestre */

/** "Cruzamento sem placa e sem semáforo? A preferência é de quem vem pela direita." */
export const S33Direita: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const rule = ev(p, 'b7a', 'direita');
  const other = fr < rule ? 1500 : lerp(1500, 200, kf(fr, [rule, rule + 30], [0, 1]));
  return (
    <Rig s0={1.0} s1={1.04}>
      <AbsoluteFill style={{background: GRASS}}>
        <Svg>
          <rect x={0} y={380} width={1920} height={320} fill={ASPH} />
          <rect x={800} y={0} width={320} height={1080} fill={ASPH} />
          <g transform="translate(1040,900)"><CarTop x={0} y={0} s={0.75} /></g>
          <g transform={`translate(${other},460) rotate(-90)`}><CarTop x={0} y={0} color="#e0a92a" s={0.75} /></g>
          {fr >= rule && <path d="M 1480,460 L 1260,460 M 1300,420 L 1250,460 L 1300,500" stroke={GREEN} strokeWidth={16} fill="none" />}
        </Svg>
      </AbsoluteFill>
      <Chip x={420} y={120} text="SEM PLACA E SEM SEMÁFORO" k={appear(fr, 2)} color="#fff" size={40} />
      <Title x={1450} y={820} text="➡ QUEM VEM PELA DIREITA" k={appear(fr, rule)} size={60} color={GREEN} />
      <SectionTag n={7} title="PREFERÊNCIA · CTB art. 29" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "Na rotatória, de quem já está circulando nela." */
export const S34Rotatoria: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.04}>
      <Roundabout fr={fr} mineX={lerp(200, 480, kf(fr, [0, 20], [0, 1], easeOut))} />
      <Title x={960} y={120} text="ROTATÓRIA: QUEM JÁ CIRCULA" k={appear(fr, 4)} size={60} color={GREEN} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "E o pedestre… gravíssima." — grandma crosses, waves mid-crossing, Davi waves back, Juca cries with pride. */
export const S35Pedestre: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const walk = kf(fr, [0, p.dur], [0, 1], (x) => x);
  const wave = fr > p.dur * 0.35 && fr < p.dur * 0.6;
  return (
    <Rig s0={1.0} s1={1.05}>
      <StreetSide t={t} gy={700} />
      <Svg>
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={1180 + i * 40} y={710} width={24} height={370} fill="#fff" />)}
        <CarSide x={860} y={880} s={1.0} />
      </Svg>
      <Person outfit={VOVO} x={lerp(1200, 1500, wave ? 0.45 : walk)} y={850} height={400} light={DAY} pose={wave ? {shR: 160 + Math.sin(t * 9) * 15, elR: -20, facing: -0.5} : {hipL: Math.sin(t * 5) * 10, hipR: -Math.sin(t * 5) * 10}} expr={{smile: 0.8}} />
      {wave && <Bubble x={1360} y={440} w={260} text="Oi, querido!" k={1} size={32} />}
      <Bubble x={860} y={640} w={300} text={wave ? 'Oi, vó! 👋' : '(esperando 😊)'} k={1} size={30} />
      <Juca x={180} y={1060} height={520} light={DAY} pose={{shL: -150, elL: -30}} expr={{smile: 0.6, blink: 0.6, browTilt: 0.8}} />
      {wave && <SoundWord x={180} y={420} text="😭 ORGULHO" k={fr - Math.round(p.dur * 0.35)} size={50} color="#9fe6ff" />}
      <Title x={1500} y={140} text="PEDESTRE NA FAIXA = PRIORIDADE" k={appear(fr, ev(p, 'b7b', 'prioridade'))} size={50} color={GREEN} />
      <Stamp x={1500} y={300} text="NÃO DAR PREFERÊNCIA = GRAVÍSSIMA" k={fr - ev(p, 'b7b', 'gravíssima')} size={44} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
