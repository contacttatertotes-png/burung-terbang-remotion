/** Tokek: samping (Tokek), dari atas (TokekAtas), dari depan (TokekMuka), dan tangan besar buat close-up (TanganDekat). */
import React, { useId } from 'react';
import { A as KULIT, Look, range, rnd } from './kit';
import { Badan, P2, Tangan, Tgn } from './orang';
import { S, useT } from './alat';

const C = Math.cos, rad = Math.PI / 180;
export const TK = { g: '#6d8fa6', s: '#8fb0c0', d: '#4a687e', p: '#dfe6d6', o: '#1f3442', b: '#f0803a', m: '#f7c52e' };
export type MataT = 'biasa' | 'takut' | 'tutup' | 'bosan' | 'licik';
type Kaki = 'gantung' | 'berdiri' | 'panik';

/** mata bulat kuning dengan pupil tegak bergerigi */
const Mata: React.FC<{ x: number; y: number; r: number; j: MataT; lihat?: P2; g?: number }> = ({ x, y, r, j, lihat = [0, 0], g = 0 }) => {
  const id = useId().replace(/:/g, ''), R = r * (j === 'takut' ? 1.16 : 1), w = j === 'takut' ? 0.13 : 0.3, px = lihat[0] * r * 0.4, py = lihat[1] * r * 0.3;
  return <g transform={`translate(${x} ${y}) rotate(${g})`}><circle r={R * 1.2} fill={TK.d} stroke={TK.o} strokeWidth={r * 0.17} />
    {j === 'tutup' ? <path d={`M${-R * 0.8} 0Q0 ${R * 0.75} ${R * 0.8} 0`} stroke={TK.o} strokeWidth={r * 0.24} fill="none" strokeLinecap="round" /> : <>
      <clipPath id={id}><circle r={R} /></clipPath><circle r={R} fill={j === 'takut' ? '#fff3b0' : TK.m} /><g clipPath={`url(#${id})`}><circle r={R * 0.62} cx={px} cy={py} fill="#f2a01e" opacity={0.55} />
        <path transform={`translate(${px} ${py})`} d={`M0 ${-R * 0.74}Q${R * w * 1.1} ${-R * 0.5} ${R * w * 0.5} ${-R * 0.26}Q${R * w * 1.25} 0 ${R * w * 0.5} ${R * 0.26}Q${R * w * 1.1} ${R * 0.5} 0 ${R * 0.74}Q${-R * w * 1.1} ${R * 0.5} ${-R * w * 0.5} ${R * 0.26}Q${-R * w * 1.25} 0 ${-R * w * 0.5} ${-R * 0.26}Q${-R * w * 1.1} ${-R * 0.5} 0 ${-R * 0.74}Z`} fill="#17130c" />
        {(j === 'bosan' || j === 'licik') && <path d={`M${-R * 1.2} ${-R * 1.3}H${R * 1.2}V${j === 'licik' ? -R * 0.42 : -R * 0.05}L${-R * 1.2} ${j === 'licik' ? R * 0.02 : -R * 0.05}Z`} fill={TK.g} stroke={TK.o} strokeWidth={r * 0.14} />}</g>
      <circle cx={px - R * 0.34} cy={py - R * 0.38} r={R * 0.2} fill="#fff" /><circle r={R} fill="none" stroke={TK.o} strokeWidth={r * 0.13} /></>}</g>;
};
/** tapak: lima jari dengan bantalan lengket. arah = derajat jari tengah */
const Tapak: React.FC<{ c: P2; arah: number; s?: number; gelap?: boolean }> = ({ c, arah, s = 1, gelap }) => <g transform={`translate(${c[0]} ${c[1]}) rotate(${arah}) scale(${s})`}>
  {[-64, -33, 0, 33, 64].map((a) => { const x = C(a * rad) * 40, y = S(a * rad) * 40; return <g key={a}><path d={`M0 0L${x} ${y}`} stroke={TK.o} strokeWidth={22} strokeLinecap="round" /><circle cx={x} cy={y} r={15.5} fill={TK.o} /></g>; })}
  <circle r={17} fill={gelap ? TK.d : TK.g} />{[-64, -33, 0, 33, 64].map((a) => { const x = C(a * rad) * 40, y = S(a * rad) * 40; return <g key={a}><path d={`M0 0L${x} ${y}`} stroke={gelap ? TK.d : TK.g} strokeWidth={13} strokeLinecap="round" /><circle cx={x} cy={y} r={11} fill={gelap ? '#7f98a2' : '#c8d8d4'} /></g>; })}</g>;
const Tungkai: React.FC<{ a: P2; b: P2; c: P2; arah: number; gelap?: boolean }> = ({ a, b, c, arah, gelap }) => { const d = `M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`; return <g fill="none" strokeLinecap="round"><Tapak c={c} arah={arah} gelap={gelap} /><path d={d} stroke={TK.o} strokeWidth={47} /><path d={d} stroke={gelap ? TK.d : TK.g} strokeWidth={35} />{!gelap && <path d={d} stroke={TK.b} strokeWidth={11} strokeDasharray="1 34" />}</g>; };

/** telapak rata di lantai, dilihat dari samping agak atas: jari mekar ke depan (h = -1 ke kiri, 1 ke kanan), digambar di sumbu layar */
const TapakRata: React.FC<{ h: number; gelap?: boolean; garis?: boolean; angkat?: number }> = ({ h, gelap, garis, angkat = 0 }) => { const J = [-78, -42, -4, 36, 74].map((a) => [h * (C(a * rad) * 74 + 4), S(a * rad) * (19 + angkat * 16)]); return <g strokeLinecap="round" transform={`rotate(${-h * -angkat * 38})`}>
  {garis ? <>{angkat < 0.05 && <ellipse cx={h * 26} cy={15} rx={82} ry={17} fill="#2a1408" opacity={0.28} />}{J.map(([x, y], i) => <g key={i}><path d={`M0 0L${x} ${y}`} stroke={TK.o} strokeWidth={26} /><ellipse cx={x} cy={y} rx={20} ry={13.5} fill={TK.o} /></g>)}</>
    : J.map(([x, y], i) => <g key={i}><path d={`M0 0L${x} ${y}`} stroke={gelap ? TK.d : TK.g} strokeWidth={16} /><ellipse cx={x} cy={y} rx={15} ry={8.5} fill={gelap ? '#7f98a2' : '#c8d8d4'} /></g>)}</g>; };

/** garis tulang punggung mulai dari leher; arah(u) dalam derajat */
const tulang = (a: P2, L: number, arah: (u: number) => number, n = 44): P2[] => { const p: P2[] = [a]; for (let i = 0; i < n; i++) { const g = arah((i + 0.5) / n) * rad, q = p[i]; p.push([q[0] + (C(g) * L) / n, q[1] + (S(g) * L) / n]); } return p; };
const lebar = (u: number) => { const T: P2[] = [[0, 56], [0.08, 58], [0.22, 76], [0.36, 70], [0.48, 44], [0.55, 33], [0.8, 19], [1, 5]]; for (let i = 1; i < T.length; i++) if (u <= T[i][0]) { const [a, p] = T[i - 1], [b, q] = T[i], v = (u - a) / (b - a), w = v * v * (3 - 2 * v); return p + (q - p) * (i < 5 ? w : v); } return 5; };
const Tubuh: React.FC<{ t: P2[]; k: string; atas?: boolean; sisi: 1 | -1 }> = ({ t, k, atas, sisi }) => {
  const id = useId().replace(/:/g, ''), n = t.length - 1, N = t.map((_, i): P2 => { const a = t[Math.max(0, i - 1)], b = t[Math.min(n, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; });
  const P = (i: number, v: number) => `${(t[i][0] + N[i][0] * lebar(i / n) * v).toFixed(1)} ${(t[i][1] + N[i][1] * lebar(i / n) * v).toFixed(1)}`, tepi = (v: number) => t.map((_, i) => P(i, v));
  const d = `M${tepi(1).join('L')}L${tepi(-1).reverse().join('L')}Z`;
  return <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={TK.g} stroke={TK.o} strokeWidth={12} strokeLinejoin="round" /><g clipPath={`url(#${id})`}>
    {atas ? <path d={`M${tepi(0.45).join('L')}L${tepi(-0.1).reverse().join('L')}Z`} fill={TK.s} opacity={0.6} /> : <><path d={`M${tepi(sisi * 1.2).join('L')}L${tepi(sisi * 0.42).reverse().join('L')}Z`} fill={TK.p} /><path d={`M${tepi(-sisi * 0.72).join('L')}L${tepi(-sisi * 0.3).reverse().join('L')}Z`} fill={TK.s} opacity={0.6} /></>}
    {range(6).map((i) => { const j = Math.round(n * (0.56 + i * 0.075)); return j < n ? <path key={i} d={`M${P(j, 1.3)}L${P(j, -1.3)}`} stroke={i % 2 ? '#f0a35a' : TK.d} strokeWidth={15 - i} opacity={0.85} /> : null; })}
    {range(30).map((i) => { const u = 0.02 + (i / 30) * 0.52, j = Math.round(n * u), v = atas ? rnd(`${k}v${i}`, -0.8, 0.8) : -sisi * rnd(`${k}v${i}`, -0.3, 0.85), [x, y] = P(j, v).split(' ').map(Number); return <circle key={i} cx={x} cy={y} r={rnd(`${k}r${i}`, 5, 10)} fill={i % 4 ? TK.b : '#ffd9a8'} />; })}</g>
    <path d={d} fill="none" stroke={TK.o} strokeWidth={6} strokeLinejoin="round" /></g>;
};

export type PTokek = { k: string; x: number; y: number; s: number; r?: number; flip?: boolean; mulut?: number; mata?: MataT; lihat?: P2; jatuh?: number; ayun?: number; lentur?: number; kaki?: Kaki; fase?: number; tarik?: number; gigi?: boolean; bagian?: 'belakang' | 'depan'; pipi?: number; lantai?: number; dalam?: number; angkat?: number };
/** Tampak samping. x,y = ujung moncong. Kepala memanjang ke arah r (0 = ke kanan), badan lalu melengkung ke arah jatuh (derajat layar, 90 = ke bawah).
 *  bagian: belakang = badan + rongga mulut, depan = dua rahang, supaya jari bisa diselipkan di tengah. tarik > 1 = molor. */
export const Tokek: React.FC<PTokek> = ({ k, x, y, s, r = 0, flip, mulut = 0, mata = 'biasa', lihat = [0, 0], jatuh = r, ayun = 0, lentur = 0.3, kaki = 'gantung', fase = 0, tarik = 1, gigi = true, bagian, pipi = 0, lantai = y + 190 * s, dalam = 30, angkat = 0 }) => {
  const f = flip ? -1 : 1, tuju = (((((jatuh - r + 180) % 360) + 360) % 360) - 180) * f, a = mulut * 34; // derajat bukaan
  const punggung = (ay: number) => tulang([205, 6], 640 * tarik, (u) => { const v = Math.min(1, u / lentur), w = v * v * (3 - 2 * v); return tuju * w + S(fase - u * 5) * ay * (0.3 + u); }), t = punggung(ayun), diam = kaki === 'berdiri' ? punggung(0) : t;
  const n = t.length - 1, di = (u: number, sb: number, v: number): P2 => { const i = Math.round(n * u), p = t[i], q = t[Math.min(n, i + 1)], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ux = (q[0] - p[0]) / d, uy = (q[1] - p[1]) / d; return [p[0] + ux * sb - uy * v, p[1] + uy * sb + ux * v]; };
  const arah = (u: number) => { const i = Math.round(n * u); return Math.atan2(t[i + 1][1] - t[i][1], t[i + 1][0] - t[i][0]) / rad; };
  // berdiri: telapak dikunci di garis lantai (y layar), cuma badan yang gerak
  const layar = ([a, b]: P2): P2 => [a * C(r * rad) - b * f * S(r * rad), a * S(r * rad) + b * f * C(r * rad)], lokal = ([a, b]: P2): P2 => [a * C(r * rad) + b * S(r * rad), (-a * S(r * rad) + b * C(r * rad)) * f];
  const berdiri = (u: number, j: number, gelap: boolean) => { const h = C(jatuh * rad) > 0 ? 1 : -1, q = layar(di(u, 0, 24)), z = layar(diam[Math.round(n * u)]), F: P2 = [z[0] + h * ((j ? 4 : -22) + (gelap ? 96 : 0)), (lantai - y - (gelap ? dalam : 0)) / s - 16];
    const K: P2 = [(q[0] + F[0]) / 2 + h * (j ? 62 : -46), q[1] + (F[1] - q[1]) * 0.55], A = lokal(q), B = lokal(K), D = lokal([F[0], F[1] - 8]), E = lokal(F), d = `M${A[0]} ${A[1]}Q${B[0]} ${B[1]} ${D[0]} ${D[1]}`;
    const tapak = (garis: boolean) => <g transform={`translate(${E[0]} ${E[1]}) scale(1 ${f}) rotate(${-r})`}><TapakRata h={-h} gelap={gelap} garis={garis} angkat={angkat} /></g>;
    return <g key={`${j}${gelap}`} fill="none" strokeLinecap="round">{tapak(true)}<path d={d} stroke={TK.o} strokeWidth={47} /><path d={d} stroke={gelap ? TK.d : TK.g} strokeWidth={35} />{tapak(false)}{!gelap && <path d={d} stroke={TK.b} strokeWidth={11} strokeDasharray="1 34" />}</g>; };
  const tungkai = (u: number, j: number, gelap: boolean) => { if (kaki === 'berdiri') return berdiri(u, j, gelap); const g = S(fase * (kaki === 'panik' ? 2.4 : 1) + j * 2 + (gelap ? 1.5 : 0)) * (kaki === 'panik' ? 42 : 12), ge = gelap ? 34 : 0;
    return <Tungkai key={`${j}${gelap}`} a={di(u, 0, 24)} b={di(u, (j ? 56 : 14) + ge * 0.4, 110 + g * 0.3)} c={di(u, (j ? 6 : -58) + ge * 0.6, 148 + g)} arah={arah(u) + 125 + g * 0.6} gelap={gelap} />; };
  const id = useId().replace(/:/g, '');
  const ATAS = 'M2-6C2-42 40-66 76-74C92-108 146-112 166-80C196-76 222-58 236-34V26L160 14Q80 4 2-6Z', BAWAH = 'M8 0Q80 8 160 14L236 20V58C196 74 140 62 84 48C40 40 12 28 8 0Z';
  const geligi = (z: 1 | -1) => range(13).map((i) => { const X = 18 + i * 10.500, Y = z > 0 ? -5 + i * 1.300 : 1 + i * 0.9; return <path key={i} d={`M${X - 5} ${Y}L${X} ${Y + z * 15}L${X + 5} ${Y}Z`} fill="#fffdf0" stroke={TK.o} strokeWidth={1.600} />; });
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * f})`}>
    {bagian !== 'depan' && <>{tungkai(0.42, 1, true)}{tungkai(0.1, 0, true)}<Tubuh t={t} k={k} sisi={1} />{tungkai(0.42, 1, false)}{tungkai(0.1, 0, false)}
      <g transform={`translate(160 14) rotate(${-a * 0.45}) translate(-160 -14)`}><path d={BAWAH} fill={TK.p} stroke={TK.o} strokeWidth={9} strokeLinejoin="round" /></g>
      {mulut > 0.05 && <path d={`M${160 - C(a * 0.55 * rad) * 150} ${10 - S(a * 0.55 * rad) * 150}L176 14L${160 - C(a * 0.45 * rad) * 150} ${18 + S(a * 0.45 * rad) * 150}Q${76 - mulut * 10} 14 ${160 - C(a * 0.55 * rad) * 150} ${10 - S(a * 0.55 * rad) * 150}Z`} fill="#8a2438" />}</>}
    {bagian !== 'belakang' && <>
      <g transform={`translate(160 14) rotate(${-a * 0.45}) translate(-160 -14)`}>{gigi && mulut > 0.15 && geligi(-1)}<path d={BAWAH} fill={TK.p} stroke={TK.o} strokeWidth={7} strokeLinejoin="round" /><path d="M30 26Q90 48 190 56" stroke="#b9c8b8" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      <g transform={`translate(160 14) rotate(${a * 0.55}) translate(-160 -14)`}>{gigi && mulut > 0.15 && geligi(1)}<clipPath id={id}><path d={ATAS} /></clipPath><path d={ATAS} fill={TK.g} /><g clipPath={`url(#${id})`}><path d="M10-34Q70-72 150-60T240-30V-120H10Z" fill={TK.s} opacity={0.55} /><path d="M0-4Q80 6 160 16L240 30V8L150-6Q70-14 4-20Z" fill={TK.p} opacity={0.55} />{range(17).map((i) => <circle key={i} cx={30 + ((i * 53) % 200)} cy={-10 - ((i * 29) % 56)} r={4 + (i % 3) * 2} fill={i % 4 ? TK.b : '#ffd9a8'} />)}</g><path d={ATAS} fill="none" stroke={TK.o} strokeWidth={7} strokeLinejoin="round" /><circle cx={16} cy={-26} r={5} fill={TK.o} /><Mata x={118} y={-60} r={30} j={mata} lihat={[lihat[0], lihat[1]]} g={(-r - a * 0.55 * f) * (Math.abs(((r % 360) + 360) % 360 - 90) < 60 ? 0 : 1) * f} /></g>
      {pipi > 0 && <g opacity={Math.min(1, pipi * 1.5)}><ellipse cx={188} cy={8} rx={34 + pipi * 10} ry={30 + pipi * 10} fill={TK.s} opacity={0.6} /><path d={`M${212 + pipi * 8} -24Q${232 + pipi * 10} 8 ${212 + pipi * 8} 40`} stroke={TK.o} strokeWidth={7} fill="none" strokeLinecap="round" /></g>}</>}
  </g>;
};
/** Tampak atas (nempel di dinding atau lantai). x,y = ujung moncong, badan memanjang ke arah r */
export const TokekAtas: React.FC<{ k: string; x: number; y: number; s: number; r?: number; fase?: number; ayun?: number; mata?: MataT; panik?: boolean; tarik?: number }> = ({ k, x, y, s, r = 0, fase = 0, ayun = 14, mata = 'biasa', panik, tarik = 1 }) => {
  const t = tulang([190, 0], 650 * tarik, (u) => S(fase - u * 5.500) * ayun * (0.35 + u * 1.3)), n = t.length - 1, id = useId().replace(/:/g, '');
  const kp = 'M0 0C0-34 40-52 84-70C128-88 178-82 196-58L214-50V50L196 58C178 82 128 88 84 70C40 52 0 34 0 0Z';
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {([[0.07, -1], [0.07, 1], [0.42, -1], [0.42, 1]] as const).map(([u, z], j) => { const p = t[Math.round(n * u)], q = S(fase * (panik ? 2.6 : 1) + j * 2.2) * (panik ? 46 : 20), m = u > 0.2; return <Tungkai key={j} a={[p[0], p[1] + z * 30]} b={[p[0] + (m ? 70 : -10), p[1] + z * 128]} c={[p[0] + (m ? 20 : -76) + q, p[1] + z * 172]} arah={z * (m ? 118 : 128)} />; })}
    <Tubuh t={t} k={k} atas sisi={1} /><clipPath id={id}><path d={kp} /></clipPath><path d={kp} fill={TK.g} /><g clipPath={`url(#${id})`}><path d="M10-6Q90-44 214-30V-6Q90-16 10-6Z" fill={TK.s} opacity={0.6} />{range(18).map((i) => <circle key={i} cx={26 + ((i * 47) % 180)} cy={-56 + ((i * 31) % 112)} r={4 + (i % 3) * 2} fill={i % 4 ? TK.b : '#ffd9a8'} />)}</g><path d={kp} fill="none" stroke={TK.o} strokeWidth={7} /><circle cx={16} cy={-12} r={4} fill={TK.o} /><circle cx={16} cy={12} r={4} fill={TK.o} />
    {[-1, 1].map((z) => <Mata key={z} x={106} y={z * 64} r={24} j={mata} g={-r} />)}</g>;
};
/** Tampak depan, muka doang + pundak. x,y = tengah muka */
export const TokekMuka: React.FC<{ k: string; x: number; y: number; s: number; r?: number; mata?: MataT; mulut?: 'senyum' | 'datar' | 'teriak' | 'gigit' | 'cemas'; lihat?: P2; badan?: boolean; pipi?: number; isi?: React.ReactNode }> = ({ k, x, y, s, r = 0, mata = 'biasa', mulut = 'senyum', lihat = [0, 0], badan = true, pipi = 0, isi }) => {
  const t = useT(), id = useId().replace(/:/g, ''), q = 300 + pipi * 46, kp = `M0-196C70-196 116-186 150-206C196-236 262-190 262-124C296-70 ${q + 20} 0 ${q} 62C${q - 30} 156 130 196 0 196S${-q + 30} 156 ${-q} 62C${-q - 20} 0-296-70-262-124C-262-190-196-236-150-206C-116-186-70-196 0-196Z`;
  const gg = (n: number, z: 1 | -1, y0: (u: number) => number, w: number) => range(n).map((i) => { const u = (i / (n - 1)) * 2 - 1, X = u * w, Y = y0(u); return <path key={i} d={`M${X - w / n} ${Y}L${X} ${Y + z * 24}L${X + w / n} ${Y}Z`} fill="#fffdf0" stroke={TK.o} strokeWidth={2.500} />; });
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {badan && <><path d="M-190 120C-300 260-330 460-320 1500H320C330 460 300 260 190 120Z" fill={TK.g} stroke={TK.o} strokeWidth={12} /><path d="M-120 150C-170 300-170 500-160 1500H160C170 500 170 300 120 150Z" fill={TK.p} />{range(48).map((i) => { const z = i % 2 ? 1 : -1; return <circle key={i} cx={z * (195 + ((i * 37) % 90))} cy={250 + i * 24} r={9 + (i % 3) * 4} fill={i % 5 ? TK.b : '#ffd9a8'} />; })}</>}
    <clipPath id={id}><path d={kp} /></clipPath><path d={kp} fill={TK.g} /><g clipPath={`url(#${id})`}><path d={`M-400 44Q0 ${92} 400 44V300H-400Z`} fill={TK.p} /><path d="M-160-170Q0-210 160-170Q120-110 0-120T-160-170Z" fill={TK.s} opacity={0.7} />{range(26).map((i) => <circle key={i} cx={-250 + ((i * 83) % 500)} cy={-150 + ((i * 47) % 170)} r={6 + (i % 3) * 4} fill={i % 4 ? TK.b : '#ffd9a8'} />)}</g><path d={kp} fill="none" stroke={TK.o} strokeWidth={12} />
    <ellipse cx={-34} cy={-10} rx={9} ry={12} fill={TK.o} /><ellipse cx={34} cy={-10} rx={9} ry={12} fill={TK.o} />
    {mulut === 'senyum' && <path d={`M${-q + 40} 40Q-160 104 0 100T${q - 40} 40`} stroke={TK.o} strokeWidth={13} fill="none" strokeLinecap="round" />}{mulut === 'datar' && <path d={`M${-q + 60} 84Q0 66 ${q - 60} 84`} stroke={TK.o} strokeWidth={13} fill="none" strokeLinecap="round" />}
    {mulut === 'cemas' && <path d={`M${-q + 70} 104${range(8).map((i) => `q${(q - 70) / 8} ${i % 2 ? 26 : -26} ${(q - 70) / 4} 0`).join('')}`} stroke={TK.o} strokeWidth={13} fill="none" strokeLinecap="round" />}
    {mulut === 'teriak' && <><path d={`M${-q + 60} 50Q0 86 ${q - 60} 50Q${q - 80} ${180 + S(t * 30) * 6} 0 ${184 + S(t * 30) * 6}T${-q + 60} 50Z`} fill="#7a1c30" stroke={TK.o} strokeWidth={11} /><path d="M-110 168Q0 110 110 168Q0 190-110 168Z" fill="#e8909a" />{gg(19, 1, (u) => 68 - u * u * 16, q - 90)}</>}
    {mulut === 'gigit' && <><path d={`M${-q + 60} 50Q0 80 ${q - 60} 50Q${q - 90} 156 0 160T${-q + 60} 50Z`} fill="#7a1c30" stroke={TK.o} strokeWidth={11} />{isi}{gg(21, 1, (u) => 66 - u * u * 14, q - 80)}{gg(17, -1, (u) => 152 - u * u * 26, q - 130)}</>}
    {pipi > 0 && [-1, 1].map((z) => <path key={z} d={`M${z * (q - 30)} -20Q${z * (q + 14)} 40 ${z * (q - 40)} 110`} stroke={TK.s} strokeWidth={15} fill="none" strokeLinecap="round" />)}
    {[-1, 1].map((z) => <Mata key={z} x={z * 196} y={-134} r={66} j={mata} lihat={lihat} />)}</g>;
};
/** Tangan besar buat close-up. x,y = ujung telunjuk, r = arah telunjuk (0 = ke atas, 90 = ke kanan) */
export const TanganDekat: React.FC<{ x: number; y: number; s: number; r: number; jenis?: Tangan; cermin?: boolean; l?: Look; baju?: [string, string, string, string]; L?: number; luka?: boolean; plester?: boolean }> = ({ x, y, s, r, jenis = 'tunjuk', cermin, l = KULIT, baju = ['#e87f2c', '#f59b4c', '#c96420', '#7a3510'], L = 150, luka, plester }) => { const z = cermin ? -1 : 1, X = -10 * z;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(${-X} 66)`}><Badan t={range(12).map((i): P2 => [0, 420 - (i * 420) / 11])} r={(u) => 27 - u * 14.500} c={l.skin} d={l.skinD} o={l.tepi} sisi={z} /><Tgn jenis={jenis} l={l} cermin={cermin} /><path d={`M-34 ${L}Q0 ${L - 9} 34 ${L}L46 480H-46Z`} fill={baju[0]} stroke={baju[3]} strokeWidth={1.500} /><path d={`M${z * 6} ${L - 3}Q${z * 24} ${L - 2} ${z * 34} ${L}L${z * 46} 480H${z * 10}Z`} fill={baju[2]} opacity={0.6} /><path d={`M-34 ${L}Q0 ${L - 9} 34 ${L}V${L + 9}Q0 ${L} -34 ${L + 9}Z`} fill={baju[2]} />
    {luka && [[-1, -52], [1.2, -45], [-0.8, -38]].map(([a, b], i) => <path key={i} d={`M${X + a - 2.500} ${b - 1.500}L${X + a + 2.800} ${b + 1.500}`} stroke="#d2483c" strokeWidth={1.500} strokeLinecap="round" />)}
    {plester && <g transform={`translate(${X} -48) rotate(8)`}><rect x={-6} y={-5} width={12} height={10} rx={1.500} fill="#e9c08c" stroke="#a8784a" strokeWidth={0.7} /><rect x={-2.500} y={-3.200} width={5} height={6.400} fill="#fff3dc" /></g>}</g>; };
