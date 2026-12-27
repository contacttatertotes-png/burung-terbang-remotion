import React from 'react';
import { INK, Pt } from '../ular/lib';
import { lengkung, range, tabung } from '../kucing/tubuh';

const S = { stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const f1 = (n: number) => n.toFixed(1);
/** bagi jalur jadi titik berjarak sama */
export const rata = (p: Pt[], jarak: number): Pt[] => {
  const o: Pt[] = [p[0]]; let sisa = jarak;
  for (let i = 1; i < p.length; i++) {
    let [x, y] = p[i - 1]; const [u, v] = p[i]; let d = Math.hypot(u - x, v - y);
    while (d >= sisa) { const k = sisa / d; x += (u - x) * k; y += (v - y) * k; o.push([x, y]); d = Math.hypot(u - x, v - y); sisa = jarak; }
    sisa -= d;
  }
  return o;
};
const arah = (t: Pt[], i: number) => { const a = t[Math.max(0, i - 1)], b = t[Math.min(t.length - 1, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };

/** badan kaki seribu yang bisa menggulung. u = 0 lurus bergelombang, 1 melingkar penuh. Titik terakhir = kepala, tengahnya di (0,0) */
export const gulung = (u: number, L: number, r: number, ombak = 0, f = 0): Pt[] => {
  const p = r * 2 + 12, n = 140, ds = L / n, o: Pt[] = [[0, 0]]; let a = Math.PI * (1 - u * 0.4), x = 0, y = 0;
  for (let i = 0; i < n; i++) { const l = i * ds + r * r * 5.2 / p; a += (u / Math.sqrt((l * p) / Math.PI)) * ds + (1 - u) * Math.cos(i * 0.09 + f * 0.12) * ombak * 0.02; x += Math.cos(a) * ds; y += Math.sin(a) * ds; o.push([x, y]); }
  const mx = (Math.min(...o.map((q) => q[0])) + Math.max(...o.map((q) => q[0]))) / 2, my = (Math.min(...o.map((q) => q[1])) + Math.max(...o.map((q) => q[1]))) / 2;
  return o.map((q): Pt => [q[0] - mx, q[1] - my]).reverse();
};

export type MukaKS = { lid?: number; px?: number; py?: number; panik?: number; senyum?: number };
/** muka kaki seribu, selalu menghadap penonton. Jari-jari sekitar 50 */
const MukaKS: React.FC<MukaKS & { f: number; putar: number }> = ({ f, putar, lid = 0.25, px = 0, py = 0, panik = 0, senyum = 0.5 }) => {
  const id = React.useId().replace(/:/g, '');
  return (
    <g {...S} strokeWidth={8}>
      <g transform={`rotate(${putar})`}>{[-1, 1].map((s) => <g key={s}><path d={`M30 ${s * 20}Q66 ${s * 26} 82 ${s * (46 + Math.sin(f * 0.3 + s) * 9)}`} fill="none" strokeWidth={17} /><path d={`M30 ${s * 20}Q66 ${s * 26} 82 ${s * (46 + Math.sin(f * 0.3 + s) * 9)}`} fill="none" stroke="#b9713a" strokeWidth={7} /></g>)}</g>
      <circle r={52} fill="#8a4a2a" /><path d="M10 -48A49 49 0 0 1 -6 49A70 70 0 0 0 10 -48Z" fill="#6a3620" stroke="none" />
      {[-1, 1].map((s) => <g key={s}><clipPath id={`${id}${s}`}><circle cx={s * 22} cy={-8} r={19 + panik * 5} /></clipPath><circle cx={s * 22} cy={-8} r={19 + panik * 5} fill="#fffaf0" strokeWidth={7} /><circle cx={s * 22 + px * 8} cy={-8 + py * 8} r={9 - panik * 3} fill="#1a0f0a" stroke="none" /><circle cx={s * 22 + px * 8 - 3} cy={-11 + py * 8} r={2.600} fill="#fff" stroke="none" />
        {lid > 0.02 && <g clipPath={`url(#${id}${s})`}><rect x={s * 22 - 30} y={-40} width={60} height={12 + lid * 40} fill="#a65f36" stroke="none" /><path d={`M${s * 22 - 30} ${-28 + lid * 40}h60`} strokeWidth={6} /></g>}</g>)}
      {panik > 0.3 ? <ellipse cx={0} cy={28} rx={9 + panik * 4} ry={6 + panik * 6} fill="#3a0d10" strokeWidth={5} /> : <path d={`M-16 ${26 - senyum * 2}Q0 ${26 + senyum * 14} 16 ${26 - senyum * 2}`} fill="none" strokeWidth={6} />}
    </g>
  );
};
/** Kaki seribu: bulat, beruas, kaki pendek banyak. pts dari ekor ke kepala. kaki = panjang kaki (0 = dilipat) */
export const KakiSeribu: React.FC<{ pts: Pt[]; f: number; r?: number; kaki?: number; cepat?: number; muka?: MukaKS; polos?: boolean; kepala?: number }> = ({ pts, f, r = 34, kaki = 1, cepat = 0.45, muka, polos, kepala = 1 }) => {
  const ruas = r * 0.62, t = rata(pts, ruas), n = t.length - 1, tb = Math.max(6, Math.min(11, r * 0.24)), R = (u: number) => r * (u < 0.12 ? 0.55 + u * 3.75 : 1), [hx, hy] = t[n], ha = (arah(t, n) * 180) / Math.PI;
  const k = (i: number, s: number) => { const a = arah(t, i), w = Math.sin(i * 0.75 - f * cepat + (s > 0 ? 0.6 : 0)), q = R(i / n), l = q * (0.95 * kaki), nx = -Math.sin(a) * s, ny = Math.cos(a) * s, b = w * 0.55, cx = Math.cos(a), sx = Math.sin(a), [x, y] = t[i];
    return `M${f1(x + nx * q * 0.7)} ${f1(y + ny * q * 0.7)}L${f1(x + nx * (q + l * 0.55) + cx * l * b * 0.4)} ${f1(y + ny * (q + l * 0.55) + sx * l * b * 0.4)}L${f1(x + nx * (q + l * 0.85) + cx * l * b)} ${f1(y + ny * (q + l * 0.85) + sx * l * b)}`; };
  const kk = kaki > 0.03 ? range(n).filter((i) => i > 0 && i < n - 1).flatMap((i) => [k(i, 1), k(i, -1)]).join('') : '';
  const geser = (z: number, dari = 0, ke = n) => 'M' + t.slice(dari, ke + 1).map((p, j) => { const i = j + dari, a = arah(t, i), q = R(i / n) * z; return `${f1(p[0] - Math.sin(a) * q)} ${f1(p[1] + Math.cos(a) * q)}`; }).join('L');
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={kk} stroke={INK} strokeWidth={r * 0.36} fill="none" />{!polos && <path d={kk} stroke="#e0a04c" strokeWidth={r * 0.16} fill="none" />}
      <path d={tabung(t, (u) => R(u) + tb)} fill={INK} />
      {polos ? <circle cx={hx} cy={hy} r={r * 1.45} fill={INK} /> : <>
        <path d={tabung(t, R)} fill="#8a4a2a" />
        <path d={geser(0.62)} stroke="#5f301c" strokeWidth={r * 0.72} fill="none" opacity={0.75} strokeLinecap="butt" />
        <path d={geser(-0.42, 1)} stroke="#c98350" strokeWidth={r * 0.26} fill="none" />
        <path d={range(n).filter((i) => i > 0).map((i) => { const a = arah(t, i), q = R(i / n), [x, y] = t[i], nx = -Math.sin(a) * q, ny = Math.cos(a) * q, c = r * 0.22; return `M${f1(x + nx)} ${f1(y + ny)}Q${f1(x + Math.cos(a) * c)} ${f1(y + Math.sin(a) * c)} ${f1(x - nx)} ${f1(y - ny)}`; }).join('')} stroke={INK} strokeWidth={Math.max(3, r * 0.12)} fill="none" />
        <g transform={`translate(${hx} ${hy}) scale(${(r / 34) * kepala})`}><MukaKS f={f} putar={ha} {...muka} /></g></>}
    </g>
  );
};

/** Kelabang tampak atas: gepeng, 1 pasang kaki panjang per ruas. pts dari ekor ke kepala */
export const Kelabang: React.FC<{ pts: Pt[]; f: number; w?: number; cepat?: number; polos?: boolean }> = ({ pts, f, w = 46, cepat = 1.1 }) => {
  const g = w * 0.98, t = rata(pts, g), n = t.length - 1, [hx, hy] = t[n], ha = (arah(t, n) * 180) / Math.PI;
  const kaki = (i: number, s: number, c: string, sw: number) => { const a = (arah(t, i) * 180) / Math.PI, m = Math.sin(i * 0.9 - f * cepat + (s > 0 ? Math.PI : 0)) * 20, l = w * (1.35 + (i < 2 ? 0.5 : 0)); return <path key={`${i}${s}`} transform={`translate(${f1(t[i][0])} ${f1(t[i][1])}) rotate(${f1(a)}) scale(1 ${s})`} d={`M0 ${w * 0.5}L${f1(m * 0.5 + 6)} ${f1(w * 0.6 + l * 0.42)}L${f1(m - (i < 2 ? w : w * 0.3))} ${f1(w * 0.6 + l)}`} stroke={c} strokeWidth={sw} fill="none" />; };
  const semua = range(n).flatMap((i) => [[i, 1], [i, -1]]);
  const pelat = `M${-g * 0.62} ${-w * 0.62}Q0 ${-w * 0.86} ${g * 0.6} ${-w * 0.66}Q${g * 0.76} 0 ${g * 0.6} ${w * 0.66}Q0 ${w * 0.86} ${-g * 0.62} ${w * 0.62}Q${-g * 0.44} 0 ${-g * 0.62} ${-w * 0.62}Z`;
  const di = (i: number, c: React.ReactNode, k = 1) => <g key={i} transform={`translate(${f1(t[i][0])} ${f1(t[i][1])}) rotate(${f1((arah(t, i) * 180) / Math.PI)}) scale(${i === 0 ? 0.8 * k : k})`}>{c}</g>;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {semua.map(([i, s]) => kaki(i, s, INK, w * 0.4))}{semua.map(([i, s]) => kaki(i, s, '#f0a12c', w * 0.19))}
      {range(n).map((i) => di(i, <path d={pelat} fill={INK} stroke={INK} strokeWidth={18} />))}
      {range(n).map((i) => di(i, <><path d={pelat} fill={i % 2 ? '#8f2a1c' : '#a83523'} stroke={INK} strokeWidth={5} /><path d={`M${-g * 0.4} ${w * 0.3}Q0 ${w * 0.5} ${g * 0.5} ${w * 0.34}`} stroke="#5f1710" strokeWidth={w * 0.2} fill="none" /><path d={`M${-g * 0.36} ${-w * 0.36}Q0 ${-w * 0.5} ${g * 0.4} ${-w * 0.38}`} stroke="#e0694a" strokeWidth={w * 0.12} fill="none" /></>))}
      <g transform={`translate(${hx} ${hy}) rotate(${ha}) scale(${w / 46})`} {...S}>
        {[-1, 1].map((s) => <g key={s} transform={`scale(1 ${s})`} fill="none"><path d={`M44 16Q110 ${26 + Math.sin(f * 0.5) * 8} 158 ${70 + Math.sin(f * 0.5 + s) * 16}`} strokeWidth={19} /><path d={`M44 16Q110 ${26 + Math.sin(f * 0.5) * 8} 158 ${70 + Math.sin(f * 0.5 + s) * 16}`} stroke="#f0a12c" strokeWidth={8} /><path d="M0 46C30 74 78 62 88 18C66 34 48 34 34 22Z" fill="#f0a12c" strokeWidth={8} /></g>)}
        <path d="M-30 -36C0 -56 50 -44 60 0C50 44 0 56 -30 36Q-16 0 -30 -36Z" fill="#c2412a" />{[-1, 1].map((s) => <g key={s}><circle cx={32} cy={s * 20} r={13} fill="#ffe08a" strokeWidth={6} /><circle cx={37} cy={s * 19} r={5} fill="#1a0f0a" stroke="none" /><path d={`M16 ${s * 30}L46 ${s * 6}`} strokeWidth={9} /></g>)}
      </g>
    </g>
  );
};
/** Muka kelabang dari depan, gepeng dan lebar. Lebar sekitar 640. taring 0..1 = kebuka, bisa 0..1 = tetes racun */
export const MukaKelabang: React.FC<{ f: number; taring?: number; bisa?: number; px?: number; py?: number; lid?: number; mangap?: number }> = ({ f, taring = 0.5, bisa = 0, px = 0, py = 0, lid = 0.2, mangap = 0 }) => {
  const id = React.useId().replace(/:/g, ''), d = 'M-250 40C-290 -60 -220 -170 -90 -190Q0 -204 90 -190C220 -170 290 -60 250 40C214 130 110 160 0 160C-110 160 -214 130 -250 40Z';
  return (
    <g {...S} strokeWidth={13}>
      {[-1, 1].map((s) => { const q = Math.sin(f * 0.22 + s) * 22, a = `M110 -170C170 -330 280 -420 ${400 + q} ${-440 - q}`; return <g key={s} transform={`scale(${s} 1)`} fill="none"><path d={a} strokeWidth={46} /><path d={a} stroke="#f0a12c" strokeWidth={24} />{[0.25, 0.42, 0.59, 0.76, 0.9].map((u) => <path key={u} d={a} pathLength={1} strokeDasharray="0.012 2" strokeDashoffset={-u} strokeWidth={24} strokeLinecap="butt" />)}</g>; })}
      {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1) translate(206 84) rotate(${-10 - taring * 24})`}><path d="M-40 -60C70 -50 116 60 70 170C40 240 -40 280 -120 274C-60 236 -30 200 -30 140C-32 80 -70 40 -90 20Z" fill="#f0a12c" /><path d="M40 -10C80 60 60 170 -30 236" stroke="#c4741a" strokeWidth={20} fill="none" /><path d="M-120 274C-84 254 -58 232 -44 204L6 246C-30 268 -76 278 -120 274Z" fill="#3a1410" />
        {bisa > 0 && <path transform={`translate(-116 ${300 + ((f * 5 + (s > 0 ? 40 : 0)) % 110)}) scale(${bisa})`} d="M0 -34C22 -4 26 26 0 30C-26 26 -22 -4 0 -34Z" fill="#b8f04a" strokeWidth={8} />}</g>)}
      <path d={d} fill="#b03824" /><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`} stroke="none"><path d="M120 -220C230 -80 190 120 40 190H320V-220Z" fill="#7d2116" opacity={0.8} /><path d="M-190 -110Q-120 -166 -10 -168" stroke="#e87a58" strokeWidth={20} fill="none" /></g>
      {[-1, 1].map((s) => <g key={s}><clipPath id={`${id}${s}`}><ellipse cx={s * 112} cy={-34} rx={66} ry={54} /></clipPath><ellipse cx={s * 112} cy={-34} rx={66} ry={54} fill="#ffe08a" /><g clipPath={`url(#${id}${s})`}><ellipse cx={s * 112 + px * 24} cy={-26 + py * 20} rx={12} ry={34} fill="#1a0f0a" stroke="none" /><path d={`M${s * 40} ${-40 + lid * 60}L${s * 190} ${-104 + lid * 60}V-160H${s * 40}Z`} fill="#8f2a1c" /></g><path d={`M${s * 38} ${-50 + lid * 40}L${s * 196} ${-122 + lid * 40}`} strokeWidth={26} /></g>)}
      <path d={`M-70 84Q0 ${100 + mangap * 20} 70 84Q56 ${108 + mangap * 60} 0 ${110 + mangap * 64}Q-56 ${108 + mangap * 60} -70 84Z`} fill="#3a0d10" strokeWidth={9} />
    </g>
  );
};
export const Siput: React.FC<{ f: number }> = ({ f }) => { const m = Math.sin(f * 0.25) * 8; return (
  <g {...S}><path d={`M-120 0C-90 -34 -30 -34 30 -30C60 -28 66 -60 70 -84C80 -112 128 -108 130 -74C132 -30 116 0 ${92 + m} 0Z`} fill="#d9b277" /><path d="M86 -100L78 -150M112 -100L122 -148" strokeWidth={14} /><circle cx={78} cy={-154} r={13} fill="#fffaf0" strokeWidth={6} /><circle cx={122} cy={-152} r={13} fill="#fffaf0" strokeWidth={6} /><circle cx={82} cy={-154} r={5} fill={INK} stroke="none" /><circle cx={126} cy={-152} r={5} fill={INK} stroke="none" /><path d="M96 -58q14 10 26 0" fill="none" strokeWidth={6} />
    <circle cx={-22} cy={-78} r={66} fill="#b4603c" /><path d="M-22 -78q0 -18 18 -18q28 4 26 32q-6 34 -44 34q-44 -6 -44 -48q6 -44 46 -48" fill="none" stroke="#7a3a22" strokeWidth={9} /></g>
); };
/** stopwatch hitung mundur. sisa 0..1 = bagian yang masih merah */
export const Stopwatch: React.FC<{ n: number; sisa: number; children?: React.ReactNode }> = ({ n, sisa }) => {
  const a = sisa * Math.PI * 2 - 0.0001, x = -Math.sin(a) * 118, y = -Math.cos(a) * 118;
  return <g {...S} strokeWidth={12}><rect x={-26} y={-206} width={52} height={54} rx={10} fill="#8d9aa3" /><path d="M96 -142l34 -34" strokeWidth={34} /><path d="M96 -142l34 -34" stroke="#8d9aa3" strokeWidth={14} /><circle r={158} fill="#e9ecef" /><circle r={128} fill="#fffaf0" strokeWidth={8} />{sisa > 0.995 ? <circle r={118} fill="#f0553c" stroke="none" /> : sisa > 0.005 && <path d={`M0 0V-118A118 118 0 ${sisa > 0.5 ? 1 : 0} 0 ${x} ${y}Z`} fill="#f0553c" stroke="none" />}
    <text x={0} y={52} textAnchor="middle" fontFamily="InterSub" fontWeight={700} fontSize={150} fill="#fff" stroke={INK} strokeWidth={22} paintOrder="stroke">{n}</text></g>;
};
export const gel = (x0: number, y0: number, x1: number, y1: number, amp: number, f: number, n = 7): Pt[] => { const L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L; return lengkung(range(n).map((i): Pt => { const u = i / (n - 1), w = Math.sin(u * 7 - f) * amp; return [x0 + (x1 - x0) * u + nx * w, y0 + (y1 - y0) * u + ny * w]; })); };
