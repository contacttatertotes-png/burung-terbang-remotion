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
export type JenisTangan = 'buka' | 'kepal' | 'tunjuk' | 'genggam';
type J = [number, number, number, number, number];
const TELAPAK = 'M-15 10C-17 -6 -21 -16 -20 -30Q-18 -40 -9 -40H9Q18 -40 20 -30C20 -14 17 -4 15 10Z';
const JARI: Record<JenisTangan, J[]> = {
  buka: [[11, -14, 34, -36, 13], [-13, -34, -21, -66, 12.5], [-4.5, -36, -7, -76, 13], [5, -36, 7, -75, 13], [13.5, -33, 20, -64, 12]],
  kepal: [[-14, -36, -14, -22, 13], [-5, -39, -5, -22, 13.5], [5, -39, 5, -22, 13.5], [14, -36, 14, -22, 13]],
  tunjuk: [[-12, -36, -13, -80, 13], [-3, -38, -3, -22, 13.5], [6.5, -37, 6.5, -22, 13], [15, -34, 15, -21, 12]],
  genggam: [[-13, -40, 12, -40, 13], [-14, -29, 13, -29, 13], [-13, -18, 12, -18, 13], [-11, -8, 9, -8, 12]],
};
const JEMPOL: Partial<Record<JenisTangan, J>> = { kepal: [18, -12, -4, -14, 13.5], tunjuk: [17, -10, -2, -14, 13.5], genggam: [12, -44, -10, -48, 13] };
const g1 = ([x, y, u, v, w]: J, c: string, plus: number, k?: number) => <path key={k} d={`M${x} ${y}L${u} ${v}`} stroke={c} strokeWidth={w + plus} strokeLinecap="round" fill="none" />;
/** tangan: pergelangan (0,0), jari ke atas. s = skala, sudut dalam derajat. Hasilnya dipasang ke `ujung` anggota badan. */
export const tangan = (jenis: JenisTangan, [x, y]: Pt, sudut: number, s = 1.6, cermin = false, w: Warna = KULIT, tb = 9): Anggota['ujung'] => {
  const T = `translate(${x} ${y}) rotate(${sudut}) scale(${cermin ? -s : s} ${s})`, j = JARI[jenis], jp = JEMPOL[jenis], tipis = 5 / s;
  return {
    ink: <g transform={T}><path d={TELAPAK} fill={INK} stroke={INK} strokeWidth={(tb * 2) / s} strokeLinejoin="round" />{j.map((q, i) => g1(q, INK, (tb * 2) / s, i))}</g>,
    isi: <g transform={T}><path d={TELAPAK} fill={w.c} />
      {j.map((q, i) => <g key={i}>{jenis !== 'buka' && g1(q, INK, tipis)}{g1(q, w.c, 0)}</g>)}
      {jenis === 'buka' && <><path d={TELAPAK} fill={w.c} /><path d="M-11 -18Q0 -27 12 -16M-8 -31Q-1 -18 2 -4" stroke={w.d} strokeWidth={2.4} fill="none" strokeLinecap="round" /></>}
      {jp && <>{g1(jp, INK, tipis)}{g1(jp, w.c, 0)}</>}
    </g>,
  };
};
export type Lengan = { siku: Pt; tuju: Pt; tgn?: JenisTangan; putar?: number; cermin?: boolean };
/** lengan orang: bahu ke pergelangan, dengan lengan baju */
export const lengan = (bahu: Pt, g: Lengan, baju: Warna, sisi: 1 | -1, o: { r?: number; panjang?: number; s?: number; kulit?: Warna; mulai?: number } = {}): Anggota => {
  const r = o.r ?? 30, arah = (Math.atan2(g.tuju[1] - g.siku[1], g.tuju[0] - g.siku[0]) * 180) / Math.PI + 90;
  return { t: jalur(bahu, g.siku, g.tuju), r: (u) => r * (1 - 0.3 * u), w: o.kulit ?? KULIT, sisi, mulai: o.mulai, kain: { sampai: o.panjang ?? 0.42, w: baju, tebal: r * 1.42 }, ujung: tangan(g.tgn ?? 'buka', g.tuju, arah + (g.putar ?? 0), o.s ?? (r / 30) * 1.6, g.cermin ?? sisi > 0, o.kulit ?? KULIT) };
};
