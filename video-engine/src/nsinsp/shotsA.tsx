import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, PipeCut, Robot, ShaftSection, StreetSection, Worker} from './art';
import {Big, BigChip, Callout, Check, Chip, CutFlash, DAY, Finish, Glow, GrowFrame, Panel, Photo, RealV, Rig, RobotMonitor, ShotP, SoundWord, Stamp, Sticker, SUN, Svg, Talker, Tint, YEL, appear, clamp, easeOut, ev, kf, lerp, useShot} from './kit';

/* =================================================================== L1 — a cidade escondida */

/** "Embaixo de cada rua tem quilômetros de cano que ninguém vê." — orla street; x-ray scan reveals the sewer network below. */
export const S01Xray: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const x = kf(fr, [ev(p, 'L1', 4), ev(p, 'L1', 8)], [0, 1]);
  const scanY = lerp(1000, 1920, x);
  return (
    <Rig s0={1.0} s1={1.12} oy={1300}>
      <StreetSection t={t} xray={x} gy={1000} />
      <Svg>
        {x > 0 && x < 1 && <rect x={0} y={scanY - 8} width={1080} height={16} fill="#7fe6ff" opacity={0.9} style={{filter: 'blur(3px)'}} />}
      </Svg>
      <Chip x={540} y={620} text="REDE DE ESGOTO · INVISÍVEL" k={appear(fr, ev(p, 'L1', 7))} color="#7fe6ff" size={42} />
      <Finish vignette={0.35} grain={0.04} />
    </Rig>
  );
};

/** "Quando um deles entope ou racha, o esgoto vai parar no rio, na praia..." — crack + dark plume reaching the sea. */
export const S02Vaza: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const leak = kf(fr, [ev(p, 'L1', 16), ev(p, 'L1', 24) + 10], [0, 1]);
  return (
    <Rig s0={1.15} s1={1.05} oy={1350} x0={-40} x1={0} impacts={[{at: ev(p, 'L1', 16), amp: 8}]}>
      <StreetSection t={t} gy={1000} leak={leak} />
      <Chip x={540} y={620} text="⚠ VAZAMENTO" k={appear(fr, ev(p, 'L1', 16))} color="#e8443a" fg="#fff" size={46} />
      <Finish vignette={0.4} grain={0.04} />
    </Rig>
  );
};

/** "...e na sua casa." — the house above gets the stain too. */
export const S03Casa: React.FC<ShotP> = () => {
  const {frame: fr, t} = useShot();
  return (
    <Rig s0={1.25} s1={1.35} ox={330} oy={950}>
      <StreetSection t={t} gy={1000} leak={1} house={1} />
      <Svg>
        <circle cx={330} cy={860} r={kf(fr, [0, 12], [0, 140])} fill="#4a3a12" opacity={0.35} />
      </Svg>
      <SoundWord x={330} y={640} text="ECA!" k={fr - 4} size={110} color="#b8e05a" />
      <Finish vignette={0.45} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== L2 — Davi apresenta */

/** "Oi, eu sou o Davi." — presenter on the orla, the NORTESUL seal on his chest. */
export const S04Oi: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const wave = Math.sin(t * 9) * 18;
  return (
    <Rig s0={1.08} s1={1.0}>
      <StreetSection t={t} gy={1500} xray={0} sea />
      <Talker p={p} x={540} y={1840} height={1350} light={SUN} pose={{shR: fr < 40 ? 150 + wave : 20, elR: -30, facing: 0.05}} expr={{smile: 0.6}} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "Hoje eu vou te mostrar como a Nortesul cuida dessa cidade escondida," — the seal pops beside Davi. */
export const S05Selo: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const k = appear(fr, ev(p, 'L2', 12) - 2, 10);
  return (
    <Rig s0={1.0} s1={1.08} x0={-30} x1={0}>
      <StreetSection t={t} gy={1500} xray={0} />
      <Talker p={p} x={360} y={1860} height={1250} light={SUN} pose={{shR: 95, elR: -20, facing: 0.35}} expr={{smile: 0.5, lookX: 0.6}} />
      {k > 0 && (
        <Img src={staticFile('nsinsp/selo.png')} style={{position: 'absolute', left: 760 - 220, top: 900 - 220, width: 440, height: 440, transform: `scale(${lerp(0.3, 1, easeOut(k))}) rotate(${(1 - k) * -40}deg)`, opacity: clamp(k * 2), filter: 'drop-shadow(0 16px 30px rgba(0,0,0,0.35))'}} />
      )}
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "com tecnologia, e sem quebrar a rua." — 2D → real: a tablet window grows into the real team photo; Davi stands in it. */
export const S06Real: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const g = kf(fr, [0, 16], [0, 1]);
  return (
    <AbsoluteFill>
      <GrowFrame k={g} bg={<StreetSection t={t} gy={1500} xray={0} />}>
        <Photo src="foto-placa.jpg" z={[1.12, 1.2]} oy={40} />
      </GrowFrame>
      {g > 0.95 && <Talker p={p} x={860} y={1880} height={1050} sticker light={SUN} pose={{shL: -95, elL: 10, facing: -0.4}} expr={{smile: 0.5, lookX: -0.6}} />}
      <Check x={70} y={600} text="COM TECNOLOGIA" k={appear(fr, ev(p, 'L2', 18))} />
      <Check x={70} y={720} text="SEM QUEBRAR A RUA" k={appear(fr, ev(p, 'L2', 20))} />
      <Finish vignette={0.3} grain={0.04} />
    </AbsoluteFill>
  );
};

/* =================================================================== L3 — antigamente */

/** "Antigamente, pra saber o que tinha dentro do cano, alguém tinha que descer no poço." — sepia: a worker climbs down the shaft. */
export const S07Antes: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const d = kf(fr, [ev(p, 'L3', 9), p.dur], [0, 1], (x) => x);
  const climb = Math.sin(t * 6);
  return (
    <Rig s0={1.0} s1={1.1} oy={900}>
      <ShaftSection t={t} light={0.4} />
      <Worker x={600} y={lerp(900, 1500, d)} height={760} pose={{shL: 150 + climb * 10, elL: -20, shR: 160 - climb * 10, elR: -20, hipL: -30 + climb * 20, knL: 40, hipR: -10 - climb * 20, knR: 30, facing: 0.5}} expr={{browTilt: 0.6, smile: -0.4}} />
      <Tint c="#6a4a20" o={0.25} />
      <Chip x={540} y={600} text="ANTIGAMENTE" k={appear(fr, 2)} color="#c8a46a" size={48} />
      <Finish vignette={0.6} grain={0.12} />
    </Rig>
  );
};

/** "Espaço apertado, pouco ar, gás tóxico. Perigoso." — gas rises, O2 meter drops, PERIGOSO stamp. */
export const S08Gas: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const gas = kf(fr, [ev(p, 'L3', 19) - 6, ev(p, 'L3', 19) + 10], [0, 1]);
  const o2 = Math.round(lerp(21, 16, kf(fr, [ev(p, 'L3', 17), ev(p, 'L3', 18) + 10], [0, 1])) * 10) / 10;
  return (
    <>
    <Rig s0={1.25} s1={1.4} oy={1450} impacts={[{at: ev(p, 'L3', 21), amp: 12}]}>
      <ShaftSection t={t} gas={gas} light={0.25} />
      <Worker x={560} y={1740} height={760} pose={{shL: 40, elL: -100, shR: -40, elR: 100, facing: 0.2, headTilt: -8}} expr={{eyesWide: 0.8, browTilt: 0.8, smile: -0.6, mouthOpen: 0.3}} />
      <Tint c="#9ac83a" o={0.12 * gas} />
      <Finish vignette={0.65} grain={0.1} />
    </Rig>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 60, top: 560, padding: '14px 22px', borderRadius: 18, background: 'rgba(20,10,10,0.75)', border: `3px solid ${o2 < 19.5 ? '#ff5a5a' : '#3be08a'}`, color: '#fff', fontFamily: 'Roboto Condensed', fontWeight: 700}}>
          <div style={{fontSize: 24, letterSpacing: 3}}>OXIGÊNIO</div>
          <div style={{fontFamily: 'Oswald', fontSize: 64, color: o2 < 19.5 ? '#ff5a5a' : '#3be08a'}}>{o2.toFixed(1).replace('.', ',')}%</div>
        </div>
        {gas > 0.3 && <Chip x={760} y={640} text="☠ GÁS TÓXICO (H₂S)" k={gas} color="#9ac83a" size={40} />}
        <Stamp x={540} y={1180} text="PERIGOSO" k={fr - ev(p, 'L3', 21)} size={120} />
      </AbsoluteFill>
    </>
  );
};

/* =================================================================== L4 — câmera periscópio (REAL) */

/** "Hoje, quem desce é a câmera." — real: the camera pole goes down the manhole (pátio clip). */
export const S09Hoje: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <AbsoluteFill>
      <GrowFrame k={kf(fr, [0, 10], [0.55, 1])} bg={<AbsoluteFill style={{background: '#0d2a52'}} />}>
        <RealV src="patio.mp4" at={9.0} zoom={[1.0, 1.1]} oy={900} />
      </GrowFrame>
      <Callout x={600} y={1120} r={80} tx={540} ty={700} text="CÂMERA DESCE" k={appear(fr, ev(p, 'L4', 2))} />
      <Finish vignette={0.3} grain={0.05} />
    </AbsoluteFill>
  );
};

/** "A câmera periscópio entra no poço" — real photo of the technician holding the red camera; Davi points at it. */
export const S10Periscopio: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <AbsoluteFill>
      <Photo src="foto-periscopio.jpg" z={[1.02, 1.1]} ox={55} oy={62} />
      <Talker p={p} x={210} y={1900} height={900} sticker light={SUN} pose={{shR: 70, elR: -40, facing: 0.5}} expr={{smile: 0.5, lookX: 0.7}} />
      <Callout x={680} y={1230} r={110} tx={760} ty={640} text="CÂMERA PERISCÓPIO" k={appear(fr, ev(p, 'L4', 7))} />
      <Finish vignette={0.3} grain={0.05} />
    </AbsoluteFill>
  );
};

/** "presa num bastão de carbono," — real (gramado clip): the long pole lowering. */
export const S11Bastao: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <AbsoluteFill>
      <RealV src="gramado.mp4" at={8.5} zoom={[1.0, 1.08]} />
      <Callout x={600} y={760} r={70} tx={760} ty={600} text="BASTÃO DE CARBONO" k={appear(fr, ev(p, 'L4', 14))} />
      <Finish vignette={0.3} grain={0.05} />
    </AbsoluteFill>
  );
};

/** "com zoom e luz de LED," — close crop on the camera head (photo): two LEDs + lens. */
export const S12Led: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const led = 0.5 + 0.5 * Math.abs(Math.sin(t * 6));
  return (
    <AbsoluteFill>
      <Photo src="foto-periscopio.jpg" z={[2.3, 2.6]} ox={59} oy={63} />
      <Svg>
        <Glow x={594} y={1271} r={90} color="#fffbe0" o={0.45 * led * appear(fr, ev(p, 'L4', 19))} />
        <Glow x={729} y={1271} r={90} color="#fffbe0" o={0.45 * led * appear(fr, ev(p, 'L4', 19))} />
      </Svg>
      <BigChip x={540} y={1700} label="CÂMERA" value="ZOOM + LED" k={appear(fr, ev(p, 'L4', 17))} />
      <Finish vignette={0.35} grain={0.05} />
    </AbsoluteFill>
  );
};

/** "e enxerga o cano sem ninguém entrar." — real close: camera inside the manhole (gramado). */
export const S13Ninguem: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <AbsoluteFill>
      <RealV src="gramado.mp4" at={13.5} zoom={[1.05, 1.15]} oy={1100} />
      <Check x={70} y={1640} text="NINGUÉM DENTRO DO POÇO" k={appear(fr, ev(p, 'L4', 27))} />
      <Finish vignette={0.3} grain={0.05} />
    </AbsoluteFill>
  );
};

/* =================================================================== L5 — robô (REAL) */

/** "Quando precisa ir mais longe," — quick animated cutaway: a robot crawler enters the pipe (transition to real). */
export const S14RoboAnim: React.FC<ShotP> = () => {
  const {frame: fr, t} = useShot();
  const x = lerp(-200, 760, kf(fr, [0, 40], [0, 1], (v) => v));
  return (
    <Rig s0={1.0} s1={1.25} ox={900} oy={1000} ease={(v) => v * v}>
      <AbsoluteFill style={{background: C.soil0}} />
      <Svg>
        <PipeCut cy={1000} r={190} t={t} sewage={0.2} />
        <Robot x={x} y={1150} s={1.1} t={t} />
      </Svg>
      <Finish vignette={0.5} grain={0.05} />
      <CutFlash at={0} frames={4} />
    </Rig>
  );
};

/** "entra o robô." — real: from the street into the manhole / pipe mouth (robot cam). */
export const S15RoboEntra: React.FC<ShotP> = () => (
  <AbsoluteFill>
    <RobotMonitor at={26} zoom={[1.0, 1.25]} k={1} label="CÂMERA ROBÔ · EMBASA" />
    <Finish vignette={0.3} grain={0.04} />
  </AbsoluteFill>
);

/** "Ele percorre a tubulação filmando tudo," — real travel footage in the monitor; Davi points from below. */
export const S16Percorre: React.FC<ShotP> = (p) => (
  <AbsoluteFill>
    <RobotMonitor at={56} y={700} zoom={[1.0, 1.12]} />
    <Talker p={p} x={540} y={2150} height={1150} sticker light={DAY} pose={{shR: 160, elR: -20, facing: 0.1}} expr={{smile: 0.5, lookY: -0.8}} />
    <Finish vignette={0.3} grain={0.04} />
  </AbsoluteFill>
);

/** "e marca na tela a profundidade, a distância e a inclinação." — real: zoom into the on-screen telemetry with highlight boxes. */
export const S17Telemetria: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const b = (n: number) => appear(fr, ev(p, 'L5', n));
  return (
    <AbsoluteFill>
      <RobotMonitor at={80} y={700} zoom={[1.0, 1.0]} />
      <AbsoluteFill>
        <BigChip x={540} y={1240} label="PROFUNDIDADE" value="1,20 m" k={b(19)} color="#7fe6ff" />
        <BigChip x={290} y={1700} label="DISTÂNCIA" value="14 m" k={b(21)} color="#ffd23a" />
        <BigChip x={790} y={1700} label="INCLINAÇÃO" value="−3°" k={b(24)} color="#3be08a" />
      </AbsoluteFill>
      <Finish vignette={0.3} grain={0.04} />
    </AbsoluteFill>
  );
};

/* =================================================================== L6 — defeitos */

const DEFECTS = [
  {w: 0, label: 'TRINCA', m: '14,0 m', c: '#ff5a5a'},
  {w: 1, label: 'RAIZ', m: '22,5 m', c: '#c8945a'},
  {w: 2, label: 'GORDURA', m: '31,0 m', c: '#ffd23a'},
  {w: 4, label: 'DESLOCAMENTO', m: '38,2 m', c: '#7fe6ff'},
];
/** "Trinca, raiz, gordura, cano deslocado:" — animated defect catalogue, one per word. */
export const S18Defeitos: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  return (
    <Rig s0={1.0} s1={1.06}>
      <AbsoluteFill style={{background: C.soil0}} />
      <Svg>
        <PipeCut cy={1060} r={210} t={t} cracks={fr >= ev(p, 'L6', 0)} roots={fr >= ev(p, 'L6', 1)} grease={fr >= ev(p, 'L6', 2)} offset={fr >= ev(p, 'L6', 4)} sewage={0.25} />
      </Svg>
      <AbsoluteFill>
        {DEFECTS.map((d, i) => {
          const k = appear(fr, ev(p, 'L6', d.w));
          const x = [260, 330, 600, 810][i];
          const y = [780, 1350, 1360, 760][i];
          return <Callout key={i} x={x} y={i === 0 || i === 3 ? 840 : 1240} r={50} tx={x} ty={y} text={d.label} k={k} color={d.c} />;
        })}
      </AbsoluteFill>
      <Finish vignette={0.45} grain={0.05} />
    </Rig>
  );
};

/** "cada defeito fica registrado no lugar exato," — schematic pipe map with distance pins. */
export const S19Mapa: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.05}>
      <Panel title="RELATÓRIO DA INSPEÇÃO" k={appear(fr, 0)} bg="radial-gradient(ellipse 80% 60% at 50% 50%, #123a6a, #06142a)" />
      <Svg>
        <line x1={120} y1={1000} x2={960} y2={1000} stroke="#9fb4c8" strokeWidth={30} strokeLinecap="round" />
        <circle cx={120} cy={1000} r={40} fill="#0d2a52" stroke="#9fb4c8" strokeWidth={8} />
        <circle cx={960} cy={1000} r={40} fill="#0d2a52" stroke="#9fb4c8" strokeWidth={8} />
        <text x={120} y={1090} textAnchor="middle" fontFamily="Oswald" fontSize={36} fill="#9fb4c8">PV 11</text>
        <text x={960} y={1090} textAnchor="middle" fontFamily="Oswald" fontSize={36} fill="#9fb4c8">PV 12</text>
        {DEFECTS.map((d, i) => {
          const k = appear(fr, 4 + i * 6, 6);
          const x = 120 + (840 * parseFloat(d.m.replace(',', '.'))) / 45;
          return (
            <g key={i} opacity={k} transform={`translate(${x},${1000 - 30 * k})`}>
              <path d="M 0,0 C -30,-40 -30,-80 0,-80 C 30,-80 30,-40 0,0 Z" fill={d.c} transform="translate(0,-10)" />
              <text y={-110 - (i % 2) * 70} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={34} fill="#fff">{d.label}</text>
              <text y={-74 - (i % 2) * 70} textAnchor="middle" fontFamily="Roboto Condensed" fontWeight={700} fontSize={30} fill={d.c}>{d.m}</text>
            </g>
          );
        })}
      </Svg>
      <Chip x={540} y={1250} text="📍 LUGAR EXATO" k={appear(fr, ev(p, 'L6', 10))} size={46} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center', fontFamily: 'Roboto Condensed', fontSize: 26, color: '#9fb4c8', letterSpacing: 3}}>ILUSTRAÇÃO</div>
      <Finish vignette={0.4} grain={0.04} />
    </Rig>
  );
};

/** "direto no tablet da equipe." — real: team with tablets (pátio clip). */
export const S20Tablet: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <AbsoluteFill>
      <RealV src="patio.mp4" at={20.5} zoom={[1.05, 1.15]} oy={800} />
      <Callout x={720} y={860} r={90} tx={760} ty={620} text="TABLET DA EQUIPE" k={appear(fr, ev(p, 'L6', 14))} />
      <Finish vignette={0.3} grain={0.05} />
    </AbsoluteFill>
  );
};
