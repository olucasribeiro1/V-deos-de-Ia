import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAPTION_FONT, HUD_FONT} from '../lib/fonts';
import {Sign} from '../placas/signs';
import {CarSide, MotoSide} from '../placas/scenes';
import {DaviC, Juca, Lousa, StreetSide} from './cast';
import {Bubble, CaiNaProva, Chip, Confetti, DAY, Finish, GREEN, Rig, Row, SectionTag, ShotP, SoundWord, Stamp, Svg, Title, YEL, appear, clamp, easeOut, ev, kf, lerp, lf, pop, useShot} from './kit';
import {at, line} from './timeline';

/* =================================================================== 8 · infrações */

const ROADS: [string, number, string][] = [
  ['TRÂNSITO RÁPIDO', 80, 'oitenta'],
  ['ARTERIAL', 60, 'sessenta'],
  ['COLETORA', 40, 'quarenta'],
  ['LOCAL', 30, 'trinta'],
];
/** "Rua sem placa de velocidade? A lei define. Na cidade…" */
export const S36Urbana: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa title="SEM PLACA? NA CIDADE · CTB art. 61" color="#16304a">
        {ROADS.map(([n, v, w], i) => {
          const k = pop(fr, ev(p, 'b8a', w));
          return (
            <div key={n} style={{position: 'absolute', left: 300 + i * 440, top: 290, transform: `translateX(-50%) scale(${k})`, textAlign: 'center'}}>
              <svg width={260} height={260} viewBox="-130 -130 260 260">
                <Sign code="R-19" x={0} y={0} s={240} value={v} />
              </svg>
              <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 40, color: '#fff', marginTop: 10}}>VIA {n}</div>
            </div>
          );
        })}
      </Lousa>
      <SectionTag n={8} title="INFRAÇÕES QUE MAIS PEGAM INICIANTE" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "Na rodovia de pista dupla… cento e dez. Na pista simples, até cem." */
export const S37Rodovia: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa title="NA RODOVIA (CARRO E MOTO)" color="#16304a">
        {[
          ['PISTA DUPLA', 110, 'dupla'],
          ['PISTA SIMPLES', 100, 'simples'],
        ].map(([n, v, w], i) => {
          const k = pop(fr, ev(p, 'b8a', w as string));
          return (
            <div key={n as string} style={{position: 'absolute', left: 640 + i * 640, top: 270, transform: `translateX(-50%) scale(${k})`, textAlign: 'center'}}>
              <svg width={320} height={320} viewBox="-160 -160 320 320">
                <Sign code="R-19" x={0} y={0} s={300} value={v as number} />
              </svg>
              <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 46, color: '#fff', marginTop: 10}}>{n}</div>
            </div>
          );
        })}
      </Lousa>
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/** Car interior (side view) with Davi at the wheel. */
const CarInside: React.FC<{children?: React.ReactNode; t: number}> = ({children, t}) => (
  <AbsoluteFill>
    <StreetSide t={t} px={-t * 600} gy={900} />
    <Svg>
      <path d="M 200,1080 L 200,340 Q 220,240 420,220 L 1500,220 Q 1700,240 1760,420 L 1760,1080 Z" fill="none" stroke="#1a1a22" strokeWidth={60} />
      <rect x={200} y={720} width={1560} height={360} fill="#2a2a32" />
      <rect x={1200} y={680} width={420} height={60} rx={20} fill="#3a3a44" />
    </Svg>
    {children}
  </AbsoluteFill>
);
/** "Celular…" — the phone buzzes, Davi reaches, the phone runs away into the glovebox. */
export const S38Celular: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const run = kf(fr, [ev(p, 'b8b', 'segurando'), ev(p, 'b8b', 'segurando') + 14], [0, 1], easeOut);
  return (
    <Rig s0={1.0} s1={1.05}>
      <CarInside t={t}>
        <DaviC x={760} y={1160} height={900} light={DAY} pose={{shR: lerp(40, 70, Math.min(1, fr / 20)), elR: -60, facing: 0.4}} expr={{browRaise: 0.6, lookX: 0.6}} />
        <Svg>
          <g transform={`translate(${lerp(1150, 1420, run)},${lerp(620, 700, run)}) rotate(${(fr % 6 < 3 ? -6 : 6) * (1 - run)})`}>
            <rect x={-40} y={-70} width={80} height={140} rx={14} fill="#141414" />
            <rect x={-32} y={-58} width={64} height={110} rx={6} fill="#5ab0e8" />
          </g>
        </Svg>
      </CarInside>
      <Row x={60} y={130} label="USAR O CELULAR = MÉDIA" ok={false} k={appear(fr, ev(p, 'b8b', 'média'))} />
      <Stamp x={1400} y={300} text="SEGURANDO = GRAVÍSSIMA" k={fr - ev(p, 'b8b', 'gravíssima')} size={56} />
      {run > 0.9 && <SoundWord x={1500} y={560} text="FUI!" k={fr - ev(p, 'b8b', 'segurando') - 14} size={70} />}
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "Álcool…" — glass and keys separated; Davi calls a ride; Juca approves. */
export const S39Alcool: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const app = ev(p, 'b8c', 'bebeu');
  return (
    <Rig s0={1.0} s1={1.05}>
      <Lousa color="#3a0a1a">
        <div style={{position: 'absolute', left: 520, top: 260, fontSize: 200, transform: `scale(${pop(fr, 2)})`}}>🍺</div>
        <div style={{position: 'absolute', left: 1080, top: 260, fontSize: 200, transform: `scale(${pop(fr, 8)})`}}>🔑</div>
        <Stamp x={900} y={380} text="✗" k={fr - 14} size={150} />
        <Row x={360} y={600} label="GRAVÍSSIMA + SUSPENSÃO DE 12 MESES" ok={false} k={appear(fr, ev(p, 'b8c', 'gravíssima'))} />
        <Row x={360} y={720} label="CONFORME A CONCENTRAÇÃO: CRIME" ok={false} k={appear(fr, ev(p, 'b8c', 'crime'))} />
      </Lousa>
      {fr >= app && (
        <>
          <DaviC x={1620} y={1080} height={640} light={DAY} pose={{shR: 70, elR: -110}} expr={{smile: 0.8}} />
          <Bubble x={1560} y={360} w={420} text="Vou de aplicativo! 📱" k={appear(fr, app)} size={34} />
        </>
      )}
      <SectionTag n={8} title="ÁLCOOL · CTB art. 165 e 306" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "Cinto…" — click; child seat in the back. */
export const S40Cinto: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  const click = ev(p, 'b8d', 'obrigatório');
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa color="#16304a">
        <Svg>
          <g transform="translate(560,520)">
            <rect x={-200} y={-260} width={400} height={520} rx={60} fill="#3a3a44" />
            <path d={`M -160,-220 L ${lerp(-160, 140, kf(fr, [0, click], [0, 1]))},${lerp(-220, 200, kf(fr, [0, click], [0, 1]))}`} stroke="#9aa3ad" strokeWidth={36} strokeLinecap="round" />
            <rect x={110} y={170} width={80} height={60} rx={10} fill="#c8102e" />
          </g>
          <g transform="translate(1360,520)">
            <rect x={-260} y={-260} width={520} height={520} rx={40} fill="#2a2a32" />
            <rect x={-120} y={-180} width={240} height={320} rx={50} fill="#1f6fc4" opacity={appear(fr, ev(p, 'b8d', 'criança'))} />
            <circle cy={-100} r={50} fill="#f1c9a5" opacity={appear(fr, ev(p, 'b8d', 'criança'))} />
          </g>
        </Svg>
        <SoundWord x={700} y={760} text="CLIC!" k={fr - click} size={80} />
        <Title x={1360} y={850} text="BANCO DE TRÁS + DISPOSITIVO" k={appear(fr, ev(p, 'b8d', 'banco'))} size={44} color={GREEN} />
        <Chip x={1360} y={160} text="MENOR DE 10 ANOS E ABAIXO DE 1,45 m" k={appear(fr, ev(p, 'b8d', 'criança'))} size={36} />
      </Lousa>
      <SectionTag n={8} title="CINTO E CRIANÇA · CTB art. 65 e 64" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "Na moto: capacete com viseira…; farol aceso de dia e de noite." */
export const S41Moto: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const visor = kf(fr, [ev(p, 'b8e', 'viseira'), ev(p, 'b8e', 'viseira') + 8], [0, 1]);
  const lamp = fr >= ev(p, 'b8e', 'farol');
  return (
    <Rig s0={1.0} s1={1.05}>
      <StreetSide t={t} px={-fr * 10} night={fr >= ev(p, 'b8e', 'noite')} />
      <Svg>
        {lamp && <path d="M 1150,680 L 1750,600 L 1750,860 Z" fill="#fff6c8" opacity={0.35} />}
        <MotoSide x={1000} y={860} s={1.1} />
        <circle cx={1140} cy={705} r={14} fill={lamp ? '#fffbe0' : '#8a8f98'} />
      </Svg>
      <DaviC x={420} y={1080} height={760} light={DAY} helmet={visor > 0.5} pose={{shR: 40, elR: -60}} expr={{smile: 0.6}} />
      <SoundWord x={420} y={230} text="CLAC!" k={fr - ev(p, 'b8e', 'viseira') - 6} size={70} />
      <Row x={760} y={60} label="CAPACETE COM VISEIRA OU ÓCULOS" k={appear(fr, ev(p, 'b8e', 'capacete'))} />
      <Row x={760} y={170} label="PILOTO E GARUPA" k={appear(fr, ev(p, 'b8e', 'garupa'))} />
      <Row x={760} y={280} label="FAROL ACESO, DIA E NOITE" k={appear(fr, ev(p, 'b8e', 'farol'))} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== 9 · defensiva e socorros */
const ELEM: [string, string, string][] = [
  ['📚', 'CONHECIMENTO', 'conhecimento'],
  ['👀', 'ATENÇÃO', 'atenção'],
  ['🔮', 'PREVISÃO', 'previsão'],
  ['⚖️', 'DECISÃO', 'decisão'],
  ['🤲', 'HABILIDADE', 'habilidade'],
];
/** "Direção defensiva…" — five elements light up. */
export const S42Defensiva: React.FC<ShotP> = (p) => {
  const {frame: fr} = useShot();
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa title="DIREÇÃO DEFENSIVA" color="#163a2e">
        <Chip x={960} y={250} text="EVITAR O ACIDENTE MESMO QUANDO O OUTRO ERRA" k={appear(fr, 4)} size={38} color="#fff" />
        {ELEM.map(([ic, n, w], i) => {
          const k = pop(fr, ev(p, 'b9a', w));
          return (
            <div key={n} style={{position: 'absolute', left: 240 + i * 360, top: 330, transform: `translateX(-50%) scale(${k})`, textAlign: 'center', width: 320}}>
              <div style={{width: 220, height: 220, margin: '0 auto', borderRadius: 110, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120, boxShadow: `0 0 30px ${YEL}`}}>{ic}</div>
              <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 40, color: '#fff', marginTop: 14}}>{n}</div>
            </div>
          );
        })}
      </Lousa>
      <SectionTag n={9} title="DIREÇÃO DEFENSIVA" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "Dica de ouro: … dois segundos…" — car ahead passes a pole; count 1001, 1002. */
export const S43DoisSeg: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const pass = 18;
  const secs = Math.max(0, (fr - pass) / 30);
  const poleX = 1100 - Math.max(0, fr - 0) * 0;
  return (
    <Rig s0={1.0} s1={1.04}>
      <StreetSide t={t} px={-fr * 14} />
      <Svg>
        <rect x={poleX} y={320} width={16} height={420} fill="#5a5e66" />
        <CarSide x={lerp(1050, 1700, kf(fr, [0, 60], [0, 1], (x) => x))} y={860} s={0.85} />
        <CarSide x={lerp(380, 1030, kf(fr, [pass + 12, pass + 72], [0, 1], (x) => x))} y={860} s={0.85} color="#e0a92a" />
      </Svg>
      {fr > pass && <Title x={960} y={240} text={secs < 1 ? '“MIL E UM…”' : '“MIL E DOIS” ✓'} k={1} size={80} color={secs < 1 ? '#fff' : GREEN} />}
      <Chip x={960} y={100} text="REGRA DOS 2 SEGUNDOS · COM CHUVA, MAIS" k={appear(fr, 4)} size={40} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};
/** "Presenciou um acidente?…" — triangle + hazard lights, phone 192/193, the hand that stops before the helmet. */
export const S44Socorro: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const sign = ev(p, 'b9c', 'sinalize');
  const call = ev(p, 'b9c', 'ligue');
  const helm = ev(p, 'b9c', 'capacete');
  const blink = Math.floor(fr / 8) % 2 === 0;
  return (
    <Rig s0={1.0} s1={1.04}>
      <StreetSide t={t} gy={740} />
      <Svg>
        <g transform="translate(1300,860) rotate(-20)"><MotoSide x={0} y={0} s={0.8} /></g>
        <CarSide x={700} y={880} s={1.0} />
        {blink && fr >= sign && (
          <>
            <circle cx={560} cy={830} r={16} fill="#ffb000" />
            <circle cx={860} cy={830} r={16} fill="#ffb000" />
          </>
        )}
        {fr >= sign && (
          <g transform={`translate(300,${lerp(1100, 900, appear(fr, sign))})`}>
            <polygon points="0,-90 80,50 -80,50" fill="none" stroke="#ff3a2a" strokeWidth={18} />
          </g>
        )}
      </Svg>
      {fr >= call && (
        <div style={{position: 'absolute', left: 1400, top: 110, width: 460, transform: `scale(${pop(fr, call)})`, background: '#141414', borderRadius: 40, padding: 20, border: '6px solid #333'}}>
          <div style={{background: '#e8f4ff', borderRadius: 24, padding: '20px 10px', textAlign: 'center'}}>
            <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 52, color: '#c8102e'}}>192 · SAMU</div>
            <div style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 52, color: '#e86a1a'}}>193 · BOMBEIROS</div>
          </div>
        </div>
      )}
      <Row x={60} y={130} label="1. SINALIZE O LOCAL" k={appear(fr, sign)} />
      <Row x={60} y={240} label="2. LIGUE 192 OU 193" k={appear(fr, call)} />
      <Row x={60} y={350} label="NÃO MOVA A VÍTIMA SEM NECESSIDADE" ok={false} k={appear(fr, ev(p, 'b9c', 'mova'))} />
      <Stamp x={1300} y={560} text="NUNCA TIRE O CAPACETE!" k={fr - helm} size={56} />
      <SectionTag n={9} title="PRIMEIROS SOCORROS" k={1} />
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

/* =================================================================== 10 · simulado */
/** Quiz card. answerAt = local frame of the answer word. */
const Quiz: React.FC<{p: ShotP; n: number; q: string; a: string; b: string; right: 'A' | 'B'; answerAt: number}> = ({n, q, a, b, right, answerAt}) => {
  const {frame: fr} = useShot();
  const shown = fr >= answerAt;
  const ring = clamp(1 - fr / Math.max(1, answerAt));
  const btn = (label: string, txt: string, ok: boolean) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, margin: '16px 0', padding: '16px 22px', borderRadius: 20, border: `5px solid ${shown ? (ok ? GREEN : '#d0d4da') : '#0e1a2b'}`, background: shown ? (ok ? '#e6fbef' : '#f2f3f5') : '#fff', opacity: shown && !ok ? 0.5 : 1}}>
      <span style={{width: 64, height: 64, borderRadius: 32, background: shown && ok ? GREEN : '#0e1a2b', color: '#fff', fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{shown && ok ? '✓' : label}</span>
      <span style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 42, color: '#0e1a2b'}}>{txt}</span>
    </div>
  );
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 45%, #1a2c46, #0e1a2b 75%)'}}>
      <div style={{position: 'absolute', left: 260, right: 520, top: 70, background: '#fff', borderRadius: 30, padding: '26px 36px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', transform: `scale(${appear(fr, 0, 6)})`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '3px solid #e2e5ea', paddingBottom: 10}}>
          <span style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 32, letterSpacing: 4, color: '#c8102e'}}>SIMULADO DETRAN · {n}/5</span>
          {!shown && (
            <svg width={70} height={70}>
              <circle cx={35} cy={35} r={28} stroke="#e2e5ea" strokeWidth={8} fill="none" />
              <circle cx={35} cy={35} r={28} stroke="#c8102e" strokeWidth={8} fill="none" strokeDasharray={`${176 * ring} 176`} transform="rotate(-90 35 35)" />
            </svg>
          )}
        </div>
        <div style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 46, color: '#0e1a2b', lineHeight: 1.15, margin: '18px 0 6px'}}>{q}</div>
        {btn('A', a, right === 'A')}
        {btn('B', b, right === 'B')}
      </div>
      <DaviC x={1620} y={1080} height={700} light={DAY} pose={shown ? {shR: 160, elR: -20, shL: -150, elL: 20} : {shR: 70, elR: -130}} expr={shown ? {smile: 1, eyesWide: 0.3} : {browTilt: 0.4, lookY: -0.5}} />
      {shown && <Bubble x={1560} y={300} w={300} text="ACERTEI!" k={appear(fr, answerAt)} size={40} />}
    </AbsoluteFill>
  );
};
export const Q0: React.FC<ShotP> = () => {
  const {frame: fr} = useShot();
  return (
    <Lousa color="#16304a">
      <Title x={960} y={420} text="SIMULADO!" k={pop(fr, 2)} size={180} color={YEL} />
      <Title x={960} y={620} text="5 PERGUNTAS · RESPONDE RÁPIDO" k={appear(fr, 8)} size={56} />
    </Lousa>
  );
};
export const Q1: React.FC<ShotP> = (p) => <Quiz p={p} n={1} q="Semáforo verde e agente mandando parar. Quem você obedece?" a="O AGENTE" b="O SEMÁFORO" right="A" answerAt={ev(p, 'q1', 'agente', 1)} />;
export const Q2: React.FC<ShotP> = (p) => <Quiz p={p} n={2} q="Na permissão, 2 infrações médias no ano. Ganha a definitiva?" a="SIM" b="NÃO, É REINCIDENTE" right="B" answerAt={ev(p, 'q2', 'não')} />;
export const Q3: React.FC<ShotP> = (p) => <Quiz p={p} n={3} q="Rua sem placa, via local. Qual o limite?" a="30 km/h" b="60 km/h" right="A" answerAt={ev(p, 'q3', 'trinta')} />;
export const Q4: React.FC<ShotP> = (p) => <Quiz p={p} n={4} q="A R-6a deixa parar pra desembarque?" a="DEIXA (SÓ NÃO ESTACIONA)" b="NÃO DEIXA" right="A" answerAt={ev(p, 'q4', 'deixa', 1)} />;
export const Q5: React.FC<ShotP> = (p) => <Quiz p={p} n={5} q="Cruzamento sem sinalização. Preferência de quem?" a="DE QUEM VEM PELA ESQUERDA" b="DE QUEM VEM PELA DIREITA" right="B" answerAt={ev(p, 'q5', 'de', 1)} />;

/* =================================================================== 11 · fechamento */
/** "Resumo…" — summary cards; Davi gets his license and takes a selfie with Juca, who finally smiles. Then CTA cards. */
export const S50Final: React.FC<ShotP> = (p) => {
  const {frame: fr, t} = useShot();
  const salva = ev(p, 'b11', 'salva');
  const cards = fr >= salva;
  return (
    <Rig s0={1.0} s1={1.04}>
      <Lousa color="#16304a">
        {!cards && (
          <>
            <Row x={180} y={180} label="VERMELHO = ORDEM" k={appear(fr, ev(p, 'b11', 'vermelho'))} />
            <Row x={180} y={290} label="AMARELO = ALERTA" k={appear(fr, ev(p, 'b11', 'amarelo'))} />
            <Row x={180} y={400} label="AGENTE > SEMÁFORO" k={appear(fr, ev(p, 'b11', 'agente'))} />
            <Row x={180} y={510} label="1 ANO SEM GRAVE, GRAVÍSSIMA OU 2 MÉDIAS" k={appear(fr, ev(p, 'b11', 'permissão'))} />
          </>
        )}
        {cards && (
          <>
            <Chip x={560} y={260} text="📌 SALVA PRA REVISAR" k={appear(fr, salva)} size={52} />
            <Chip x={560} y={400} text="💬 O QUE MAIS TE CONFUNDIA?" k={appear(fr, ev(p, 'b11', 'comenta'))} size={52} color="#fff" />
            <Chip x={560} y={540} text="▶ SEGUE PRA MAIS AULAS" k={appear(fr, ev(p, 'b11', 'segue'))} size={52} color="#ff3a3a" fg="#fff" />
          </>
        )}
      </Lousa>
      <DaviC x={1300} y={1080} height={760} light={DAY} pose={{shR: 150, elR: -30, shL: -40, elL: 60}} expr={{smile: 1}}>
        <g transform="translate(-180,-620) rotate(-10)">
          <rect x={-90} y={-60} width={180} height={120} rx={12} fill="#2a8a4a" stroke="#fff" strokeWidth={6} />
          <text y={10} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={40} fill="#fff">CNH</text>
        </g>
      </DaviC>
      <Juca x={1650} y={1080} height={780} light={DAY} pose={{shR: 150, elR: -20, facing: -0.3}} expr={{smile: 0.9, browRaise: 0.3}} />
      {cards && <Confetti age={fr - salva} />}
      <Finish vignette={0.3} grain={0.04} />
    </Rig>
  );
};

export {at, line, lf};
