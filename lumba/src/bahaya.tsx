import React from 'react';
import { range } from './kit';
import { Baju, Lgn, Orang } from './orang';
import { jepit, S, useT } from './alat';

/** tangan gantung santai. siku di luar badan supaya lengan bajunya kelihatan nyambung ke bahu */
export const santai = (z: 1 | -1, a = 0): Lgn => ({ siku: [z * (108 + a * 3), -424 - a * 7], tuju: [z * (110 - a * 12), -326 - a * 26], tgn: 'buka', atas: true, putar: z * -6 });
export const ayunJalan = (f: number): [Lgn, Lgn] => [{ ...santai(-1, -S(f)), tgn: 'kepal' }, { ...santai(1, S(f)), tgn: 'kepal' }];

/* ---------- keadaan bahaya (resep 2dsatu: merah nyala lalu mereda, kilat putih, zoom keluar cepat, goyang) ---------- */
/** lapisan merah. t0 = saat kena, sisa = pekat yang tertinggal, kilat = putih sekejap */
export const Merah: React.FC<{ t0?: number; sisa?: number; puncak?: number; kilat?: boolean; reda?: number }> = ({ t0 = 0, sisa = 0.34, puncak = 0.72, kilat, reda = 0.6 }) => {
  const d = useT() - t0; if (d < 0) return null;
  return <g><rect x={-300} y={-300} width={1700} height={2600} fill="#e01a10" opacity={sisa + (puncak - sisa) * (1 - jepit(d / reda)) + S(d * 16) * 0.05} style={{ mixBlendMode: 'multiply' }} />{kilat && d < 0.07 && <rect x={-300} y={-300} width={1700} height={2600} fill="#fff4dc" opacity={d < 0.03 ? 0.7 : 0.3} />}</g>;
};
/** satu gambar tanpa potongan: muka orang memenuhi layar, kalem dulu, lalu panik mulai detik `mulai`. depan digambar di atas orang */
export const Panik: React.FC<{ b: Baju; mulai: number; x?: number; lihat?: [number, number]; hadap?: number; latar: React.ReactNode; depan?: React.ReactNode; sisa?: number; angkat?: number }> = ({ b, mulai, x = 540, lihat = [0, 0], hadap = 0, latar, depan, sisa = 0.3, angkat = 0 }) => {
  const t = useT(), d = Math.max(0, t - mulai), on = t >= mulai, f = d * 24, k = 1 - (1 - jepit(f / 6)) ** 3, z = 1.05 + t * 0.045 + 0.09 * k, w = S(f * 0.95) * k, n = (a: number, c: number) => a + (c - a) * k;
  const lengan = ([-1, 1] as const).map((q) => ({ siku: [q * n(100, 124), n(-384, -408)], tuju: [q * n(98, 88) + w * 2, n(-262, -548 - angkat) + q * S(f * 1.3) * -3 * k], tgn: 'buka', atas: true, putar: q * -10 * k }) as Lgn) as [Lgn, Lgn];
  return (
    <g>
      <g transform={`translate(${540 + S(f * 1.9) * 7 * k} ${760 + (Math.cos(f * 2.3) - 1) * 5 * k}) rotate(${3 * k}) scale(${z}) translate(-540 -760)`}>
        {latar}
        <Orang b={b} x={x + w * 12} y={3690} s={4.5} bayang={false} panik={on ? f : undefined} miring={w * 6} mulut={on ? 'teriak' : 'senyum'} hadap={hadap * k} mata={on ? lihat : [0, 0]} tangan={lengan} />
        {depan}
        {on && range(8).map((i) => { const u = ((d * 1.7 + i * 0.29) % 1), a = (i % 2 ? -0.2 : 3.34) + (i % 3) * (i % 2 ? -0.32 : 0.32), q = 270 + u * 260; return <g key={i} transform={`translate(${x + Math.cos(a) * q} ${600 + S(a) * q * 0.9 + u * u * 190}) rotate(${(a * 180) / 3.14 + 90}) scale(${1.5 * (1 - u * 0.5)})`} opacity={k * (1 - u * u)}><path d="M0-24Q14 0 0 10Q-14 0 0-24Z" fill="#a9d6e8" /><path d="M0-24Q14 0 0 10Q3-4 0-24Z" fill="#e6f6fb" /></g>; })}
      </g>
      <Merah t0={mulai} sisa={sisa} />
    </g>
  );
};
