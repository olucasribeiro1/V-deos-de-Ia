import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {CarteiraCaptions} from './captions';
import {EP_DURATION, at, f, line} from './timeline';
import type {ShotP} from './kit';
import * as A from './shots1';
import * as B from './shots2';
import * as C from './shots3';

type Shot = React.FC<ShotP>;
/** Cut list: [id, absolute second, shot]. Every cut sits on a narration word. */
const CUTS: [string, number, Shot][] = [
  ['s01', 0, A.S01Davi],
  ['s02', line('b0b').start, A.S02Juca],
  ['s03', line('b0c').start, A.S03Indice],
  ['s04', line('b1a').start, A.S04Requisitos],
  ['s05', line('b1b').start, A.S05Exames],
  ['s05b', at('b1b', 'as'), A.S05bDetran],
  ['s06', line('b1c').start, A.S06Categorias],
  ['s07', line('b1d').start, A.S07AB],
  ['s08', line('b2a').start, A.S08Permissao],
  ['s09', line('b2b').start, A.S09Cadeados],
  ['s10', line('b2c').start, A.S10Lucas],
  ['s11', line('b3a').start, A.S11Pontos],
  ['s12', line('b3b').start, A.S12Limite],
  ['s13', line('b3c').start, A.S13Placar],
  ['s14', line('b4a').start, A.S14Agente],
  ['s15', line('b4b').start, A.S15Podio],
  ['s16', line('b5a').start, B.S16Reg],
  ['s17', line('b5b').start, B.S17R1],
  ['s18', at('b5b', 'a', 2), B.S18R2],
  ['s19', line('b5c').start, B.S19R6a],
  ['s20', at('b5c', '=r', 1), B.S20R6c],
  ['s21', line('b5d').start, B.S21R19],
  ['s22', at('b5d', '=r', 1), B.S22R7],
  ['s23', at('b5d', '=r', 2), B.S23R28],
  ['s24', at('b5d', '=e', 1), B.S24R37],
  ['s25', line('b6a').start, B.S25Adv],
  ['s26', line('b6b').start, B.S26Lombada],
  ['s27', line('b6c').start, B.S27A28],
  ['s28', at('b6c', '=a', 1), B.S28A29],
  ['s29', at('b6c', 'na'), B.S29Chuva],
  ['s30', line('b6d').start, B.S30Curva],
  ['s31', at('b6d', '=a', 2), B.S31Estreito],
  ['s32', at('b6d', '=e', 1), B.S32A12],
  ['s33', line('b7a').start, B.S33Direita],
  ['s34', at('b7a', 'na'), B.S34Rotatoria],
  ['s35', line('b7b').start, B.S35Pedestre],
  ['s36', line('b8a').start, C.S36Urbana],
  ['s37', at('b8a', 'rodovia'), C.S37Rodovia],
  ['s38', line('b8b').start, C.S38Celular],
  ['s39', line('b8c').start, C.S39Alcool],
  ['s40', line('b8d').start, C.S40Cinto],
  ['s41', line('b8e').start, C.S41Moto],
  ['s42', line('b9a').start, C.S42Defensiva],
  ['s43', line('b9b').start, C.S43DoisSeg],
  ['s44', line('b9c').start, C.S44Socorro],
  ['q0', line('q0').start, C.Q0],
  ['q1', line('q1').start, C.Q1],
  ['q2', line('q2').start, C.Q2],
  ['q3', line('q3').start, C.Q3],
  ['q4', line('q4').start, C.Q4],
  ['q5', line('q5').start, C.Q5],
  ['s50', line('b11').start, C.S50Final],
];

export const SHOTS = CUTS.map(([id, s, C], i) => {
  const from = i === 0 ? 0 : f(s);
  const to = i + 1 < CUTS.length ? f(CUTS[i + 1][1]) : EP_DURATION;
  return {id, from, dur: to - from, C};
});

export const Carteira: React.FC<{withAudio?: boolean}> = ({withAudio = false}) => (
  <AbsoluteFill style={{background: '#0e1a2b'}}>
    {SHOTS.map(({id, from, dur, C}) => (
      <Sequence key={id} from={from} durationInFrames={dur} name={id}>
        <C from={from} dur={dur} />
      </Sequence>
    ))}
    <CarteiraCaptions />
    {withAudio ? <Audio src={staticFile('carteira/mix.wav')} /> : null}
  </AbsoluteFill>
);
