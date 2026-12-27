import React from 'react';
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from 'remotion';
import { iv } from '../ular/lib';
import { Subtitle } from '../ular/Subtitle';
import { BOARD } from './boardData';
import { FILM_FRAMES, HIT, PANEL_START, SUBS } from './filmData';

const isi = (i: number) => ({ len: (PANEL_START[i + 1] ?? FILM_FRAMES) - PANEL_START[i], k: HIT[BOARD[i].no] });
/** satu frame = satu panel. Di film, frame terakhir 12B menyambung ke frame 0. */
export const TongsengBoard: React.FC = () => {
  const i = Math.min(useCurrentFrame(), BOARD.length - 1), p = BOARD[i], C = p.shot;
  return <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}><Freeze frame={p.rep}><C {...isi(i)} /></Freeze><Subtitle id={p.subs[p.show][0]} en={p.subs[p.show][1]} /></AbsoluteFill>;
};
export const TongsengFilm: React.FC = () => {
  // subtitle adegan lama tidak boleh terbawa ke adegan baru: kalau kata berikutnya sebentar lagi, tampilkan lebih awal
  const f = useCurrentFrame(), ps = Math.max(...PANEL_START.filter((x) => x <= f)), kini = SUBS.filter(([a, b]) => f >= a && f < b).pop(), lanjut = SUBS.find(([a]) => a > f);
  const t = kini && kini[0] < ps - 4 && lanjut && lanjut[0] - ps <= 12 ? lanjut : kini, mulai = t ? Math.min(t[0], Math.max(ps, 0)) : 0;
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      {BOARD.map((p, i) => { const C = p.shot; return <Sequence key={p.no} from={PANEL_START[i]} durationInFrames={isi(i).len}><C {...isi(i)} /></Sequence>; })}
      {t && f > 0 && <Subtitle id={t[2]} en={t[3]} opacity={iv(f, t[0] > f ? [mulai, mulai + 3] : [t[0], t[0] + 3], t[0] - ps > 0 && t[0] - ps <= 12 && t[0] <= f ? [1, 1] : [0.35, 1])} />}
    </AbsoluteFill>
  );
};
