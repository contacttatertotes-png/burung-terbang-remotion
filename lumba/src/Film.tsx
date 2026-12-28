import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { BOARD } from './boardData';
import { FILM_FRAMES, PANEL_START, SUBS } from './filmData';
import { Subtitle } from './Subtitle';

/** film utuh, hard cut semua. lapis dipisah supaya filter cat tidak kena subtitle */
export const Film: React.FC<{ lapis: 'semua' | 'gambar' | 'teks' }> = ({ lapis }) => {
  const f = useCurrentFrame(), s = SUBS.find(([a, b]) => f >= a && f < b);
  return (
    <AbsoluteFill>
      {lapis !== 'teks' && BOARD.map((p, i) => { const C = p.shot, a = PANEL_START[i], d = (PANEL_START[i + 1] ?? FILM_FRAMES) - a; return d > 0 && <Sequence key={p.no} from={a} durationInFrames={d}><C /></Sequence>; })}
      {lapis !== 'gambar' && s && <Subtitle id={s[2]} en={s[3]} />}
    </AbsoluteFill>
  );
};
