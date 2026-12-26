import React from 'react';
import { Easing, interpolate } from 'remotion';

export const INK = '#24160f';
export type Pt = [number, number];

/** interpolate yang selalu di-clamp dan di-ease */
export const iv = (
  f: number,
  input: number[],
  output: number[],
  easing: (t: number) => number = Easing.inOut(Easing.cubic),
) =>
  interpolate(f, input, output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

/** kedip: 0 = mata buka, 1 = tutup */
export const blink = (f: number, at: number[]) =>
  Math.max(0, ...at.map((a) => iv(f, [a, a + 2, a + 4, a + 7], [0, 1, 1, 0])));

/** getaran yang mengecil sejak frame `at` */
export const shake = (f: number, at: number, amp: number, len = 14) => {
  if (f < at || f > at + len) return { x: 0, y: 0 };
  const k = amp * (1 - (f - at) / len) ** 2;
  return { x: Math.sin((f - at) * 2.4) * k, y: Math.cos((f - at) * 3.1) * k };
};

export const rot = ([x, y]: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};

/** gumpalan daun / awan: satu outline luar, isi dua warna */
export const Puff: React.FC<{
  c: [number, number, number][];
  base: string;
  light: string;
  sw?: number;
  ink?: string;
}> = ({ c, base, light, sw = 7, ink = INK }) => (
  <g>
    {c.map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r + sw / 2} fill={ink} />
    ))}
    {c.map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r - sw / 2} fill={base} />
    ))}
    {c.map(([x, y, r], i) => (
      <circle key={i} cx={x - r * 0.1} cy={y - r * 0.2} r={r * 0.72} fill={light} />
    ))}
  </g>
);

/** beberapa bentuk yang menyatu: outline digambar dulu, lalu isi tanpa garis sambungan */
export const Merged: React.FC<{ d: string[]; fill: string; sw?: number }> = ({ d, fill, sw = 9 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {d.map((p, i) => (
      <path key={i} d={p} fill={INK} stroke={INK} strokeWidth={sw * 2} />
    ))}
    {d.map((p, i) => (
      <path key={i} d={p} fill={fill} />
    ))}
  </g>
);

/** pita yang tebalnya bisa meruncing (badan ular) */
export const ribbon = (pts: Pt[], w: (t: number) => number, from = -1, to = 1) => {
  const side = (s: number) =>
    pts.map(([x, y], i): Pt => {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const k = w(i / (pts.length - 1)) * s;
      return [x - ((b[1] - a[1]) / l) * k, y + ((b[0] - a[0]) / l) * k];
    });
  const all = [...side(from), ...side(to).reverse()];
  return 'M' + all.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
};
