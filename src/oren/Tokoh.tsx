import React from 'react';
import { INK } from '../ular/lib';
import { range } from '../kucing/tubuh';

export const S = { stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

/** gelas kopi hitam bergagang. Alas (0,0), tinggi 180 */
export const GelasKopi: React.FC<{ f?: number; isi?: number; uap?: boolean }> = ({ f = 0, isi = 1, uap }) => (
  <g {...S}>
    {uap && range(3).map((i) => { const q = (f * 0.012 + i / 3 + 9) % 1; return <path key={i} d={`M${-34 + i * 34} ${-196 - q * 60}q${16 * Math.sin(f * 0.08 + i)} -24 0 -48`} stroke="#fff" strokeWidth={11} fill="none" opacity={0.75 * Math.sin(q * Math.PI)} />; })}
    <path d="M58 -140C130 -150 130 -40 52 -44" fill="none" strokeWidth={34} /><path d="M58 -140C130 -150 130 -40 52 -44" fill="none" stroke="#e4eff0" strokeWidth={15} />
    <path d="M-66 -180H66L56 -8Q0 10 -56 -8Z" fill="#e4eff0" />{isi > 0 && <><path d="M-60 -138H60L53 -16Q0 -2 -53 -16Z" fill="#4a2413" stroke="none" /><ellipse cy={-138} rx={60} ry={9} fill="#7a4526" stroke="none" /></>}
    <path d="M-66 -180H66L56 -8Q0 10 -56 -8Z" fill="none" /><path d="M-40 -150L-34 -40" stroke="#fff" strokeWidth={11} opacity={0.85} />
  </g>
);
/** kromosom. nyala 0..1 = pita gen oren menyala */
export const Kromosom: React.FC<{ y?: boolean; nyala?: number; c?: string; d?: string }> = ({ y, nyala = 0, c = '#7fb8ea', d = '#4b86c4' }) => {
  const g = y ? 'M-52 -96Q-6 -40 -4 10V96M52 -96Q6 -40 4 10' : 'M-78 -130Q42 0 -78 130M78 -130Q-42 0 78 130', id = React.useId().replace(/:/g, '');
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {nyala > 0 && <><radialGradient id={`${id}g`}><stop offset="0" stopColor="#ffb347" stopOpacity={0.9} /><stop offset="1" stopColor="#ffb347" stopOpacity={0} /></radialGradient><circle cx={0} cy={-84} r={190} fill={`url(#${id}g)`} opacity={nyala} /></>}
      <path d={g} stroke={INK} strokeWidth={76} /><path d={g} stroke={c} strokeWidth={54} />
      <mask id={id}><path d={g} stroke="#fff" strokeWidth={54} /></mask><g mask={`url(#${id})`}>{(y ? [-20, 40] : [-20, 44, 92]).map((q) => <path key={q} d={`M-120 ${q}H120`} stroke={d} strokeWidth={17} />)}{!y && <path d="M-120 -88H120" stroke={nyala > 0 ? '#ff9a2a' : d} strokeWidth={36} />}{!y && nyala > 0 && <path d="M-120 -97H120" stroke="#ffd58a" strokeWidth={9} opacity={nyala} />}</g>
    </g>
  );
};
export const Hati: React.FC<{ c?: string }> = ({ c = '#e8476a' }) => <g><path d="M0 46C-70 0 -60 -54 -26 -54C-8 -54 0 -38 0 -30C0 -38 8 -54 26 -54C60 -54 70 0 0 46Z" fill={c} {...S} strokeWidth={9} /><path d="M-32 -30q4 -10 12 -10" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
export const Lambang: React.FC<{ betina?: boolean }> = ({ betina }) => <g {...S}><circle r={52} fill={betina ? '#e8638c' : '#3f86d0'} strokeWidth={9} /><g fill="none" stroke="#fff" strokeWidth={10}>{betina ? <><circle cy={-11} r={18} /><path d="M0 8V36M-13 24H13" /></> : <><circle cx={-7} cy={8} r={18} /><path d="M7 -6L25 -24M9 -26H26V-9" /></>}</g></g>;
