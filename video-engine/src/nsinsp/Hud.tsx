import React from 'react';
import {spring, useCurrentFrame} from 'remotion';
import {FPS} from '../lib/constants';
import {CAPTION_FONT, HUD_FONT} from '../lib/fonts';
import {wordAt} from './timeline';

/** Top-right: 👷 PESSOAS NO POÇO — 1 (red) in the "antigamente" block, 0 (green) from "Hoje, quem desce é a câmera" until the truck block ends. */
export const PocoCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const s = frame / FPS;
  const on = s >= wordAt('L3', 9) && s < wordAt('L11', 0);
  if (!on) return null;
  const zeroAt = wordAt('L4', 2);
  const zero = s >= zeroAt;
  const pop = zero ? spring({frame: frame - Math.round(zeroAt * FPS), fps: FPS, config: {damping: 9, mass: 0.6}}) : 1;
  const col = zero ? '#3be08a' : '#ff5a5a';
  return (
    <div style={{position: 'absolute', top: 54, right: 40, width: 300, padding: '12px 18px', borderRadius: 18, background: 'rgba(8,16,30,0.72)', border: `3px solid ${col}`, color: '#fff', transform: `scale(${zero ? 1 + 0.25 * (1 - pop) : 1})`, transformOrigin: 'top right'}}>
      <div style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 22, letterSpacing: 2}}>👷 PESSOAS NO POÇO</div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
        <span style={{fontFamily: CAPTION_FONT, fontWeight: 700, fontSize: 76, lineHeight: 1.05, color: col}}>{zero ? 0 : 1}</span>
        <span style={{fontFamily: HUD_FONT, fontWeight: 700, fontSize: 24, color: col}}>{zero ? 'SEGURO' : 'RISCO'}</span>
      </div>
    </div>
  );
};
