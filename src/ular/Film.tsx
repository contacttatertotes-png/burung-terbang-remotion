import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { BOARD } from './boardData';
import { FILM_FRAMES, HIT, PANEL_START, SUBS } from './filmData';
import { iv } from './lib';
import { Subtitle } from './Subtitle';

const PROPS: Record<string, object> = {
  '4A': { touch: HIT['4A'].nyentuh, bite: HIT['4A'].nyaplok },
  '6': { k1: HIT['6'].kantong, k2: HIT['6'].taring },
};

/** Episode ular penuh. Audio digabung di luar Remotion (audio/mix.py). */
export const UlarFilm: React.FC = () => {
  const f = useCurrentFrame();
  const t = SUBS.filter(([a, b]) => f >= a && f < b).pop();
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      {BOARD.map((p, i) => {
        const C = p.shot;
        const from = PANEL_START[i];
        return <Sequence key={p.no} from={from} durationInFrames={(PANEL_START[i + 1] ?? FILM_FRAMES) - from}><C {...PROPS[p.no]} /></Sequence>;
      })}
      {t && <Subtitle id={t[2]} en={t[3]} opacity={t[0] === 0 ? 1 : iv(f, [t[0], t[0] + 3], [0.35, 1])} />}
    </AbsoluteFill>
  );
};
