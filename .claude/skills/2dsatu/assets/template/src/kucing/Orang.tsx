import React from 'react';
import { INK, Pt } from '../ular/lib';
import { ManHead } from '../ular/Man';
import { Anggota, Depan, jalur, KULIT, lengan, Lengan, Tubuh, Warna } from './tubuh';

export const KAOS: Warna = { c: '#3d6b5c', d: '#294c41', l: '#5a8b79' };
export const KOLOR: Warna = { c: '#7a4a5e', d: '#573243', l: '#955f76' };
export const JAS: Warna = { c: '#e6e9e4', d: '#b9c2bf', l: '#ffffff' };

export type Kaki = { lutut: Pt; tapak: Pt };
const BERDIRI: [Kaki, Kaki] = [{ lutut: [-66, -190], tapak: [-68, -26] }, { lutut: [66, -190], tapak: [68, -26] }];
const kaki = (k: Kaki, z: 1 | -1, celana: Warna, panjang: number, sandal: boolean, sepatu?: boolean): Anggota => {
  const [x, y] = k.tapak, tapak = `M${x - 32} ${y - 6}C${x - 40} ${y + 8} ${x - 46 + z * 8} ${y + 26} ${x - 26} ${y + 28}H${x + 26}C${x + 46 + z * 8} ${y + 26} ${x + 40} ${y + 8} ${x + 32} ${y - 6}Z`;
  return {
    t: jalur([z * 52, -392], k.lutut, k.tapak, 60), r: (u) => 46 - u * 16, w: KULIT, sisi: -1, mulai: 0.3, kain: { sampai: panjang, w: celana, tebal: 62 },
    ujung: {
      ink: <><path d={tapak} fill={INK} stroke={INK} strokeWidth={18} />{sandal && <path d={`M${x - 46} ${y + 30}H${x + 46}`} stroke={INK} strokeWidth={28} />}</>,
      isi: sepatu ? <><path d={tapak} fill="#3a2a24" /><path d={`M${x - 40} ${y + 22}H${x + 40}`} stroke="#8a6a50" strokeWidth={7} /></> : <><path d={tapak} fill={KULIT.c} />{[-18, -6, 6, 18].map((d) => <path key={d} d={`M${x + d} ${y + 27}v-9`} stroke={INK} strokeWidth={3} />)}{sandal && <><path d={`M${x - 46} ${y + 31}H${x + 46}`} stroke="#2f6fa8" strokeWidth={13} /><path d={`M${x - 30} ${y + 24}Q${x} ${y - 18} ${x + 30} ${y + 24}`} stroke="#2f6fa8" strokeWidth={11} fill="none" /></>}</>,
    },
  };
};

/** satu kaki bersila: paha ke samping, betis menyilang ke tengah, telapak nyembul di bawah lutut seberang */
const silaKaki = (z: 1 | -1, celana: Warna): Anggota => {
  const t = `M${z * -58} -292C${z * -100} -300 ${z * -160} -292 ${z * -168} -268C${z * -170} -244 ${z * -110} -238 ${z * -58} -244Z`;
  return { t: jalur([z * 74, -338], [z * 250, -304], [z * -50, -266], 90), r: (u) => 40 - u * 12, w: KULIT, sisi: 1, mulai: 0.2, kain: { sampai: 0.6, w: celana, tebal: 56 }, ujung: { ink: <path d={t} fill={INK} stroke={INK} strokeWidth={18} />, isi: <path d={t} fill={KULIT.c} /> } };
};

type Muka = React.ComponentProps<typeof ManHead> & { kacamata?: boolean };
const Ubanan = <><path d="M-216 -50C-250 -130 -240 -260 -170 -300C-150 -350 -60 -372 0 -352C70 -376 160 -346 178 -296C244 -250 250 -130 216 -50L190 -84C196 -150 176 -206 130 -236C60 -216 -50 -214 -130 -238C-176 -200 -196 -150 -190 -84Z" fill="#c9cdca" stroke={INK} strokeWidth={11} /><path d="M-150 -280C-100 -324 -40 -334 10 -324" stroke="#f1f3f0" strokeWidth={13} fill="none" /></>;
export const Kepala: React.FC<Muka> = ({ kacamata, ...m }) => (
  <><ManHead muda stache={false} hat={kacamata ? Ubanan : undefined} {...m} />
    {kacamata && <g fill="#cfe9f0" fillOpacity={0.22} stroke={INK} strokeWidth={13}><circle cx={-86} cy={-32} r={84} /><circle cx={86} cy={-32} r={84} /><path d="M-10 -44Q0 -54 10 -44M-168 -44L-206 -58M168 -44L206 -58" fill="none" /></g>}</>
);

/** Badan depan utuh. Telapak di y=0, bahu y=-600, tengah muka y=-812. */
export const Orang: React.FC<{ tangan: [Lengan, Lengan]; kaki?: [Kaki, Kaki] | null; muka?: Muka; miring?: number; nunduk?: number; baju?: Warna; celana?: Warna; jas?: boolean; sandal?: boolean; f?: number; alat?: React.ReactNode; pinggul?: number; /** kaki di depan badan, tangan di lutut */ duduk?: boolean; /** duduk bersila di lantai, pantat sekitar y=-300 */ sila?: boolean; /** arah hadap badan dan muka, -1..1 */ serong?: number }> = ({ tangan: g, kaki: k = BERDIRI, muka, miring = 0, nunduk = 0, baju = KAOS, celana = KOLOR, jas, sandal, f = 0, alat, pinggul = 0, duduk, sila, serong: q = 0 }) => {
  const b = Math.sin(f * 0.1) * 3, w = jas ? JAS : baju;
  const badan = `M-46 ${-672 + b}C-70 ${-650 + b} -112 ${-642 + b} -138 ${-606 + b}C-150 -540 -138 -470 -134 -380Q0 -352 134 -380C138 -470 150 -540 138 ${-606 + b}C112 ${-642 + b} 70 ${-650 + b} 46 ${-672 + b}Z`;
  const jubah = 'M-130 -470C-150 -340 -158 -240 -156 -160Q0 -132 156 -160C158 -240 150 -340 130 -470Z';
  const [a0, a1] = ([0, 1] as const).map((i) => lengan([(i ? 1 : -1) * 104 * ((i ? 1 : -1) * q > 0 ? 1 - 0.16 * Math.abs(q) : 1), -596 + b], g[i], w, i ? 1 : -1, { panjang: jas ? 0.9 : 0.44 }));
  return (
    <g>
      {k && !duduk && !sila && <Tubuh inti={[{ d: `M-112 ${-440 + pinggul}H112V-372Q0 -330 -112 -372Z`, c: celana.c }]} depan={[kaki(k[0], -1, celana, jas ? 0.98 : 0.46, !!sandal, jas), kaki(k[1], 1, celana, jas ? 0.98 : 0.46, !!sandal, jas)]} />}
      <Tubuh inti={[{ d: `M-44 -760H44V${-640 + b}H-44Z`, c: KULIT.c }, { d: badan, c: w.c }, ...(jas ? [{ d: jubah, c: w.c }] : [])]} depan={q > 0 ? [a1, a0] : [a0, a1]} atas={alat}>
        <path d={`M-44 -730H44V${-672 + b}Q0 ${-640 + b} -44 ${-672 + b}Z`} fill={KULIT.d} />
        <path d={`M60 ${-650 + b}C96 -560 96 -460 78 -366L134 -380C138 -470 150 -540 138 ${-606 + b}C112 ${-642 + b} 86 ${-648 + b} 60 ${-650 + b}Z`} fill={w.d} opacity={0.7} />
        {jas ? <><path d={`M-46 ${-672 + b}L0 -520L46 ${-672 + b}Q0 ${-630 + b} -46 ${-672 + b}Z`} fill="#4b7ea3" stroke={INK} strokeWidth={7} /><path d="M0 -520V-146" stroke={INK} strokeWidth={6} /><path d={`M-46 ${-672 + b}L-78 -600L-40 -590L0 -520M46 ${-672 + b}L78 -600L40 -590L0 -520`} fill={w.c} stroke={INK} strokeWidth={7} /><path d="M40 -470h58v64q-29 14 -58 0Z" fill="none" stroke={INK} strokeWidth={6} /><path d="M52 -486v34M66 -490v38" stroke="#d8321f" strokeWidth={8} /></>
          : <><path d={`M-52 ${-672 + b}Q${q * 24} ${-612 + b} 52 ${-672 + b}`} stroke={INK} strokeWidth={17} fill="none" /><path d={`M-52 ${-672 + b}Q${q * 24} ${-612 + b} 52 ${-672 + b}`} stroke={w.l} strokeWidth={8} fill="none" /><path d="M-70 -430q34 14 60 0M-92 -470q30 20 44 16" stroke={w.d} strokeWidth={7} fill="none" /></>}
      </Tubuh>
      {sila && <><Tubuh inti={[{ d: 'M-128 -400C-190 -380 -200 -290 -150 -262H150C200 -290 190 -380 128 -400Q0 -366 -128 -400Z', c: celana.c }]} depan={[silaKaki(1, celana), silaKaki(-1, celana)]} /><g strokeLinejoin="round" strokeLinecap="round"><Depan a={a0} /><Depan a={a1} /></g></>}
      {k && duduk && <><Tubuh inti={[]} belakang={[kaki(k[0], -1, celana, 0.5, !!sandal), kaki(k[1], 1, celana, 0.5, !!sandal)]} /><g strokeLinejoin="round" strokeLinecap="round"><Depan a={a0} /><Depan a={a1} /></g></>}
      <g transform={`translate(${nunduk * 0.3 + q * 12} ${-812 + b + Math.abs(nunduk)}) rotate(${miring}) scale(.46)`}><Kepala nengok={q} {...muka} f={f} /></g>
    </g>
  );
};
