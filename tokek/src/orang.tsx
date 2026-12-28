import React, { useId } from 'react';
import { Kepala, Look, Mulut, range } from './kit';

export type P2 = [number, number];
const kali = Math.PI / 180;
/** titik bergeser sejauh L ke arah sudut d (0 = ke bawah, positif = ke depan/kanan) */
export const ke = (a: P2, d: number, L: number): P2 => [a[0] + Math.sin(d * kali) * L, a[1] + Math.cos(d * kali) * L];

/** Dua ruas panjang tetap: cari letak siku/lutut, target dipotong kalau kejauhan */
export const tekuk = (a: P2, tuju: P2, L1: number, L2: number, arah: 1 | -1): [P2, P2] => {
  const dx = tuju[0] - a[0], dy = tuju[1] - a[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, (L1 + L2) * 0.992), ux = dx / d0, uy = dy / d0;
  const m = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - m * m)) * arah;
  return [[a[0] + ux * m - uy * h, a[1] + uy * m + ux * h], [a[0] + ux * d, a[1] + uy * d]];
};
/** garis tengah a-b-c, sendinya dibulatkan supaya anggota badan jadi satu bentuk utuh */
const jalur = (a: P2, b: P2, c: P2, R: number): P2[] => {
  const la = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, r = Math.min(R, la * 0.46, lc * 0.46);
  const p: P2 = [b[0] + ((a[0] - b[0]) / la) * r, b[1] + ((a[1] - b[1]) / la) * r], q: P2 = [b[0] + ((c[0] - b[0]) / lc) * r, b[1] + ((c[1] - b[1]) / lc) * r];
  const g = (u: P2, v: P2, t: number): P2 => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t];
  return [...range(9).map((i) => g(a, p, i / 9)), ...range(8).map((i) => g(g(p, b, i / 8), g(b, q, i / 8), i / 8)), ...range(10).map((i) => g(q, c, i / 9))];
};
const f = (n: number) => n.toFixed(1);
const tabung = (t: P2[], r: (u: number) => number, sisi: number): [string, string, string] => {
  const n = t.length - 1;
  const N = t.map((_, i): P2 => { const a = t[Math.max(0, i - 1)], b = t[Math.min(n, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; });
  const tepi = (k: number) => t.map((p, i) => `${f(p[0] + N[i][0] * r(i / n) * k)} ${f(p[1] + N[i][1] * r(i / n) * k)}`);
  const L = tepi(1), R = tepi(-1).reverse();
  return [`M${L.join('L')}L${R.join('L')}A${f(r(0))} ${f(r(0))} 0 0 0 ${L[0]}Z`, `M${tepi(sisi).join('L')}L${tepi(sisi * 0.12).reverse().join('L')}Z`, `M${tepi(1).slice(3).join('L')}M${tepi(-1).slice(3).join('L')}`];
};
export const Badan: React.FC<{ t: P2[]; r: (u: number) => number; c: string; d: string; o: string; sisi: number }> = ({ t, r, c, d, o, sisi }) => {
  const [p, g, q] = tabung(t, r, sisi);
  return <><path d={p} fill={c} /><path d={g} fill={d} opacity={0.6} /><path d={q} fill="none" stroke={o} strokeWidth={1.3} opacity={0.28} strokeLinejoin="round" /></>;
};

export type Tangan = 'buka' | 'kepal' | 'tunjuk' | 'jempol' | 'genggam';
/** Tangan: pergelangan di 0,0 dan jari mengarah ke atas. Garis tepi satu siluet utuh. */
export const Tgn: React.FC<{ jenis: Tangan; l: Look; cermin?: boolean }> = ({ jenis, l, cermin }) => {
  type J = [number, number, number, number, number];
  const jari: J[] = jenis === 'buka' ? [[-10, -26, -16, -50, 8.6], [-3.5, -28, -5.5, -58, 9], [4, -28, 5.5, -57, 9], [10.5, -26, 15, -49, 8.4], [9, -10, 25, -29, 9.4]]
    : jenis === 'kepal' ? [[-11, -30, -11, -18, 10], [-3.8, -32, -3.8, -18, 10], [3.8, -32, 3.8, -18, 10], [11, -30, 11, -18, 10]]
      : jenis === 'tunjuk' ? [[-9, -28, -10, -62, 9.4], [-2, -29, -2, -18, 10], [5, -29, 5, -18, 10], [11.5, -27, 11.500, -17, 9.500]]
        : [[-10, -31, 9, -31, 9.6], [-11, -23, 10, -23, 9.600], [-10.500, -15, 9, -15, 9.600], [-9, -7.500, 7, -7.500, 9]];
  const jempol: J | null = jenis === 'kepal' ? [13, -9, -4, -11, 10] : jenis === 'tunjuk' ? [12, -8, -3, -12, 10] : jenis === 'jempol' ? [8, -30, 6, -50, 15] : jenis === 'genggam' ? [8, -33, -7, -37, 9.500] : null;
  const telapak = 'M-12.500 6C-14-6-17-14-16-26Q-15-33-8-33H8Q15-33 15.500-25C16-13 14-4 12.500 6Z';
  // telapak menyatu ke lengan: warnanya memudar di pergelangan dan tanpa garis potong, biar nggak kayak sarung tangan
  const gid = 'tg' + useId().replace(/:/g, '');
  const grs = (a: J[], c: string, plus: number) => a.map(([x, y, u, v, w], i) => <path key={i} d={`M${x} ${y}L${u} ${v}`} stroke={c} strokeWidth={w + plus} strokeLinecap="round" />);
  return (
    <g transform={cermin ? 'scale(-1 1)' : undefined}>
      <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={0} y1={6} x2={0} y2={-13}><stop offset="0" stopColor={l.skinL} stopOpacity={0} /><stop offset="1" stopColor={l.skinL} /></linearGradient>
      <path d="M-12.500 1C-14-6-17-14-16-26Q-15-33-8-33H8Q15-33 15.500-25C16-13 14-4 12.500 1" fill="none" stroke={l.tepi} strokeWidth={2} opacity={0.6} />{grs(jari, l.tepi, 1.8)}
      <path d={telapak} fill={l.skin} /><path d={telapak} fill={`url(#${gid})`} />
      {jari.map((j, i) => <g key={i}>{grs([j], l.tepi, 1.2)}{grs([j], l.skinL, 0)}</g>)}
      {jenis === 'buka' && <><path d="M-15.500-15Q-17-22-15-28Q-13-32-8-32H8Q14-32 15-26Q16-20 15-14Z" fill={l.skinL} /><path d="M-9-15Q0-22 9-13M5-26Q0-14 2-3" stroke={l.skinD} strokeWidth={1.500} fill="none" opacity={0.6} strokeLinecap="round" /></>}
      {jempol && <>{grs([jempol], l.tepi, 1.8)}{grs([jempol], l.skinL, 0)}</>}
    </g>
  );
};

export type Baju = { l: Look; baju: [string, string, string, string]; celana: [string, string, string]; sepatu: string; kemeja?: boolean; caping?: boolean; peci?: boolean; sandal?: boolean; panjang?: boolean };
export type Lgn = { tuju: P2; arah?: 1 | -1; tgn?: Tangan; putar?: number; tegak?: boolean; cermin?: boolean; siku?: P2; atas?: boolean };
const L1 = 106, L2 = 100;
/** ayunan tangan orang lari ke arah kamera: siku keluar, kepalan naik turun di depan badan */
export const ayunDepan = (f: number): [Lgn, Lgn] => ([-1, 1] as const).map((z) => { const a = Math.sin(f) * z; return { siku: [z * (118 + a * 3), -418 - a * 14], tuju: [z * (74 - a * 14), -492 - a * 44], tgn: 'kepal', atas: true } as Lgn; }) as [Lgn, Lgn];
/** ayunan tangan dilihat dari belakang: kepalan ada di balik badan */
export const ayunBelakang = (f: number): [Lgn, Lgn] => ([-1, 1] as const).map((z) => { const a = Math.sin(f) * z; return { siku: [z * (132 + a * 4), -420 - a * 16], tuju: [z * (92 - a * 12), -480 - a * 60], tgn: 'kepal' } as Lgn; }) as [Lgn, Lgn];
/** Satu lengan: bahu ke target. Panjang selalu sama, tangan ikut arah lengan bawah. */
export const Lengan: React.FC<{ b: Baju; bahu: P2; g: Lgn; sisi: 1 | -1; bagian?: 'pangkal' | 'ujung' }> = ({ b: { l, panjang, baju: [c, , d, o] }, bahu, g, sisi, bagian }) => {
  const [e, w] = g.siku ? [g.siku, g.tuju] : tekuk(bahu, g.tuju, L1, L2, g.arah ?? sisi);
  const t = jalur(bahu, e, w, g.atas ? 46 : 30), sd = (Math.atan2(w[1] - e[1], w[0] - e[0]) * 180) / Math.PI + 90, n = 11, R = (u: number) => 21 - u * 8.5;
  const tangan = <g transform={`translate(${w[0]} ${w[1]}) rotate(${(g.tegak ? 0 : sd) + (g.putar ?? 0)})`}><Tgn jenis={g.tgn ?? 'buka'} l={l} cermin={g.cermin ?? sisi > 0} /></g>;
  const lengan = <Badan t={jalur(bahu, e, w, 30).slice(0, panjang ? 25 : n)} r={(u) => 31 - u * (panjang ? 6 : 4.5)} c={c} d={d} o={o} sisi={-sisi} />;
  // lengan yang nekuk ke depan: lengan bawah dan tangan ada di atas lengan baju, bukan ketutup
  return g.atas
    ? <>{bagian !== 'ujung' && <><Badan t={t.slice(0, 18)} r={(u) => R(u * 0.65)} c={l.skin} d={l.skinD} o={l.tepi} sisi={-sisi} />{lengan}</>}{bagian !== 'pangkal' && <><circle cx={t[n + 1][0]} cy={t[n + 1][1]} r={R(0.45)} fill={l.skin} /><Badan t={t.slice(n + 1)} r={(u) => R(0.45 + u * 0.55)} c={l.skin} d={l.skinD} o={l.tepi} sisi={-sisi} />{tangan}</>}</>
    : <><Badan t={t} r={R} c={l.skin} d={l.skinD} o={l.tepi} sisi={-sisi} />{tangan}{lengan}</>;
};

const Muka: React.FC<{ panik?: number; b: Baju; mulut: Mulut; mata: P2; hadap?: number; bengkak?: boolean; basah?: boolean; x?: number; y?: number; r?: number; punggung?: boolean; tenang?: boolean }> = ({ panik, tenang, b, mulut, mata, hadap, bengkak, basah, punggung, x = 0, y = -660, r = -2 }) => (
  <g transform={`translate(${x} ${y}) scale(.9) rotate(${r})`}><Kepala panik={panik} rapat={tenang} l={b.l} mulut={mulut} mata={mata} caping={b.caping} peci={b.peci} hadap={hadap} bengkak={bengkak} basah={basah} punggung={punggung} /></g>
);

/** Orang menghadap depan. Telapak kaki di y=0, puncak kepala sekitar -770. langkah = fase lari ke arah kamera */
export const Orang: React.FC<{ panik?: number; b: Baju; x: number; y: number; s: number; r?: number; mulut?: Mulut; mata?: P2; hadap?: number; miring?: number; bengkak?: boolean; basah?: boolean; tangan: [Lgn, Lgn]; kaki?: [P2, P2] | null; langkah?: number; kangkang?: number; copot?: 0 | 1; tenang?: boolean; bayang?: boolean; tarik?: number; punggung?: boolean; alat?: React.ReactNode; children?: React.ReactNode }> = ({ panik, b, x, y, s, r = 0, mulut = 'datar', mata = [0, 0], hadap, miring = -2, bengkak, basah, tangan, kaki, langkah, kangkang: kk = 0, copot, tenang, bayang = true, tarik = 0, punggung, alat, children }) => {
  const { l, baju: [c, cl, cd, co], celana: [k, kd, ko], sepatu, kemeja } = b;
  const naik = langkah === undefined ? 0 : Math.abs(Math.sin(langkah)) * -14;
  const lgn = (i: 0 | 1, bagian?: 'pangkal' | 'ujung') => <Lengan bagian={bagian} b={b} bahu={[i ? 58 : -58, -528]} g={tangan[i]} sisi={i ? 1 : -1} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {bayang && <ellipse cx={8} cy={4} rx={150} ry={26} fill="url(#bay)" />}
      <g transform={`translate(0 ${naik})`}>
        {kaki !== null && ([0, 1] as const).map((i) => {
          const z = i ? 1 : -1, h: P2 = [z * 33, -330];
          let lt: P2 = [z * 41, -172], m: P2 = [z * 49, -16];
          if (kaki) [lt, m] = tekuk(h, kaki[i], 160, 156, i ? -1 : 1);
          else if (langkah !== undefined) { const u = Math.max(0, Math.sin(langkah + (i ? Math.PI : 0))); const e = tenang ? 0.45 : 1; lt = [z * (41 + kk * 0.6 + u * 10), -172 - u * 46 * e]; m = [z * (46 + kk - u * 8), -16 - u * 138 * e]; }
          const a = kaki ? (Math.atan2(m[1] - lt[1], m[0] - lt[0]) * 180) / Math.PI - 90 : 0;
          return (
            <g key={i}>
              <g transform={`translate(${m[0]} ${m[1]}) rotate(${a})`}>{b.sandal ? <>{copot !== i && <path d="M-29 7H29V17Q29 21 24 21H-24Q-29 21-29 17Z" fill="#2f6fb3" />}<path d="M-25 13V-2Q-23-24 0-24T25-2V13Q0 18-25 13Z" fill={l.skin} stroke={l.tepi} strokeWidth={1} strokeOpacity={0.5} /><path d="M-13 14V4M-3 15V4M7 15V4M16 14V5" stroke={l.tepi} strokeWidth={1.600} opacity={0.6} />{copot !== i && <path d="M-25 4Q-10-14 -4 3Q8-16 25 4" stroke="#2f6fb3" strokeWidth={7} fill="none" strokeLinecap="round" />}</> : <><path d="M-25 14V-2Q-23-20 0-20T25-2V14Z" fill={sepatu} /><path d="M-27 7H27V17Q27 20 23 20H-23Q-27 20-27 17Z" fill="#efe9dc" /></>}</g>
              <Badan t={jalur(h, lt, m, 40)} r={(u) => 40 - u * 14} c={k} d={kd} o={ko} sisi={-1} />
            </g>
          );
        })}
        {lgn(0, 'pangkal')}{lgn(1, 'pangkal')}
        <path d="M-27-606V-552Q0-532 27-552V-606Z" fill={l.skinD} />
        <g transform="translate(0 -26) scale(1 .92)">
        <path d="M-31-590Q0-566 31-590C56-585 74-576 84-556C88-510 72-440 76-326Q0-308-76-326C-72-440-88-510-84-556C-74-576-56-585-31-590Z" fill={c} />
        <path d="M31-590C56-585 74-576 84-556C88-510 72-440 76-326Q52-320 26-318C44-410 30-500 24-582Z" fill={cd} opacity={0.62} />
        <path d="M-60-530C-66-470-56-420-56-360L-46-358C-46-420-56-480-48-534Z" fill={cl} opacity={0.75} /><path d="M-36-440Q-10-424 14-438M-28-386Q-6-374 18-384" stroke={cd} strokeWidth={2.600} fill="none" opacity={0.6} strokeLinecap="round" />
        <path d="M-31-590Q0-566 31-590C56-585 74-576 84-556C88-510 72-440 76-326Q0-308-76-326C-72-440-88-510-84-556C-74-576-56-585-31-590Z" fill="none" stroke={co} strokeWidth={1.300} opacity={0.28} />
        {punggung ? <path d="M-40-588Q0-560 40-588L34-604Q0-584-34-604Z" fill={cl} stroke={co} strokeWidth={1} strokeOpacity={0.5} /> : kemeja ? (
          <><path d="M0-566V-318" stroke={co} strokeWidth={2.400} opacity={0.6} />{range(5).map((i) => <circle key={i} cx={5} cy={-540 + i * 46} r={3.600} fill="#f4ecd8" />)}<path d="M-32-598L-3-562L-26-540L-46-584Z" fill={cl} /><path d="M32-598L3-562L26-540L46-584Z" fill={c} stroke={co} strokeWidth={1} strokeOpacity={0.5} /><path d="M-56-508H-24V-472L-40-465L-56-472Z" fill="none" stroke={co} strokeWidth={1.600} opacity={0.55} /></>
        ) : tarik ? null : <path d="M-35-593Q0-556 35-593L30-600Q0-572-30-600Z" fill={cd} />}
        </g>
        <Muka panik={panik} b={b} mulut={mulut} mata={mata} hadap={hadap} bengkak={bengkak} basah={basah} punggung={punggung} r={miring} tenang={tenang} />
        {tarik > 0 && <g transform={`translate(0 ${46 + (1 - tarik) * 60})`}><path d={`M-54-690Q0-674 54-690L${66} -606Q40-566 0-564T-66-606Z`} fill={c} /><path d="M18-681Q40-684 54-690L66-606Q46-574 20-567Q34-622 18-681Z" fill={cd} opacity={0.7} /><path d="M-54-690Q0-674 54-690" stroke={cl} strokeWidth={7} fill="none" /><path d="M-34-672L-20-600M-4-670L-3-592M32-674L18-598" stroke={co} strokeWidth={2.200} opacity={0.5} /></g>}
        {alat}{tangan[0].atas && lgn(0, 'ujung')}{tangan[1].atas && lgn(1, 'ujung')}
        {children}
      </g>
    </g>
  );
};

/** Orang lari tampak samping ke kanan. fase dalam radian. Lengan bisa dipaksa ke target. */
export const Lari: React.FC<{ panik?: number; b: Baju; x: number; y: number; s: number; fase: number; flip?: boolean; mulut?: Mulut; mata?: P2; bengkak?: boolean; depan?: Lgn; belakang?: Lgn; condong?: number; copot?: boolean; tempel?: React.ReactNode }> = ({ panik, b, x, y, s, fase, flip, mulut = 'datar', mata = [0.6, 0], bengkak, depan, belakang, condong = 7, copot, tempel }) => {
  const { l, baju: [c, cl, cd, co], celana: [k, kd, ko], sepatu } = b;
  // badan diturunin sampai kaki terendah hampir nyentuh tanah, biar nggak kelihatan melayang
  const bawah = Math.max(...[0, Math.PI].map((z) => { const p = fase + z, th = 6 + 38 * Math.sin(p), sh = th - 14 - 74 * Math.max(0, Math.cos(p)), q = -sh * 0.9 * kali, y = ke(ke([0, -330], th, 160), sh, 152)[1]; return Math.max(...[-24, 50].map((d) => y + d * Math.sin(q) + 19 * Math.cos(q))); }));
  const hop = 6 - bawah * 0.85;
  const kaki = (z: number, gelap: boolean) => {
    const p = fase + z, th = 6 + 38 * Math.sin(p), lt = ke([0, -330], th, 160), sh = th - 14 - 74 * Math.max(0, Math.cos(p)), m = ke(lt, sh, 152);
    return (
      <>
        <g transform={`translate(${m[0]} ${m[1]}) rotate(${-sh * 0.9})`}>{b.sandal ? <>{!(copot && gelap) && <path d="M-24 10H50V19H-24Z" fill="#2f6fb3" />}<path d="M-19-18Q-26 4-21 11H44Q50 4 38-2L16-18Z" fill={gelap ? l.skinD : l.skin} stroke={l.tepi} strokeWidth={1} strokeOpacity={0.5} />{!(copot && gelap) && <path d="M4 9Q14-12 34 4" stroke="#2f6fb3" strokeWidth={7} fill="none" strokeLinecap="round" />}</> : <><path d="M-22-14Q-27 6-22 12H46Q50 0 33-6L15-16Z" fill={sepatu} /><path d="M-24 9H48V19H-24Z" fill="#efe9dc" /></>}</g>
        <Badan t={jalur([0, -330], lt, m, 42)} r={(u) => 42 - u * 17} c={gelap ? kd : k} d={kd} o={ko} sisi={1} />
      </>
    );
  };
  const ayun = (z: number): Lgn => { const a = 38 * Math.sin(fase + z), e = ke([12, -528], a - 8, L1), w = ke(e, a + 78, L2); return { siku: e, tuju: w, tgn: 'kepal' }; };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={10} cy={8} rx={150} ry={22} fill="url(#bay)" />
      <g transform={`translate(0 ${hop})`}>
        <g transform={`rotate(${condong} 0 -330)`}><Lengan b={b} bahu={[12, -528]} g={belakang ?? ayun(0)} sisi={1} /></g>
        {kaki(Math.PI, true)}{kaki(0, false)}
        <g transform={`rotate(${condong} 0 -330)`}>
          <path d="M-12-608V-552Q12-534 36-554V-608Z" fill={l.skinD} />
          <g transform="translate(0 -26) scale(1 .92)">
          <path d="M-20-592Q8-572 36-592C58-586 66-560 66-530C66-450 52-390 52-324Q0-308-50-326C-52-410-66-480-56-540C-50-572-38-588-20-592Z" fill={c} /><path d="M-20-592C-38-588-50-572-56-540C-66-480-52-410-50-326Q-32-319-16-317C-30-410-34-500-4-584Z" fill={cd} opacity={0.62} /><path d="M46-540C50-480 40-430 38-370" stroke={cl} strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" />
          {b.kemeja ? <path d="M-22-598L10-566L36-598L44-582L18-546L-28-580Z" fill={cl} /> : <path d="M-22-594Q10-562 40-594L34-601Q10-578-16-601Z" fill={cd} />}
          </g>
          <Muka panik={panik} b={b} mulut={mulut} mata={mata} hadap={1} bengkak={bengkak} x={14} y={-664} r={panik === undefined ? 2 : 2 + Math.sin(panik * 0.95) * 7} />
          <Lengan b={b} bahu={[2, -526]} g={depan ?? (() => { const g = ayun(Math.PI); return { ...g, siku: [g.siku![0] - 10, g.siku![1] + 2] as P2, tuju: [g.tuju[0] - 10, g.tuju[1] + 2] as P2 }; })()} sisi={1} />
          {tempel}
        </g>
      </g>
    </g>
  );
};
