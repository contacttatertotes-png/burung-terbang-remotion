import React from 'react';
import { INK, Pt } from '../ular/lib';

/**
 * Badan tanpa sambungan, gaya garis tinta tebal.
 * Kuncinya urutan: tinta semua bagian digambar dulu, baru isinya. Garis hanya tersisa di tepi luar siluet.
 * Anggota badan yang lewat di depan badan digaris lagi, tapi garisnya menipis sampai hilang di pangkal (bahu, paha).
 */
export const range = (n: number) => [...Array(n)].map((_, i) => i);
const f1 = (n: number) => n.toFixed(1);
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

/** garis tengah pangkal-sendi-ujung, sendinya melengkung */
export const jalur = (a: Pt, b: Pt, c: Pt, R = 70): Pt[] => {
  const la = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, r = Math.min(R, la * 0.48, lc * 0.48);
  const p = lerp(b, a, r / la), q = lerp(b, c, r / lc);
  return [...range(10).map((i) => lerp(a, p, i / 10)), ...range(10).map((i) => lerp(lerp(p, b, i / 10), lerp(b, q, i / 10), i / 10)), ...range(11).map((i) => lerp(q, c, i / 10))];
};
/** jalur() yang pergelangannya ikut melengkung ke arah tangan (radian), jadi tidak ada sudut patah */
export const luwes = (a: Pt, b: Pt, c: Pt, arah: number, r: number, R = 70): Pt[] => {
  const m: Pt = [c[0] - Math.cos(arah) * r, c[1] - Math.sin(arah) * r], d = Math.hypot(m[0] - b[0], m[1] - b[1]) || 1, q = lerp(m, b, Math.min(0.5, (r * 1.3) / d));
  return [...jalur(a, b, q, R), ...range(8).map((i) => { const u = (i + 1) / 8; return lerp(lerp(q, m, u), lerp(m, c, u), u); })];
};
/** kurva halus lewat semua titik (ekor, punggung) */
export const lengkung = (p: Pt[], n = 9): Pt[] => {
  const g = (i: number) => p[Math.max(0, Math.min(p.length - 1, i))];
  return [...range(p.length - 1).flatMap((i) => range(n).map((k): Pt => {
    const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    const h = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
    return [h(0), h(1)];
  })), p[p.length - 1]];
};
type R = (u: number) => number;
const normal = (t: Pt[]) => t.map((_, i): Pt => { const a = t[Math.max(0, i - 1)], b = t[Math.min(t.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; });
/** tabung berujung bulat dengan tebal r(u) */
/** cekung = panjang ujung (bawaan setengah lingkaran); kecil = ujung hampir rata, untuk kain */
export const tabung = (t: Pt[], r: R, cekung?: number): string => {
  const N = normal(t), n = t.length - 1, tepi = (s: number) => t.map((p, i): Pt => [p[0] + N[i][0] * r(i / n) * s, p[1] + N[i][1] * r(i / n) * s]);
  const topi = (i: number, dari: number) => { const a0 = Math.atan2(N[i][1], N[i][0]) + dari; return range(7).map((k): Pt => { const a = -((k + 1) / 8) * Math.PI, q = r(i / n), z = dari === 0 && cekung !== undefined ? cekung : q, c = Math.cos(a) * q, s = Math.sin(a) * z; return [t[i][0] + Math.cos(a0) * c - Math.sin(a0) * s, t[i][1] + Math.sin(a0) * c + Math.cos(a0) * s]; }); };
  return 'M' + [...tepi(1), ...topi(n, 0), ...tepi(-1).reverse(), ...topi(0, Math.PI)].map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
};
/** sisi gelap tabung, menipis ke pangkal supaya tidak kelihatan mulai dari mana */
const gelapan = (t: Pt[], r: R, s: number): string => {
  const N = normal(t), n = t.length - 1, k = (i: number, a: number): Pt => [t[i][0] + N[i][0] * r(i / n) * a * s, t[i][1] + N[i][1] * r(i / n) * a * s];
  const idx = range(t.length);
  return 'M' + [...idx.map((i) => k(i, 1)), ...idx.reverse().map((i) => k(i, 1 - 0.72 * smooth((i / n) * 2.2)))].map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z';
};

export type Warna = { c: string; d: string; l: string };
export type Anggota = {
  t: Pt[]; r: R; w: Warna; /** bagian panjang (0-1) yang ditutup lengan baju / celana */ kain?: { sampai: number; w: Warna; tebal: number };
  /** di depan badan: garisnya mulai di sini (0-1) dan menebal pelan */ mulai?: number; sisi?: 1 | -1;
  ujung?: { ink: React.ReactNode; isi: React.ReactNode };
};
const potong = (t: Pt[], u: number) => t.slice(0, Math.max(2, Math.round((t.length - 1) * u) + 1));
const TintaPenuh: React.FC<{ a: Anggota; tb: number }> = ({ a, tb }) => (
  <><path d={tabung(a.t, (u) => a.r(u) + tb)} fill={INK} />{a.kain && <path d={tabung(potong(a.t, a.kain.sampai), (u) => a.kain!.tebal * (1 - u * 0.08) + tb, 10 + tb)} fill={INK} />}{a.ujung?.ink}</>
);
const Isi: React.FC<{ a: Anggota; tb: number }> = ({ a, tb }) => {
  const s = a.sisi ?? 1, K = a.kain, tk = K && potong(a.t, K.sampai), rk: R = (u) => (K ? K.tebal * (1 - u * 0.08) : 0);
  return (
    <>
      <path d={tabung(a.t, a.r)} fill={a.w.c} /><path d={gelapan(a.t, a.r, s)} fill={a.w.d} opacity={0.7} />
      {a.ujung?.isi}
      {K && tk && <>
        {/* garis ujung kain saja, pangkalnya tetap menyatu dengan badan */}
        <path d={tabung(tk.slice(-Math.ceil(tk.length * 0.35)), (u) => rk(0.65 + u * 0.35) + tb * smooth(u * 2.5), 10 + tb)} fill={INK} />
        <path d={tabung(tk, rk, 10)} fill={K.w.c} /><path d={gelapan(tk, rk, s)} fill={K.w.d} opacity={0.75} />
      </>}
    </>
  );
};
/** anggota badan di depan: garisnya hilang di pangkal */
export const Depan: React.FC<{ a: Anggota; tb?: number }> = ({ a, tb = 9 }) => {
  const m = a.mulai ?? 0.16, ramp = (u: number) => tb * smooth((u - m) / 0.2), K = a.kain;
  return (
    <>
      <path d={tabung(a.t, (u) => a.r(u) - 1 + ramp(u))} fill={INK} />
      {K && <path d={tabung(potong(a.t, K.sampai), (u) => K.tebal * (1 - u * 0.08) - 1 + ramp(u * K.sampai), 10 + tb)} fill={INK} />}
      {a.ujung?.ink}<Isi a={a} tb={tb} />
    </>
  );
};
export const Belakang: React.FC<{ a: Anggota; tb?: number }> = ({ a, tb = 9 }) => <><TintaPenuh a={a} tb={tb} /><Isi a={a} tb={tb} /></>;

/** badan utuh: belakang, lalu tinta semua, inti, detail, lalu anggota depan */
export const Tubuh: React.FC<{ inti: { d: string; c: string }[]; depan?: Anggota[]; belakang?: Anggota[]; tb?: number; children?: React.ReactNode; atas?: React.ReactNode }> = ({ inti, depan = [], belakang = [], tb = 9, children, atas }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {belakang.map((a, i) => <Belakang key={i} a={a} tb={tb} />)}
    {inti.map((p, i) => <path key={i} d={p.d} fill={INK} stroke={INK} strokeWidth={tb * 2} />)}
    {depan.map((a, i) => <TintaPenuh key={i} a={a} tb={tb} />)}
    {inti.map((p, i) => <path key={i} d={p.d} fill={p.c} stroke={p.c} strokeWidth={1} />)}
    {children}
    {depan.map((a, i) => <Depan key={i} a={a} tb={tb} />)}
    {atas}
  </g>
);

/* ---------- tangan ---------- */
export const KULIT: Warna = { c: '#c98d5a', d: '#a96d3f', l: '#dda874' };
export type JenisTangan = 'buka' | 'kepal' | 'tunjuk' | 'genggam' | 'tapak' | 'bawah';
type J = [number, number, number, number, number];
const TELAPAK = 'M-15 10C-17 -6 -21 -16 -20 -30Q-18 -40 -9 -40H9Q18 -40 20 -30C20 -14 17 -4 15 10Z';
/** tangan satu siluet: garis luar menyatu, sela jari digaris tipis, jempol di depan. genggam = kepalan memegang batang, tapak = punggung tangan, jari rapat */
const UTUH: Partial<Record<JenisTangan, { luar: string; sela: string; gelap: string; jempol?: string; kuku?: string }>> = {
  genggam: {
    luar: 'M-13 14C-13 5 -19 2 -20 -5C-26 -8 -26 -15 -22 -18C-28 -21 -28 -29 -23 -32C-28 -36 -27 -43 -22 -45C-24 -54 -15 -58 -6 -58C4 -59 13 -57 17 -50C23 -44 23 -30 21 -20C20 -10 13 -2 13 14Z',
    sela: 'M-22 -18Q-10 -16 2 -18M-23 -32Q-10 -29 0 -31M-22 -45Q-12 -43 0 -45M3 -30Q8 -24 2 -18Q5 -10 -2 -6Q-10 -3 -20 -5',
    gelap: 'M-13 14C-13 5 -19 2 -20 -5Q-14 -4 -9 -5C-9 2 -4 6 -4 14Z',
    jempol: 'M11 -2C18 -12 22 -24 19 -34C15 -44 2 -45 -8 -44C-17 -43 -17 -32 -8 -31C0 -30 5 -28 5 -20C5 -14 3 -10 1 -6', kuku: 'M-14 -38Q-13 -42 -7 -41',
  },
  /* tangan menyangga benda dari bawah: jempolnya digambar terpisah di atas benda */
  bawah: { luar: 'M-13 14C-13 2 -18 -8 -19 -22L-21 -46C-22 -57 -13 -59 -10 -51C-11 -68 1 -71 2 -59C2 -74 14 -74 14 -60C16 -68 24 -65 23 -54L19 -20C18 -8 13 0 13 14Z', sela: 'M-10 -51L-9 -29M2 -59L2 -31M14 -60L12 -30', gelap: 'M-13 14C-13 2 -18 -8 -19 -22L-13 -20C-8 -8 -5 2 -5 14Z' },
  tapak: {
    luar: 'M-13 14C-13 2 -20 -8 -21 -22L-24 -46C-25 -57 -14 -59 -11 -51C-12 -68 1 -71 2 -59C2 -74 15 -74 15 -60C17 -68 27 -65 26 -54L23 -28C28 -34 33 -42 39 -39C46 -35 40 -25 34 -17C27 -8 15 -2 13 14Z',
    sela: 'M-11 -51L-9 -29M2 -59L2 -31M15 -60L12 -30M23 -28Q21 -22 17 -18',
    gelap: 'M-13 14C-13 2 -20 -8 -21 -22L-24 -46Q-21 -30 -14 -18C-8 -8 -5 2 -5 14Z',
  },
};
const JARI: Record<JenisTangan, J[]> = {
  buka: [[11, -12, 37, -40, 12.5], [-14, -34, -27, -72, 11.5], [-5, -36, -9.5, -84, 12], [5, -36, 9, -83, 12], [14, -33, 26, -68, 11]],
  kepal: [[-14, -36, -14, -22, 13], [-5, -39, -5, -22, 13.5], [5, -39, 5, -22, 13.5], [14, -36, 14, -22, 13]],
  tunjuk: [[-12, -36, -13, -80, 13], [-3, -38, -3, -22, 13.5], [6.5, -37, 6.5, -22, 13], [15, -34, 15, -21, 12]],
  genggam: [], tapak: [], bawah: [],
};
const JEMPOL: Partial<Record<JenisTangan, J>> = { kepal: [18, -12, -4, -14, 13.5], tunjuk: [17, -10, -2, -14, 13.5] };
const g1 = ([x, y, u, v, w]: J, c: string, plus: number, k?: number) => <path key={k} d={`M${x} ${y}L${u} ${v}`} stroke={c} strokeWidth={w + plus} strokeLinecap="round" fill="none" />;
/** tangan: pergelangan (0,0), jari ke atas. s = skala, sudut dalam derajat. Hasilnya dipasang ke `ujung` anggota badan. */
export const tangan = (jenis: JenisTangan, [x, y]: Pt, sudut: number, s = 1.6, cermin = false, w: Warna = KULIT, tb = 9): Anggota['ujung'] => {
  const T = `translate(${x} ${y}) rotate(${sudut}) scale(${cermin ? -s : s} ${s})`, j = JARI[jenis], jp = JEMPOL[jenis], tipis = 5 / s, ut = UTUH[jenis], gr = { fill: 'none', stroke: INK, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (ut) return {
    ink: <g transform={T}><path d={ut.luar} fill={INK} stroke={INK} strokeWidth={(tb * 2) / s} strokeLinejoin="round" /></g>,
    isi: <g transform={T}><path d={ut.luar} fill={w.c} /><path d={ut.gelap} fill={w.d} opacity={0.7} /><path d={ut.sela} {...gr} strokeWidth={(tb * 0.75) / s} />{ut.jempol && <><path d={ut.jempol} {...{ ...gr, fill: w.c }} strokeWidth={(tb * 0.85) / s} /><path d={ut.kuku} {...gr} stroke={w.l} strokeWidth={3} /></>}</g>,
  };
  return {
    ink: <g transform={T}><path d={TELAPAK} fill={INK} stroke={INK} strokeWidth={(tb * 2) / s} strokeLinejoin="round" />{j.map((q, i) => g1(q, INK, (tb * 2) / s, i))}</g>,
    isi: <g transform={T}><path d={TELAPAK} fill={w.c} />
      {j.map((q, i) => <g key={i}>{jenis !== 'buka' && g1(q, INK, tipis)}{g1(q, w.c, 0)}</g>)}
      {jenis === 'buka' && <><path d={TELAPAK} fill={w.c} /><path d="M-11 -18Q0 -27 12 -16M-9 -7Q-1 -11 0 -19" stroke={w.d} strokeWidth={2.4} fill="none" strokeLinecap="round" /></>}
      {jp && <>{g1(jp, INK, tipis)}{g1(jp, w.c, 0)}</>}
    </g>,
  };
};
export type Lengan = { siku: Pt; tuju: Pt; tgn?: JenisTangan; putar?: number; cermin?: boolean; /** panjang lengan baju 0-1 */ panjang?: number };
/** lengan orang: bahu ke pergelangan, dengan lengan baju */
export const lengan = (bahu: Pt, g: Lengan, baju: Warna, sisi: 1 | -1, o: { r?: number; panjang?: number; s?: number; kulit?: Warna; mulai?: number; /** kelengkungan siku */ R?: number } = {}): Anggota => {
  const r = o.r ?? 30, arah = (Math.atan2(g.tuju[1] - g.siku[1], g.tuju[0] - g.siku[0]) * 180) / Math.PI + 90 + (g.putar ?? 0);
  return { t: luwes(bahu, g.siku, g.tuju, ((arah - 90) * Math.PI) / 180, r, o.R), r: (u) => r * (1 - 0.3 * u), w: o.kulit ?? KULIT, sisi, mulai: o.mulai, kain: { sampai: (g.panjang ?? o.panjang ?? 0.42) * 0.79, w: baju, tebal: r * 1.42 }, ujung: tangan(g.tgn ?? 'buka', g.tuju, arah, o.s ?? (r / 30) * 1.6, g.cermin ?? sisi > 0, o.kulit ?? KULIT) };
};
