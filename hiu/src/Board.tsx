import React from 'react';
import { AbsoluteFill, Freeze, useCurrentFrame } from 'remotion';
import { BOARD } from './boardData';
import { Subtitle } from './Subtitle';

/** satu frame = satu panel. lapis dipisah supaya filter cat tidak kena subtitle */
export const Storyboard: React.FC<{ lapis: 'semua' | 'gambar' | 'teks' }> = ({ lapis }) => {
  const p = BOARD[Math.min(useCurrentFrame(), BOARD.length - 1)];
  const C = p.shot, [id, en] = p.subs[p.show];
  return (
    <AbsoluteFill>
      {lapis !== 'teks' && <Freeze frame={p.rep}><C /></Freeze>}
      {lapis !== 'gambar' && <Subtitle id={id} en={en} />}
    </AbsoluteFill>
  );
};
