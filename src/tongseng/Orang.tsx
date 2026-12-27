import React from 'react';
import { INK, Pt } from '../ular/lib';
import { KAOS } from '../kucing/Orang';
import { Anggota, Belakang, Depan, KULIT, lengan, Lengan, range, tabung, Warna } from '../kucing/tubuh';

const TB = 11;
const BADAN = 'M-124 0Q0 74 124 0C180 18 214 26 236 60C262 110 258 210 254 330L262 2300H-262L-254 330C-258 210 -262 110 -236 60C-214 26 -180 18 -124 0Z';
type L = Lengan & { s?: number };
type Ruas = { atas: Anggota; bawah: Anggota; siku: Pt; bahu: Pt; R: number };
/** lengan dua ruas yang ketemu di siku bulat, jadi lekukan setajam apa pun tetap mulus. Lengan bajunya lewat siku sedikit */
const ruas = (bahu: Pt, g: L, w: Warna, sisi: 1 | -1, r: number): Ruas => {
  const [e, c] = [g.siku, g.tuju], R = r * 1.3, q = lengan(bahu, g, w, sisi, { r, s: g.s }), arah = Math.atan2(c[1] - e[1], c[0] - e[0]) + ((g.putar ?? 0) * Math.PI) / 180;
  const m: Pt = [c[0] - Math.cos(arah) * r, c[1] - Math.sin(arah) * r], d = Math.hypot(m[0] - e[0], m[1] - e[1]) || 1, l = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], k = l(m, e, Math.min(0.45, (r * 1.2) / d));
  const t = [...range(14).map((i) => l(e, k, i / 14)), ...range(9).map((i) => { const u = i / 8; return l(l(k, m, u), l(m, c, u), u); })], L0 = Math.hypot(c[0] - e[0], c[1] - e[1]) || 1;
  return { bahu, siku: e, R, atas: { t: range(16).map((i) => l(bahu, e, i / 15)), r: (u) => R * (1.1 - 0.1 * u), w, sisi, mulai: 0.08 }, bawah: { t, r: (u) => r * (0.98 - 0.26 * u), w: KULIT, sisi, mulai: 0, kain: { sampai: Math.min(0.42, (R * 1.25) / L0), w, tebal: R }, ujung: q.ujung } };
};
const Bulat: React.FC<{ p: Pt; r: number; c: string }> = ({ p, r, c }) => <circle cx={p[0]} cy={p[1]} r={r} fill={c} />;
const Atas: React.FC<{ a: Ruas; c: string }> = ({ a, c }) => <><Bulat p={a.siku} r={a.R + TB} c={INK} /><Depan a={a.atas} tb={TB} /><Bulat p={a.siku} r={a.R} c={c} /></>;
/**
 * Setengah badan ramping, lengannya keluar dari bahu. (x,y) = pusat muka, s = skala muka.
 * kiri/kanan = lengan yang dipakai: lengan atas di belakang isi (panci), lengan bawah dan tangan di depannya.
 * utuh = seluruh lengan di depan isi, buat siku yang bertumpu di meja. Yang tidak diisi menggantung di samping badan.
 */
export const Setengah: React.FC<{ x: number; y: number; s: number; w?: Warna; muka: React.ReactNode; r?: number; kiri?: L; kanan?: L; utuh?: boolean; /** benda yang dipegang: di depan lengan atas, di belakang tangan */ pegang?: React.ReactNode; tebal?: number; children?: React.ReactNode }> = ({ x, y, s, w = KAOS, muka, r = 0, kiri, kanan, utuh, pegang, tebal = 46, children }) => {
  const N = y + 436 * s, by = N + 100 * s, T = `translate(${x} ${N}) scale(${s})`;
  const A = ([[-1, kiri], [1, kanan]] as [1 | -1, L | undefined][]).map(([sd, g]) => { const b: Pt = [x + sd * 212 * s, by]; return ruas(b, g ?? { siku: [b[0] + sd * 42, b[1] + 330], tuju: [b[0] + sd * 26, b[1] + 610], tgn: 'tapak', cermin: sd > 0 }, w, sd, tebal); }), dp = [!!kiri, !!kanan];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform={T}><path d="M-120 -170V40Q0 110 120 40V-170Z" fill={KULIT.c} stroke={INK} strokeWidth={13} /><path d="M-114 -80Q0 60 114 -80V-150H-114Z" fill={KULIT.d} /></g>
      {A.map((a, i) => <g key={i}>{!dp[i] && <Belakang a={a.bawah} tb={TB} />}<path d={tabung(a.atas.t, (u) => a.atas.r(u) + TB)} fill={INK} /><Bulat p={a.bahu} r={a.R * 1.1 + TB} c={INK} /><Bulat p={a.siku} r={a.R + TB} c={INK} /></g>)}
      <g transform={T}><path d={BADAN} fill={w.c} stroke={INK} strokeWidth={(TB * 2) / s} /><path d={BADAN} fill={w.c} /><path d="M124 0C180 18 214 26 236 60C262 110 258 210 254 330L262 2300H170C176 900 196 260 124 0Z" fill={w.d} opacity={0.75} /></g>
      {A.map((a, i) => <g key={i}><Bulat p={a.bahu} r={a.R * 1.1} c={w.c} /><Atas a={a} c={w.c} />{!dp[i] && <Depan a={a.bawah} tb={TB} />}</g>)}
      <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{muka}</g>
      {children}
      {utuh && A.map((a, i) => dp[i] && <Atas key={i} a={a} c={w.c} />)}
      {pegang}
      {A.map((a, i) => dp[i] && <Depan key={i} a={a.bawah} tb={TB} />)}
    </g>
  );
};
/** kantong plastik bening isi daging, digantung dari kepalan di (0,0) */
export const Kantong: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g strokeLinejoin="round" strokeLinecap="round" stroke={INK}>
    <path d="M-14 0C-40 50 -90 74 -130 104C-168 200 -176 310 -160 404Q0 440 160 404C176 310 168 200 130 104C90 74 40 50 14 0Z" fill="#dff1f7" fillOpacity={0.62} strokeWidth={11} />
    {children}
    <path d="M-110 130C-138 220 -140 300 -132 370M104 126q22 60 26 120" stroke="#fff" strokeWidth={13} fill="none" opacity={0.85} /><path d="M-10 14C-18 60 -40 84 -64 112M10 14C18 60 40 84 64 112" strokeWidth={6} fill="none" opacity={0.6} />
  </g>
);
