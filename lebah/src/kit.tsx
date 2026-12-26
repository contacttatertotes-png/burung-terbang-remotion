import React from 'react';
import { continueRender, delayRender, random, staticFile, useCurrentFrame } from 'remotion';

if (typeof document !== 'undefined') {
  const h = delayRender('font Poppins');
  new FontFace('PoppinsSub', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')})`, { weight: '800' })
    .load()
    .then((x) => { (document.fonts as unknown as Set<FontFace>).add(x); continueRender(h); });
}

export const rnd = (s: string, a: number, b: number) => a + random(s) * (b - a);
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Tekstur sapuan kuas di seluruh gambar. Polanya ganti tiap 2 frame, seperti lukisan tangan. */
export const Kuas: React.FC = () => {
  const seed = Math.floor(useCurrentFrame() / 2) + 3;
  const lapis = (id: string, freq: string, s: number, scale: number, rot: number, op: number) => (
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, mixBlendMode: 'soft-light', opacity: op }}>
      <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={3} seed={s} result="n" />
        <feTurbulence type="fractalNoise" baseFrequency=".009" numOctaves={2} seed={s + 40} result="w" />
        <feDisplacementMap in="n" in2="w" scale={46} xChannelSelector="R" yChannelSelector="G" result="b" />
        <feColorMatrix in="b" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 -.3" result="h" />
        <feDiffuseLighting in="h" surfaceScale={scale} lightingColor="#fff" result="l"><feDistantLight azimuth={250} elevation={32} /></feDiffuseLighting>
      </filter>
      <rect x={-900} y={-500} width={2900} height={2900} filter={`url(#${id})`} transform={`rotate(${rot} 540 960)`} />
    </svg>
  );
  return <>{lapis('kuasA', '.021 .17', seed, 3.2, -9, 0.4)}{lapis('kuasB', '.03 .24', seed + 90, 3, 24, 0.26)}</>;
};

/** Dua baris: Indonesia lalu Inggris. Kata kunci ditulis *begini* dan jadi kuning. */
export const Subtitle: React.FC<{ id: string; en: string }> = ({ id, en }) => {
  const isi = (s: string) => s.split('*').map((p, i) => <tspan key={i} fill={i % 2 ? '#fad146' : '#fffdf6'}>{p}</tspan>);
  const t = { x: 540, textAnchor: 'middle' as const, fontFamily: 'PoppinsSub', fontWeight: 800, stroke: '#2a1a10', strokeLinejoin: 'round' as const, paintOrder: 'stroke', xmlSpace: 'preserve' as const };
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, filter: 'drop-shadow(0 4px 6px rgba(20,10,0,.55))' }}>
      <text {...t} y={1390} fontSize={64} strokeWidth={13}>{isi(id)}</text>
      <text {...t} y={1454} fontSize={41} strokeWidth={10}>{isi(en)}</text>
    </svg>
  );
};

/** Anggota badan: garis tebal ujung bulat dengan satu sisi gelap */
export const Limb: React.FC<{ d: string; w: number; c: string; dark: string; cap?: 'round' | 'butt' }> = ({ d, w, c, dark, cap = 'round' }) => (
  <g fill="none" strokeLinecap={cap} strokeLinejoin="round">
    <path d={d} stroke={dark} strokeWidth={w} />
    <path d={d} stroke={c} strokeWidth={w * 0.62} transform={`translate(${-w * 0.17} ${-w * 0.05})`} />
  </g>
);

export type Look = { skin: string; skinD: string; hair: string; hairD: string; brow?: number };
export const KUNING: Look = { skin: '#c98d5f', skinD: '#a96d44', hair: '#2a1b16', hairD: '#1a100d' };
export const MERAH: Look = { skin: '#a96b45', skinD: '#874f30', hair: '#1f1a1c', hairD: '#120e10' };

/** Kepala tampak depan, lebar sekitar 100 unit. look = arah pupil. */
export const Head: React.FC<{ l: Look; look?: [number, number]; mouth: 'teriak' | 'ngap' | 'senyum'; wet?: boolean; jambul?: boolean; id: string }> = ({ l, look = [0, 0], mouth, wet, jambul, id }) => (
  <g>
    <ellipse cx={-49} cy={6} rx={10} ry={17} fill={l.skin} /><ellipse cx={49} cy={6} rx={10} ry={17} fill={l.skinD} />
    <path d="M-50 4q4-3 5 5" stroke={l.skinD} strokeWidth={2.5} fill="none" />
    <clipPath id={`muka${id}`}><path d="M-47-22C-47-62-26-74 0-74S47-62 47-22L44 24C41 50 20 72 0 72S-41 50-44 24Z" /></clipPath>
    <g clipPath={`url(#muka${id})`}>
      <rect x={-60} y={-80} width={120} height={160} fill={l.skin} />
      <path d="M12-80C24-40 14-8 22 14C28 40 20 60 6 80H70V-80Z" fill={l.skinD} opacity={0.62} />
      <ellipse cx={-28} cy={26} rx={11} ry={7} fill="#d8674a" opacity={0.25} />
    </g>
    {/* rambut */}
    {wet ? (
      <>
        <path d="M-51-8C-58-60-34-90 2-89C40-90 58-58 51-8C47-18 46-26 43-34L36-12L28-42L18-18L8-46L-2-14L-12-46L-22-20L-30-42L-37-10L-43-34C-46-26-47-18-51-8Z" fill={l.hair} />
        <path d="M-30-66C-14-80 12-80 26-70M-20-56C-8-66 6-66 14-60" stroke="#5a4a44" strokeWidth={4} fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        <path d={jambul ? 'M-50-12C-56-50-44-84-10-92C6-100 44-96 52-62C56-44 52-26 49-12C46-30 42-40 34-48C14-38-14-42-30-54C-40-44-45-30-50-12Z' : 'M-49-14C-54-60-34-88 0-88S54-60 49-14C46-34 42-46 32-52C10-58-12-58-32-52C-42-46-46-34-49-14Z'} fill={l.hair} />
        <path d="M-32-68C-18-80 4-82 20-76" stroke="#5b4640" strokeWidth={5} fill="none" strokeLinecap="round" />
      </>
    )}
    {/* mata */}
    {[-20, 20].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy={-5} rx={12.5} ry={mouth === 'senyum' ? 8 : 12} fill="#fffdf4" stroke="#33201a" strokeWidth={2} />
        <circle cx={x + look[0] * 6} cy={-5 + look[1] * 6} r={5} fill="#24150f" />
        <circle cx={x + look[0] * 6 - 1.6} cy={-7 + look[1] * 6} r={1.6} fill="#fff" />
      </g>
    ))}
    {mouth === 'senyum'
      ? <path d="M-34-22Q-22-30-9-24M34-24Q22-32 9-26" stroke={l.hairD} strokeWidth={5.5} fill="none" strokeLinecap="round" />
      : <path d="M-35-22Q-24-35-9-31M35-22Q24-35 9-31" stroke={l.hairD} strokeWidth={5.5} fill="none" strokeLinecap="round" />}
    <path d="M2-2C6 8 9 14 5 19Q0 22-6 18" stroke={l.skinD} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    {mouth === 'senyum' && <path d="M-16 38Q2 52 20 34" stroke="#4a1d16" strokeWidth={4.5} fill="none" strokeLinecap="round" />}
    {mouth === 'teriak' && (<><path d="M-15 36Q0 27 15 36Q19 62 0 63Q-19 62-15 36Z" fill="#4a1512" /><path d="M-11 36Q0 31 11 36L10 40H-10Z" fill="#fff8ea" /><ellipse cx={0} cy={57} rx={8} ry={4.5} fill="#cf5a52" /></>)}
    {mouth === 'ngap' && (<><ellipse cx={0} cy={45} rx={13} ry={15} fill="#4a1512" /><path d="M-9 36Q0 30 9 36L8 39H-8Z" fill="#fff8ea" /><ellipse cx={0} cy={54} rx={8} ry={5} fill="#cf5a52" /></>)}
  </g>
);

export const Hand: React.FC<{ x: number; y: number; r: number; c: string; d: string; flip?: boolean }> = ({ x, y, r, c, d, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -1 : 1} 1)`} strokeLinecap="round">
    {[[-9, -30], [-2, -35], [6, -33], [13, -27]].map(([a, b], i) => <path key={i} d={`M${a * 0.8} -8L${a} ${b}`} stroke={i > 1 ? d : c} strokeWidth={7.5} />)}
    <path d="M-10 2L-21-10" stroke={c} strokeWidth={8} />
    <ellipse cx={1} cy={0} rx={13} ry={14} fill={c} />
  </g>
);

/** Lebah madu tampak samping, menghadap kiri. Lebar sekitar 100 unit. */
export const Bee: React.FC<{ x: number; y: number; s: number; r?: number; flip?: boolean; k: string }> = ({ x, y, s, r = 0, flip, k }) => {
  const f = useCurrentFrame();
  const kepak = f % 2 ? -14 : 8;
  const bob = Math.sin(f / 4 + rnd(k, 0, 6)) * 7;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <g stroke="#3a2415" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-18 16l-9 13l5 10M-6 19l-4 14l6 10M6 18l6 14l9 6" />
      </g>
      <path d="M52 9L66 14L51 17Z" fill="#2b1a10" />
      <clipPath id={`ab${k}`}><path d="M0-14C20-24 50-16 56 12C46 26 16 26 0 16Z" /></clipPath>
      <g clipPath={`url(#ab${k})`}>
        <rect x={-4} y={-30} width={70} height={64} fill="#f0a92a" />
        <path d="M-4 8C20 22 44 20 60 4V40H-4Z" fill="#b8691a" opacity={0.7} />
        {[8, 23, 38].map((a) => <path key={a} d={`M${a}-28Q${a + 11} 0 ${a + 1} 34H${a + 8}Q${a + 19} 0 ${a + 8}-28Z`} fill="#35200f" />)}
        <path d="M4-10Q26-20 46-7" stroke="#ffe08a" strokeWidth={4} fill="none" opacity={0.75} strokeLinecap="round" />
      </g>
      {/* dada berbulu */}
      <circle cx={-9} cy={1} r={18} fill="#8a5a22" />
      {range(26).map((i) => { const a = (i / 26) * Math.PI * 2, R = rnd(`${k}b${i}`, 19, 24); return <path key={i} d={`M${-9 + Math.cos(a) * 11} ${1 + Math.sin(a) * 11}L${-9 + Math.cos(a) * R} ${1 + Math.sin(a) * R}`} stroke={i > 1 && i < 12 ? '#75481a' : '#d99a3c'} strokeWidth={3.6} strokeLinecap="round" />; })}
      {/* kepala */}
      <path d="M-33-9C-38-24-46-28-53-27M-29-10C-32-25-38-32-45-35" stroke="#2b1a10" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M-24-12C-40-14-47-2-43 12C-39 21-26 20-22 13Z" fill="#4a2d14" />
      <ellipse cx={-34} cy={0} rx={7.5} ry={10.5} fill="#fffbe8" /><circle cx={-37} cy={3} r={4} fill="#170c06" />
      <path d="M-45-9L-26-5" stroke="#20120a" strokeWidth={5} strokeLinecap="round" />
      {/* sayap */}
      <g transform={`rotate(${kepak} -4 -14)`} fill="#e9f6fa" fillOpacity={0.72} stroke="#6f8d99" strokeWidth={1.8}>
        <path d="M-2-13C10-34 34-52 48-46C56-36 30-14 2-11Z" /><path d="M-6-14C-6-42 6-68 22-68C34-60 18-24 0-12Z" />
        <path d="M0-16C8-32 14-46 20-60M4-16C18-26 32-36 42-42" fill="none" strokeWidth={1.4} />
      </g>
    </g>
  );
};

/** Lebah jauh: cukup badan, belang, sayap */
export const BeeKecil: React.FC<{ x: number; y: number; s: number; r: number; flip?: boolean }> = ({ x, y, s, r, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-2-6C-2-20 8-24 13-20C16-14 8-6 2-5Z" fill="#eef8fa" opacity={0.8} />
    <ellipse rx={14} ry={8} fill="#eda52a" /><path d="M-2-8V8M5-7.5V7.5" stroke="#35200f" strokeWidth={4} /><circle cx={-13} r={6.5} fill="#4a2d14" />
  </g>
);

/** Pohon: gumpalan daun dengan sisi terang di kiri atas */
export const Rimbun: React.FC<{ k: string; x: number; y: number; w: number; h: number; c: [string, string, string]; n?: number; daun?: number }> = ({ k, x, y, w, h, c, n = 13, daun = 40 }) => {
  const p = range(n).map((i) => { const a = (i / n) * 6.283, q = rnd(`${k}q${i}`, 0.45, 0.78); return [x + Math.cos(a) * w * q, y + Math.sin(a) * h * q, rnd(`${k}r${i}`, 0.3, 0.42) * Math.min(w, h)]; });
  return (
    <g>
      <ellipse cx={x} cy={y} rx={w * 0.8} ry={h * 0.78} fill={c[0]} />
      {p.map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={c[0]} />)}
      {p.map(([a, b, r], i) => <circle key={i} cx={a - r * 0.18} cy={b - r * 0.25} r={r * 0.78} fill={c[1]} />)}
      {range(daun).map((i) => { const a = rnd(`${k}a${i}`, 0, 6.283), q = Math.sqrt(rnd(`${k}d${i}`, 0, 1)) * 0.92, s = Math.min(w, h) * rnd(`${k}s${i}`, 0.05, 0.11); const px = x + Math.cos(a) * w * q, py = y + Math.sin(a) * h * q; return <ellipse key={i} cx={px} cy={py} rx={s * 1.3} ry={s * 0.8} transform={`rotate(${rnd(`${k}t${i}`, -40, 40)} ${px} ${py})`} fill={py < y + h * 0.1 ? c[2] : c[1]} opacity={0.75} />; })}
    </g>
  );
};

export const Kelapa: React.FC<{ x: number; y: number; s: number; pucat?: boolean; k: string }> = ({ x, y, s, pucat, k }) => {
  const [a, b, t, td] = pucat ? ['#7fae8d', '#95c09a', '#a99a86', '#93846f'] : ['#33703f', '#5a9a45', '#8b6544', '#6b4a31'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-13 0C-6-120-4-240 22-352L36-350C16-230 14-110 15 0Z" fill={td} /><path d="M-13 0C-6-120-4-240 22-352L29-351C6-230 0-110 2 0Z" fill={t} />
      {range(11).map((i) => <path key={i} d={`M${-10 + i * 3.1} ${-24 - i * 29}l${20 - i * 0.7} 5`} stroke={td} strokeWidth={3} />)}
      {[-172, -150, -118, -88, -58, -28, -4, 18, 164].map((d, i) => {
        const L = rnd(`${k}l${i}`, 135, 170);
        return (
          <g key={i} transform={`translate(30 -352) rotate(${d})`}>
            <g transform={Math.abs(d) > 90 ? 'scale(1 -1)' : undefined}>
              <path d={`M0 0Q${L * 0.55}-30 ${L} 34`} stroke={a} strokeWidth={5} fill="none" />
              {range(17).map((j) => { const u = 0.08 + j * 0.055, px = 2 * u * (1 - u) * L * 0.55 + u * u * L, py = -60 * u * (1 - u) + u * u * 34, q = 44 * (1 - u * 0.6); return <g key={j}><path d={`M${px} ${py}l${q * 0.5} ${q * 0.85}l-10-${q * 0.75}Z`} fill={a} /><path d={`M${px} ${py}l${q * 0.8}-${q * 0.34}l-14 ${q * 0.34}Z`} fill={b} /></g>; })}
            </g>
          </g>
        );
      })}
      {!pucat && [[18, -336], [40, -334], [30, -324]].map(([u, v], i) => <circle key={i} cx={u} cy={v} r={13} fill={i ? '#86a03c' : '#6e8a33'} />)}
    </g>
  );
};

export const Rumput: React.FC<{ k: string; n: number; x: [number, number]; y: [number, number]; h: [number, number]; c: string[] }> = ({ k, n, x, y, h, c }) => (
  <g>{range(n).map((i) => { const a = rnd(`${k}x${i}`, ...x), b = rnd(`${k}y${i}`, ...y), H = rnd(`${k}h${i}`, ...h), m = rnd(`${k}m${i}`, -0.35, 0.35) * H; return <path key={i} d={`M${a - H * 0.07} ${b}Q${a + m * 0.2} ${b - H * 0.6} ${a + m} ${b - H}Q${a + m * 0.5 + H * 0.08} ${b - H * 0.5} ${a + H * 0.07} ${b}Z`} fill={c[i % c.length]} />; })}</g>
);

export const Awan: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-95, 8, 34], [-48, -16, 48], [18, -34, 62], [80, -6, 44], [122, 12, 28]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b + 7} r={r} fill="#d3e0e8" />)}
    <path d="M-128 20H148Q146 46 110 46H-96Q-126 46-128 20Z" fill="#d3e0e8" />
    {[[-95, 8, 34], [-48, -16, 48], [18, -34, 62], [80, -6, 44], [122, 12, 28]].map(([a, b, r], i) => <circle key={i} cx={a - 4} cy={b - 3} r={r * 0.9} fill="#fffdf7" />)}
  </g>
);

/** Warung kayu, lebar sekitar 380 unit, alas di y=0. Anak = orang di jendela. */
export const Warung: React.FC<{ x: number; y: number; s: number; tutup?: boolean; children?: React.ReactNode }> = ({ x, y, s, tutup, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={235} ry={20} fill="#2c4a1c" opacity={0.45} />
    <rect x={-180} y={-250} width={360} height={250} fill="#c39a63" />
    {range(9).map((i) => <path key={i} d={`M${-180 + i * 40} -250V0`} stroke="#9c7544" strokeWidth={3} />)}
    <rect x={60} y={-250} width={120} height={250} fill="#6d4a28" opacity={0.25} />
    <rect x={-155} y={-196} width={180} height={112} fill="#3a2a22" />
    <clipPath id="jendela"><rect x={-155} y={-196} width={180} height={112} /></clipPath>
    <g clipPath="url(#jendela)">{children}</g>
    {!children && range(6).map((i) => <rect key={i} x={-146 + i * 29} y={-190} width={20} height={34} rx={3} fill={['#e2574c', '#f2c14e', '#4d9f8f'][i % 3]} />)}
    <rect x={-155} y={-196} width={180} height={112} fill="none" stroke="#7a5430" strokeWidth={9} />
    <rect x={-168} y={-86} width={206} height={17} fill="#8d6238" />
    {range(children ? 2 : 4).map((i) => <g key={i}><rect x={-150 + i * 24} y={-112} width={16} height={26} rx={4} fill={['#d9efe8', '#f0dcae'][i % 2]} opacity={0.95} /><rect x={-152 + i * 24} y={-117} width={20} height={7} fill="#c23f36" /></g>)}
    <rect x={66} y={-190} width={88} height={190} fill={tutup ? '#5f8f86' : '#33251e'} stroke="#7a5430" strokeWidth={8} />
    {tutup && <><path d="M80-176H140V-104H80ZM80-90H140V-14H80Z" fill="none" stroke="#416d66" strokeWidth={5} /><circle cx={136} cy={-96} r={6} fill="#f2c14e" /></>}
    <path d="M-222-244L-170-352H170L222-244Z" fill="#b3543a" /><path d="M60-352H170L222-244H90Z" fill="#8a3b29" />
    {range(12).map((i) => <path key={i} d={`M${-160 + i * 29} -350L${-208 + i * 38} -246`} stroke="#8a3b29" strokeWidth={4} opacity={0.7} />)}
    <g transform="rotate(-2)"><rect x={-112} y={-292} width={190} height={56} rx={5} fill="#f6e7c1" stroke="#6b4626" strokeWidth={5} /><text x={-17} y={-251} textAnchor="middle" fontFamily="PoppinsSub" fontSize={37} fill="#7b2f22">WARUNG</text></g>
  </g>
);
