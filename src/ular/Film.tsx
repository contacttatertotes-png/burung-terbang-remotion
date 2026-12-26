import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { BOARD } from './boardData';
import { FILM_FRAMES, HIT, PANEL_START, SUBS } from './filmData';
import { iv } from './lib';
import { Subtitle } from './Subtitle';

const PROPS: Record<string, object> = {
  '4A': { touch: HIT.touch, bite: HIT.bite },
  '6': { k1: HIT.kantong, k2: HIT.taring },
};

// teks yang mulai bareng ganti adegan jangan nongol 1 frame duluan
const LINES = SUBS.map(([a, ...r]) => [PANEL_START.includes(a + 1) ? a + 1 : a, ...r] as typeof SUBS[number]);

/** Episode ular penuh. Audio digabung di luar Remotion (lihat README). */
export const UlarFilm: React.FC = () => {
  const f = useCurrentFrame();
  const t = LINES.filter(([a, b]) => f >= a && f < b).pop();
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
