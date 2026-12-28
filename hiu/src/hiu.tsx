/** Hiu putih (samping, depan, atas), hiu martil, hiu dasar laut, ikan biasa. */
import React from 'react';
import { range } from './kit';
import { jepit, S, useT } from './alat';
import { Mata, Mt, Warna, XY } from './lumba';

const C = Math.cos;
export const PUTIH: Warna = { g: '#5d7788', s: '#86a0ae', p: '#f4f4ec', o: '#20303c' };
export const GELAP: Warna = { g: '#4a6072', s: '#6e8798', p: '#dde5e4', o: '#182630' };
export const MARTIL: Warna = { g: '#7f8a6e', s: '#a5ae90', p: '#f2efdc', o: '#2c3224' };
export const DASAR: Warna = { g: '#a9764a', s: '#c79a6a', p: '#f0dcb8', o: '#4a2c16' };
export const PUCAT: Warna = { g: '#7a8cc0', s: '#9fb0dc', p: '#e4e8fa', o: '#2a3260' };
export const RONTGEN: Warna = { g: '#2f7fa4', s: '#4aa0c0', p: '#8fd4e4', o: '#d8fbff' };
const halus = (p: XY[], awal = true) => { let d = awal ? `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}` : ''; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d; };
const antara = (u: number, T: XY[]) => { let i = 0; while (i < T.length - 2 && T[i + 1][0] < u) i++; const [a, b] = [T[i], T[i + 1]], v = jepit((u - a[0]) / (b[0] - a[0])); return a[1] + (b[1] - a[1]) * v; };
const ATAS: XY[] = [[0, 6], [0.025, 22], [0.07, 42], [0.13, 58], [0.22, 76], [0.34, 88], [0.44, 86], [0.56, 72], [0.7, 45], [0.82, 25], [0.92, 14], [1, 13]];
const BAWAH: XY[] = [[0, 4], [0.03, 13], [0.07, 18], [0.17, 24], [0.2, 48], [0.27, 66], [0.36, 78], [0.46, 76], [0.58, 60], [0.7, 40], [0.82, 23], [0.92, 13], [1, 13]];
const ATASD: XY[] = [[0, 16], [0.02, 34], [0.07, 48], [0.15, 58], [0.3, 66], [0.45, 60], [0.6, 46], [0.75, 30], [0.88, 18], [1, 10]];
const BAWAHD: XY[] = [[0, 10], [0.03, 24], [0.09, 34], [0.2, 40], [0.4, 40], [0.6, 32], [0.75, 24], [0.88, 16], [1, 10]];
/** titik-titik tulang punggung; sudut ang(u) radian, titik nol di u = 0,4 */
const tulang = (L: number, ang: (u: number) => number) => {
  const N = 40, q: XY[] = [[0, 0]]; for (let i = 0; i < N; i++) { const a = ang((i + 0.5) / N); q.push([q[i][0] - (C(a) * L) / N, q[i][1] + (S(a) * L) / N]); }
  const c = q[16], P = q.map(([a, b]) => [a - c[0], b - c[1]] as XY);
  const di = (u: number, o: number): XY => { const z = jepit(u) * N, i = Math.min(N - 1, Math.floor(z)), f = z - i, a = ang(u); return [P[i][0] + (P[i + 1][0] - P[i][0]) * f - S(a) * o, P[i][1] + (P[i + 1][1] - P[i][1]) * f - C(a) * o]; };
  const fr = (u: number, o: number) => { const [a, b] = di(u, o); return `translate(${a.toFixed(1)} ${b.toFixed(1)}) rotate(${((-ang(u) * 180) / Math.PI).toFixed(2)})`; };
  return { di, fr };
};
const U = range(30).map((i) => (i < 11 ? i * 0.02 : 0.2 + (i - 10) * 0.0421)).filter((u) => u <= 1.001);
export type PHiu = { k: string; x: number; y: number; s: number; r?: number; flip?: boolean; fase?: number; lemas?: number; mulut?: number; mata?: Mt; lihat?: XY; w?: Warna; jenis?: 'putih' | 'dasar'; sirip?: number; insang?: number; topi?: boolean; depan?: React.ReactNode };
/** samping, muka ke kanan, panjang 700. lemas + = ekor jatuh. ekornya mengibas ke samping (memendek-memanjang), bukan naik turun kayak lumba-lumba */
export const Hiu: React.FC<PHiu> = ({ k, x, y, s, r = 0, flip, fase = 0, lemas = 0, mulut = 0, mata = 'biasa', lihat = [0.3, 0], w: ww, jenis = 'putih', sirip = 0, insang = 0, topi, depan }) => {
  const ds = jenis === 'dasar', w = ww ?? (ds ? DASAR : PUTIH), AT = ds ? ATASD : ATAS, BW = ds ? BAWAHD : BAWAH;
  const { di, fr } = tulang(700, (u) => lemas * (u - 0.4) * 1.5 + S(fase - u * 3) * 0.05 * Math.max(0, u - 0.2) * 2);
  const at = U.map((u) => di(u, antara(u, AT))), bw = U.map((u) => di(u, -antara(u, BW)));
  const badan = `${halus(at)}L${bw[bw.length - 1].join(' ')}${halus([...bw].reverse(), false)}Z`;
  const pita = (f: (u: number) => number, a = 0, b = 1) => U.filter((u) => u >= a && u <= b).map((u) => di(u, f(u)));
  const isi = (a: XY[], b: XY[]) => `${halus(a)}L${b[b.length - 1].join(' ')}${halus([...b].reverse(), false)}Z`;
  const ek = 0.75 + 0.25 * C(fase), st = { stroke: w.o, strokeWidth: 6, strokeLinejoin: 'round' as const };
  const pec = (z: number) => <g transform={`${fr(0.36, -50)} translate(${z * 34} ${z * -14}) rotate(${sirip + S(fase * 0.5 + z) * 5})`}><path d={ds ? 'M40-14C38 30 6 78-60 104C-80 108-88 96-80 82C-56 56-48 20-40-10Z' : 'M46-14C34 50-30 130-126 176C-138 180-142 170-136 160C-96 112-66 52-44-10Z'} fill={w.g} {...st} /><path d={ds ? 'M20 0C10 40-16 64-50 80' : 'M20 4C-6 60-50 112-106 148'} stroke={w.s} strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" /></g>;
  const id = `hu${k}`, mU = ds ? 0.075 : 0.18;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    {pec(1)}
    <g transform={fr(0.985, 0)}><g transform={`scale(${ek} 1)`}>{ds ? <path d="M30-10C-20-24-90-70-190-86C-206-88-210-76-200-64C-180-40-150-20-120 2C-100 24-60 20 30 12Z" fill={w.g} {...st} /> : <><path d="M30-13C-6-24-40-90-112-168C-122-178-132-172-128-158C-112-96-84-40-66 2C-82 44-98 84-104 124C-106 138-96 142-86 134C-40 96-8 30 30 13Z" fill={w.g} {...st} /><path d="M0-6C-30-30-62-84-104-140" stroke={w.s} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} /></>}</g></g>
    {ds ? <><path d={`M${di(0.5, 40).join(' ')}Q${di(0.57, 120).join(' ')} ${di(0.62, 116).join(' ')}Q${di(0.66, 90).join(' ')} ${di(0.645, 26).join(' ')}Z`} fill={w.g} {...st} /><path d={`M${di(0.72, 24).join(' ')}Q${di(0.78, 88).join(' ')} ${di(0.82, 84).join(' ')}Q${di(0.85, 60).join(' ')} ${di(0.835, 14).join(' ')}Z`} fill={w.g} {...st} /></>
      : <><path d={`M${di(0.33, 76).join(' ')}C${di(0.38, 130).join(' ')} ${di(0.45, 200).join(' ')} ${di(0.52, 226).join(' ')}C${di(0.53, 226).join(' ')} ${di(0.535, 218).join(' ')} ${di(0.53, 208).join(' ')}C${di(0.51, 160).join(' ')} ${di(0.51, 110).join(' ')} ${di(0.535, 62).join(' ')}Z`} fill={w.g} {...st} /><path d={`M${di(0.81, 18).join(' ')}L${di(0.865, 54).join(' ')}L${di(0.865, 8).join(' ')}Z`} fill={w.g} {...st} /><path d={`M${di(0.8, -16).join(' ')}L${di(0.86, -52).join(' ')}L${di(0.86, -8).join(' ')}Z`} fill={w.p} {...st} /></>}
    {!ds && <g transform={`${fr(mU + 0.01, -22)} rotate(${mulut * 24})`}>{mulut > 0.06 && <path d="M-8-10L78 4L70 12L-4 22Z" fill="#a83a4a" />}<path d="M-26-4Q34 12 76 2Q90 6 80 17Q44 40-28 34Z" fill={w.p} {...st} strokeWidth={5} />{mulut > 0.1 && range(5).map((i) => <path key={i} d={`M${16 + i * 12} 6l6-14l6 14Z`} fill="#fff" stroke={w.o} strokeWidth={2} />)}</g>}
    <clipPath id={id}><path d={badan} /></clipPath><path d={badan} fill={w.g} />
    <g clipPath={`url(#${id})`}><path d={isi(pita((u) => antara(u, AT) * 0.62, 0.02), pita((u) => antara(u, AT) * 0.2, 0.02))} fill={w.s} opacity={0.55} /><path d={isi(pita((u) => -antara(u, BW) * (u < 0.2 ? 0.1 : 0.22) + S(u * 60) * 3), pita(() => -140))} fill={w.p} /></g>
    <path d={badan} fill="none" {...st} />
    {!ds && <>{mulut > 0.1 && range(6).map((i) => { const [a, b] = di(0.085 + i * 0.015, -antara(0.085 + i * 0.015, BW)); return <path key={i} d={`M${a + 6} ${b - 2}l-6 17l-6-17Z`} fill="#fff" stroke={w.o} strokeWidth={2} />; })}<path d={`M${di(mU, -24).join(' ')}Q${di(mU + 0.02, -18).join(' ')} ${di(mU + 0.03, -6).join(' ')}`} stroke={w.o} strokeWidth={6} fill="none" strokeLinecap="round" /></>}
    {ds && <><path d={`M${di(0.035, -8).join(' ')}Q${di(0.07, -4).join(' ')} ${di(0.1, -16).join(' ')}`} stroke={w.o} strokeWidth={6} fill="none" strokeLinecap="round" />{mulut > 0 && <ellipse cx={di(0.05, -12)[0]} cy={di(0.05, -12)[1]} rx={16} ry={2 + mulut * 13} fill="#5a2018" stroke={w.o} strokeWidth={4} />}{[0, 1].map((i) => <path key={i} d={`M${di(0.02 + i * 0.018, -14).join(' ')}q${6 + S(fase + i) * 5} 22 ${-4 + S(fase + i) * 8} 38`} stroke={w.o} strokeWidth={7} fill="none" strokeLinecap="round" />)}{range(12).map((i) => <circle key={`b${i}`} cx={di(0.24 + (i % 6) * 0.1, 26 - Math.floor(i / 6) * 26)[0]} cy={di(0.24 + (i % 6) * 0.1, 26 - Math.floor(i / 6) * 26)[1]} r={5 + (i % 3) * 2} fill={w.o} opacity={0.35} />)}</>}
    {range(5).map((i) => { const u = (ds ? 0.19 : 0.232) + i * 0.02, a = di(u, ds ? 26 : 34), b = di(u + 0.004, ds ? -16 : -34), g = insang * (9 + i); return <path key={i} d={`M${a.join(' ')}Q${a[0] - 10 - g} ${(a[1] + b[1]) / 2} ${b.join(' ')}Q${a[0] - 10 + g * 0.3} ${(a[1] + b[1]) / 2} ${a.join(' ')}Z`} fill="#8a2f3c" stroke={w.o} strokeWidth={5} strokeLinejoin="round" />; })}
    {!ds && <circle cx={di(0.04, 6)[0]} cy={di(0.04, 6)[1]} r={5} fill={w.o} />}
    <g transform={fr(ds ? 0.115 : 0.12, ds ? 22 : 20)}><Mata x={0} y={0} r={ds ? 16 : 19} j={mata} lihat={lihat} w={w} sisi={-1} /></g>
    {pec(0)}
    {topi && <g transform={`${fr(0.165, 78)} rotate(16) scale(.82)`}><path d={`M-62 6C-56-60-10-104 40-92C-20-120-110-130-150-${64 + S(fase * 0.8) * 10}Q-120-70-96-20Q-80 6-62 6Z`} fill="#4f7fd0" stroke="#1d2f5c" strokeWidth={6} strokeLinejoin="round" /><path d="M-62 4C-58-56-8-104 42-90L46 4Q-8 20-62 4Z" fill="#4f7fd0" stroke="#1d2f5c" strokeWidth={6} /><path d="M-72-2Q-10 22 56-2V24Q-10 46-72 24Z" fill="#fff" stroke="#1d2f5c" strokeWidth={6} strokeLinejoin="round" /><circle cx={-150} cy={-52 - S(fase * 0.8) * 10} r={22} fill="#fff" stroke="#1d2f5c" strokeWidth={6} /></g>}
    {depan}
  </g>;
};

export type Mm = 'nyengir' | 'celah' | 'lebar' | 'o' | 'sedih' | 'datar';
/** dari depan, berenang ke arah kamera: kepala, sirip terbentang, ekor kelihatan mengibas di belakang. pusat di antara mata */
export const HiuMuka: React.FC<{ k: string; x: number; y: number; s: number; r?: number; fase?: number; mata?: Mt; mulut?: Mm; lihat?: XY; w?: Warna; sirip?: number; martil?: boolean; topi?: boolean; ekor?: boolean; depan?: React.ReactNode }> = ({ k, x, y, s, r = 0, fase = 0, mata = 'biasa', mulut = 'nyengir', lihat = [0, 0], w = PUTIH, sirip = 0, martil, topi, ekor = false, depan }) => {
  const t = useT(), st = { stroke: w.o, strokeWidth: 7, strokeLinejoin: 'round' as const }, sw = S(fase) * 90, my = martil ? 96 : 118;
  const b = 'M0-226C108-226 184-150 204-26C222 90 176 262 0 286C-176 262-222 90-204-26C-184-150-108-226 0-226Z';
  const gigi = (n: number, L: number, Y: number, a: number, h: number) => range(n).map((i) => { const u = (i - (n - 1) / 2) / ((n - 1) / 2 || 1), d = L / n; return <path key={`${Y}${h}${i}`} d={`M${u * L - d * 0.86} ${Y + a * u * u}L${u * L} ${Y + a * u * u + h}L${u * L + d * 0.86} ${Y + a * u * u}Z`} fill="#fff" stroke={w.o} strokeWidth={3} strokeLinejoin="round" />; });
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {ekor && <g transform={`translate(${sw} -150) scale(${0.62 + 0.2 * C(fase)} 1)`}><path d="M0 70C-20 10-50-60-60-190C-60-204-46-206-38-194C0-130 20-60 50-6C40 40 30 60 20 80Z" fill={w.g} {...st} /></g>}
    <path d="M-40-190C-34-270-8-340 34-392C44-400 54-392 50-378C38-310 50-250 58-190Z" fill={w.g} {...st} />
    {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 168} 120) scale(${z} 1) rotate(${sirip + S(fase * 0.6 + z) * 6})`}><path d="M-30-60C70-40 200 40 292 176C300 192 286 204 270 194C190 140 80 112-40 96Z" fill={w.g} {...st} /><path d="M0-20C80 0 170 60 240 140" stroke={w.s} strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} /></g>)}
    <clipPath id={`hm${k}`}><path d={b} /></clipPath><path d={b} fill={w.g} />
    <g clipPath={`url(#hm${k})`}><path d="M-260 74C-190 30-130 60-96 74Q0 116 96 74C130 60 190 30 260 74V330H-260Z" fill={w.p} /><path d="M-150-110Q-90-196 8-204" stroke="#fff" strokeWidth={22} fill="none" opacity={0.2} strokeLinecap="round" />{[-1, 1].map((z) => range(3).map((i) => <path key={`${z}${i}`} d={`M${z * (196 - i * 22)} ${76 + i * 10}Q${z * (172 - i * 22)} ${128 + i * 8} ${z * (188 - i * 26)} ${184 + i * 6}`} stroke={w.o} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />))}</g>
    <path d={b} fill="none" {...st} />
    {martil ? <><path d="M-330-104C-350-150-300-176-250-160C-170-136-90-190 0-190S170-136 250-160C300-176 350-150 330-104C326-20 300 44 262 50C200 40 120 74 0 78C-120 74-200 40-262 50C-300 44-326-20-330-104Z" fill={w.g} {...st} /><path d="M-280-128C-190-104-100-158 0-158S190-104 280-128" stroke={w.s} strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.7} />{[-60, 60].map((q) => <path key={q} d={`M${q - 14} 34q14 12 28 0`} stroke={w.o} strokeWidth={7} fill="none" strokeLinecap="round" />)}</> : null}
    {mulut === 'nyengir' && <><path d={`M-138 ${my - 6}Q0 ${my + 34} 138 ${my - 6}Q112 ${my + 112} 0 ${my + 118}Q-112 ${my + 112}-138 ${my - 6}Z`} fill="#6a1c2a" {...st} />{gigi(9, 112, my + 14, -14, 34)}{gigi(7, 74, my + 104, -18, -26)}</>}
    {mulut === 'lebar' && <><path d={`M-146 ${my + 2}Q0 ${my - 30} 146 ${my + 2}Q150 ${my + 176} 0 ${my + 188}Q-150 ${my + 176}-146 ${my + 2}Z`} fill="#6a1c2a" {...st} /><ellipse cx={0} cy={my + 140} rx={74} ry={34} fill="#e2707c" />{gigi(9, 118, my - 6, 6, 40)}{gigi(7, 84, my + 176, -30, -32)}</>}
    {mulut === 'celah' && <><path d={`M-126 ${my + 26}Q0 ${my - 18} 126 ${my + 26}Q90 ${my + 74 + S(t * 6) * 6} 0 ${my + 78 + S(t * 6) * 8}Q-90 ${my + 74 + S(t * 6) * 6}-126 ${my + 26}Z`} fill="#6a1c2a" {...st} />{gigi(9, 100, my + 6, 14, 26)}</>}
    {mulut === 'o' && <><ellipse cx={0} cy={my + 62} rx={58 + S(t * 20) * 4} ry={66 + S(t * 20) * 6} fill="#6a1c2a" {...st} />{gigi(5, 36, my + 6, 14, 24)}</>}
    {mulut === 'sedih' && <path d={`M-112 ${my + 74}Q0 ${my + 6} 112 ${my + 74}`} stroke={w.o} strokeWidth={11} fill="none" strokeLinecap="round" />}
    {mulut === 'datar' && <path d={`M-116 ${my + 40}Q0 ${my + 22} 116 ${my + 40}`} stroke={w.o} strokeWidth={11} fill="none" strokeLinecap="round" />}
    {!martil && <><path d="M0-128C44-122 92-44 100 14C104 60 58 96 0 100C-58 96-104 60-100 14C-92-44-44-122 0-128Z" fill={w.g} {...st} /><path d="M-97 34C-84 74-44 96 0 98C44 96 84 74 97 34Q0 78-97 34Z" fill={w.p} /><path d="M-56-34Q-34-84-4-104" stroke="#fff" strokeWidth={14} opacity={0.35} fill="none" strokeLinecap="round" />{[-1, 1].map((z) => <path key={z} d={`M${z * 24} 32q${z * 14}-10 ${z * 26} 4`} stroke={w.o} strokeWidth={8} fill="none" strokeLinecap="round" />)}</>}
    {[-1, 1].map((z) => <Mata key={z} x={z * (martil ? 300 : 142)} y={martil ? -66 : -34} r={martil ? 40 : 38} j={mata} lihat={lihat} w={w} sisi={z as 1 | -1} />)}
    {topi && <g transform="translate(0 -172)"><path d={`M-134 0C-120-120-30-180 50-170C130-160 210-110 ${232 + S(t * 4) * 12}-10Q190-60 128-40L134 0Z`} fill="#4f7fd0" stroke="#1d2f5c" strokeWidth={7} strokeLinejoin="round" /><path d="M-150-14Q0-60 150-14V26Q0-20-150 26Z" fill="#fff" stroke="#1d2f5c" strokeWidth={7} strokeLinejoin="round" /><circle cx={232 + S(t * 4) * 12} cy={6} r={30} fill="#fff" stroke="#1d2f5c" strokeWidth={7} /></g>}
    {depan}
  </g>;
};
/** dari atas, muka ke kanan. ekornya meliuk kiri kanan */
export const HiuAtas: React.FC<{ x: number; y: number; s: number; r?: number; fase?: number; ayun?: number; martil?: boolean; w?: Warna }> = ({ x, y, s, r = 0, fase = 0, ayun = 1, martil, w: ww }) => {
  const w = ww ?? (martil ? MARTIL : PUTIH), LB: XY[] = [[0, martil ? 40 : 5], [0.04, martil ? 44 : 28], [0.12, 56], [0.24, 72], [0.36, 76], [0.5, 62], [0.66, 38], [0.82, 19], [1, 9]];
  const { di, fr } = tulang(680, (u) => S(fase - u * 4.2) * 0.62 * ayun * Math.max(0.1, u - 0.12)), kr = U.map((u) => di(u, antara(u, LB))), kn = U.map((u) => di(u, -antara(u, LB)));
  const badan = `${halus(kr)}L${kn[kn.length - 1].join(' ')}${halus([...kn].reverse(), false)}Z`, st = { stroke: w.o, strokeWidth: 6, strokeLinejoin: 'round' as const };
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><g transform="translate(40 60)" opacity={0.22}><path d={badan} fill="#062338" /></g>
    {[1, -1].map((z) => <g key={z} transform={`${fr(0.3, z * 58)} scale(1 ${-z})`}><path d="M50-14C30 60-40 150-120 190C-134 194-138 182-130 172C-90 116-64 50-50-10Z" fill={w.g} {...st} /></g>)}
    <path d={`M${di(0.93, 8).join(' ')}L${di(1, 12).join(' ')}Q${di(1, 0)[0] - 120} ${di(1, 0)[1] + S(fase - 4.6) * 44} ${di(1, 0)[0] - 142} ${di(1, 0)[1] + S(fase - 4.6) * 56}L${di(1, -12).join(' ')}Z`} fill={w.g} {...st} />
    {martil && <path d="M250-34C262-120 300-196 344-190C376-184 372-120 352-80Q338-40 338 0Q338 40 352 80C372 120 376 184 344 190C300 196 262 120 250 34Z" fill={w.g} {...st} />}
    <path d={badan} fill={w.g} {...st} />{martil && <path d="M256-36L300-60V60L256 36Z" fill={w.g} />}<path d={halus(U.filter((u) => u > 0.06 && u < 0.9).map((u) => di(u, antara(u, LB) * 0.55)))} stroke={w.s} strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.65} />
    <path d={`M${di(0.36, 0).join(' ')}Q${di(0.44, 13).join(' ')} ${di(0.54, 0).join(' ')}Q${di(0.44, -13).join(' ')} ${di(0.36, 0).join(' ')}Z`} fill={w.o} opacity={0.8} />
    {[1, -1].map((z) => range(4).map((i) => <path key={`${z}${i}`} d={`M${di(0.19 + i * 0.02, z * 62).join(' ')}L${di(0.2 + i * 0.02, z * 40).join(' ')}`} stroke={w.o} strokeWidth={6} strokeLinecap="round" />))}
    {[1, -1].map((z) => { const q: XY = martil ? [346, z * 172] : di(0.09, z * 40); return <g key={z}><circle cx={q[0]} cy={q[1]} r={13} fill="#fffdf4" stroke={w.o} strokeWidth={5} /><circle cx={q[0] + 3} cy={q[1]} r={7} fill="#120b08" /></g>; })}</g>;
};
/** ikan biasa, samping, muka ke kanan. kantong = kelihatan kantong udara di perut */
export const IkanBiasa: React.FC<{ k: string; x: number; y: number; s: number; r?: number; flip?: boolean; c?: [string, string, string]; insang?: number; mata?: Mt; lihat?: XY; kacamata?: boolean; kantong?: number; mulut?: 'o' | 'senyum'; depan?: React.ReactNode }> = ({ k, x, y, s, r = 0, flip, c = ['#f28a3a', '#ffd06a', '#7a3410'], insang = 0, mata = 'biasa', lihat = [0.2, 0], kacamata, kantong, mulut = 'senyum', depan }) => {
  const t = useT(), w: Warna = { g: c[0], s: c[1], p: '#fff4d8', o: c[2] }, st = { stroke: c[2], strokeWidth: 6, strokeLinejoin: 'round' as const }, e = S(t * 7) * 9, b = 'M212 6C180-96 80-150-20-138C-110-126-170-60-196-12C-170 60-100 124-10 130C90 134 180 90 212 6Z';
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}><g transform={`translate(-180 -4) rotate(${e})`}><path d="M20-26C-30-40-80-120-130-124C-150-122-146-100-138-84C-120-50-112-24-112 0C-112 30-124 60-140 92C-146 112-130 124-112 116C-70 96-30 44 20 28Z" fill={c[1]} {...st} />{range(3).map((i) => <path key={i} d={`M-20 ${-14 + i * 16}L-104 ${-72 + i * 72}`} stroke={c[2]} strokeWidth={4} opacity={0.5} />)}</g>
    <path d={`M-90-120C-60-196 40-222 104-188Q80-150 96-116Z`} fill={c[1]} {...st} /><path d={`M-40 122Q-60 176 ${-100 + e} 178Q-96 140-88 108Z`} fill={c[1]} {...st} />
    <clipPath id={`ib${k}`}><path d={b} /></clipPath><path d={b} fill={c[0]} /><g clipPath={`url(#ib${k})`}><path d="M-220 60C-60 120 100 110 240 40V160H-220Z" fill={w.p} />{[-104, 26].map((q) => <path key={q} d={`M${q}-160Q${q + 34} 0 ${q} 160`} stroke="#fff8ea" strokeWidth={36} fill="none" />)}<path d="M-120-88Q-40-128 40-116" stroke="#fff" strokeWidth={13} opacity={0.4} fill="none" strokeLinecap="round" /></g><path d={b} fill="none" {...st} />
    {kantong !== undefined && <g transform={`translate(-52 -6) scale(${kantong})`}><ellipse rx={104} ry={72} fill="#123f5c" stroke="#fff" strokeWidth={7} /><ellipse rx={86} ry={56} fill="#e8fbff" stroke="#6fc4e8" strokeWidth={7} /><path d="M-62-18Q-46-40-14-42" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" /><text y={14} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={38} fill="#17648c">UDARA</text></g>}
    <path d={`M92-74Q${46 - insang * 24} 4 88 78`} stroke={c[2]} strokeWidth={7} fill={insang > 0.2 ? '#a83a4a' : 'none'} strokeLinecap="round" />
    <g transform={`translate(20 40) rotate(${S(t * 9) * 16})`}><path d="M10-18C-30-34-76-20-88 6C-70 30-24 36 12 20Z" fill={c[1]} {...st} strokeWidth={5} /></g>
    {kacamata ? <><path d="M60-54L112-36" stroke="#111" strokeWidth={10} /><path d="M98-64H186Q188 0 146 2Q102 0 98-64Z" fill="#15181c" stroke="#000" strokeWidth={5} /><path d="M118-50L140-14M136-54L148-34" stroke="#fff" strokeWidth={7} opacity={0.5} strokeLinecap="round" /></> : <Mata x={138} y={-30} r={29} j={mata} lihat={lihat} w={w} sisi={-1} />}
    {mulut === 'o' ? <ellipse cx={204} cy={26} rx={12 + S(t * 9) * 3} ry={15 + S(t * 9) * 5} fill="#6a1c2a" stroke={c[2]} strokeWidth={5} /> : <path d="M196 38Q170 66 140 52" stroke={c[2]} strokeWidth={8} fill="none" strokeLinecap="round" />}{depan}</g>;
};
