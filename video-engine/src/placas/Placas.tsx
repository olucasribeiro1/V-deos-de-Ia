import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {PlacasCaptions} from './captions';
import {EP_DURATION, at, f, line} from './timeline';
import * as S from './scenes';

type Shot = React.FC<S.ShotP>;
/** Cut list (absolute seconds). Uses word anchors so it follows the narration once real timings replace the preview. */
const CUTS: [string, number, Shot][] = [
  ['c1-gancho', 0, S.C1Gancho],
  ['c2-r1', line('r1r2').start, S.C2R1],
  ['c2-r2', at('r1r2', 'A', 1), S.C2R2],
  ['c3-r6a', line('r6').start, S.C3R6a],
  ['c3-r6c', at('r6', 'R-6c'), S.C3R6c],
  ['c4-r19', line('r19').start, S.C4R19],
  ['c4-r7', at('r19', 'R-7'), S.C4R7],
  ['c4-r37', at('r19', 'E'), S.C4R37],
  ['c5-a18', line('a18').start, S.C5A18],
  ['c5-a19', at('a18', 'A-19'), S.C5A19],
  ['c6-a28', line('a28').start, S.C6A28],
  ['c6-a29', at('a28', 'A-29'), S.C6A29],
  ['c7-curva', line('a12').start, S.C7Curva],
  ['c7-estreito', at('a12', 'A-21a'), S.C7Estreito],
  ['c7-rotatoria', at('a12', 'A-12'), S.C7Rotatoria],
  ['c8-q1', line('q1').start, S.C8Q1],
  ['c8-q2', line('q2').start, S.C8Q2],
  ['c9-ouro', line('gold').start, S.C9Ouro],
];

export const SHOTS = CUTS.map(([id, s, C], i) => {
  const from = i === 0 ? 0 : f(s);
  const to = i + 1 < CUTS.length ? f(CUTS[i + 1][1]) : EP_DURATION;
  return {id, from, dur: to - from, C};
});

export const Placas: React.FC<{withAudio?: boolean}> = ({withAudio = false}) => (
  <AbsoluteFill style={{background: '#0e1a2b'}}>
    {SHOTS.map(({id, from, dur, C}) => (
      <Sequence key={id} from={from} durationInFrames={dur} name={id}>
        <C from={from} dur={dur} />
      </Sequence>
    ))}
    <PlacasCaptions />
    {withAudio ? <Audio src={staticFile('placas/mix.wav')} /> : null}
  </AbsoluteFill>
);
