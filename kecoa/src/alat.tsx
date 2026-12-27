/** Alat pakai ulang: kamera, waktu kata, kawanan, latar. Episode baru cukup impor dari sini. */
import React from 'react';
import { Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { A as LA, Awan, B as LB, Lebah, LebahJauh, Pohon, range, rnd, Rumpun } from './kit';
import { Jauh, Kolam, ORANYE, TOSCA } from './Scenes';
import { Baju, P2 } from './orang';
import { HIT } from './filmData';

export const SA: Baju = { l: LA, baju: ORANYE, celana: ['#51698a', '#3a4f6d', '#22324a'], sepatu: '#3b2a22', sandal: true };
export const SB: Baju = { l: LB, baju: TOSCA, celana: ['#a08a68', '#7f6b4d', '#54452f'], sepatu: '#2f3438', kemeja: true, peci: true, sandal: true };
export const RUMPUT = ['#4f8c38', '#b9d470', '#6fa844'];
export const FPS = 24, S = Math.sin;
export const useT = () => useCurrentFrame() / FPS;
/** detik sebuah kata diucapkan, dihitung dari awal panelnya */
export const kata = (no: string, w: string, cad: number) => (HIT[no]?.[w] ?? cad * FPS) / FPS;
export const jepit = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** 0 ke 1 mulai detik a selama d, halus */
export const naik = (t: number, a: number, d: number) => { const u = jepit((t - a) / d); return u * u * (3 - 2 * u); };
/** muncul dengan mantul kecil */
export const pop = (t: number, a: number) => { const u = jepit((t - a) / 0.28); return u <= 0 ? 0 : 1 + 0.35 * Math.exp(-6 * u) * S(u * 9) - Math.exp(-9 * u); };
/** Kamera. laju = zoom per detik, dx dy = geser piksel per detik (positif: gambar ke kanan / ke bawah).
 *  Geseran dipusatkan di tengah adegan dan zoom awal dinaikkan secukupnya, jadi tepi gambar tidak pernah bocor. */
export const Kam: React.FC<{ z?: number; laju: number; fx?: number; fy?: number; dx?: number; dy?: number; goyang?: number; children: React.ReactNode }> = ({ z = 1, laju: lj, fx = 540, fy = 860, dx = 0, dy = 0, goyang = 0, children }) => {
  const laju = lj > 0.04 ? 0.042 + (lj - 0.04) * 0.4 : lj; // setara video acuan (tengah 4-5 %/dtk)
  const t = useT(), D = useVideoConfig().durationInFrames / FPS, h = D / 2;
  const aman = 1.004 + Math.max((Math.abs(dx) * h) / Math.min(fx, 1080 - fx), (Math.abs(dy) * h) / Math.min(fy, 1920 - fy));
  const k = Math.max(aman, (laju < 0 ? Math.max(z, aman - laju * D) : Math.max(z, aman)) + laju * t), g = goyang * Math.exp(-t * 7);
  return <g transform={`translate(${fx + dx * (t - h) + S(t * 70) * g} ${fy + dy * (t - h) + S(t * 57 + 1) * g}) scale(${k}) translate(${-fx} ${-fy})`}>{children}</g>;
};
/** potongan langsung di dalam satu adegan */
export const Potong: React.FC<{ f: number; a: React.ReactNode; b: React.ReactNode }> = ({ f, a, b }) => <><Sequence durationInFrames={f}>{a}</Sequence><Sequence from={f}>{b}</Sequence></>;
/** kawanan lebah: tiap ekor melayang di jalurnya sendiri. ke = kecepatan bersama */
export const Gerombol: React.FC<{ k: string; n: number; x: P2; y: P2; s?: P2; flip?: boolean; v?: P2; ribut?: number }> = ({ k, n, x, y, s = [1, 1.6], flip, v = [0, 0], ribut = 16 }) => {
  const t = useT();
  return <g>{range(n).map((i) => { const p = rnd(`${k}p${i}`, 0, 6.28), w = rnd(`${k}w${i}`, 5, 9), c = rnd(`${k}c${i}`, 0.75, 1.25); return <LebahJauh key={i} x={rnd(`${k}x${i}`, ...x) + v[0] * t * c + S(t * w + p) * ribut} y={rnd(`${k}y${i}`, ...y) + v[1] * t * c + S(t * w * 1.3 + p * 2) * ribut} s={rnd(`${k}s${i}`, ...s) * (1 + 0.04 * S(t * 60 + p))} r={rnd(`${k}r${i}`, -18, 18) + S(t * w + p) * 9} flip={flip} />; })}</g>;
};
export const Lb: React.FC<{ k: string; x: number; y: number; s: number; r?: number; flip?: boolean; v?: P2; ribut?: number }> = ({ k, x, y, s, r = 0, flip, v = [0, 0], ribut = 9 }) => { const t = useT(), p = rnd(k, 0, 6); return <Lebah k={k} x={x + v[0] * t + S(t * 5.3 + p) * ribut} y={y + v[1] * t} s={s} r={r + S(t * 4 + p) * 4} flip={flip} />; };

export type Suasana = 'siang' | 'pagi' | 'sore' | 'malam';
export const LANGIT: Record<Suasana, [string, string, string] | null> = { siang: null, pagi: ['#6db3e0', '#cfe3dc', '#fdeccb'], sore: ['#6d93cf', '#f2b890', '#fde0a8'], malam: ['#0f1f3d', '#1f3a63', '#38597f'] };
export const TINT: Record<Suasana, [string, number]> = { siang: ['#fff', 0], pagi: ['#ffe6b8', 0.55], sore: ['#ffc58e', 0.6], malam: ['#3f5f9e', 0.86] };
export const BALIK = ['kw', 'mk', 'sg', 'tm', 'ig', 'ml', 'sl', 'cv'];
export const Kampung: React.FC<{ h: number; k: string; air?: number; m?: Suasana; awan?: boolean; pohon?: boolean; children?: React.ReactNode }> = ({ h, k, air, m = 'siang', awan = true, pohon = true, children }) => {
  const t = useT(), l = LANGIT[m], [c, o] = TINT[m];
  return (
    <g style={{ isolation: 'isolate' }}>
      <g transform={BALIK.includes(k) ? 'translate(1080 0) scale(-1 1)' : undefined}>
        {l && <><defs><linearGradient id={`l${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={l[0]} /><stop offset=".7" stopColor={l[1]} /><stop offset="1" stopColor={l[2]} /></linearGradient></defs></>}<Jauh h={h} k={k} langit={l ? `url(#l${k})` : undefined} />{m === 'malam' && <rect width={1080} height={h + 40} fill={`url(#l${k})`} opacity={0.6} />}
        {m === 'malam' && range(26).map((i) => <circle key={i} cx={rnd(`${k}z${i}`, 0, 1080)} cy={rnd(`${k}u${i}`, 10, h - 200)} r={rnd(`${k}i${i}`, 1.500, 4)} fill="#e8f0ff" opacity={0.8} />)}
        {awan && m !== 'malam' && <><Awan k={`${k}a`} x={260 + t * 9} y={Math.max(80, h * 0.26)} s={0.95} /><Awan k={`${k}b`} x={850 + t * 6} y={Math.max(120, h * 0.42)} s={0.7} /></>}
      </g>
      <path d={`M0 ${h}H1080V1920H0Z`} fill="url(#tanah)" />
      <Rumpun k={`${k}r`} n={44} x={[0, 1080]} y={[h + 60, air ? air - 30 : 1880]} h={[16, 46]} c={RUMPUT} />
      {o > 0 && m !== 'malam' && <rect x={-200} y={h} width={1480} height={2400} fill={c} opacity={o} style={{ mixBlendMode: 'multiply' }} />}
      {children}
      {pohon && [0, 1].map((i) => <Pohon key={i} k={`${k}b${i}`} x={i ? 1080 + rnd(`${k}m`, 0, 80) : -rnd(`${k}n`, 0, 80)} y={h + rnd(`${k}o${i}`, 60, 110)} s={rnd(`${k}q${i}`, 1.15, 1.55)} />)}
      {air && <Kolam y={air} k={`${k}k`} />}
      {o > 0 && m === 'malam' && <rect x={-200} y={m === 'malam' ? -200 : h} width={1480} height={2400} fill={c} opacity={o} style={{ mixBlendMode: 'multiply' }} />}
    </g>
  );
};
/** sawah: petak hijau kuning dengan baris padi menuju titik hilang */
export const Sawah: React.FC<{ h: number }> = ({ h }) => (
  <g>
    <path d={`M0 ${h}H1080V1920H0Z`} fill="#a9c253" />
    {range(23).map((i) => { const a = (i - 11) * 190; return <path key={i} d={`M${540 + a * 0.06} ${h}L${540 + a * 1.9 - 34} 1920H${540 + a * 1.9 + 34}Z`} fill={i % 2 ? '#7da33a' : '#c3d066'} opacity={0.85} />; })}
    {range(9).map((i) => { const y = h + 26 + i * i * 17; return <path key={i} d={`M0 ${y}Q540 ${y - 6} 1080 ${y}`} stroke="#6c9034" strokeWidth={2 + i * 0.9} opacity={0.5} fill="none" />; })}
    <Rumpun k="pd" n={150} x={[0, 1080]} y={[h + 40, 1900]} h={[24, 74]} c={['#6f9a34', '#d8cf6a', '#94b446', '#e3d98a']} />
  </g>
);
export const Panah: React.FC<{ x: number; y: number; r: number; s: number }> = ({ x, y, r, s }) => <path transform={`translate(${x} ${y}) rotate(${r}) scale(${Math.max(0.001, s)})`} d="M-70-16H20V-46L84 0L20 46V16H-70Z" fill="#fad146" stroke="#7b5a10" strokeWidth={5} strokeLinejoin="round" />;
export const BawahAir: React.FC<{ y: number; id: string }> = ({ y, id }) => {
  const t = useT(), g = range(9).map((i) => `${i ? 'L' : 'M'}${i * 135} ${y + S(i * 1.4 + t * 3) * 11}`).join('');
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#63bcd4" /><stop offset=".35" stopColor="#2f8aae" /><stop offset="1" stopColor="#13405f" /></linearGradient></defs>
      <path d={`${g}V1960H0Z`} fill={`url(#${id})`} />
      {range(5).map((i) => { const w = S(t * 0.9 + i) * 30; return <path key={i} d={`M${120 + i * 210} ${y + 14}L${-90 + i * 230 + w} 1960H${90 + i * 250 + w}L${190 + i * 210} ${y + 14}Z`} fill="#d7f3f3" opacity={0.1} />; })}
      <path d={g} stroke="#eefafc" strokeWidth={9} fill="none" strokeLinejoin="round" />
    </g>
  );
};
export const Gelembung: React.FC<{ k: string; n: number; x: P2; y: P2; v?: number }> = ({ k, n, x, y, v = 190 }) => { const t = useT(), H = y[1] - y[0]; return <g fill="#dff4f8" fillOpacity={0.35} stroke="#eefafc" strokeWidth={3}>{range(n).map((i) => { const u = (((rnd(`${k}y${i}`, 0, H) - t * v * rnd(`${k}v${i}`, 0.7, 1.3)) % H) + H) % H; return <circle key={i} cx={rnd(`${k}x${i}`, ...x) + S(t * 4 + i) * 8} cy={y[0] + u} r={rnd(`${k}r${i}`, 6, 20)} />; })}</g>; };

