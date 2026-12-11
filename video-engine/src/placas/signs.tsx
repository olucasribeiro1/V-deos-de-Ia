import React from 'react';

/**
 * Brazilian traffic signs (CTB Anexo II / MBST) drawn as SVG groups centred on (0,0).
 * `s` = outer size in px (diameter of the circle / width of the diamond).
 */
export const RED = '#C8102E';
export const YELLOW = '#FFC72C';
export const INK = '#111111';

export type SignCode = 'R-1' | 'R-2' | 'R-6a' | 'R-6c' | 'R-7' | 'R-19' | 'R-37' | 'A-1a' | 'A-12' | 'A-18' | 'A-19' | 'A-21a' | 'A-28' | 'A-29' | 'R-mold' | 'A-mold';

export const SIGN_NAME: Record<SignCode, string> = {
  'R-1': 'PARADA OBRIGATÓRIA',
  'R-2': 'DÊ A PREFERÊNCIA',
  'R-6a': 'PROIBIDO ESTACIONAR',
  'R-6c': 'PROIBIDO PARAR E ESTACIONAR',
  'R-7': 'PROIBIDO ULTRAPASSAR',
  'R-19': 'VELOCIDADE MÁXIMA PERMITIDA',
  'R-37': 'PROIBIDO TRÂNSITO DE MOTOCICLETAS, MOTONETAS E CICLOMOTORES',
  'A-1a': 'CURVA ACENTUADA À ESQUERDA',
  'A-12': 'INTERSEÇÃO EM CÍRCULO',
  'A-18': 'SALIÊNCIA OU LOMBADA',
  'A-19': 'DEPRESSÃO',
  'A-21a': 'ESTREITAMENTO DE PISTA AO CENTRO',
  'A-28': 'PISTA ESCORREGADIA',
  'A-29': 'PROJEÇÃO DE CASCALHO',
  'R-mold': 'REGULAMENTAÇÃO',
  'A-mold': 'ADVERTÊNCIA',
};

/* ------------------------------------------------------------------ frames (unit size 200) */
const RegCircle: React.FC<{bars?: 0 | 1 | 2; children?: React.ReactNode}> = ({bars = 0, children}) => (
  <g>
    <circle r={100} fill="#fff" stroke="#d8d8d8" strokeWidth={2} />
    <circle r={88} fill="#fff" stroke={RED} strokeWidth={20} />
    {children}
    {bars >= 1 && <line x1={-55} y1={-55} x2={55} y2={55} stroke={RED} strokeWidth={18} />}
    {bars >= 2 && <line x1={55} y1={-55} x2={-55} y2={55} stroke={RED} strokeWidth={18} />}
  </g>
);
const WarnDiamond: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g>
    <rect x={-70} y={-70} width={140} height={140} rx={10} transform="rotate(45)" fill={INK} />
    <rect x={-63} y={-63} width={126} height={126} rx={6} transform="rotate(45)" fill={YELLOW} />
    <rect x={-56} y={-56} width={112} height={112} rx={4} transform="rotate(45)" fill="none" stroke={INK} strokeWidth={3} />
    {children}
  </g>
);

/* ------------------------------------------------------------------ symbols */
const CarTop: React.FC<{x?: number; y?: number; s?: number; fill?: string}> = ({x = 0, y = 0, s = 1, fill = INK}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill={fill}>
    <rect x={-14} y={-24} width={28} height={48} rx={8} />
    <rect x={-17} y={-16} width={5} height={10} rx={2} />
    <rect x={12} y={-16} width={5} height={10} rx={2} />
    <rect x={-17} y={8} width={5} height={10} rx={2} />
    <rect x={12} y={8} width={5} height={10} rx={2} />
  </g>
);
const CarSide: React.FC<{x?: number; y?: number; s?: number}> = ({x = 0, y = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill={INK}>
    <path d="M -34,4 L -30,-8 L -16,-10 L -8,-22 L 16,-22 L 26,-10 L 34,-8 L 36,4 Z" />
    <circle cx={-20} cy={6} r={7} />
    <circle cx={22} cy={6} r={7} />
  </g>
);
const Moto: React.FC<{x?: number; y?: number; s?: number}> = ({x = 0, y = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill={INK}>
    <circle cx={-28} cy={16} r={15} />
    <circle cx={30} cy={16} r={15} />
    <circle cx={-28} cy={16} r={6} fill="#fff" />
    <circle cx={30} cy={16} r={6} fill="#fff" />
    <path d="M -30,10 L -14,-8 L 14,-10 L 22,-4 L 30,14 L 20,16 L 10,2 L -18,6 Z" />
    <path d="M 14,-10 L 20,-24 L 30,-24" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <path d="M -10,-8 L -4,-30 L 8,-32 L 10,-14 Z" />
    <circle cx={2} cy={-40} r={9} />
  </g>
);

export const Sign: React.FC<{code: SignCode; x: number; y: number; s: number; rot?: number; opacity?: number; value?: number}> = ({code, x, y, s, rot = 0, opacity = 1, value = 60}) => {
  const k = s / 200;
  let body: React.ReactNode = null;
  switch (code) {
    case 'R-1':
      body = (
        <g>
          <polygon points="-41,-100 41,-100 100,-41 100,41 41,100 -41,100 -100,41 -100,-41" fill="#fff" />
          <polygon points="-37,-91 37,-91 91,-37 91,37 37,91 -37,91 -91,37 -91,-37" fill={RED} />
          <text y={18} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={56} fill="#fff" letterSpacing={2}>PARE</text>
        </g>
      );
      break;
    case 'R-2':
      body = (
        <g>
          <polygon points="-104,-80 104,-80 0,100" fill={RED} />
          <polygon points="-70,-60 70,-60 0,62" fill="#fff" />
        </g>
      );
      break;
    case 'R-6a':
    case 'R-6c':
      body = (
        <RegCircle bars={code === 'R-6a' ? 1 : 2}>
          <text y={30} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={92} fill={INK}>E</text>
        </RegCircle>
      );
      break;
    case 'R-7':
      body = (
        <RegCircle bars={1}>
          <CarTop x={-22} y={0} s={1.1} fill={RED} />
          <CarTop x={22} y={0} s={1.1} />
        </RegCircle>
      );
      break;
    case 'R-19':
      body = (
        <RegCircle>
          <text y={18} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={78} fill={INK}>{value}</text>
          <text y={50} textAnchor="middle" fontFamily="Roboto Condensed" fontWeight={700} fontSize={22} fill={INK}>km/h</text>
        </RegCircle>
      );
      break;
    case 'R-37':
      body = (
        <RegCircle bars={1}>
          <Moto s={1.25} />
        </RegCircle>
      );
      break;
    case 'R-mold':
      body = <RegCircle bars={1} />;
      break;
    case 'A-mold':
      body = (
        <WarnDiamond>
          <rect x={-8} y={-48} width={16} height={60} rx={6} fill={INK} />
          <circle cy={34} r={10} fill={INK} />
        </WarnDiamond>
      );
      break;
    case 'A-1a':
      body = (
        <WarnDiamond>
          <path d="M 18,50 L 18,-6 Q 18,-30 -10,-30 L -24,-30" fill="none" stroke={INK} strokeWidth={14} />
          <polygon points="-22,-48 -50,-30 -22,-12" fill={INK} />
        </WarnDiamond>
      );
      break;
    case 'A-12':
      body = (
        <WarnDiamond>
          {[0, 120, 240].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M 0,-34 A 34,34 0 0 1 29,17" fill="none" stroke={INK} strokeWidth={11} />
              <polygon points="34,6 34,30 16,22" fill={INK} transform="rotate(8 29 17)" />
            </g>
          ))}
        </WarnDiamond>
      );
      break;
    case 'A-18':
      body = (
        <WarnDiamond>
          <path d="M -52,24 L -24,24 Q 0,-26 24,24 L 52,24 L 52,34 L -52,34 Z" fill={INK} />
        </WarnDiamond>
      );
      break;
    case 'A-19':
      body = (
        <WarnDiamond>
          <path d="M -52,-6 L -24,-6 Q 0,40 24,-6 L 52,-6 L 52,34 L -52,34 Z" fill={INK} />
        </WarnDiamond>
      );
      break;
    case 'A-21a':
      body = (
        <WarnDiamond>
          <path d="M -26,52 L -26,12 L -12,-14 L -12,-52 M 26,52 L 26,12 L 12,-14 L 12,-52" fill="none" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
        </WarnDiamond>
      );
      break;
    case 'A-28':
      body = (
        <WarnDiamond>
          <CarTop y={-16} s={1.0} />
          <path d="M -10,14 C -24,26 4,34 -10,50 M 10,14 C -4,26 24,34 10,50" fill="none" stroke={INK} strokeWidth={6} />
        </WarnDiamond>
      );
      break;
    case 'A-29':
      body = (
        <WarnDiamond>
          <CarSide x={-10} y={10} s={0.95} />
          {[
            [26, -12, 5],
            [36, -2, 4],
            [42, -18, 4],
            [30, -28, 3],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={INK} />
          ))}
        </WarnDiamond>
      );
      break;
  }
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`} opacity={opacity}>
      <ellipse cx={6} cy={110} rx={80} ry={10} fill="#000" opacity={0.18} />
      {body}
    </g>
  );
};

/** Post + sign (side-view scenes). (x,y) = foot of the post. */
export const SignPost: React.FC<{code: SignCode; x: number; y: number; s: number; h?: number; value?: number}> = ({code, x, y, s, h = 260, value}) => (
  <g>
    <rect x={x - 6} y={y - h} width={12} height={h} fill="#8a8f98" />
    <Sign code={code} x={x} y={y - h - s * 0.45} s={s} value={value} />
  </g>
);
