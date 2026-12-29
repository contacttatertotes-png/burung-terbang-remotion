import React from 'react';
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from 'remotion';
import { BOARD } from './boardData';
import { iv } from './lib';
import { Subtitle } from './Subtitle';

/** satu frame = satu panel (render --frames=0-19). Durasi komposisi harus > rep terbesar, karena Freeze di-clamp ke durasi. */
export const Storyboard: React.FC = () => {
  const p = BOARD[Math.min(useCurrentFrame(), BOARD.length - 1)];
  const C = p.shot;
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      <Freeze frame={p.rep}><C /></Freeze>
      {p.show >= 0 && <Subtitle id={p.subs[p.show][0]} en={p.subs[p.show][1]} />}
    </AbsoluteFill>
  );
};

export const ULAR_TEST_FRAMES = 290;
const T: [number, number, number, number][] = [[0, 54, 0, 0], [57, 137, 1, 0], [141, 168, 5, 0], [169, 194, 5, 1], [195, 236, 5, 2]];

/** tes 2 scene (baris 1 dan 4) */
export const UlarTest: React.FC = () => {
  const f = useCurrentFrame();
  const t = T.find(([a, b]) => f >= a && f < b);
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      {([[0, 56, 0], [56, 84, 1], [140, 98, 5], [238, 52, 6]] as const).map(([from, len, i]) => {
        const C = BOARD[i].shot;
        return <Sequence key={i} from={from} durationInFrames={len}><C /></Sequence>;
      })}
      {t && <Subtitle id={BOARD[t[2]].subs[t[3]][0]} en={BOARD[t[2]].subs[t[3]][1]} opacity={iv(f, [t[0] - 1, t[0] + 3], [0, 1])} />}
    </AbsoluteFill>
  );
};

/** kalibrasi: teks yang sama dengan foto acuan */
export const SubTest: React.FC = () => (
  <AbsoluteFill style={{ background: '#20261f' }}><Subtitle id="Gurita mungil ini" en="This tiny octopus" /></AbsoluteFill>
);
