import React from 'react';
import { INK, Pt } from '../ular/lib';
import { KAOS } from '../kucing/Orang';
import { Anggota, Belakang, Depan, luwes, KULIT, lengkung, range, Warna } from '../kucing/tubuh';

const TB = 11;
const L = { stroke: INK, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
/** telapak menengadah dari samping, pergelangan (0,0), jari ke kanan. atas = benda di telapak (tengah telapak sekitar 120,-24) */
export const Tadah: React.FC<{ atas?: React.ReactNode; tb?: number; noda?: React.ReactNode; gemetar?: number }> = ({ atas, tb = TB, noda, gemetar = 0 }) => {
  const id = React.useId().replace(/:/g, ''), W: Warna = { c: KULIT.c, d: KULIT.d, l: KULIT.l };
  const jari = (i: number): Anggota => ({ t: lengkung([[150, 8 - i * 7], [206, 4 - i * 13], [254, -10 - i * 15 + gemetar * (i % 2 ? 5 : -5)], [290 - i * 3, -40 - i * 17 + gemetar * (i % 2 ? 8 : -8)]]), r: (u) => 19 - u * 6, w: { ...W, c: i ? '#bd8250' : KULIT.c }, sisi: -1, mulai: 0.04 });
  const TELAPAK = 'M-6 -19C12 -22 26 -32 50 -30C74 -28 90 -18 110 -16C140 -14 160 -20 178 -20L204 22C172 34 120 56 60 50C34 46 16 24 -6 19Z', TEPI = 'M-6 -19C12 -22 26 -32 50 -30C74 -28 90 -18 110 -16C140 -14 160 -20 178 -20M204 22C172 34 120 56 60 50C34 46 16 24 -6 19';
  const jempol: Anggota = { t: lengkung([[44, 22], [92, 14], [132, -8], [156, -42]]), r: (u) => 21 - u * 7, w: W, sisi: -1, mulai: 0.22 };
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {range(3).map((i) => 3 - i).map((i) => <Belakang key={i} a={jari(i)} tb={tb} />)}
      <path d={TEPI} fill="none" stroke={INK} strokeWidth={tb * 2} strokeLinecap="butt" /><Belakang a={jari(0)} tb={tb} />
      <clipPath id={id}><path d={TELAPAK} /></clipPath><path d={TELAPAK} fill={KULIT.c} /><path d="M-6 19C16 24 34 46 60 50C120 56 172 34 204 22C150 34 50 38 -6 5Z" fill={KULIT.d} opacity={0.7} /><g clipPath={`url(#${id})`}>{noda}</g>
      <path d="M280 -54q4 -8 10 -4" {...L} stroke={KULIT.l} strokeWidth={6} /><path d="M214 -8q4 8 2 14M250 -22q8 6 8 12" {...L} strokeWidth={3.500} />
      {atas}
      <Depan a={jempol} tb={tb} /><path d="M150 -50q8 0 9 9" {...L} stroke={KULIT.l} strokeWidth={6} />
    </g>
  );
};
/** lengan dengan telapak menengadah, nyambung dari bahu. depan = garisnya menghilang di bahu supaya nyatu dengan badan */
export const LenganTadah: React.FC<{ bahu: Pt; siku: Pt; tuju: Pt; putar?: number; r: number; kain?: number; tb?: number; depan?: boolean; atas?: React.ReactNode; noda?: React.ReactNode; gemetar?: number }> = ({ bahu, siku, tuju, putar = 0, r, kain = 0.4, tb = TB, depan, atas, noda, gemetar }) => {
  const a = (Math.atan2(tuju[1] - siku[1], tuju[0] - siku[0]) * 180) / Math.PI, k = r / 27, B = depan ? Depan : Belakang;
  return <g strokeLinejoin="round" strokeLinecap="round"><B tb={tb} a={{ t: luwes(bahu, siku, tuju, ((a + putar) * Math.PI) / 180, r * 1.1, r * 2.4), r: (u) => r * (1 - 0.3 * u), w: KULIT, sisi: 1, mulai: 0.12, kain: { sampai: kain * 0.79, w: KAOS, tebal: r * 1.45 } }} /><g transform={`translate(${tuju[0]} ${tuju[1]}) rotate(${a + putar}) scale(${k})`}><Tadah tb={tb / k} atas={atas} noda={noda} gemetar={gemetar} /></g></g>;
};
