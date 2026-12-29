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

export type MukaKS = { lid?: number; px?: number; py?: number; panik?: number; senyum?: number; /** putar balik muka supaya tetap tegak kalau badannya diputar */ tegak?: number };
/** muka kaki seribu, selalu menghadap penonton. Jari-jari sekitar 50 */
const MukaKS: React.FC<MukaKS & { f: number; putar: number }> = ({ f, putar, lid = 0.25, px = 0, py = 0, panik = 0, senyum = 0.5, tegak = 0 }) => {
  const id = React.useId().replace(/:/g, ''), re = 20 + panik * 5, KEP = 'M0 -54C34 -54 56 -30 55 2C54 34 32 54 0 54C-32 54 -54 34 -55 2C-56 -30 -34 -54 0 -54Z';
  return (
    <g {...S} strokeWidth={7} transform={tegak ? `rotate(${tegak})` : undefined}>
      <g transform={`rotate(${putar - tegak})`}>{[-1, 1].map((s) => { const g = Math.sin(f * 0.26 + s) * 8 + panik * 8, t: Pt[] = [[34, s * 22], [56, s * (30 + g * 0.2)], [74, s * (32 + g * 0.5)], [90, s * (42 + g * 0.8)], [103, s * (58 + g)]]; return <g key={s}><path d={'M' + t.map((p) => p.join(' ')).join('L')} fill="none" strokeWidth={19} />{t.slice(1).map(([x, y], i) => <path key={i} d={`M${t[i][0]} ${t[i][1]}L${x} ${y}`} stroke={i % 2 ? '#e0a05a' : '#b9713a'} strokeWidth={9} />)}<circle cx={t[4][0]} cy={t[4][1]} r={8} fill="#f0bd78" strokeWidth={5} /></g>; })}</g>
      <path d={KEP} fill="#9a5530" /><clipPath id={id}><path d={KEP} /></clipPath>
      <g clipPath={`url(#${id})`} stroke="none"><path d="M20 -60C52 -20 44 40 -8 60H70V-60Z" fill="#6f3a20" opacity={0.85} /><path d="M-60 18Q0 40 60 14V60H-60Z" fill="#c07a48" opacity={0.75} /><path d="M-38 -26Q-24 -46 4 -47" stroke="#e3a674" strokeWidth={8} fill="none" /><ellipse cx={-36} cy={16} rx={11} ry={7} fill="#e07a50" opacity={0.55} /><ellipse cx={38} cy={16} rx={10} ry={7} fill="#e07a50" opacity={0.45} /><path d="M0 -56V-36" stroke="#5f301c" strokeWidth={5} /></g>
      {[-1, 1].map((s) => <g key={s}><clipPath id={`${id}${s}`}><ellipse cx={s * 22} cy={-8} rx={re} ry={re * 1.08} /></clipPath><ellipse cx={s * 22} cy={-8} rx={re} ry={re * 1.08} fill="#fffaf0" strokeWidth={6} />
        <g clipPath={`url(#${id}${s})`} stroke="none"><circle cx={s * 22 + px * 8} cy={-7 + py * 8} r={12 - panik * 4} fill="#7a4a1e" /><circle cx={s * 22 + px * 8} cy={-7 + py * 8} r={8 - panik * 3} fill="#160b06" /><circle cx={s * 22 + px * 8 - 4} cy={-12 + py * 8} r={3.400} fill="#fff" /><circle cx={s * 22 + px * 8 + 4} cy={-3 + py * 8} r={1.700} fill="#fff" opacity={0.8} />
          {lid > 0.02 && <><rect x={s * 22 - 34} y={-46} width={68} height={18 + lid * 42} fill="#b06a3e" /><path d={`M${s * 22 - 34} ${-28 + lid * 42}h68`} stroke={INK} strokeWidth={6} /></>}</g></g>)}
      {panik > 0.3 ? <><ellipse cx={0} cy={30} rx={9 + panik * 4} ry={6 + panik * 6} fill="#3a0d10" strokeWidth={5} /><path d="M-6 36Q0 31 6 36" stroke="#d9606a" strokeWidth={4} fill="none" /></> : <path d={`M-16 ${27 - senyum * 2}Q0 ${27 + senyum * 14} 16 ${27 - senyum * 2}`} fill="none" strokeWidth={5.500} />}
    </g>
  );
};
/** Kaki seribu: bulat, beruas, kaki pendek banyak. pts dari ekor ke kepala. kaki = panjang kaki (0 = dilipat) */
export const KakiSeribu: React.FC<{ pts: Pt[]; f: number; r?: number; kaki?: number; cepat?: number; muka?: MukaKS; polos?: boolean; kepala?: number; /** kaki digambar tiap sekian ruas */ renggang?: number }> = ({ pts, f, r = 34, renggang = 1, kaki = 1, cepat = 0.45, muka, polos, kepala = 1 }) => {
  const ruas = r * 0.54, t = rata(pts, ruas), n = t.length - 1, tb = Math.max(6, Math.min(11, r * 0.24)), R = (u: number) => r * (u < 0.12 ? 0.55 + u * 3.75 : 1), [hx, hy] = t[n], ha = (arah(t, n) * 180) / Math.PI;
  const k = (i: number, s: number) => { const a = arah(t, i), w = Math.sin((i / renggang) * 0.75 - f * cepat + (s > 0 ? 0.6 : 0)), q = R(i / n), l = q * (0.95 * kaki), nx = -Math.sin(a) * s, ny = Math.cos(a) * s, b = w * 0.55, cx = Math.cos(a), sx = Math.sin(a), [x, y] = t[i];
    return `M${f1(x + nx * q * 0.7)} ${f1(y + ny * q * 0.7)}L${f1(x + nx * (q + l * 0.55) + cx * l * b * 0.4)} ${f1(y + ny * (q + l * 0.55) + sx * l * b * 0.4)}L${f1(x + nx * (q + l * 0.85) + cx * l * b)} ${f1(y + ny * (q + l * 0.85) + sx * l * b)}`; };
  const kk = kaki > 0.03 ? range(n).filter((i) => i > 0 && i < n - 1 && i % renggang === 0).flatMap((i) => [k(i, 1), k(i, -1)]).join('') : '';
  const geser = (z: number, dari = 0, ke = n) => 'M' + t.slice(dari, ke + 1).map((p, j) => { const i = j + dari, a = arah(t, i), q = R(i / n) * z; return `${f1(p[0] - Math.sin(a) * q)} ${f1(p[1] + Math.cos(a) * q)}`; }).join('L');
  const garis = (maju: number, z: number) => range(n).filter((i) => i > 0).map((i) => { const a = arah(t, i), q = R(i / n) * z, x = t[i][0] + Math.cos(a) * r * maju, y = t[i][1] + Math.sin(a) * r * maju, nx = -Math.sin(a) * q, ny = Math.cos(a) * q, c = r * 0.24; return `M${f1(x + nx)} ${f1(y + ny)}Q${f1(x + Math.cos(a) * c)} ${f1(y + Math.sin(a) * c)} ${f1(x - nx)} ${f1(y - ny)}`; }).join('');
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={kk} stroke={INK} strokeWidth={r * 0.32} fill="none" />{!polos && <path d={kk} stroke="#eba94f" strokeWidth={r * 0.15} fill="none" />}
      <path d={tabung(t, (u) => R(u) + tb)} fill={INK} />
      {polos ? <circle cx={hx} cy={hy} r={r * 1.45} fill={INK} /> : <>
        <path d={tabung(t, R)} fill="#93502d" />
        <path d={geser(0.62)} stroke="#5b2d19" strokeWidth={r * 0.74} fill="none" opacity={0.75} strokeLinecap="butt" />
        <path d={garis(0.13, 0.97)} stroke="#d99a5c" strokeWidth={r * 0.17} fill="none" strokeLinecap="butt" />
        <path d={garis(0, 1)} stroke={INK} strokeWidth={Math.max(2.500, r * 0.1)} fill="none" />
        <path d={geser(-0.46, 1)} stroke="#f7cf9d" strokeWidth={r * 0.17} fill="none" opacity={0.75} strokeLinecap="butt" strokeDasharray={`${r * 0.3} ${r * 0.24}`} />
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
      {semua.map(([i, s]) => kaki(i, s, INK, w * 0.4))}{semua.map(([i, s]) => kaki(i, s, i % 2 ? '#f0a12c' : '#f7b84a', w * 0.2))}
      {range(n).map((i) => di(i, <path d={pelat} fill={INK} stroke={INK} strokeWidth={18} />))}
      {range(n).map((i) => di(i, <><path d={pelat} fill={i % 2 ? '#8f2a1c' : '#a83523'} stroke={INK} strokeWidth={5} /><path d={`M${-g * 0.4} ${w * 0.3}Q0 ${w * 0.5} ${g * 0.5} ${w * 0.34}`} stroke="#5f1710" strokeWidth={w * 0.2} fill="none" /><path d={`M${-g * 0.36} ${-w * 0.36}Q0 ${-w * 0.5} ${g * 0.4} ${-w * 0.38}`} stroke="#ef8a66" strokeWidth={w * 0.13} fill="none" /><path d={`M${g * 0.36} ${-w * 0.56}Q${g * 0.52} 0 ${g * 0.36} ${w * 0.56}`} stroke="#6a1a10" strokeWidth={w * 0.08} fill="none" opacity={0.7} /><circle cx={-g * 0.05} cy={-w * 0.08} r={w * 0.05} fill="#6a1a10" /></>))}
      <g transform={`translate(${hx} ${hy}) rotate(${ha}) scale(${w / 46})`} {...S}>
        {[-1, 1].map((s) => <g key={s} transform={`scale(1 ${s})`} fill="none"><path d={`M44 16Q110 ${26 + Math.sin(f * 0.5) * 8} 158 ${70 + Math.sin(f * 0.5 + s) * 16}`} strokeWidth={19} /><path d={`M44 16Q110 ${26 + Math.sin(f * 0.5) * 8} 158 ${70 + Math.sin(f * 0.5 + s) * 16}`} stroke="#f0a12c" strokeWidth={8} /><path d="M0 46C30 74 78 62 88 18C66 34 48 34 34 22Z" fill="#f0a12c" strokeWidth={8} /></g>)}
        <path d="M-30 -36C0 -56 50 -44 60 0C50 44 0 56 -30 36Q-16 0 -30 -36Z" fill="#c2412a" />{[-1, 1].map((s) => <g key={s}><circle cx={32} cy={s * 20} r={13} fill="#ffe08a" strokeWidth={6} /><circle cx={37} cy={s * 19} r={5} fill="#1a0f0a" stroke="none" /><path d={`M16 ${s * 30}L46 ${s * 6}`} strokeWidth={9} /></g>)}
      </g>
    </g>
  );
};
/** Muka kelabang dari depan, gepeng dan lebar. Lebar sekitar 640. taring 0..1 = kebuka, bisa 0..1 = tetes racun, badan = ruas dan kaki di belakang kepala, nengok -1..1 */
export const MukaKelabang: React.FC<{ f: number; taring?: number; bisa?: number; px?: number; py?: number; lid?: number; mangap?: number; nengok?: number; badan?: boolean }> = ({ f, nengok: n = 0, taring = 0.5, bisa = 0, px = 0, py = 0, lid = 0.2, mangap = 0, badan = true }) => {
  const id = React.useId().replace(/:/g, ''), d = 'M-250 40C-290 -60 -220 -170 -90 -190Q0 -204 90 -190C220 -170 290 -60 250 40C214 130 110 160 0 160C-110 160 -214 130 -250 40Z', jauh = (s: number, k: number) => (s * n > 0 ? 1 - k * Math.abs(n) : 1);
  const bz = (p: number[][], u: number) => [0, 1].map((k) => (1 - u) ** 3 * p[0][k] + 3 * (1 - u) ** 2 * u * p[1][k] + 3 * (1 - u) * u * u * p[2][k] + u ** 3 * p[3][k]);
  return (
    <g {...S} strokeWidth={12}>
      {badan && [2, 1, 0].map((i) => { const w = 236 - i * 16, y = -128 - i * 82, o = -n * (i + 1) * 46 + Math.sin(f * 0.1 + i * 0.8) * 7; return <g key={i} transform={`translate(${o} 0)`}>
        {[-1, 1].map((s) => { const m = Math.sin(f * 0.4 + i * 1.1 + s) * 16, k = `M${s * (w - 40)} ${y}Q${s * (w + 76)} ${y - 70 + m} ${s * (w + 104)} ${y + 16 + m * 0.5}T${s * (w + 150)} ${y + 128 + m}`; return <g key={s} fill="none"><path d={k} strokeWidth={44} /><path d={k} stroke="#f0a12c" strokeWidth={22} /><path d={`M${s * (w + 118)} ${y + 52 + m * 0.6}L${s * (w + 150)} ${y + 128 + m}`} stroke="#9a4a18" strokeWidth={18} /></g>; })}
        <path d={`M${-w} ${y + 70}C${-w - 20} ${y - 10} ${-w + 40} ${y - 74} 0 ${y - 80}C${w - 40} ${y - 74} ${w + 20} ${y - 10} ${w} ${y + 70}Z`} fill={i % 2 ? '#8f2a1c' : '#a02f1e'} /><path d={`M${-w + 44} ${y - 20}Q${-w * 0.4} ${y - 62} ${w * 0.2} ${y - 62}`} stroke="#e0694a" strokeWidth={11} /></g>; })}
      {[-1, 1].map((s) => { const q = Math.sin(f * 0.22 + s) * 22, A = [[108, -160], [160, -310], [270, -400], [400 + q, -430 - q]]; return <g key={s} transform={`translate(${n * 34} 0) scale(${s * jauh(s, 0.16)} 1)`}>{range(12).reverse().map((i) => { const u = (i + 0.4) / 12, [x, y] = bz(A, u), [x2, y2] = bz(A, u + 0.03), k = 1 - u * 0.45; return <ellipse key={i} transform={`translate(${x} ${y}) rotate(${(Math.atan2(y2 - y, x2 - x) * 180) / Math.PI})`} rx={27} ry={25 * k} fill={i % 2 ? '#d98a24' : '#f7b23f'} strokeWidth={8} />; })}</g>; })}
      {[-1, 1].map((s) => <g key={s} transform={`translate(${n * 26} 0) scale(${s * jauh(s, 0.2)} 1) translate(206 84) rotate(${-10 - taring * 24})`}><path d="M-40 -60C70 -50 116 60 70 170C40 240 -40 280 -120 274C-60 236 -30 200 -30 140C-32 80 -70 40 -90 20Z" fill="#f0a12c" /><path d="M46 -14C86 60 64 172 -30 238" stroke="#c4741a" strokeWidth={24} fill="none" /><path d="M-10 -40Q50 -26 66 40" stroke="#ffd98a" strokeWidth={12} fill="none" /><path d="M-34 104Q20 128 80 104" strokeWidth={8} fill="none" /><path d="M-120 274C-84 254 -58 232 -44 204L6 246C-30 268 -76 278 -120 274Z" fill="#2a0f0b" /><path d="M-70 262Q-44 250 -28 234" stroke="#8a5a50" strokeWidth={7} fill="none" />
        {bisa > 0 && <path transform={`translate(-116 ${300 + ((f * 5 + (s > 0 ? 40 : 0)) % 110)}) scale(${bisa})`} d="M0 -34C22 -4 26 26 0 30C-26 26 -22 -4 0 -34Z" fill="#b8f04a" strokeWidth={8} />}</g>)}
      <path d={d} fill="#b83a25" /><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`} stroke="none"><path d="M120 -220C230 -80 190 120 40 190H320V-220Z" fill="#7d2116" opacity={0.8} /><path d="M-270 60Q0 150 270 50V200H-270Z" fill="#6a1a10" opacity={0.6} /><path d="M-200 -100Q-130 -164 -14 -168" stroke="#f08a66" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M20 -170Q50 -168 74 -162" stroke="#f08a66" strokeWidth={14} fill="none" strokeLinecap="round" />{range(22).map((i) => <circle key={i} cx={-200 + ((i * 83) % 400)} cy={-150 + ((i * 47) % 90)} r={4 + (i % 3) * 2} fill="#7d2116" opacity={0.6} />)}<path d={`M${n * 40} -196Q${n * 60} -130 ${n * 58} -70`} stroke="#7d2116" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      <g transform={`translate(${n * 58} 0) skewY(${n * -2})`}>{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 112} 0) scale(${jauh(s, 0.28)} 1) translate(${-s * 112} 0)`}><clipPath id={`${id}${s}`}><ellipse cx={s * 112} cy={-34} rx={68} ry={56} /></clipPath><ellipse cx={s * 112} cy={-30} rx={84} ry={70} fill="#6a1a10" opacity={0.55} stroke="none" /><ellipse cx={s * 112} cy={-34} rx={68} ry={56} fill="#ffe08a" /><g clipPath={`url(#${id}${s})`} stroke="none"><circle cx={s * 112 + px * 24} cy={-26 + py * 20} r={44} fill="#f2a62a" /><circle cx={s * 112 + px * 24} cy={-26 + py * 20} r={44} fill="none" stroke="#b8641a" strokeWidth={7} /><ellipse cx={s * 112 + px * 24} cy={-26 + py * 20} rx={12} ry={36} fill="#1a0f0a" /><circle cx={s * 112 + px * 24 - 16} cy={-44 + py * 20} r={8} fill="#fff" /><path d={`M${s * 40} ${-40 + lid * 60}L${s * 190} ${-104 + lid * 60}V-160H${s * 40}Z`} fill="#8f2a1c" stroke={INK} strokeWidth={9} /></g><path d={`M${s * 38} ${-50 + lid * 40}L${s * 196} ${-122 + lid * 40}`} strokeWidth={26} /></g>)}
        <path d={`M-78 82Q0 ${100 + mangap * 14} 78 82Q62 ${108 + mangap * 60} 0 ${110 + mangap * 64}Q-62 ${108 + mangap * 60} -78 82Z`} fill="#3a0d10" strokeWidth={9} />{mangap > 0.25 && [-44, 44].map((x) => <path key={x} d={`M${x - 13} ${91 + mangap * 5}L${x} ${98 + mangap * 26}L${x + 13} ${91 + mangap * 5}Z`} fill="#fff6e2" strokeWidth={6} />)}</g>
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
