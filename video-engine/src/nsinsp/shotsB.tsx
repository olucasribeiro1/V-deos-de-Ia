import React from 'react';
import {AbsoluteFill, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {C, ComboTruck, DownTile, Excavator, PipeCut, StreetSection, ToolIcon} from './art';
import {Big, BigChip, Callout, Check, Chip, DAY, Finish, Glow, Panel, Photo, RealV, Rig, ShotP, SoundWord, Stamp, SUN, Svg, Talker, Tint, YEL, appear, clamp, easeOut, ev, kf, lerp, useShot} from './kit';

/* =================================================================== L7 — cano danificado: vala x sem vala */

/** "E se o cano estiver danificado?" — cracked pipe cutaway, red pulse. */
export const S21Danificado: React.FC<ShotP> = () => {
  const {t} = useShot();
  return (
    <Rig s0={1.15} s1={1.0} impacts={[{at: 4, amp: 8}]}>
      <AbsoluteFill style={{background: C.soil0}} />
      <Svg>
        <PipeCut cy={1000} r={230} t={t} cracks sewage={0.3} />
      </Svg>
      <Tint c="#ff2a2a" o={0.12 + 0.08 * Math.sin(t * 8)} />
      <Chip x={540} y={640} text="⚠ CANO DANIFICADO" k={1} color="#e8443a" fg="#fff" size={46} />
      <Finish vignette={0.5} grain={0.05} />
    </Rig>
  );
};

/** Split screen. Left = open trench; right = no-dig. */
const Split: React.FC<{p: ShotP; right: number}> = ({right}) => {
  const {frame: fr, t} = useShot();
  const arm = (Math.sin(t * 3) + 1) / 2;
  const gy = 1050;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: 540, height: 1920, overflow: 'hidden'}}>
        <AbsoluteFill style={{width: 1080}}>
          <StreetSection t={t} gy={gy} xray={1} sea={false} />
          <Svg>
            <path d={`M 120,${gy - 40} L 420,${gy - 40} L 380,1500 L 160,1500 Z`} fill="#2a1a10" />
            {Array.from({length: 14}).map((_, i) => (
              <rect key={i} x={60 + random(`db${i}`) * 420} y={gy - 70 - random(`dh${i}`) * 60} width={30 + random(`dw${i}`) * 40} height={22} fill={['#5a5e66', '#8a6440', '#3a3d44'][i % 3]} transform={`rotate(${random(`dr${i}`) * 60} ${80 + i * 30} ${gy - 60})`} />
            ))}
            <Excavator x={300} y={gy - 70} s={0.65} arm={arm} />
            {[60, 200, 340].map((x, i) => (
              <g key={i} transform={`translate(${x},${gy - 260})`}>
                <rect x={-50} y={-30} width={100} height={60} rx={14} fill={['#d8443a', '#3a7ad8', '#f2b200'][i]} />
              </g>
            ))}
          </Svg>
        </AbsoluteFill>
        <AbsoluteFill style={{background: 'rgba(200,40,40,0.12)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center'}}>
          <span style={{display: 'inline-block', background: '#e8443a', color: '#fff', fontFamily: 'Oswald', fontWeight: 700, fontSize: 56, padding: '6px 26px', borderRadius: 16}}>✗ VALA</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 540, top: 0, width: 540, height: 1920, overflow: 'hidden'}}>
        <AbsoluteFill style={{left: -540, width: 1080}}>
          <StreetSection t={t} gy={gy} xray={1} sea={false} />
          <Svg>
            <rect x={540} y={1480 - 70 + 10} width={540} height={22} fill="#5ab0e8" opacity={right} />
            <rect x={540} y={1480 + 70 - 32} width={540} height={22} fill="#5ab0e8" opacity={right} />
          </Svg>
        </AbsoluteFill>
        <AbsoluteFill style={{background: `rgba(10,20,40,${0.45 * (1 - right)})`}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', opacity: clamp(right * 2)}}>
          <span style={{display: 'inline-block', background: '#1e9a4a', color: '#fff', fontFamily: 'Oswald', fontWeight: 700, fontSize: 56, padding: '6px 26px', borderRadius: 16}}>✓ SEM VALA</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 536, top: 0, width: 8, height: 1920, background: '#fff'}} />
      {fr < 0 ? null : null}
    </AbsoluteFill>
  );
};
/** "Em vez de abrir uma vala na rua inteira," */
export const S22Vala: React.FC<ShotP> = (p) => (
  <Rig s0={1.0} s1={1.04}>
    <Split p={p} right={0} />
    <Finish vignette={0.35} grain={0.04} />
  </Rig>
);
/** "dá pra fazer um cano novo por dentro do velho." */
export const S23SemVala: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.04} s1={1.08}>
      <Split p={p} right={appear(fr, 2, 10)} />
      <Finish vignette={0.35} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== L8 — CIPP (manga inflável) */

/** "Uma manga flexível com resina" — the liner roll, resin glistening, with labels. */
export const S24Manga: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const unroll = kf(fr, [0, p.dur], [0, 1]);
  return (
    <Rig s0={1.05} s1={1.0}>
      <Panel title="MÉTODO NÃO DESTRUTIVO" k={appear(fr, 0)} bg="radial-gradient(ellipse 80% 60% at 50% 50%, #1a4a7a, #06142a)" />
      <Svg>
        <g transform="translate(300,1000)">
          <circle r={170} fill="#3a8ad8" stroke="#1e5aa8" strokeWidth={10} />
          {[140, 110, 80, 50].map((r) => (
            <circle key={r} r={r} fill="none" stroke="#2a6ab8" strokeWidth={6} />
          ))}
          <circle r={30} fill="#0d2a52" />
        </g>
        <path d={`M 300,1170 L ${lerp(320, 980, unroll)},1170 L ${lerp(320, 980, unroll)},1060 L 300,1060`} fill="#5ab0e8" stroke="#1e5aa8" strokeWidth={6} />
        {Array.from({length: 6}).map((_, i) => (
          <ellipse key={i} cx={360 + i * 100} cy={1080 + Math.sin(t * 4 + i) * 4} rx={18} ry={6} fill="#fff" opacity={0.6 * unroll} />
        ))}
      </Svg>
      <Callout x={300} y={1000} r={170} tx={540} ty={700} text="MANGA FLEXÍVEL" k={appear(fr, ev(p, 'L8', 1))} />
      <Callout x={760} y={1115} r={60} tx={760} ty={1700} text="RESINA" k={appear(fr, ev(p, 'L8', 4))} color="#7fe6ff" />
      <Finish vignette={0.4} grain={0.05} />
    </Rig>
  );
};

/** "é inflada com ar dentro da tubulação," — inversion: the liner advances inside the old pipe, pushed by air. */
export const S25Infla: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const front = kf(fr, [0, p.dur], [0, 1100], (x) => x);
  return (
    <Rig s0={1.0} s1={1.08}>
      <AbsoluteFill style={{background: C.soil0}} />
      <Svg>
        <PipeCut cy={1000} r={230} t={t} cracks sewage={0.0} liner={{front, cure: 0}} />
        {Array.from({length: 8}).map((_, i) => {
          const u = ((t * 1.4 + i / 8) % 1) * front;
          return <path key={i} d={`M ${u},1000 l 50,0 l -14,-14 M ${u + 50},1000 l -14,14`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} />;
        })}
      </Svg>
      <Chip x={540} y={620} text="💨 INFLADA COM AR" k={appear(fr, ev(p, 'L8', 6))} color="#7fe6ff" size={46} />
      <Finish vignette={0.45} grain={0.05} />
    </Rig>
  );
};

/** "cola na parede e endurece." — heat cure glow; cracks disappear behind the liner. */
export const S26Cura: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const cure = kf(fr, [ev(p, 'L8', 15), p.dur], [0.1, 0.95]);
  return (
    <Rig s0={1.2} s1={1.1}>
      <AbsoluteFill style={{background: C.soil0}} />
      <Svg>
        <PipeCut cy={1000} r={230} t={t} sewage={0} liner={{front: 1100, cure}} />
        <Glow x={540} y={1000} r={420} color="#ff8a3a" o={0.25 * Math.sin(clamp(cure) * Math.PI)} />
      </Svg>
      <Chip x={540} y={620} text="🔥 CURA: ENDURECE NO LUGAR" k={appear(fr, ev(p, 'L8', 15))} color="#ff8a3a" fg="#fff" size={42} />
      <Finish vignette={0.45} grain={0.05} />
    </Rig>
  );
};

/** "Pronto: cano novo, sem quebrar o asfalto." — street intact on top, new liner below; counter 0 m². */
export const S27Pronto: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  return (
    <Rig s0={1.0} s1={1.06}>
      <StreetSection t={t} gy={1050} sea={false} />
      <Svg>
        <rect x={0} y={1480 - 70 + 10} width={1080} height={22} fill="#e8eef4" />
        <rect x={0} y={1480 + 70 - 32} width={1080} height={22} fill="#e8eef4" />
      </Svg>
      <BigChip x={540} y={660} label="RUA QUEBRADA" value="0 m²" k={appear(fr, ev(p, 'L8', 20))} color="#3be08a" />
      <SoundWord x={760} y={900} text="PRONTO!" k={fr - 2} size={100} color="#7fe6ff" />
      <Finish vignette={0.35} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== L9–L10 — caminhão combinado */

/** "Pra entupimento, entra o caminhão combinado de desobstrução." — the truck drives in on the orla street. */
export const S28Caminhao: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const x = lerp(-900, 120, kf(fr, [0, 36], [0, 1], easeOut));
  return (
    <Rig s0={1.0} s1={1.06} x0={0} x1={-30}>
      <StreetSection t={t} gy={1500} xray={0} />
      <Svg>
        <ComboTruck x={x} y={1470} s={0.95} t={fr < 36 ? t : 0} />
      </Svg>
      <Chip x={540} y={620} text="🚛 CAMINHÃO COMBINADO" k={appear(fr, ev(p, 'L9', 4))} color="#1f6fc4" fg="#fff" size={46} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "Ele carrega seis metros cúbicos, divididos entre água limpa e resíduo." — x-ray of the split tank. */
export const S29Tanque: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const x = appear(fr, 2, 10);
  return (
    <>
    <Rig s0={1.25} s1={1.35} ox={360} oy={1250}>
      <StreetSection t={t} gy={1500} xray={0} />
      <Svg>
        <ComboTruck x={120} y={1470} s={0.95} t={0} xray={x} clean={0.85} waste={0.15} />
      </Svg>
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
    <BigChip x={540} y={680} label="TANQUE" value="6 m³" k={appear(fr, ev(p, 'L9', 10))} />
    <Chip x={300} y={1680} text="RESÍDUO" k={appear(fr, ev(p, 'L9', 18))} color="#a87a4a" fg="#fff" size={40} />
    <Chip x={760} y={1680} text="ÁGUA LIMPA" k={appear(fr, ev(p, 'L9', 15))} color="#2f9be0" fg="#fff" size={40} />
    </>
  );
};

/** "O jato de alta pressão desmancha o entupimento por dentro do cano," — nozzle with backward jets breaks the clog. */
export const S30Jato: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const nx = lerp(-100, 640, kf(fr, [0, ev(p, 'L10', 5) + 6], [0, 1]));
  const clog = 1 - kf(fr, [ev(p, 'L10', 5), ev(p, 'L10', 7) + 10], [0, 1]);
  return (
    <Rig s0={1.05} s1={1.0} impacts={[{at: ev(p, 'L10', 5), amp: 10, dur: 20}]}>
      <AbsoluteFill style={{background: C.soil0}} />
      <Svg>
        <PipeCut cy={1000} r={230} t={t} sewage={0.2} flow={clog < 0.3 ? 1 : 0} clog={{x: 760, k: clog}} />
        <path d={`M -100,1040 L ${nx - 60},1040`} stroke="#1a1a1e" strokeWidth={22} />
        <g transform={`translate(${nx},1040)`}>
          <path d="M -60,-24 L 30,-18 L 50,0 L 30,18 L -60,24 Z" fill="#c8ccd4" stroke="#5a5e66" strokeWidth={5} />
          {[-1, 1].map((sd) =>
            Array.from({length: 5}).map((_, i) => {
              const u = (t * 3 + i / 5) % 1;
              return <line key={`${sd}${i}`} x1={-50 - u * 260} y1={sd * (20 + u * 160)} x2={-80 - u * 260} y2={sd * (26 + u * 180)} stroke="#bfe6ff" strokeWidth={10} strokeLinecap="round" opacity={1 - u} />;
            }),
          )}
          {Array.from({length: 4}).map((_, i) => {
            const u = (t * 4 + i / 4) % 1;
            return <line key={i} x1={50 + u * 120} y1={0} x2={80 + u * 140} y2={0} stroke="#bfe6ff" strokeWidth={12} strokeLinecap="round" opacity={1 - u} />;
          })}
        </g>
      </Svg>
      <Chip x={540} y={620} text="💦 JATO DE ALTA PRESSÃO" k={appear(fr, ev(p, 'L10', 1))} color="#7fe6ff" size={44} />
      <Finish vignette={0.45} grain={0.05} />
    </Rig>
  );
};

/** "e ao mesmo tempo o vácuo suga tudo pro tanque." — section: hose down the manhole, debris flies up into the tank, waste level rises. */
export const S31Vacuo: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const suck = kf(fr, [ev(p, 'L10', 17) - 4, p.dur], [0, 1]);
  return (
    <Rig s0={1.0} s1={1.05} oy={1200}>
      <StreetSection t={t} gy={1050} sea={false} pipeY={1600} />
      <Svg>
        <ComboTruck x={330} y={1010} s={0.6} t={0} xray={1} clean={lerp(0.85, 0.6, suck)} waste={lerp(0.15, 0.55, suck)} />
        <path d="M 250,780 L 250,1600" stroke="#1a1a1e" strokeWidth={34} />
        {suck > 0 &&
          Array.from({length: 14}).map((_, i) => {
            const u = (t * 1.6 + i / 14) % 1;
            return <circle key={i} cx={250 + Math.sin(i + t * 9) * 6} cy={lerp(1600, 780, u)} r={8 + (i % 3) * 3} fill={['#6a5a2a', '#8a7a4a', '#3a2a12'][i % 3]} />;
          })}
      </Svg>
      <Chip x={680} y={620} text="🌀 VÁCUO SUGA TUDO" k={appear(fr, ev(p, 'L10', 17))} color="#ffd23a" size={44} />
      <Finish vignette={0.35} grain={0.04} />
    </Rig>
  );
};

/** "Sem pá, sem enxada, e sem ninguém dentro do poço." — crossed tool icons; real camera pole shot behind. */
export const S32SemPa: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <AbsoluteFill>
      <RealV src="patio.mp4" at={12.0} zoom={[1.08, 1.15]} />
      <AbsoluteFill style={{background: 'rgba(6,20,42,0.55)'}} />
      <Svg>
        <ToolIcon x={300} y={800} kind="pa" cross={kf(fr, [ev(p, 'L10', 23), ev(p, 'L10', 23) + 8], [0, 1])} s={appear(fr, ev(p, 'L10', 22) - 2)} />
        <ToolIcon x={780} y={800} kind="enxada" cross={kf(fr, [ev(p, 'L10', 25), ev(p, 'L10', 25) + 8], [0, 1])} s={appear(fr, ev(p, 'L10', 24) - 2)} />
      </Svg>
      <Check x={110} y={1640} text="NINGUÉM DENTRO DO POÇO" k={appear(fr, ev(p, 'L10', 28))} />
      <Finish vignette={0.35} grain={0.05} />
    </AbsoluteFill>
  );
};

/* =================================================================== L11 — meio ambiente */

/** "Menos obra é menos entulho, menos caminhão rodando, menos trânsito parado," */
export const S33Menos: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  return (
    <Rig s0={1.0} s1={1.05}>
      <StreetSection t={t} gy={1500} xray={0} />
      <AbsoluteFill style={{background: 'rgba(255,255,255,0.25)'}} />
      <DownTile x={540} y={640} icon="🧱" label="MENOS ENTULHO" k={appear(fr, ev(p, 'L11', 4))} />
      <DownTile x={540} y={860} icon="🚚" label="MENOS CAMINHÃO" k={appear(fr, ev(p, 'L11', 6))} />
      <DownTile x={540} y={1080} icon="🚦" label="MENOS TRÂNSITO" k={appear(fr, ev(p, 'L11', 9))} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "e menos esgoto vazando pro meio ambiente." — the hook scene, now clean: sea blue, pipe intact. */
export const S34Limpo: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const clean = kf(fr, [0, 24], [0, 1]);
  return (
    <Rig s0={1.1} s1={1.0} oy={1250}>
      <StreetSection t={t} gy={1000} leak={1} clean={clean} />
      <Tint c="#3be08a" o={0.1 * clean} />
      <DownTile x={540} y={640} icon="🌊" label="MENOS VAZAMENTO" k={appear(fr, ev(p, 'L11', 13))} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== L12 — segurança (REAL) */

/** "Tudo com área isolada," — real photo: chains, cones, sign. */
export const S35Isolada: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <AbsoluteFill>
      <Photo src="foto-placa.jpg" z={[1.15, 1.08]} oy={45} />
      <Callout x={330} y={770} r={70} tx={330} ty={600} text="ÁREA ISOLADA" k={appear(fr, ev(p, 'L12', 2))} color="#3be08a" />
      <Finish vignette={0.3} grain={0.04} />
    </AbsoluteFill>
  );
};

/** "equipe com equipamento de proteção completo," — real: team in uniform, helmet, gloves; Davi points. */
export const S36Epi: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <AbsoluteFill>
      <RealV src="patio.mp4" at={1.0} zoom={[1.05, 1.1]} oy={700} />
      <Talker p={p} x={860} y={2000} height={1000} sticker light={SUN} pose={{shL: -120, elL: 10, facing: -0.4}} expr={{smile: 0.5, lookX: -0.6, lookY: -0.4}} />
      <Check x={60} y={600} text="CAPACETE" k={appear(fr, ev(p, 'L12', 6))} />
      <Check x={60} y={720} text="LUVAS E BOTAS" k={appear(fr, ev(p, 'L12', 7) + 4)} />
      <Check x={60} y={840} text="UNIFORME REFLETIVO" k={appear(fr, ev(p, 'L12', 8) + 4)} />
      <Finish vignette={0.3} grain={0.04} />
    </AbsoluteFill>
  );
};

/** "e técnico acompanhando em tempo real." — real: supervisor with clipboard. */
export const S37Tecnico: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <AbsoluteFill>
      <RealV src="patio.mp4" at={28.0} zoom={[1.08, 1.16]} oy={700} />
      <Check x={60} y={1640} text="ACOMPANHAMENTO EM TEMPO REAL" k={appear(fr, ev(p, 'L12', 12))} />
      <Finish vignette={0.3} grain={0.04} />
    </AbsoluteFill>
  );
};

/* =================================================================== L13–L14 — fechamento */

/** "Tecnologia no lugar do esforço braçal. Precisão no lugar do achismo." — Davi presenter, two statements. */
export const S38Frase: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const second = fr >= ev(p, 'L13', 6);
  return (
    <Rig s0={1.0} s1={1.08}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #2a6ad8, #0d2a52 75%)'}} />
      <Talker p={p} x={540} y={2050} height={1350} light={{side: 1, rim: '#9fd8ff', rimStrength: 1, shadeStrength: 0.5}} pose={{shR: second ? 40 : 100, elR: -60, shL: second ? -100 : -40, elL: 60}} expr={{smile: 0.5}} />
      <Check x={90} y={560} text="TECNOLOGIA" k={appear(fr, 2)} />
      <Check x={90} y={680} text="ESFORÇO BRAÇAL" ok={false} k={appear(fr, ev(p, 'L13', 4))} />
      <Check x={90} y={800} text="PRECISÃO" k={appear(fr, ev(p, 'L13', 6))} />
      <Check x={90} y={920} text="ACHISMO" ok={false} k={appear(fr, ev(p, 'L13', 10))} />
      <Finish vignette={0.35} grain={0.04} />
    </Rig>
  );
};

/** "Isso é Nortesul Hidrotecnologia." — the round seal, big, shine across the gold ring. */
export const S39Selo: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  const k = appear(fr, 0, 12);
  const shine = ((fr - 10) % 60) / 60;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #2a6ad8, #0d2a52 75%)'}}>
      <div style={{position: 'absolute', left: 140, top: 520, width: 800, height: 800, transform: `scale(${lerp(0.5, 1, easeOut(k))}) rotate(${(1 - k) * -30}deg)`, opacity: clamp(k * 2), filter: 'drop-shadow(0 24px 50px rgba(0,0,0,0.5))'}}>
        <Img src={staticFile('nsinsp/selo.png')} style={{width: 800, height: 800}} />
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', mixBlendMode: 'screen'}}>
          <div style={{position: 'absolute', top: -200, left: lerp(-500, 1100, shine), width: 160, height: 1200, transform: 'rotate(25deg)', background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,240,200,0.7), rgba(255,255,255,0))'}} />
        </div>
      </div>
      <Finish vignette={0.35} grain={0.03} />
    </AbsoluteFill>
  );
};

/** "Segue a Nortesul pra ver o trabalho que acontece debaixo dos seus pés." + end card: seal, site, email; Davi waves. */
export const S40Final: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const wave = Math.sin(t * 9) * 18;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #2a6ad8, #0d2a52 75%)'}}>
      <Img src={staticFile('nsinsp/selo.png')} style={{position: 'absolute', left: 290, top: 470, width: 500, height: 500, transform: `scale(${lerp(0.7, 1, easeOut(appear(fr, 0, 10)))})`, filter: 'drop-shadow(0 18px 40px rgba(0,0,0,0.5))'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1010, textAlign: 'center', opacity: appear(fr, 10)}}>
        <div style={{display: 'inline-block', background: '#fff', color: '#0d2a52', fontFamily: 'Roboto Condensed', fontWeight: 700, fontSize: 54, padding: '10px 34px', borderRadius: 22}}>nortesultec.com.br</div>
        <div style={{marginTop: 18, fontFamily: 'Roboto Condensed', fontWeight: 700, fontSize: 40, color: '#cfe6ff'}}>comercial@nortesultec.com.br</div>
      </div>
      <Talker p={p} x={540} y={2460} height={1050} light={{side: 1, rim: '#9fd8ff', rimStrength: 1, shadeStrength: 0.5}} pose={{shR: 150 + wave, elR: -30}} expr={{smile: 0.7}} />
      <Finish vignette={0.3} grain={0.03} />
    </AbsoluteFill>
  );
};
