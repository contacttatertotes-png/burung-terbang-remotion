import React from 'react';
import { INK, Pt } from '../ular/lib';
import { Kepala } from '../kucing/Orang';
import { Anggota, jalur, lengkung, range, tabung, Tubuh, Warna } from '../kucing/tubuh';

const S = { stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
export const COKLAT: Warna = { c: '#c98a4a', d: '#96602c', l: '#e3ad6e' };
const KREM = '#f6e5c6';
const KEPALA = 'M-118 -196C-60 -222 60 -222 118 -196C164 -168 178 -110 172 -50C168 -6 148 26 128 58C120 120 78 166 0 168C-78 166 -120 120 -128 58C-148 26 -168 -6 -172 -50C-178 -110 -164 -168 -118 -196Z';

export type MukaAnjing = { f?: number; /** -1..1 arah hadap */ nengok?: number; mangap?: number; lid?: number; px?: number; py?: number; /** kena rabies: mata merah, busa, alis menukik */ gila?: number; galak?: number; lidah?: number; senyum?: number; sedih?: number; w?: Warna };
/** Kepala anjing kampung, tengah (0,0). Telinga setengah jatuh, moncong ikut geser waktu nengok */
export const KepalaAnjing: React.FC<MukaAnjing> = ({ f = 0, nengok: n = 0, mangap = 0, lid = 0, px = 0, py = 0, gila = 0, galak = 0, lidah = 0, senyum = 0, sedih = 0, w = COKLAT }) => {
  const id = React.useId().replace(/:/g, ''), X = n * 44, M = n * 66, m = Math.max(mangap, 0), bh = m * 96, g = Math.sin(f * 0.2) * 3;
  const telinga = (s: number) => { const k = s * n > 0 ? 1 - 0.32 * Math.abs(n) : 1; return <g key={s} transform={`translate(${s * 128 - X * 0.25} -160) scale(${s * k} 1) rotate(${g * 0.6 + sedih * 22})`}><path d="M-34 -18C-10 -92 48 -118 74 -96C112 -66 130 6 112 64C102 92 74 84 60 54C40 18 8 6 -20 34Z" fill={w.d} {...S} /><path d="M6 -46C36 -74 66 -72 78 -40C88 -8 88 20 84 44" stroke={INK} strokeWidth={6} fill="none" opacity={0.55} /></g>; };
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <clipPath id={`${id}k`}><path d={KEPALA} /></clipPath>
      {n !== 0 && telinga(n > 0 ? 1 : -1)}
      <path d={KEPALA} fill={w.c} {...S} strokeWidth={20} /><path d={KEPALA} fill={w.c} />
      <g clipPath={`url(#${id}k)`}>
        <path d="M70 -240H220V200H10C120 120 140 -40 90 -160Z" fill={w.d} opacity={0.5} />
        <path d={`M${X - 24} -220C${X - 12} -140 ${X - 30} -80 ${M - 70} 0L${M + 70} 0C${X + 30} -80 ${X + 12} -140 ${X + 24} -220Z`} fill={KREM} />
        <path d="M-96 -196C-70 -206 -52 -206 -40 -208" stroke={w.l} strokeWidth={13} fill="none" />
      </g>
      {n === 0 ? [-1, 1].map(telinga) : telinga(n > 0 ? -1 : 1)}
      {[-1, 1].map((s) => { const cx = X + s * (74 - (s * n > 0 ? 14 * Math.abs(n) : 0)), rx = 37 * (s * n > 0 ? 1 - 0.22 * Math.abs(n) : 1), ry = 40, y = -66, t = Math.min(1, Math.max(lid, gila * 0.12)); return (
        <g key={s}><clipPath id={`${id}e${s}`}><ellipse cx={cx} cy={y} rx={rx} ry={ry} /></clipPath>
          <ellipse cx={cx} cy={y} rx={rx} ry={ry} fill={gila > 0.5 ? '#ffd9c0' : galak > 0.5 ? '#ffe45c' : '#fffaf0'} />
          <g clipPath={`url(#${id}e${s})`}>
            {gila > 0.3 && <path d={`M${cx + s * rx} ${y - 8}l${-s * 20} 6l${-s * 6} -10M${cx + s * rx} ${y + 16}l${-s * 18} -4M${cx - s * rx} ${y + 6}l${s * 14} -4`} stroke="#d2301e" strokeWidth={5} fill="none" opacity={gila} />}
            <circle cx={cx + px * 15} cy={y + py * 14} r={25 - Math.max(gila, galak) * 12} fill={gila > 0.5 ? '#c32a17' : '#5a3216'} /><circle cx={cx + px * 15} cy={y + py * 14} r={15 - Math.max(gila, galak * 0.6) * 8} fill="#120a06" />{gila < 0.5 && galak < 0.5 && <circle cx={cx + px * 15 - 8} cy={y + py * 14 - 9} r={7} fill="#fff" />}
            <rect x={cx - 60} y={y - ry - 10} width={120} height={10 + 2 * ry * t} fill={w.d} /><path d={`M${cx - 60} ${y - ry + 2 * ry * t}h120`} stroke={INK} strokeWidth={8} />
          </g>
          <ellipse cx={cx} cy={y} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={9} />
          <path d={`M${cx - s * 32} ${y - 62 + gila * 20 + galak * 44 - sedih * 14}Q${cx} ${y - 78} ${cx + s * 34} ${y - 64 - Math.max(gila, galak) * 16 + sedih * 16}`} stroke={INK} strokeWidth={13} fill="none" />
        </g>); })}
      <g transform={`translate(${M} 20) scale(${1 - 0.06 * Math.abs(n)} 1)`}>
        {(m > 0.03 || lidah > 0) && <><path d={`M-78 66C-90 ${96 + bh * 0.7} -60 ${112 + bh} 0 ${116 + bh}C60 ${112 + bh} 90 ${96 + bh * 0.7} 78 66Z`} fill={KREM} {...S} /><path d={`M-62 64C-70 ${84 + bh * 0.7} -46 ${92 + bh} 0 ${94 + bh}C46 ${92 + bh} 70 ${84 + bh * 0.7} 62 64Z`} fill="#4d1018" stroke={INK} strokeWidth={7} />
          <path d={`M-34 ${72 + bh * 0.6}Q0 ${54 + bh * 0.6} 34 ${72 + bh * 0.6}L${32 + g} ${98 + bh + lidah * 46}Q${g} ${124 + bh + lidah * 50} ${-30 + g} ${98 + bh + lidah * 46}Z`} fill="#e57c84" stroke={INK} strokeWidth={7} /><path d={`M0 ${76 + bh * 0.6}V${94 + bh + lidah * 34}`} stroke="#b04c58" strokeWidth={6} />
          {m > 0.4 && <path d={`M-48 ${84 + bh * 0.72}l8 -34l14 36ZM48 ${84 + bh * 0.72}l-8 -34l-14 36Z`} fill="#fffdf2" stroke={INK} strokeWidth={5} />}</>}
        {(gila > 0.2 || galak > 0.4 || m > 0.4) && <path d={`M-62 60l${13} ${30 + m * 22}l15 -${26 + m * 18}M62 60l-13 ${30 + m * 22}l-15 -${26 + m * 18}`} fill="#fffdf2" stroke={INK} strokeWidth={7} />}
        <path d="M0 -20C-46 -20 -96 8 -100 48C-102 88 -52 92 0 66C52 92 102 88 100 48C96 8 46 -20 0 -20Z" fill={KREM} {...S} strokeWidth={9} />
        {senyum > 0 && m < 0.03 && <path d={`M-98 58Q-112 ${54 - senyum * 14} -116 ${44 - senyum * 14}M98 58Q112 ${54 - senyum * 14} 116 ${44 - senyum * 14}`} {...S} strokeWidth={9} fill="none" />}
        <path d="M0 30V64" {...S} strokeWidth={9} /><path d="M-42 -20C-44 -46 44 -46 42 -20C38 10 16 30 0 32C-16 30 -38 10 -42 -20Z" fill="#2b1c18" {...S} strokeWidth={7} /><path d="M-22 -26Q-8 -34 8 -30" stroke="#8a746c" strokeWidth={8} fill="none" />
        {[-1, 1].map((s) => [0, 1, 2].map((i) => <circle key={`${s}${i}`} cx={s * (48 + i * 14)} cy={40 + (i % 2) * 14} r={4} fill={INK} />))}
        {gila > 0.4 && <g opacity={gila}>{range(9).map((i) => { const t = ((f * 0.02 + i * 0.37) % 1), x = -72 + i * 18; return <circle key={i} cx={x} cy={84 + ((i * 7) % 3) * 9 + bh * 0.3} r={15 + (i % 3) * 5 + Math.sin(f * 0.3 + i) * 2} fill="#fff" stroke={INK} strokeWidth={5} opacity={t > 2 ? 0 : 1} />; })}{range(9).map((i) => <circle key={`x${i}`} cx={-72 + i * 18} cy={84 + ((i * 7) % 3) * 9 + bh * 0.3} r={12 + (i % 3) * 5} fill="#fff" />)}
          {[-46, 40].map((x, i) => { const v = ((f + i * 14) % 28) / 28; return <path key={x} d={`M${x} ${100 + bh * 0.3}q${-8} ${20 + v * 30} 0 ${30 + v * 40}q8 ${-10 - v * 30} 0 ${-30 - v * 40}Z`} fill="#fff" stroke={INK} strokeWidth={5} />; })}</g>}
      </g>
    </g>
  );
};
const kaki = (z: number, w: Warna, angkat = 0): Anggota => { const x = z * 56, y = -26 - angkat * 110, c = `M${x - 32} ${y - 6}C${x - 58} ${y + 8} ${x - 52} ${y + 30} ${x - 26} ${y + 30}H${x + 28}C${x + 56} ${y + 30} ${x + 58} ${y + 8} ${x + 32} ${y - 6}Z`; return { t: jalur([z * 62, -290], [z * 54, -150 - angkat * 30], [x, y], 40), r: (u) => 42 - u * 12, w, sisi: z > 0 ? -1 : 1, mulai: 0.34, ujung: { ink: <path d={c} fill={INK} stroke={INK} strokeWidth={18} />, isi: <><path d={c} fill={KREM} /><path d={`M${x - 14} ${y + 28}v-17M${x + 14} ${y + 28}v-17`} stroke={INK} strokeWidth={5} /></> } }; };
const BADAN = 'M-92 -440C-136 -390 -150 -330 -156 -260C-198 -200 -206 -96 -178 -24Q-168 4 -126 4H126Q168 4 178 -24C206 -96 198 -200 156 -260C150 -330 136 -390 92 -440Z';
/** Anjing duduk tampak depan. Tapak y=0, tengah kepala sekitar y=-560. isi = organ di dalam badan (dipakai bareng Tembus) */
export const AnjingDuduk: React.FC<MukaAnjing & { miring?: number; angkat?: number; kepala?: boolean; kibas?: number }> = ({ miring = 0, angkat = 0, kepala = true, kibas = 1, ...m }) => {
  const w = m.w ?? COKLAT, f = m.f ?? 0, e = Math.sin(f * 0.5) * 34 * kibas, nap = Math.sin(f * 0.14) * 4, et = lengkung([[120, -40], [216, -50], [280 + e * 0.3, -130], [270 + e, -236]]);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Tubuh inti={[{ d: tabung(et, (u) => 30 - u * 12), c: w.c }, { d: BADAN, c: w.c }]} depan={[kaki(-1, w), kaki(1, w, angkat)]}>
        <path d="M88 -430C136 -330 130 -120 96 4H126Q168 4 178 -24C206 -96 198 -200 156 -260C150 -330 136 -390 92 -440Z" fill={w.d} opacity={0.55} /><path d="M-58 -420C-84 -330 -56 -240 0 -210C56 -240 84 -330 58 -420Z" fill={KREM} /><path d="M-120 -210C-160 -140 -150 -50 -112 -10M120 -210C160 -140 150 -50 112 -10" stroke={INK} strokeWidth={7} fill="none" />
      </Tubuh>
      <path d="M-104 -418Q0 -366 104 -418" stroke={INK} strokeWidth={44} fill="none" /><path d="M-104 -418Q0 -366 104 -418" stroke="#2f6fa8" strokeWidth={26} fill="none" /><circle cy={-362} r={24} fill="#f0b52c" {...S} strokeWidth={8} />
      {kepala && <g transform={`translate(0 ${-548 + nap}) rotate(${miring}) scale(.96)`}><KepalaAnjing {...m} /></g>}
    </g>
  );
};

/** virus rabies: bentuk aslinya memang seperti peluru. Tegak, tengah (0,0), tinggi sekitar 190 */
export const Virus: React.FC<{ f: number; d?: number; /** 0 hidup .. 1 mati */ mati?: number; panik?: number; jahat?: number; s?: number }> = ({ f, d = 0, mati = 0, panik = 0, jahat = 1, s = 1 }) => {
  const c = mati > 0.6 ? '#9aa39b' : '#7fb93c', t = mati > 0.6 ? '#6d766f' : '#4f8424', g = Math.sin(f * 0.35 + d) * (1 - mati), B = 'M-58 78V-20C-58 -72 -30 -96 0 -96C30 -96 58 -72 58 -20V78Q0 94 -58 78Z';
  return (
    <g transform={`scale(${s * (1 + g * 0.03)} ${s * (1 - g * 0.03)}) rotate(${g * 4})`} {...S}>
      {[[-58, -30, -80], [-58, 14, -90], [-58, 58, -100], [58, -30, 80], [58, 14, 90], [58, 58, 100], [-34, -80, -32], [0, -96, 0], [34, -80, 32]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + g * 7 * (i % 2 ? 1 : -1)})`}><path d="M0 0V-22" strokeWidth={17} /><circle cy={-30} r={11} fill={mati > 0.6 ? '#b9bfb9' : '#d8462f'} strokeWidth={7} /></g>)}
      <path d={B} fill={c} /><path d="M20 -92C50 -84 58 -56 58 -20V78Q40 84 18 86C40 40 44 -40 20 -92Z" fill={t} stroke="none" opacity={0.7} /><path d="M-36 -40Q-32 -66 -14 -74" stroke="#fff" strokeWidth={9} fill="none" opacity={0.6} />
      {mati > 0.6 ? <path d="M-36 -22l22 22M-14 -22l-22 22M14 -22l22 22M36 -22l-22 22" strokeWidth={9} fill="none" /> : [-1, 1].map((q) => <g key={q}><ellipse cx={q * 25} cy={-10} rx={19 + panik * 4} ry={19 + panik * 7} fill="#fffaf0" strokeWidth={7} /><circle cx={q * 25 - q * 3} cy={-8} r={8 - panik * 2} fill={INK} stroke="none" /><path d={panik > 0.5 ? `M${q * 10} -46Q${q * 26} -52 ${q * 44} -38` : `M${q * 6} ${-26 + jahat * 4}L${q * 46} ${-34 - jahat * 8}`} strokeWidth={10} fill="none" /></g>)}
      {mati > 0.6 ? <path d="M-18 44Q0 30 18 44" fill="none" strokeWidth={8} /> : panik > 0.5 ? <ellipse cy={42} rx={15} ry={19} fill="#4d1018" strokeWidth={7} /> : <path d="M-30 28Q0 38 30 28Q26 62 0 62Q-26 62 -30 28Z" fill="#4d1018" strokeWidth={7} />}
      {mati <= 0.6 && panik <= 0.5 && <path d="M-20 32l7 14l8 -12M20 32l-7 14l-8 -12" fill="#fff" stroke="none" />}
    </g>
  );
};
const Topi = <><path d="M-206 -150C-226 -326 -130 -396 0 -396C130 -396 226 -326 206 -150Q0 -214 -206 -150Z" fill="#c94f33" stroke={INK} strokeWidth={12} /><path d="M60 -388C160 -370 222 -300 206 -150Q170 -170 120 -182C140 -270 120 -340 60 -388Z" fill="#8f3320" /><path d="M0 -396V-204M-110 -366Q-140 -280 -120 -182" stroke={INK} strokeWidth={6} fill="none" opacity={0.6} /><circle cy={-396} r={16} fill="#8f3320" stroke={INK} strokeWidth={9} /><path d="M-196 -168Q0 -262 196 -168Q224 -118 184 -112Q0 -186 -184 -112Q-224 -118 -196 -168Z" fill="#a83c25" stroke={INK} strokeWidth={12} /></>;
/** temen: topi merah, kumis */
export const KepalaTeman: React.FC<React.ComponentProps<typeof Kepala>> = (m) => <Kepala stache hat={Topi} {...m} />;
export const BAJU: Warna = { c: '#a3672c', d: '#74451a', l: '#c98a49' };

export const Uap: React.FC<{ f: number; n?: number; o?: number; lebar?: number }> = ({ f, n = 3, o = 0.7, lebar = 90 }) => <g fill="none" strokeLinecap="round">{range(n).map((i) => { const t = ((f / 46 + i / n) % 1), x = (i - (n - 1) / 2) * lebar; return <path key={i} d={`M${x} ${-t * 150}q${34} -40 0 -84t0 -84`} stroke="#fffdf4" strokeWidth={22 - t * 8} opacity={o * Math.sin(t * Math.PI)} />; })}</g>;
/** panci enamel. Tengah (0,0), gagang di (±252,-20). buka = tutup terangkat 0..1 */
export const Panci: React.FC<{ f: number; buka?: number; label?: boolean; tutup?: boolean; children?: React.ReactNode }> = ({ f, buka = 0, tutup = true, children }) => (
  <g {...S}>
    {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M196 -52C280 -66 286 26 200 22" fill="none" strokeWidth={40} /><path d="M196 -52C280 -66 286 26 200 22" fill="none" stroke="#2b2420" strokeWidth={20} /></g>)}
    <path d="M-206 -96L-190 96Q-180 142 -120 148H120Q180 142 190 96L206 -96Z" fill="#3f7f94" /><path d="M110 -96H206L190 96Q180 142 120 148H70Q130 60 110 -96Z" fill="#2b5b6d" stroke="none" /><path d="M-172 -40L-162 70" stroke="#8fc3d2" strokeWidth={16} /><path d="M-204 -76Q0 -30 204 -76" fill="none" stroke="#f3ead2" strokeWidth={13} />
    <ellipse cy={-98} rx={210} ry={42} fill="#2b5b6d" /><ellipse cy={-94} rx={184} ry={31} fill="#b5652b" strokeWidth={7} />
    <g stroke="none">{range(7).map((i) => <circle key={i} cx={-130 + i * 44} cy={-96 + Math.sin(i * 2.1) * 12} r={9 + (i % 3) * 4 + Math.sin(f * 0.3 + i) * 3} fill={i % 2 ? '#e0a04c' : '#7f3f17'} />)}<ellipse cx={-60} cy={-90} rx={26} ry={10} fill="#6f9a45" /><ellipse cx={76} cy={-100} rx={22} ry={9} fill="#d8462f" /></g>
    {children}
    {tutup && <g transform={`translate(${buka * 40} ${-104 - buka * 210}) rotate(${buka * 16})`}><path d="M-214 0C-190 -74 -90 -92 0 -92C90 -92 190 -74 214 0Q0 48 -214 0Z" fill="#4d93aa" /><path d="M90 -84C170 -68 200 -40 214 0Q150 22 70 28Q130 -20 90 -84Z" fill="#2b5b6d" stroke="none" /><path d="M-150 -40Q-90 -68 -30 -70" stroke="#a9d6e2" strokeWidth={13} fill="none" /><path d="M-30 -92C-34 -126 34 -126 30 -92Z" fill="#2b2420" /></g>}
  </g>
);
/** mangkuk ayam jago polos berisi kuah. Tengah bibir (0,0) */
export const Mangkuk: React.FC<{ f: number; isi?: boolean }> = ({ f, isi = true }) => (
  <g {...S}><path d="M-170 0C-160 96 -90 138 -56 144H56C90 138 160 96 170 0Z" fill="#f3ead2" /><path d="M80 0H170C160 96 90 138 56 144H20C80 100 90 50 80 0Z" fill="#cfc09a" stroke="none" /><path d="M-150 52Q0 96 150 52" fill="none" stroke="#c93a2a" strokeWidth={12} /><path d="M-58 146H58V162H-58Z" fill="#cfc09a" /><ellipse rx={172} ry={36} fill="#fffaf0" />
    {isi && <><ellipse cy={3} rx={146} ry={25} fill="#b5652b" strokeWidth={7} /><g strokeWidth={6}><path d="M-86 -6q24 -34 58 -14q14 26 -10 30q-40 8 -48 -16Z" fill="#7b4320" /><path d="M10 -10q34 -28 62 -2q4 26 -26 28q-38 0 -36 -26Z" fill="#8f5128" /></g><ellipse cx={-6} cy={14} rx={20} ry={7} fill="#6f9a45" stroke="none" /><ellipse cx={96} cy={2} rx={15} ry={6} fill="#d8462f" stroke="none" /><circle cx={-110} cy={4} r={5 + Math.sin(f * 0.3) * 2} fill="#e0a04c" stroke="none" /></>}</g>
);
/** tikus tampak depan nyerong, tengah badan (0,0) */
export const Tikus: React.FC<{ f: number; panik?: number; px?: number; py?: number }> = ({ f, panik = 0, px = 0, py = 0 }) => (
  <g {...S} strokeWidth={9}>
    {[INK, '#d99a94'].map((c, i) => <path key={c} d={`M90 70Q190 96 220 30T320 ${20 + Math.sin(f * 0.3) * 20}`} fill="none" stroke={c} strokeWidth={i ? 11 : 28} />)}
    <path d="M-90 96C-130 20 -80 -30 0 -30C80 -30 140 20 104 96Q0 122 -90 96Z" fill="#8d8791" /><path d="M40 -26C120 -6 134 50 104 96Q70 106 40 108Q90 40 40 -26Z" fill="#67616e" stroke="none" /><path d="M-54 104C-60 40 40 40 40 104Z" fill="#cfc8d0" stroke="none" />
    {[-1, 1].map((s) => <g key={s}><circle cx={s * 74 - 8} cy={-124} r={50} fill="#8d8791" /><circle cx={s * 74 - 8} cy={-122} r={28} fill="#d99a94" strokeWidth={6} /></g>)}
    <path d="M-92 -60C-92 -128 -50 -142 -8 -142C34 -142 76 -128 76 -60C76 -16 30 16 -8 18C-46 16 -92 -16 -92 -60Z" fill="#9c96a1" />
    {[-1, 1].map((s) => <g key={s}><ellipse cx={-8 + s * 34} cy={-74} rx={20 + panik * 5} ry={23 + panik * 8} fill="#fffaf0" strokeWidth={7} /><circle cx={-8 + s * 34 + px * 8} cy={-74 + py * 10} r={10 - panik * 3} fill={INK} stroke="none" /><path d={`M${-8 + s * 26} -30L${-8 + s * 120} ${-44}M${-8 + s * 26} -24L${-8 + s * 118} -14`} strokeWidth={4} /></g>)}
    <ellipse cx={-8} cy={-38} rx={17} ry={12} fill="#d9727a" strokeWidth={6} />{panik > 0.4 ? <ellipse cx={-8} cy={-6} rx={14} ry={12 + panik * 6} fill="#4d1018" strokeWidth={6} /> : <path d="M-22 -16Q-8 -6 6 -16M-14 -14v16h12v-16" fill="#fff" strokeWidth={5} />}
    {[-1, 1].map((s) => <path key={s} d={`M${s * 40} 40q${-s * 26} 14 ${-s * 26} 30`} fill="none" stroke="#d99a94" strokeWidth={15} />)}
  </g>
);
export const potong = (t: Pt[], a: number, b: number) => t.slice(Math.round(a * (t.length - 1)), Math.round(b * (t.length - 1)) + 1);
