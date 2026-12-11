import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAPTION_FONT, HUD_FONT} from '../lib/fonts';
import {Sign} from '../placas/signs';
import {CarSide, CarTop, MotoSide} from '../placas/scenes';
import {ANA, AGENTE, Autoescola, DOC, DaviC, Juca, LUCAS, Lousa, Person, StreetSide} from './cast';
import {Bubble, CaiNaProva, Chip, Confetti, DAY, Finish, GREEN, Pegadinha, RED, ROOM, Rig, Row, SectionTag, ShotP, SoundWord, Stamp, Svg, Title, YEL, appear, clamp, easeOut, ev, kf, lerp, pop, useShot} from './kit';

/* =================================================================== 0 · abertura */

/** "Esse é o Davi…" — Davi walks into the driving school with sunglasses and a game controller. */
export const S01Davi: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const walk = kf(fr, [0, 30], [0, 1], easeOut);
  const s = Math.sin(t * 9);
  return (
    <Rig s0={1.0} s1={1.06}>
      <Autoescola />
      <DaviC x={lerp(-200, 760, walk)} y={1000} height={820} light={ROOM} glasses pad pose={walk < 1 ? {hipL: s * 16, hipR: -s * 16, shR: 60, elR: -90, shL: -8 - s * 10} : {shR: 60, elR: -90, shL: -30, elL: 40, lean: -4}} expr={{smile: 0.8, halfSmile: 0.6, browAsym: 0.5}} />
      <Bubble x={1200} y={330} w={620} text="Moleza. Já zerei TODO jogo de corrida." k={appear(fr, ev(p, 'b0a', 'moleza'))} tail="left" />
      <Title x={960} y={170} text="DAVI TIRA A CARTEIRA" k={appear(fr, 4)} size={64} color={YEL} bg="rgba(14,26,43,0.9)" />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "Esse é o Seu Juca…" — the instructor lowers his clipboard in slow motion. First sigh. */
export const S02Juca: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const sigh = kf(fr, [ev(p, 'b0b', 'viu'), ev(p, 'b0b', 'viu') + 20], [0, 1]);
  return (
    <Rig s0={1.08} s1={1.0} ox={1200} oy={500}>
      <Autoescola px={-300} />
      <DaviC x={420} y={1000} height={820} light={ROOM} glasses pad pose={{shR: 60, elR: -90}} expr={{smile: 0.8}} />
      <Juca x={1300} y={1010} height={860} light={ROOM} clipboard sigh={sigh} pose={{facing: -0.4, shL: -30, elL: -90 + sigh * 60}} expr={{browTilt: 0.5, blink: 0.45, smile: -0.2, lookX: -0.8}} />
      <Chip x={1300} y={150} text="SEU JUCA · 30 ANOS DE AUTOESCOLA" k={appear(fr, ev(p, 'b0b', 'instrutor'))} size={38} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

const FASES = ['A LEI', 'PERMISSÃO', 'PONTOS', 'QUEM MANDA', 'PLACAS R', 'PLACAS A', 'PREFERÊNCIAS', 'INFRAÇÕES', 'DEFENSIVA + SOCORROS', 'SIMULADO'];
const FASE_W = ['lei', 'permissão', 'pontos', 'placas', 'placas', 'placas', 'preferências', 'infrações', 'direção', 'simulado'];
/** "Hoje, os dois vão te levar…" — level-select index of 10 "phases". */
export const S03Indice: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa title="O QUE CAI NA PRIMEIRA HABILITAÇÃO A + B" color="#16304a">
        {FASES.map((n, i) => {
          const k = appear(fr, ev(p, 'b0c', FASE_W[i]) + (i === 4 ? 0 : i === 5 ? 4 : 0), 6);
          const x = 260 + (i % 5) * 350;
          const y = 330 + Math.floor(i / 5) * 270;
          return (
            <div key={i} style={{position: 'absolute', left: x, top: y, width: 300, height: 220, transform: `translate(-50%,0) scale(${lerp(0.6, 1, k)})`, opacity: clamp(k * 2), background: i === 9 ? YEL : '#f4f6f8', borderRadius: 22, border: '6px solid #0e1a2b', boxShadow: '0 10px 0 #0e1a2b', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 30, color: '#9aa3ad'}}>FASE {i + 1}</div>
              <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 40, color: '#0e1a2b', textAlign: 'center', lineHeight: 1.05, padding: '0 10px'}}>{n}</div>
            </div>
          );
        })}
      </Lousa>
      <Finish vignette={0.35} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== 1 · requisitos */

/** "Primeiro, o básico da lei…" — RPG checklist, Juca points. */
export const S04Requisitos: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.05}>
      <Lousa title="PRA TIRAR A HABILITAÇÃO">
        <Row x={760} y={330} label="PENALMENTE IMPUTÁVEL (18 ANOS)" k={appear(fr, ev(p, 'b1a', 'imputável'))} />
        <Row x={760} y={460} label="SABER LER E ESCREVER" k={appear(fr, ev(p, 'b1a', 'ler'))} />
        <Row x={760} y={590} label="DOCUMENTO DE IDENTIDADE" k={appear(fr, ev(p, 'b1a', 'identidade'))} />
      </Lousa>
      <Juca x={380} y={1080} height={900} light={ROOM} pose={{shR: 100, elR: -20, facing: 0.4}} expr={{smile: 0.3, lookX: 0.8}} />
      <SectionTag n={1} title="O QUE A LEI EXIGE · CTB art. 140" k={appear(fr, 2)} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

const EXAMES: [string, string, string][] = [
  ['🩺', 'APTIDÃO FÍSICA E MENTAL', 'aptidão'],
  ['🧠', 'AVALIAÇÃO PSICOLÓGICA', 'avaliação'],
  ['📝', 'LEGISLAÇÃO', 'legislação'],
  ['🚗', 'PRÁTICA DE DIREÇÃO', 'prática'],
];
/** "Aí vêm os exames…" — four "boss" cards; the inkblot gag. */
export const S05Exames: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const psy = ev(p, 'b1b', 'psicológica');
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa title="OS EXAMES · CTB art. 147" color="#2a1e4a">
        {EXAMES.map(([ic, n, w], i) => {
          const k = pop(fr, ev(p, 'b1b', w));
          return (
            <div key={i} style={{position: 'absolute', left: 260 + i * 470, top: 300, width: 400, transform: `translateX(-50%) scale(${k})`, background: '#fff', borderRadius: 24, padding: '24px 10px', textAlign: 'center', border: '6px solid #0e1a2b', boxShadow: '0 10px 0 #0e1a2b'}}>
              <div style={{fontSize: 110}}>{ic}</div>
              <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 36, color: '#0e1a2b'}}>{n}</div>
            </div>
          );
        })}
        {fr >= psy + 6 && (
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform="translate(730,770)" fill="#141414">
              <ellipse rx={90} ry={50} />
              <ellipse cx={-80} cy={20} rx={40} ry={26} />
              <ellipse cx={80} cy={20} rx={40} ry={26} />
            </g>
          </svg>
        )}
      </Lousa>
      <Bubble x={1220} y={760} w={520} text="Um carro de corrida!" k={appear(fr, psy + 10)} tail="left" />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "As etapas e as aulas foram atualizadas…" — DETRAN note. */
export const S05bDetran: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.04} s1={1.0}>
      <Autoescola px={-150} />
      <Juca x={560} y={1010} height={860} light={ROOM} clipboard pose={{shR: 130, elR: -30, facing: 0.3}} expr={{smile: 0.2, browRaise: 0.4}} />
      <div style={{position: 'absolute', left: 1000, top: 240, width: 820, background: '#0e1a2b', color: '#fff', borderRadius: 26, padding: '28px 34px', border: `5px solid ${YEL}`, transform: `scale(${pop(fr, ev(p, 'b1b', 'etapas'))})`}}>
        <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 54, color: YEL}}>⚠ REGRA ATUALIZADA</div>
        <div style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 38, marginTop: 10, lineHeight: 1.2}}>Etapas e aulas: confira no DETRAN do seu estado</div>
        <div style={{fontFamily: HUD_FONT, fontSize: 28, marginTop: 12, opacity: 0.8}}>Resolução CONTRAN nº 1.020/2025</div>
      </div>
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** Category card. */
const CatCard: React.FC<{x: number; letter: string; color: string; lines: string[]; icon: React.ReactNode; k: number}> = ({x, letter, color, lines, icon, k}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: 210, width: 560, height: 560, transform: `translateX(-50%) scale(${k}) rotate(${(1 - clamp(k)) * 10}deg)`, background: '#fff', borderRadius: 30, border: `8px solid ${color}`, boxShadow: '0 14px 0 rgba(0,0,0,0.35)', textAlign: 'center'}}>
      <div style={{position: 'absolute', left: -30, top: -30, width: 110, height: 110, borderRadius: 55, background: color, color: '#fff', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 80, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{letter}</div>
      <svg width={560} height={260} viewBox="-280 -140 560 260">{icon}</svg>
      {lines.map((l, i) => (
        <div key={i} style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: i === 0 ? 46 : 36, color: '#0e1a2b', marginTop: 4}}>{l}</div>
      ))}
    </div>
  );
/** "Agora, as categorias…" */
export const S06Categorias: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa color="#16304a">
        <CatCard x={560} letter="A" color="#e8443a" lines={['2 OU 3 RODAS', 'MOTO · MOTONETA · TRICICLO']} k={pop(fr, ev(p, 'b1c', '=a'))} icon={<MotoSide x={0} y={110} s={0.85} />} />
        <CatCard x={1360} letter="B" color="#1f6fc4" lines={['CARRO', 'ATÉ 3.500 kg · 8 LUGARES + MOTORISTA']} k={pop(fr, ev(p, 'b1c', '=b'))} icon={<CarSide x={0} y={100} s={1.0} />} />
      </Lousa>
      <SectionTag n={1} title="CATEGORIAS · CTB art. 143" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "Quem tira as duas fica com A B…" — the cards fuse into a legendary AB card. */
export const S07AB: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const k = pop(fr, 2);
  return (
    <Rig s0={1.0} s1={1.06}>
      <Lousa color="#3a2a0a">
        <div style={{position: 'absolute', left: 960, top: 420, width: 520, height: 400, transform: `translate(-50%,-50%) scale(${k}) rotate(${Math.sin(t * 2) * 2}deg)`, borderRadius: 34, background: 'linear-gradient(135deg, #ffe680, #d9a400)', border: '10px solid #fff', boxShadow: `0 0 ${60 + 20 * Math.sin(t * 5)}px #ffd23a`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 160, color: '#5a3a00', lineHeight: 1}}>AB</div>
          <div style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 36, color: '#5a3a00'}}>CARRO + MOTO</div>
        </div>
      </Lousa>
      <DaviC x={1580} y={1080} height={760} light={DAY} pose={{shR: 150, elR: -30, facing: -0.3}} expr={{smile: 1, eyesWide: 0.3}} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== 2 · permissão */

/** "Passou em tudo? … Permissão para Dirigir, que vale por um ano…" */
export const S08Permissao: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const xp = kf(fr, [ev(p, 'b2a', 'vale'), p.dur], [0, 0.6]);
  return (
    <Rig s0={1.0} s1={1.05}>
      <Autoescola px={-400} />
      <DaviC x={420} y={1010} height={820} light={ROOM} pose={{shR: 70, elR: -110, facing: 0.4}} expr={{browTilt: 0.5, smile: -0.2, lookX: 0.6}} />
      <Bubble x={520} y={250} w={560} text="Cadê a carteira de verdade?" k={appear(fr, ev(p, 'b2a', 'definitiva'))} />
      <div style={{position: 'absolute', left: 1000, top: 260, width: 780, background: '#fff', borderRadius: 26, border: '6px solid #0e1a2b', padding: '26px 30px', transform: `scale(${pop(fr, ev(p, 'b2a', 'permissão'))})`}}>
        <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 58, color: '#0e1a2b'}}>PERMISSÃO PARA DIRIGIR</div>
        <div style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 34, color: '#1f6fc4'}}>VALIDADE: 12 MESES</div>
        <div style={{height: 34, borderRadius: 17, background: '#e2e5ea', overflow: 'hidden', marginTop: 16}}>
          <div style={{width: `${xp * 100}%`, height: '100%', background: 'linear-gradient(90deg, #3be08a, #ffd23a)'}} />
        </div>
        <div style={{fontFamily: HUD_FONT, fontSize: 26, color: '#6a7280', marginTop: 6}}>XP DE MOTORISTA</div>
      </div>
      <Chip x={1390} y={720} text="= PERÍODO DE EXPERIÊNCIA" k={appear(fr, ev(p, 'b2a', 'experiência'))} size={40} />
      <SectionTag n={2} title="PERMISSÃO · CTB art. 148" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "…não pode cometer nenhuma grave, nenhuma gravíssima, nem ser reincidente em média." — three padlocks. */
export const S09Cadeados: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const locks: [string, string][] = [
    ['GRAVE', 'grave'],
    ['GRAVÍSSIMA', 'gravíssima'],
    ['MÉDIA + MÉDIA', 'reincidente'],
  ];
  return (
    <Rig s0={1.0} s1={1.05}>
      <Lousa title="PRA GANHAR A DEFINITIVA, NO 1º ANO:" color="#4a1616">
        {locks.map(([n, w], i) => {
          const k = pop(fr, ev(p, 'b2b', w));
          return (
            <div key={i} style={{position: 'absolute', left: 420 + i * 540, top: 300, transform: `translateX(-50%) scale(${k})`, textAlign: 'center'}}>
              <div style={{fontSize: 170, lineHeight: 1}}>🔒</div>
              <div style={{display: 'inline-block', marginTop: 10, background: '#FF5A5A', color: '#fff', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 48, padding: '4px 24px', borderRadius: 14}}>✗ {n}</div>
            </div>
          );
        })}
      </Lousa>
      <CaiNaProva x={1700} y={760} k={fr - ev(p, 'b2b', 'média')} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "Olha o Lucas…" — timeline with two MÉDIA stamps, game over. */
export const S10Lucas: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const over = ev(p, 'b2c', 'reincidente');
  const go = fr >= over;
  return (
    <Rig s0={1.0} s1={1.05} impacts={[{at: over, amp: 10}]}>
      <Lousa color="#16304a">
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={240} y1={420} x2={1680} y2={420} stroke="#9fb4c8" strokeWidth={10} strokeLinecap="round" />
          {['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'].map((m, i) => (
            <g key={m}>
              <circle cx={240 + i * 131} cy={420} r={12} fill="#9fb4c8" />
              <text x={240 + i * 131} y={480} textAnchor="middle" fontFamily="Roboto Condensed" fontWeight={700} fontSize={28} fill="#9fb4c8">{m}</text>
            </g>
          ))}
        </svg>
        <Stamp x={240 + 2 * 131} y={300} text="MÉDIA" k={fr - ev(p, 'b2c', 'média')} size={64} color="#ff8a3a" />
        <Stamp x={240 + 9 * 131} y={300} text="MÉDIA" k={fr - ev(p, 'b2c', 'média', 1)} size={64} color="#ff8a3a" />
        {go && <Title x={960} y={620} text="GAME OVER · REINICIA O PROCESSO" k={appear(fr, over)} size={66} color="#ff5a5a" />}
      </Lousa>
      <Person outfit={LUCAS} x={go ? 260 : 1700} y={1080} height={560} light={DAY} pose={go ? {lean: 10, shL: -20, shR: 20, headTilt: 10} : {shR: 30, elR: -60}} expr={go ? {smile: -0.8, browTilt: 0.9, blink: 0.4} : {smile: 0.6}} />
      {go && <Chip x={260} y={460} text="NÍVEL 1" k={appear(fr, over + 6)} size={40} color="#fff" />}
      <Finish vignette={0.35} grain={0.05} />
    </Rig>
  );
};

/* =================================================================== 3 · pontos */
const PTS: [string, number, string, string][] = [
  ['LEVE', 3, '#3be08a', 'leve'],
  ['MÉDIA', 4, '#ffd23a', 'média'],
  ['GRAVE', 5, '#ff8a3a', 'grave'],
  ['GRAVÍSSIMA', 7, '#ff3a3a', 'gravíssima'],
];
/** "Cada infração tem uma natureza e uma pontuação…" */
export const S11Pontos: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa title="NATUREZA DA INFRAÇÃO → PONTOS" color="#16304a">
        {PTS.map(([n, v, c, w], i) => {
          const k = kf(fr, [ev(p, 'b3a', w), ev(p, 'b3a', w) + 10], [0, 1], easeOut);
          const h = 70 * v * k;
          return (
            <div key={n}>
              <div style={{position: 'absolute', left: 420 + i * 360 - 110, top: 760 - h, width: 220, height: h, background: c, borderRadius: '18px 18px 0 0'}} />
              {k > 0 && <div style={{position: 'absolute', left: 420 + i * 360, top: 760 - h - 90, transform: 'translateX(-50%)', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 80, color: c}}>{v}</div>}
              <div style={{position: 'absolute', left: 420 + i * 360, top: 780, transform: 'translateX(-50%)', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 40, color: '#fff', opacity: clamp(k * 2)}}>{n}</div>
            </div>
          );
        })}
      </Lousa>
      <SectionTag n={3} title="PONTOS · CTB art. 259" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "O limite pra suspender…" — the points tank with 20/30/40 marks. */
export const S12Limite: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const marks: [number, string, string, string][] = [
    [20, '2+ GRAVÍSSIMAS', 'vinte', '#ff3a3a'],
    [30, '1 GRAVÍSSIMA', 'trinta', '#ff8a3a'],
    [40, 'NENHUMA', 'quarenta', '#3be08a'],
  ];
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa title="LIMITE EM 12 MESES · CTB art. 261" color="#16304a">
        <div style={{position: 'absolute', left: 560, top: 230, width: 260, height: 560, border: '8px solid #fff', borderRadius: 30, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${kf(fr, [0, p.dur], [10, 95])}%`, background: 'linear-gradient(#ff8a3a, #ffd23a)'}} />
        </div>
        {marks.map(([v, n, w, c], i) => {
          const k = appear(fr, ev(p, 'b3b', w));
          const y = 790 - (v / 42) * 560;
          return k > 0 ? (
            <div key={v} style={{position: 'absolute', left: 840, top: y - 40, display: 'flex', alignItems: 'center', gap: 20, opacity: k}}>
              <div style={{width: 80, height: 8, background: c}} />
              <span style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 80, color: c}}>{v}</span>
              <span style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 40, color: '#fff'}}>PONTOS · {n}</span>
            </div>
          ) : null;
        })}
      </Lousa>
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "O Davi acha que é placar de videogame…" — NEW HIGH SCORE HUD; Juca peels it off. */
export const S13Placar: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const rip = ev(p, 'b3c', 'não');
  const peel = kf(fr, [rip, rip + 12], [0, 1]);
  return (
    <Rig s0={1.0} s1={1.04}>
      <Autoescola px={-200} />
      <DaviC x={560} y={1010} height={820} light={ROOM} pad pose={{shR: 60, elR: -90, shL: 150, elL: -20}} expr={{smile: 1, eyesWide: 0.4}} />
      <Juca x={1500} y={1010} height={860} light={ROOM} pose={{facing: -0.4, shL: lerp(-20, -130, peel), elL: -20}} expr={{browTilt: -0.4, smile: -0.2, lookX: -0.8}} sigh={kf(fr, [rip + 10, rip + 26], [0, 1])} />
      <div style={{position: 'absolute', left: 960, top: 200, transform: `translate(-50%,-50%) translate(${peel * 500}px, ${peel * -300}px) rotate(${peel * 50}deg)`, opacity: 1 - peel * 0.6, background: '#141414', border: `6px solid ${YEL}`, borderRadius: 20, padding: '14px 30px', textAlign: 'center'}}>
        <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 60, color: YEL}}>🏆 NEW HIGH SCORE!</div>
        <div style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 36, color: '#fff'}}>PONTOS NA CARTEIRA: 39</div>
      </div>
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== 4 · hierarquia */

/** "Pegadinha clássica: semáforo verde, mas o agente manda parar. Vale o agente." */
export const S14Agente: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const whistle = ev(p, 'b4a', 'parar');
  const x = fr < whistle ? lerp(-300, 700, kf(fr, [0, whistle], [0, 1])) : lerp(700, 760, kf(fr, [whistle, whistle + 8], [0, 1], easeOut));
  return (
    <Rig s0={1.0} s1={1.04} impacts={[{at: whistle + 4, amp: 8}]}>
      <StreetSide t={t} px={fr < whistle ? -fr * 20 : -whistle * 20} />
      <Svg>
        <rect x={1560} y={300} width={16} height={520} fill="#5a5e66" />
        <rect x={1520} y={200} width={96} height={240} rx={16} fill="#141414" />
        <circle cx={1568} cy={250} r={30} fill="#5a1010" />
        <circle cx={1568} cy={320} r={30} fill="#5a4a10" />
        <circle cx={1568} cy={390} r={30} fill="#3be08a" />
        <CarSide x={x} y={830} s={1.2} />
      </Svg>
      <Person outfit={AGENTE} x={1300} y={860} height={600} light={DAY} cap whistle pose={{shR: 170, elR: -10, facing: -0.5}} expr={{browTilt: -0.6}} />
      <SoundWord x={1300} y={240} text="PRIIIII!" k={fr - whistle} size={110} color="#fff" />
      <Pegadinha k={fr - 2} len={50} />
      <Title x={700} y={520} text="VALE O AGENTE!" k={appear(fr, ev(p, 'b4a', 'vale'))} size={84} color={YEL} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** "A ordem é…" — podium: agent > traffic light > signs; jealous traffic light. */
export const S15Podio: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const k1 = pop(fr, ev(p, 'b4b', 'agente'));
  const k2 = pop(fr, ev(p, 'b4b', 'semáforo'));
  const k3 = pop(fr, ev(p, 'b4b', 'demais'));
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa title="QUEM MANDA MAIS · CTB art. 89" color="#16304a">
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={810} y={560} width={300} height={260} fill="#ffd23a" />
          <rect x={510} y={640} width={300} height={180} fill="#c8ccd4" />
          <rect x={1110} y={700} width={300} height={120} fill="#d8945a" />
          <text x={960} y={700} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={110} fill="#5a3a00">1</text>
          <text x={660} y={760} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={90} fill="#4a4e58">2</text>
          <text x={1260} y={790} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={70} fill="#5a3010">3</text>
          {k2 > 0 && (
            <g transform={`translate(660,500) scale(${k2})`}>
              <rect x={-50} y={-120} width={100} height={240} rx={16} fill="#141414" />
              <circle cy={-70} r={30} fill="#5a1010" />
              <circle cy={0} r={30} fill="#5a4a10" />
              <circle cy={70} r={30} fill="#3be08a" />
              {fr > ev(p, 'b4b', 'semáforo') + 12 && <path d="M -20,20 q 20,-14 40,0" stroke="#141414" strokeWidth={6} fill="none" />}
            </g>
          )}
          {k3 > 0 && (
            <g transform={`translate(1260,560) scale(${k3})`}>
              <Sign code="R-1" x={-70} y={0} s={130} />
              <Sign code="A-18" x={70} y={0} s={130} />
            </g>
          )}
        </svg>
        <div style={{position: 'absolute', left: 660, top: 330, transform: 'translateX(-50%)', opacity: k2, fontFamily: HUD_FONT, fontWeight: 700, fontSize: 30, color: '#fff'}}>SEMÁFORO</div>
        <div style={{position: 'absolute', left: 1260, top: 440, transform: 'translateX(-50%)', opacity: k3, fontFamily: HUD_FONT, fontWeight: 700, fontSize: 30, color: '#fff'}}>PLACAS E MARCAS</div>
      </Lousa>
      {k1 > 0 && <Person outfit={AGENTE} x={960} y={570} height={360 * k1} light={DAY} cap whistle pose={{shR: 150, elR: -20}} expr={{smile: 0.6}} />}
      {fr > ev(p, 'b4b', 'semáforo') + 12 && <Bubble x={700} y={300} w={300} text="Hmpf." k={1} size={34} />}
      <SectionTag n={4} title="QUEM MANDA MAIS" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
