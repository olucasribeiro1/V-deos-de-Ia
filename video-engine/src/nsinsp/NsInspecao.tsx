import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {NsCaptions} from './captions';
import {PocoCounter} from './Hud';
import {EP_DURATION, f, wordAt} from './timeline';
import type {ShotP} from './kit';
import * as A from './shotsA';
import * as B from './shotsB';

type AnyShot = React.FC<ShotP>;
/** Cut list: [id, line, word index, shot]. Every cut lands on a narration word onset. */
export const CUTS: [string, string, number, AnyShot][] = [
  ['s01', 'L1', 0, A.S01Xray],
  ['s02', 'L1', 11, A.S02Vaza],
  ['s03', 'L1', 25, A.S03Casa],
  ['s04', 'L2', 0, A.S04Oi],
  ['s05', 'L2', 5, A.S05Selo],
  ['s06', 'L2', 17, A.S06Real],
  ['s07', 'L3', 0, A.S07Antes],
  ['s08', 'L3', 15, A.S08Gas],
  ['s09', 'L4', 0, A.S09Hoje],
  ['s10', 'L4', 6, A.S10Periscopio],
  ['s11', 'L4', 12, A.S11Bastao],
  ['s12', 'L4', 17, A.S12Led],
  ['s13', 'L4', 23, A.S13Ninguem],
  ['s14', 'L5', 0, A.S14RoboAnim],
  ['s15', 'L5', 5, A.S15RoboEntra],
  ['s16', 'L5', 8, A.S16Percorre],
  ['s17', 'L5', 14, A.S17Telemetria],
  ['s18', 'L6', 0, A.S18Defeitos],
  ['s19', 'L6', 5, A.S19Mapa],
  ['s20', 'L6', 12, A.S20Tablet],
  ['s21', 'L7', 0, B.S21Danificado],
  ['s22', 'L7', 6, B.S22Vala],
  ['s23', 'L7', 15, B.S23SemVala],
  ['s24', 'L8', 0, B.S24Manga],
  ['s25', 'L8', 5, B.S25Infla],
  ['s26', 'L8', 12, B.S26Cura],
  ['s27', 'L8', 17, B.S27Pronto],
  ['s28', 'L9', 0, B.S28Caminhao],
  ['s29', 'L9', 8, B.S29Tanque],
  ['s30', 'L10', 0, B.S30Jato],
  ['s31', 'L10', 12, B.S31Vacuo],
  ['s32', 'L10', 22, B.S32SemPa],
  ['s33', 'L11', 0, B.S33Menos],
  ['s34', 'L11', 11, B.S34Limpo],
  ['s35', 'L12', 0, B.S35Isolada],
  ['s36', 'L12', 4, B.S36Epi],
  ['s37', 'L12', 10, B.S37Tecnico],
  ['s38', 'L13', 0, B.S38Frase],
  ['s39', 'L13', 11, B.S39Selo],
  ['s40', 'L14', 0, B.S40Final],
];

export const SHOTS = CUTS.map(([id, l, w, C], i) => {
  const from = i === 0 ? 0 : f(wordAt(l, w));
  const to = i + 1 < CUTS.length ? f(wordAt(CUTS[i + 1][1], CUTS[i + 1][2])) : EP_DURATION;
  return {id, from, dur: to - from, C};
});

export const NsInspecao: React.FC<{withAudio?: boolean}> = ({withAudio = false}) => (
  <AbsoluteFill style={{background: '#000'}}>
    {SHOTS.map(({id, from, dur, C}) => (
      <Sequence key={id} from={from} durationInFrames={dur} name={id}>
        <C from={from} dur={dur} />
      </Sequence>
    ))}
    <PocoCounter />
    <NsCaptions />
    {withAudio ? <Audio src={staticFile('nsinsp/mix.wav')} /> : null}
  </AbsoluteFill>
);
