import React from 'react';
import { AbsoluteFill, random } from 'remotion';
import { INK, Puff } from './lib';

export type Mood = 'day' | 'dusk' | 'night';
export type Cam = { x: number; y: number; z: number };

const P = {
  day: { sky: ['#5f9fc4', '#a9cdd0', '#f3e2ad'], cloud: ['#d8cfb8', '#f8f1de'], mt: ['#7f9f9c', '#6b8f7a'], leaf: ['#41692f', '#6f9a45'], dirt: ['#d3a75f', '#a97a3c'], wall: '#e4cf9f', roof: '#b4532f' },
  dusk: { sky: ['#3a2148', '#a03f45', '#f08a3c'], cloud: ['#a3505a', '#e08a68'], mt: ['#7a3d50', '#5d3040'], leaf: ['#3b3a2a', '#5d5a35'], dirt: ['#a4683d', '#64381f'], wall: '#b98058', roof: '#7e3427' },
  night: { sky: ['#0b1430', '#1c2f5c', '#48659a'], cloud: ['#2b3c66', '#40568a'], mt: ['#22345a', '#1b2b4a'], leaf: ['#14283a', '#234450'], dirt: ['#4f5f7c', '#232c44'], wall: '#5c6a86', roof: '#39324e' },
} as const;

/** satu lapisan parallax: depth 0 = jauh, 1 = bidang karakter, >1 = depan */
export const Layer: React.FC<{ cam: Cam; depth: number; blur?: number; children: React.ReactNode }> = ({ cam, depth, blur = 0, children }) => {
  const z = 1 + (cam.z - 1) * depth;
  return (
    <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ overflow: 'visible' }}>
        <g transform={`translate(540 960) scale(${z}) translate(${-540 - cam.x * depth} ${-960 - cam.y * depth})`}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

const Palm: React.FC<{ x: number; y: number; s: number; sway: number; c: readonly string[] }> = ({ x, y, s, sway, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-16 0C-6 -160 10 -280 44 -420L66 -414C40 -280 26 -150 24 0Z" fill="#8a6a48" stroke={INK} strokeWidth={8} />
    {[60, 130, 200, 270, 340].map((h) => (<path key={h} d={`M${-10 + h * 0.13} ${-h}q14 8 28 0`} stroke={INK} strokeWidth={4} fill="none" />))}
    <g transform={`translate(55 -418) rotate(${sway})`}>
      {[-172, -140, -100, -62, -28, 6, 186].map((a, i) => (
        <path key={a} transform={`rotate(${a})`} d="M0 0C60 -52 150 -44 216 26L186 14L178 32L150 8L138 28L112 4L98 24L74 4L58 20Z" fill={i % 2 ? c[0] : c[1]} stroke={INK} strokeWidth={6} />
      ))}
      {[[-16, 14], [12, 20], [0, 0]].map(([a, b], i) => (<circle key={i} cx={a} cy={b} r={17} fill="#a4702e" stroke={INK} strokeWidth={6} />))}
    </g>
  </g>
);

const Banana: React.FC<{ x: number; y: number; s: number; sway: number; c: readonly string[] }> = ({ x, y, s, sway, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-30 0L-18 -260H20L34 0Z" fill="#9aa35a" stroke={INK} strokeWidth={8} />
    <path d="M8 -250L16 -4" stroke="#737c3b" strokeWidth={9} />
    {[-168, -136, -108, -76, -44, -14].map((a, i) => (
      <g key={a} transform={`translate(0 -250) rotate(${a + sway * (1 + i * 0.2)})`}>
        <path d="M0 0C60 -66 210 -76 330 10C270 34 236 30 222 24L214 42L190 28C110 42 40 34 0 0Z" fill={i % 2 ? c[0] : c[1]} stroke={INK} strokeWidth={8} />
        <path d="M0 0Q160 -20 322 9" stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
      </g>
    ))}
  </g>
);

export const Yard: React.FC<{ f: number; cam: Cam; mood?: Mood; blur?: number; house?: boolean }> = ({ f, cam, mood = 'day', blur = 0, house = true }) => {
  const c = P[mood];
  const id = `sky-${mood}`;
  const sway = Math.sin(f * 0.05) * 1.6;
  const marks = [...Array(80)].map((_, i) => {
    const y = 1050 + random(`y${i}`) ** 1.4 * 900;
    const k = (y - 960) / 500;
    return { x: -200 + random(`x${i}`) * 1480, y, k, t: random(`t${i}`) };
  });
  return (
    <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>
      <Layer cam={cam} depth={0.12}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.sky.map((s, i) => (<stop key={s} offset={i * 0.48} stopColor={s} />))}</linearGradient>
          <radialGradient id="sun"><stop offset="0" stopColor="#fff6cf" stopOpacity=".95" /><stop offset=".25" stopColor="#ffe9a0" stopOpacity=".55" /><stop offset="1" stopColor="#ffe9a0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect x={-300} y={-300} width={1700} height={1500} fill={`url(#${id})`} />
        <circle cx={760} cy={650} r={420} fill="url(#sun)" opacity={mood === 'night' ? 0.25 : 1} />
        {mood === 'night' && <g><circle cx={250} cy={330} r={260} fill="url(#sun)" opacity={0.4} /><circle cx={250} cy={330} r={82} fill="#f4f0d6" /><circle cx={222} cy={310} r={16} fill="#d8d3b4" /><circle cx={276} cy={356} r={22} fill="#d8d3b4" />{[...Array(26)].map((_, i) => <circle key={i} cx={random(`sx${i}`) * 1080} cy={random(`sy${i}`) * 700} r={2 + random(`sr${i}`) * 3} fill="#fff" opacity={0.7} />)}</g>}
        {[[130, 330, 1.1], [760, 190, 1.35], [560, 520, 0.7]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x + f * 0.35 * s} ${y}) scale(${s})`}>
            <Puff c={[[0, 0, 54], [70, -34, 70], [150, -8, 60], [214, 10, 40], [-54, 14, 34]]} base={c.cloud[0]} light={c.cloud[1]} sw={0} />
          </g>
        ))}
      </Layer>
      <Layer cam={cam} depth={0.3}>
        <path d="M-300 1060V860L-60 760L150 640L230 690L330 800L520 870L700 780L860 700L1000 800L1400 880V1060Z" fill={c.mt[0]} />
        <path d="M-300 1060V930C-100 880 140 850 330 900C560 950 800 860 1000 880C1160 900 1300 860 1400 900V1060Z" fill={c.mt[1]} />
      </Layer>
      <Layer cam={cam} depth={0.6}>
        <Palm x={430} y={1010} s={1.12} sway={sway} c={c.leaf} />
        <Palm x={1010} y={1000} s={0.85} sway={-sway} c={c.leaf} />
        <Puff base={c.leaf[0]} light={c.leaf[1]} c={[[300, 960, 60], [380, 930, 74], [480, 960, 66], [570, 924, 80], [670, 956, 66], [760, 930, 72], [860, 960, 70], [950, 930, 80], [1060, 950, 80], [1160, 930, 90]]} />
        {house && (
          <g strokeLinejoin="round">
            <rect x={-260} y={700} width={540} height={330} fill={c.wall} stroke={INK} strokeWidth={9} />
            {[...Array(13)].map((_, i) => (<path key={i} d={`M${-250 + i * 42} 704V1026`} stroke={INK} strokeWidth={3} opacity={0.28} />))}
            <rect x={-260} y={700} width={540} height={52} fill={INK} opacity={0.28} />
            <rect x={70} y={790} width={130} height={150} fill="#3c4a50" stroke={INK} strokeWidth={9} />
            <path d="M135 790V940M70 864H200" stroke="#8b5a32" strokeWidth={12} />
            <clipPath id="roof"><path d="M-300 720L-190 520H220L340 720Z" /></clipPath>
            <path d="M-300 720L-190 520H220L340 720Z" fill={c.roof} stroke={INK} strokeWidth={10} />
            {[570, 620, 670].map((y, r) => (
              <path key={y} clipPath="url(#roof)" d={[...Array(18)].map((_, i) => `M${-250 + i * 38 - r * 8} ${y}q19 22 38 0`).join('')} stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
            ))}
          </g>
        )}
      </Layer>
      <Layer cam={cam} depth={0.8}>
        <defs><linearGradient id={`d-${mood}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.dirt[0]} /><stop offset="1" stopColor={c.dirt[1]} /></linearGradient></defs>
        <Banana x={990} y={1060} s={1.15} sway={sway} c={c.leaf} />
        <g strokeLinejoin="round">
          {[...Array(13)].map((_, i) => (
            <g key={i}>
              <path d={`M${290 + i * 84} 1046V${866 + (i % 3) * 9}l18 -14l18 14V1046Z`} fill={i % 2 ? '#c2a25a' : '#d0b26b'} stroke={INK} strokeWidth={7} />
              <path d={`M${292 + i * 84} ${930 + (i % 3) * 6}h32`} stroke={INK} strokeWidth={4} opacity={0.6} />
            </g>
          ))}
          <path d="M270 906H1500V930H270ZM270 984H1500V1008H270Z" fill="#a98a48" stroke={INK} strokeWidth={6} />
        </g>
      </Layer>
      <Layer cam={cam} depth={1}>
        <path d="M-500 1040Q200 1018 560 1034T1600 1030V2500H-500Z" fill={`url(#d-${mood})`} />
        <path d="M-500 1040Q200 1018 560 1034T1600 1030" fill="none" stroke={INK} strokeWidth={6} opacity={0.6} />
        <ellipse cx={420} cy={1130} rx={420} ry={26} fill={INK} opacity={0.1} />
        {marks.map((m, i) =>
          m.t < 0.45 ? (
            <path key={i} d={`M${m.x} ${m.y}h${34 * m.k + 14}`} stroke={INK} strokeWidth={4} opacity={0.2} strokeLinecap="round" />
          ) : m.t < 0.72 ? (
            <ellipse key={i} cx={m.x} cy={m.y} rx={6 + 9 * m.k} ry={4 + 5 * m.k} fill={c.dirt[0]} stroke={INK} strokeWidth={4} opacity={0.75} />
          ) : (
            <path key={i} transform={`translate(${m.x} ${m.y}) scale(${0.5 + m.k * 0.5})`} d="M-22 0L-30 -34L-12 -8L-6 -52L4 -8L20 -40L18 0Z" fill={c.leaf[1]} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          ),
        )}
      </Layer>
    </AbsoluteFill>
  );
};

/** rumput gelap paling depan */
export const Foreground: React.FC<{ f: number; cam: Cam; h?: number; blur?: number }> = ({ f, cam, h = 250, blur = 0 }) => (
  <Layer cam={cam} depth={1.35} blur={blur}>
    {[...Array(74)].map((_, i) => {
      const x = -160 + i * 19 + random(`gx${i}`) * 16;
      const H = h * (0.45 + random(`gh${i}`) * 0.6);
      const lean = (random(`gl${i}`) - 0.5) * 120 + Math.sin(f * 0.07 + i * 0.4) * 9;
      return <path key={i} d={`M${x - 13} 2060Q${x + lean * 0.2} ${1960 - H * 0.5} ${x + lean} ${1960 - H}Q${x + lean * 0.4 + 14} ${1960 - H * 0.4} ${x + 13} 2060Z`} fill={i % 3 ? '#3a3a1c' : '#55531f'} stroke="#1c1a0c" strokeWidth={5} />;
    })}
  </Layer>
);

export const Vignette: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 74% 66% at 50% 48%, rgba(12,6,2,0) 42%, rgba(12,6,2,${0.36 * k}) 78%, rgba(12,6,2,${0.74 * k}) 118%)` }} />
);
