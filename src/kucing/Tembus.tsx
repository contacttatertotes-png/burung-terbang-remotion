import React from 'react';
import { INK } from '../ular/lib';
import { range } from './tubuh';

const KACA = { biru: { isi: '#173f74', tepi: '#a9ecff' }, merah: { isi: '#5c0d0a', tepi: '#ffb3a0' } };
/** Karakter jadi transparan dari atas ke bawah. Di atas garis pindai: siluet polos dengan garis tepi terang,
 *  ciri muka sangat redup (`redup`), lalu organ paling depan tanpa ditimpa apa pun. */
export const Tembus: React.FC<{ batas: number; organ: React.ReactNode; children: React.ReactNode; lebar?: number; warna?: keyof typeof KACA; redup?: number }> = ({ batas, organ, children, lebar = 1400, warna = 'biru', redup = 0.13 }) => {
  const id = React.useId().replace(/:/g, ''), k = KACA[warna];
  return (
    <g>
      <clipPath id={`${id}a`}><rect x={-lebar / 2} y={-3000} width={lebar} height={3000 + batas} /></clipPath><clipPath id={`${id}b`}><rect x={-lebar / 2} y={batas} width={lebar} height={4000} /></clipPath>
      <filter id={`${id}s`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="erode" radius="7" result="dalam" /><feFlood floodColor={k.tepi} result="t" /><feComposite in="t" in2="SourceAlpha" operator="in" result="rim" />
        <feFlood floodColor={k.isi} result="i" /><feComposite in="i" in2="dalam" operator="in" result="kaca" /><feMerge><feMergeNode in="rim" /><feMergeNode in="kaca" /></feMerge>
      </filter>
      <g clipPath={`url(#${id}a)`}>
        <g filter={`url(#${id}s)`} opacity={0.93}>{children}</g>
        <g opacity={redup} style={{ filter: 'grayscale(1) brightness(1.7)' }}>{children}</g>
        {organ}
      </g>
      <g clipPath={`url(#${id}b)`}>{children}</g>
    </g>
  );
};
const S = { stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** otak tampak depan, dua belahan. Lebar sekitar 330, tengah (0,0) */
export const OtakDepan: React.FC<{ f: number }> = ({ f }) => (
  <g {...S}><ellipse rx={176} ry={140} fill="#ff9ec4" stroke="none" opacity={0.22 + Math.sin(f * 0.2) * 0.1} />
    <path d="M-26 70H26L20 150H-20Z" fill="#c96a86" />
    {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M3 -100C30 -126 82 -124 100 -98C142 -96 166 -56 154 -20C176 12 160 60 124 66C108 98 58 104 38 86C22 98 8 94 3 84Z" fill={s < 0 ? '#f6a8be' : '#ec8daa'} /><path d="M40 -84q34 6 26 40t30 34M104 -70q-4 26 26 34M24 -30q24 4 22 30t32 26M112 6q-30 10 -18 38M24 44q18 2 24 20" fill="none" stroke="#a84c6b" strokeWidth={8} /></g>)}
    <path d="M0 -96V84" /></g>
);
/** jalur dari otak ke pita suara; tumbuh 0..1, putus = ujung menggantung */
export const Kabel: React.FC<{ f: number; tumbuh?: number; putus?: boolean; dari: number; ke: number; x?: number }> = ({ f, tumbuh = 1, putus, dari, ke, x = 0 }) => {
  const t = ke - dari, ay = Math.sin(f * 0.14) * 14, d = putus ? `M${x} ${dari}C${x + 6} ${dari + t * 0.3} ${x + 50} ${dari + t * 0.3} ${x + 46 + ay} ${dari + t * 0.52}` : `M${x} ${dari}C${x + 34} ${dari + t * 0.3} ${x - 34} ${dari + t * 0.6} ${x} ${ke}`;
  const q = { fill: 'none', pathLength: 1, strokeLinecap: 'round' as const, strokeDasharray: `${tumbuh} 2` };
  return tumbuh <= 0 ? null : (
    <g><path d={d} {...q} stroke="#ffd24a" strokeWidth={46} opacity={0.28} /><path d={d} {...q} stroke={INK} strokeWidth={31} /><path d={d} {...q} stroke="#ffd24a" strokeWidth={17} />
      {!putus && tumbuh > 0.97 && range(3).map((i) => <path key={i} d={d} fill="none" pathLength={1} stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeDasharray="0.06 2" strokeDashoffset={-((f * 0.045 + i / 3) % 1)} />)}
      {putus && <g transform={`translate(${x + 46 + ay} ${dari + t * 0.52}) rotate(${ay})`} {...S}><rect x={-22} y={-4} width={44} height={40} rx={8} fill="#e9ecef" /><path d="M-10 38v20M10 38v20" /><path d="M-32 72l-14 16M0 78v22M32 72l14 16" stroke="#ffd24a" opacity={f % 12 < 7 ? 1 : 0} /></g>}</g>
  );
};
export const PitaSuara: React.FC<{ f: number; getar?: number; s?: number }> = ({ f, getar = 0, s = 1 }) => { const v = Math.sin(f * 1.7) * 6 * getar; return (
  <g transform={`scale(${s})`} {...S}><path d="M-62 -44Q0 -66 62 -44L54 52Q0 72 -54 52Z" fill="#f0b52c" /><rect x={-40} y={-34} width={80} height={70} rx={14} fill="#3a0d1a" strokeWidth={6} />{[-16, 2, 20].map((y, i) => <path key={y} d={`M-38 ${y}Q0 ${y + v * (i % 2 ? -1.6 : 1.6)} 38 ${y}`} stroke="#ffd9cc" strokeWidth={8} fill="none" />)}{getar > 0 && [-1, 1].map((z) => <path key={z} d={`M${z * 82} -26q${z * 18} 26 0 52M${z * 108} -40q${z * 26} 40 0 80`} fill="none" stroke="#ffe9a8" strokeWidth={8} opacity={0.5 + Math.sin(f * 0.8) * 0.5} />)}</g>
); };
export const Paru: React.FC<{ f: number }> = ({ f }) => { const n = 1 + Math.sin(f * 0.12) * 0.03; return (
  <g {...S} transform={`scale(${n})`}><path d="M-24 -190H24V-60L96 0L78 26L0 -26L-78 26L-96 0L-24 -60Z" fill="#8fd0e8" />{range(4).map((i) => <path key={i} d={`M-22 ${-170 + i * 30}H22`} strokeWidth={5} />)}
    {[-1, 1].map((s) => <path key={s} transform={`scale(${s} 1)`} d="M66 -40C120 -130 190 -90 230 60C262 190 260 300 210 320C160 330 90 280 66 250C50 160 48 40 66 -40Z" fill="#e88a94" />)}
    <path d="M-10 120C-40 70 -100 110 -76 160C-62 196 -26 210 -6 232C20 206 60 190 66 152C74 104 14 74 -10 120Z" fill="#c9303c" transform={`translate(20 40) scale(${1 + Math.max(0, Math.sin(f * 0.42)) * 0.08})`} /></g>
); };
