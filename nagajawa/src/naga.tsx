/** Ular naga jawa (Xenodermus javanicus): badan abu gelap, tiga baris sisik lancip di punggung, perut pucat. Plus katak dan naga dongeng. */
import React, { useId } from 'react';
import { range, rnd } from './kit';
import { S, useT } from './alat';

export type XY = [number, number];
type W = { a: string; t: string; g: string; o: string; d: string; dg: string; p: string; pg: string };
export const NG: W = { a: '#5d5761', t: '#7f7884', g: '#3f3a44', o: '#1f1b22', d: '#b7aeb2', dg: '#6d646c', p: '#e0d6c8', pg: '#b5a898' };
export const HIJAUNAGA: W = { a: '#3f8a5c', t: '#6bb87c', g: '#245c42', o: '#12301f', d: '#f0c04a', dg: '#b07a1e', p: '#f3e2ae', pg: '#d0b068' };
export const HITAM: W = { a: '#241a1c', t: '#241a1c', g: '#241a1c', o: '#241a1c', d: '#241a1c', dg: '#241a1c', p: '#241a1c', pg: '#241a1c' };
/** titik kendali (kepala dulu, ekor terakhir) jadi n titik berjarak sama */
export const alur = (P: XY[], n = 72): XY[] => {
  const q: XY[] = [], g = (i: number) => P[Math.max(0, Math.min(P.length - 1, i))];
  for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < 14; j++) { const u = j / 14, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; q.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)) as XY); }
  q.push(P[P.length - 1]);
  const L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  let j = 0; return range(n).map((i) => { const s = (L[L.length - 1] * i) / (n - 1); while (j < L.length - 2 && L[j + 1] < s) j++; const u = (s - L[j]) / (L[j + 1] - L[j] || 1); return [q[j][0] + (q[j + 1][0] - q[j][0]) * u, q[j][1] + (q[j + 1][1] - q[j][1]) * u] as XY; });
};
/** ular melata: gelombang jalan dari kepala ke ekor. x y = kepala, L = panjang ke belakang */
export const melata = (x: number, y: number, L: number, A: number, f: number, k = 9, n = 12, arah = 1): XY[] => range(n).map((i) => { const u = i / (n - 1); return [x - arah * L * u, y + A * Math.min(1, 0.25 + u * 2) * S(u * k - f)] as XY; });
const tebal = (u: number) => { const v = Math.min(1, u / 0.24); return (0.6 + 0.4 * v * v * (3 - 2 * v)) * (u > 0.5 ? 1 - 0.95 * Math.pow((u - 0.5) / 0.5, 1.25) : 1); };

const Mata: React.FC<{ x: number; y: number; r: number; kedip: number; lihat: XY; galak?: number }> = ({ x, y, r, kedip, lihat, galak = 0 }) => {
  const id = 'm' + useId().replace(/:/g, '');
  return <g transform={`translate(${x} ${y})`}><clipPath id={id}><circle r={r} /></clipPath><circle r={r * 1.16} fill="#1b161c" /><g clipPath={`url(#${id})`}><circle r={r} fill="#d79a34" /><circle cx={lihat[0] * r * 0.2} cy={lihat[1] * r * 0.2} r={r * 0.72} fill="#1a1012" /><circle cx={r * 0.28 + lihat[0] * r * 0.15} cy={-r * 0.34} r={r * 0.26} fill="#fff" /><circle cx={-r * 0.24} cy={r * 0.3} r={r * 0.11} fill="#fff" opacity={0.8} />
    <rect x={-r * 1.3} y={-r * 1.3 - r * 2.6 * (1 - Math.max(kedip, galak * 0.3))} width={r * 2.6} height={r * 2.6} fill="#4b4550" transform={`rotate(${galak * 20})`} /></g>{kedip > 0.85 && <path d={`M${-r} ${r * 0.1}Q0 ${r * 0.8} ${r} ${r * 0.1}`} stroke="#1b161c" strokeWidth={r * 0.26} fill="none" strokeLinecap="round" />}</g>;
};
/** kepala tampak samping, leher di 0,0, moncong ke kanan sepanjang 92 */
const KepalaSamping: React.FC<{ w: W; mulut: number; lidah: number; kedip: number; lihat: XY; galak: number; dongeng?: boolean; siluet?: boolean }> = ({ w, mulut, lidah, kedip, lihat, galak, dongeng, siluet }) => { const id = 'lh' + useId().replace(/:/g, ''); return (
  <g mask={`url(#${id})`}><linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1={-30} y1={0} x2={2} y2={0}><stop offset="0" stopColor="#000" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id={id} maskUnits="userSpaceOnUse" x={-200} y={-200} width={500} height={420}>{dongeng || siluet ? <rect x={-200} y={-200} width={500} height={420} fill="#fff" /> : <path d="M-32-10L-6-27L8-48V-200H300V220H8V44L-6 24L-32 12Z" fill={`url(#${id}g)`} />}</mask>
    {dongeng && <g fill={w.d} stroke={w.o} strokeWidth={2.500}><path d="M18-30C0-62-34-74-60-72C-40-60-26-44-14-22Z" /><path d="M40-34C30-60 12-80-10-88C2-68 10-50 14-30Z" /><path d="M-26 14C-50 20-62 36-66 56C-46 48-34 44-20 40C-26 54-26 66-20 76C-6 60 6 50 14 30Z" fill={siluet ? w.a : '#e0713c'} /></g>}
    {lidah > 0 && <g transform={`translate(${84 - (1 - lidah) * 40} ${8 + mulut * 8}) rotate(${mulut * 10})`}><path d="M-10 0H26M26 0Q38-2 46-10M26 0Q38 3 47 8" stroke={siluet ? w.a : '#b3364a'} strokeWidth={4} fill="none" strokeLinecap="round" /></g>}
    {mulut > 0.03 && <path d={`M4 12L82 8L${4 + 78 * Math.cos(mulut * 0.7)} ${12 + 78 * S(mulut * 0.7)}Z`} fill={siluet ? 'none' : '#c9606a'} />}
    <g transform={`rotate(${mulut * 40} 0 12)`}><path d="M-30 14C-10 10 20 11 84 7C84 16 66 23 42 26C16 29-8 24-30 13Z" fill={w.p} /><path d="M-10 11C10 10 40 10 84 7C84 16 66 23 42 26C16 29-8 24-30 13" fill="none" stroke={w.o} strokeWidth={2.500} strokeLinejoin="round" /><path d="M-20 24C10 28 46 24 78 14" stroke={w.pg} strokeWidth={4} fill="none" opacity={0.8} />{(dongeng || mulut > 0.4) && range(6).map((i) => <path key={i} d={`M${34 + i * 8} 10l3-${dongeng ? 13 : 6}l3 ${dongeng ? 13 : 6}Z`} fill={siluet ? w.a : '#fff8e8'} />)}</g>
    <path d="M-30-12C-14-25 10-37 34-35C58-32 82-18 91-5C94 2 91 8 84 9C56 12 30 13 6 14C-8 16-20 21-30 23Z" fill={w.a} /><path d="M-30-12C-14-25 10-37 34-35C58-32 82-18 91-5C94 2 91 8 84 9C56 12 30 13 6 14C-8 16-20 21-30 23" fill="none" stroke={w.o} strokeWidth={2.500} strokeLinejoin="round" />
    <path d="M-28-16C-12-27 10-34 34-31C54-28 74-18 85-7C60-16 30-20 4-14C-10-11-20-8-28-4Z" fill={w.t} opacity={0.85} /><path d="M-28 6C0 0 40 6 90 1C93 6 90 8 84 9C56 12 30 13 6 14C-8 16-20 21-30 23Z" fill={w.p} opacity={siluet ? 0 : 0.75} />
    {!siluet && range(34).map((i) => { const x = rnd(`kx${i}`, -24, 78), y = rnd(`ky${i}`, -27, 6); return y > -34 + Math.max(0, x - 40) * 0.6 && Math.hypot(x - 52, y + 13) > 15 ? <ellipse key={i} cx={x} cy={y} rx={3.4} ry={2.6} fill={i % 2 ? w.d : w.g} opacity={0.55} /> : null; })}
    {mulut > 0.4 && !siluet && range(6).map((i) => <path key={i} d={`M${30 + i * 9} 11l2.500 6l2.500-6Z`} fill="#fff8e8" />)}
    <ellipse cx={82} cy={-7} rx={3.4} ry={2.4} fill={w.o} />{!siluet && <><Mata x={52} y={-13} r={11} kedip={kedip} lihat={lihat} galak={galak} />{galak > 0 && <path d="M34-27Q50-31 70-15" stroke={w.o} strokeWidth={6} fill="none" strokeLinecap="round" />}</>}{siluet && <circle cx={52} cy={-13} r={7} fill="#ffd34a" />}
    {mulut <= 0.03 && !siluet && <path d="M10 13C36 12 62 11 85 7" stroke={w.o} strokeWidth={2.600} fill="none" strokeLinecap="round" />}
  </g>
); };
const KepalaAtas: React.FC<{ w: W; kedip: number; lidah: number }> = ({ w, kedip, lidah }) => (
  <g>{lidah > 0 && <path d={`M80 0H${92 + lidah * 22}M${92 + lidah * 22} 0l16-9M${92 + lidah * 22} 0l16 9`} stroke="#b3364a" strokeWidth={4} fill="none" strokeLinecap="round" />}
    <path d="M-30-20C-14-28 2-37 22-36C50-34 80-22 90-9Q94 0 90 9C80 22 50 34 22 36C2 37-14 28-30 20Z" fill={w.a} stroke={w.o} strokeWidth={2.500} /><path d="M-26-10C0-24 40-24 80-7Q84 0 80 4C40 0 0-4-26 4Z" fill={w.t} opacity={0.8} />
    {range(40).map((i) => { const x = rnd(`tx${i}`, -22, 80), y = rnd(`ty${i}`, -1, 1) * (30 - Math.abs(x - 20) * 0.3); return <ellipse key={i} cx={x} cy={y} rx={3.6} ry={2.8} fill={i % 2 ? w.d : w.g} opacity={0.5} />; })}
    {[-1, 1].map((z) => <g key={z}><circle cx={52} cy={z * 25} r={9.500} fill={w.o} />{kedip < 0.8 ? <><circle cx={53} cy={z * 26} r={7} fill="#d79a34" /><circle cx={54} cy={z * 26} r={4.800} fill="#1a1012" /><circle cx={56} cy={z * 26 - 2} r={1.900} fill="#fff" /></> : <path d={`M44 ${z * 25}h16`} stroke={w.t} strokeWidth={3} />}<circle cx={84} cy={z * 5} r={2.200} fill={w.o} /></g>)}</g>
);
type Np = { k: string; P: XY[]; R: number; w?: W; pandang?: 'samping' | 'atas'; sisi?: 1 | -1; mulut?: number; lidah?: number; kedip?: number; lihat?: XY; galak?: number; bayang?: number; kepala?: boolean; dongeng?: boolean; siluet?: boolean; besar?: number; putar?: number; ikat?: boolean };
/** Ular utuh mengikuti titik P (kepala dulu). pandang samping: punggung di atas, perut kelihatan. atas: tiga baris sisik di tengah.
 *  bayang = jarak bayangan ke bawah, 0 = tanpa. besar = ukuran kepala. putar = tambahan arah kepala */
export const Naga: React.FC<Np> = ({ k, P, R, w = NG, pandang = 'samping', sisi, mulut = 0, lidah = 0, kedip = 0, lihat = [0, 0], galak = 0, bayang = 0.7, kepala = true, dongeng, siluet, besar = 1, putar = 0, ikat }) => {
  const Q = alur(P, 73), n = Q.length, z = sisi ?? (Q[0][0] >= Q[n - 1][0] ? 1 : -1), atas = pandang === 'atas';
  const T = Q.map((_, i): XY => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n - 1, i + 1)], l = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return [(a[0] - b[0]) / l, (a[1] - b[1]) / l]; });
  const r = (i: number) => R * tebal(i / (n - 1)), at = (i: number, o: number, m = 0): XY => [Q[i][0] + T[i][1] * z * o * r(i) + T[i][0] * m, Q[i][1] - T[i][0] * z * o * r(i) + T[i][1] * m];
  const pita = (a: number, b: number, o1: number, o2: number) => { const s: XY[] = [], q: XY[] = []; for (let i = a; i <= b; i++) { s.push(at(i, o1)); q.unshift(at(i, o2)); } return `M${[...s, ...q].join('L')}Z`; };
  const sisi2 = (a: number, b: number, o: number) => `M${range(b - a + 1).map((i) => at(a + i, o)).join('L')}`;
  const len = Q.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - Q[i - 1][0], q[1] - Q[i - 1][1]) : 0), 0), ds = len / (n - 1), lang = Math.max(1, Math.round((R * 0.62) / ds));
  const baris: [number, number, number][] = atas ? [[-0.46, 0.26, 0], [0.46, 0.26, 0], [0, 0.34, 0]] : [[0.12, 0.24, 0.1], [0.5, 0.3, 0.28], [0.86, 0.34, dongeng ? 0.95 : 0.34]];
  const sudut = (Math.atan2(T[1][1], T[1][0]) * 180) / Math.PI + putar, ks = (R / 30) * 0.98 * besar, C = 6;
  return (
    <g>
      {bayang > 0 && <path d={`M${Q.slice(0, -10).map(([x, y]) => `${x} ${y + R * bayang}`).join('L')}`} stroke="#14100c" strokeOpacity={0.28} strokeWidth={R * 1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {range(C * 2).map((c) => { const q = C * 2 - 1 - c, a = Math.round((q * (n - 1)) / (C * 2)), b = Math.min(n - 1, Math.round(((q + 1) * (n - 1)) / (C * 2)) + 1);
        return <g key={c} strokeLinejoin="round">
          <path d={sisi2(a, b, 1)} stroke={w.o} strokeWidth={R * 0.17} fill="none" /><path d={sisi2(a, b, -1)} stroke={w.o} strokeWidth={R * 0.17} fill="none" />
          <path d={pita(a, b, 1, -1)} fill={w.a} />
          {!siluet && (atas ? <><path d={pita(a, b, -0.62, -1)} fill={w.g} opacity={0.75} /><path d={pita(a, b, 0.95, 0.62)} fill={w.t} opacity={0.7} /></> : <><path d={pita(a, b, -0.36, -1)} fill={w.p} /><path d={pita(a, b, -0.74, -1)} fill={w.pg} opacity={0.8} /><path d={pita(a, b, 0.95, 0.3)} fill={w.t} opacity={0.5} /></>)}
          {!siluet && range(b - a).map((j) => { const i = a + j; return <g key={i}>{(atas ? [-0.78, -0.24, 0.24, 0.78] : [-0.24, -0.06]).map((o, m) => { const p = at(i, o + (i % 2 ? 0.05 : -0.05)); return <ellipse key={m} cx={p[0]} cy={p[1]} rx={r(i) * 0.12} ry={r(i) * 0.08} fill={(i + m) % 2 ? w.d : w.g} opacity={0.5} />; })}{!atas && i % 2 === 0 && <path d={`M${at(i, -0.4)}L${at(i, -0.95)}`} stroke={w.pg} strokeWidth={R * 0.07} />}</g>; })}
          {baris.map(([o, l, h], m) => range(n).filter((i) => i >= a && i < b && i > 3 && i % lang === (m % 2 ? 0 : Math.floor(lang / 2)) && i < n - 3).map((i) => { const q2 = lang * ds * 0.62, u = r(i) / R, d1 = at(i, o, q2), d2 = at(i, o - l), d3 = at(i, o + h, -q2 * 0.95), d4 = at(i, o + l * (h > 0.4 ? 0.2 : 1)), c0 = at(i, o + h * 0.7, -q2 * 0.1); return <g key={`${m}${i}`} strokeLinejoin="round"><path d={`M${d1}L${d2}L${d3}L${d4}Z`} fill={w.d} stroke={w.o} strokeWidth={R * 0.055 * u + 0.6} /><path d={`M${d1}L${d2}L${d3}L${c0}Z`} fill={w.dg} opacity={0.75} /></g>; }))}
        </g>; })}
      {kepala && <g transform={`translate(${Q[1][0]} ${Q[1][1]}) rotate(${sudut}) scale(${ks} ${ks * z})`}>{atas ? <KepalaAtas w={w} kedip={kedip} lidah={lidah} /> : <KepalaSamping w={w} mulut={mulut} lidah={lidah} kedip={kedip} lihat={lihat} galak={galak} dongeng={dongeng} siluet={siluet} />}
        {ikat && <g><path d="M8-37C4-20 4 0 10 14L24 13C18 0 18-20 24-37Z" fill="#d8322a" stroke="#7d1f18" strokeWidth={2} /><path d="M8-12C-14-8-30-20-52-10L-46 2C-28-6-16 4 8 0ZM8-6C-10 4-20 18-40 22L-30 34C-14 26-2 14 10 4Z" fill="#d8322a" stroke="#7d1f18" strokeWidth={2} /></g>}</g>}
    </g>
  );
};
/** muka dari depan, memenuhi layar. pusat muka di 0,0, lebar sekitar 420, leher turun sampai y 900 */
export const NagaMuka: React.FC<{ k: string; x: number; y: number; s: number; galak?: number; kedip?: number; lihat?: XY; mulut?: number; lidah?: number; malu?: number; miring?: number; leher?: number; w?: W }> = ({ k, x, y, s, galak = 0, kedip = 0, lihat = [0, 0], mulut = 0, lidah = 0, malu = 0, miring = 0, leher = 900, w = NG }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {range(9).map((i) => { const yy = 70 + i * 88, b = 118 + Math.min(1, i / 3) * 34; return yy < leher ? <g key={i} fill={w.d} stroke={w.o} strokeWidth={5} strokeLinejoin="round"><path d={`M${-b + 14} ${yy - 30}L${-b - 40} ${yy + 34}L${-b + 14} ${yy + 38}Z`} /><path d={`M${b - 14} ${yy - 30}L${b + 40} ${yy + 34}L${b - 14} ${yy + 38}Z`} /></g> : null; })}
    <path d={`M-104 60C-112 180-152 300-152 420V${leher}H152V420C152 300 112 180 104 60Z`} fill={w.a} stroke={w.o} strokeWidth={6} /><path d={`M30 60C70 200 100 300 100 420V${leher}H152V420C152 300 112 180 104 60Z`} fill={w.g} opacity={0.6} /><path d={`M-62 110C-70 220-92 320-92 430V${leher}H92V430C92 320 70 220 62 110Z`} fill={w.p} />
    {range(Math.floor((leher - 130) / 44)).map((i) => <path key={i} d={`M${-66 - Math.min(26, i * 5)} ${146 + i * 44}Q0 ${166 + i * 44} ${66 + Math.min(26, i * 5)} ${146 + i * 44}`} stroke={w.pg} strokeWidth={6} fill="none" />)}
    <g transform={`rotate(${miring})`}>
      {[-1, 0, 1].map((i) => <path key={i} d={`M${i * 78 - 34} -128L${i * 86} ${-214 + Math.abs(i) * 30}L${i * 78 + 34} -128Z`} fill={w.d} stroke={w.o} strokeWidth={5} strokeLinejoin="round" />)}{[-1, 0, 1].map((i) => <path key={i} d={`M${i * 78 + 6} -128L${i * 86} ${-214 + Math.abs(i) * 30}L${i * 78 + 34} -128Z`} fill={w.dg} opacity={0.7} />)}
      {lidah > 0 && <path d={`M0 118V${140 + lidah * 60}M0 ${140 + lidah * 60}q-6 26-24 38M0 ${140 + lidah * 60}q6 26 24 38`} stroke="#b3364a" strokeWidth={13} fill="none" strokeLinecap="round" />}
      {mulut > 0.03 && <><path d={`M-128 92Q-116 ${120 + mulut * 150} 0 ${128 + mulut * 170}Q116 ${120 + mulut * 150} 128 92Z`} fill={w.p} stroke={w.o} strokeWidth={6} /><path d={`M-112 92Q-100 ${110 + mulut * 120} 0 ${114 + mulut * 138}Q100 ${110 + mulut * 120} 112 92Z`} fill="#8f3040" /><path d={`M-50 ${100 + mulut * 104}Q0 ${70 + mulut * 90} 50 ${100 + mulut * 104}Q0 ${130 + mulut * 128}-50 ${100 + mulut * 104}Z`} fill="#d9707a" /></>}
      <path d="M0-150C86-150 146-116 172-66C196-18 196 38 164 78C132 108 66 124 0 124C-66 124-132 108-164 78C-196 38-196-18-172-66C-146-116-86-150 0-150Z" fill={w.a} stroke={w.o} strokeWidth={6} /><path d="M0-142C70-140 128-112 156-70C110-92 50-100 0-98C-50-100-110-92-156-70C-128-112-70-140 0-142Z" fill={w.t} /><path d="M70-140C140-110 190-50 170 40C164 78 100 108 30 120C100 80 130-40 70-140Z" fill={w.g} opacity={0.45} />
      <path d="M-160 66C-110 34-60 30 0 30S110 34 160 66C130 104 66 122 0 122S-130 104-160 66Z" fill={w.p} opacity={0.75} />
      {range(86).map((i) => { const a = rnd(`${k}a${i}`, 0, 6.28), q = Math.sqrt(rnd(`${k}q${i}`, 0, 1)), px = Math.cos(a) * q * 166, py = -14 + S(a) * q * 118; return Math.min(Math.hypot(px - 104, py + 22), Math.hypot(px + 104, py + 22)) > 58 && py < 70 ? <ellipse key={i} cx={px} cy={py} rx={9} ry={6.500} fill={i % 2 ? w.d : w.g} opacity={0.5} /> : null; })}
      <path d={malu > 0 ? 'M-60 86Q-30 104 0 88Q30 104 60 86' : 'M-134 78Q-70 104 0 90Q70 104 134 78'} stroke={w.o} strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={-24} cy={48} rx={9} ry={6} fill={w.o} /><ellipse cx={24} cy={48} rx={9} ry={6} fill={w.o} />
      {[-1, 1].map((z) => <g key={z}><g transform={`translate(${z * 104} -22) scale(${z} 1)`}><Mata x={0} y={0} r={46} kedip={kedip} lihat={[lihat[0] * z, lihat[1]]} galak={-galak} />{galak > 0.2 && <path d="M-56-30Q0-52 56-66L60-46Q10-34-50-10Z" fill={w.g} stroke={w.o} strokeWidth={5} strokeLinejoin="round" />}</g>{malu > 0 && <ellipse cx={z * 118} cy={52} rx={34} ry={17} fill="#ee7f78" opacity={0.75 * malu} />}</g>)}
    </g>
  </g>
);
/** katak kali kecil, duduk menghadap depan. telapak di y 0, lebar sekitar 260 */
export const Katak: React.FC<{ x: number; y: number; s: number; kaget?: number; lihat?: XY; lompat?: number }> = ({ x, y, s, kaget = 0, lihat = [0, 0], lompat = 0 }) => { const t = useT(), g = 0.5 + 0.5 * S(t * 13); return <g transform={`translate(${x} ${y})`}><ellipse cy={4} rx={140 * s} ry={18 * s} fill="url(#bay)" /><g transform={`translate(0 ${-lompat * 60 * s}) scale(${s})`}>
  {[-1, 1].map((z) => <g key={z} transform={`scale(${z} 1)`}><path d="M40-20C70-96 132-104 140-62C146-30 118-6 60-2Z" fill="#6f9a3c" stroke="#2f4a1c" strokeWidth={5} /><path d="M70-6C96-14 128-10 150-2L172-10M150-2L176 4M150-2L166 14" stroke="#2f4a1c" strokeWidth={13} strokeLinecap="round" fill="none" /><path d="M70-6C96-14 128-10 150-2L172-10M150-2L176 4M150-2L166 14" stroke="#8cb84e" strokeWidth={7} strokeLinecap="round" fill="none" /></g>)}
  <path d="M0-150C64-150 96-118 92-74C88-26 60 0 0 0S-88-26-92-74C-96-118-64-150 0-150Z" fill="#8cb84e" stroke="#2f4a1c" strokeWidth={5} /><path d={`M-58-74Q0 ${-50 + g * 8} 58-74Q64-10 0-6Q-64-10-58-74Z`} fill="#f1ecc0" /><path d="M40-140C84-120 92-60 66-20C60-60 60-110 40-140Z" fill="#6f9a3c" opacity={0.7} />
  {[-1, 1].map((z) => <g key={z} transform={`scale(${z} 1)`}><path d="M46-50C60-34 60-16 50-4M50-4l-18 6M50-4l4 10M50-4l22 6" stroke="#2f4a1c" strokeWidth={15} strokeLinecap="round" fill="none" /><path d="M46-50C60-34 60-16 50-4M50-4l-18 6M50-4l4 10M50-4l22 6" stroke="#8cb84e" strokeWidth={9} strokeLinecap="round" fill="none" /></g>)}
  {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 48} -152)`}><circle r={34} fill="#8cb84e" stroke="#2f4a1c" strokeWidth={5} /><circle r={25} fill="#fbe9a0" /><ellipse cx={lihat[0] * 7} cy={lihat[1] * 7} rx={13 - kaget * 6} ry={15 - kaget * 6} fill="#1a1012" /><circle cx={6 + lihat[0] * 5} cy={-8} r={5} fill="#fff" /></g>)}
  {kaget > 0.3 ? <ellipse cy={-92} rx={17} ry={15 * kaget} fill="#7d2f35" stroke="#2f4a1c" strokeWidth={4} /> : <path d="M-54-98Q0-78 54-98" stroke="#2f4a1c" strokeWidth={6} fill="none" strokeLinecap="round" />}{range(9).map((i) => <circle key={i} cx={rnd(`kt${i}`, -56, 56)} cy={rnd(`ku${i}`, -142, -112)} r={6} fill="#5b8030" opacity={0.8} />)}</g></g>; };
