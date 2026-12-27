/** Kecoa (atas, samping, depan), sandal, dan kaki bersandal. */
import React, { useId } from 'react';
import { range, rnd } from './kit';
import { S, useT } from './alat';

type XY = [number, number];
export const CK = { a: '#a3522a', t: '#c97a3f', g: '#6b2f17', o: '#3d190b', k: '#dba35f', kg: '#b57a3e' };
const kunci = () => useId().replace(/:/g, '');
/** satu kaki berduri: pangkal, lutut, pergelangan, ujung */
const Kaki: React.FC<{ p: XY[]; w: number; gelap?: boolean; duri?: 1 | -1 }> = ({ p, w, gelap, duri = 1 }) => {
  const [a, b, c, d] = p, m = gelap ? CK.g : CK.a, L = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, ux = (c[0] - b[0]) / L, uy = (c[1] - b[1]) / L;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${a}L${b}`} stroke={CK.o} strokeWidth={w + 3} /><path d={`M${b}L${c}`} stroke={CK.o} strokeWidth={w * 0.62 + 3} /><path d={`M${c}L${d}`} stroke={CK.o} strokeWidth={w * 0.4 + 2} />
      {range(5).map((i) => { const u = (0.18 + i * 0.17) * L, z = duri * (i % 2 ? 1 : -1); return <path key={i} d={`M${b[0] + ux * u} ${b[1] + uy * u}l${ux * 9 - uy * 13 * z} ${uy * 9 + ux * 13 * z}`} stroke={CK.o} strokeWidth={w * 0.17} />; })}
      <path d={`M${a}L${b}`} stroke={m} strokeWidth={w} /><path d={`M${b}L${c}`} stroke={m} strokeWidth={w * 0.62} /><path d={`M${c}L${d}`} stroke={m} strokeWidth={w * 0.4} />
      {!gelap && <path d={`M${a}L${b}`} stroke={CK.t} strokeWidth={w * 0.3} opacity={0.8} />}
    </g>
  );
};
/** antena panjang yang bergoyang */
const Antena: React.FC<{ x: number; y: number; a: number; n?: number; l?: number; w?: number; f: number }> = ({ x, y, a, n = 14, l = 19, w = 5, f }) => {
  let px = x, py = y, q = a; const t = useT(), P: XY[] = [[x, y]];
  for (let i = 0; i < n; i++) { q += (S(t * 5 + f + i * 0.4) * 5 + 2.4 * Math.sign(a || 1)) * 0.0175 * 1.2; px += Math.sin(q) * l; py -= Math.cos(q) * l; P.push([px, py]); }
  return <><path d={`M${P.join('L')}`} stroke={CK.o} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${P.slice(0, 6).join('L')}`} stroke={CK.a} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" /></>;
};

/** Tampak atas, kepala ke atas layar. Badan sekitar 130 x 320. fase = langkah lari, gepeng 0-1 */
export const KecoaAtas: React.FC<{ x: number; y: number; s: number; r?: number; fase?: number; gepeng?: number; kepala?: boolean; bayang?: boolean; antena?: boolean; children?: React.ReactNode }> = ({ x, y, s, r = 0, fase, gepeng = 0, kepala = true, bayang = true, antena = true, children }) => {
  const id = kunci(), t = useT(), ay = (i: number) => (fase === undefined ? S(t * 3 + i * 2) * 1.5 : S(fase + (i % 2 ? Math.PI : 0)) * 17);
  const K: XY[][] = [[[34, -74], [92, -104], [118, -176], [112, -200]], [[46, -22], [120, -26], [176, 26], [194, 50]], [[44, 26], [112, 66], [158, 172], [176, 208]]];
  const sayap = 'M-4-70C-52-66-70-20-68 40C-66 104-44 158-14 176C14 160 24 100 22 30C20-20 12-54-4-70Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {bayang && <ellipse cx={14} cy={36} rx={104} ry={168} fill="url(#bay)" />}
      <g transform={`scale(${1 + gepeng * 0.24} ${1 + gepeng * 0.05})`}>
        {[-1, 1].map((z) => K.map((p, i) => <g key={`${z}${i}`} transform={`scale(${z} 1) rotate(${ay(i + (z > 0 ? 0 : 1)) * (i === 0 ? -1 : 1)} ${p[0]})`}><Kaki p={p} w={i === 2 ? 17 : 14} /></g>))}
        {[-1, 1].map((z) => <path key={z} d={`M${z * 22} 156L${z * 42} 206`} stroke={CK.o} strokeWidth={11} strokeLinecap="round" />)}
        <clipPath id={`${id}p`}><path d="M0-80C60-76 74-20 72 40C70 110 40 180 0 184C-40 180-70 110-72 40C-74-20-60-76 0-80Z" /></clipPath>
        <g clipPath={`url(#${id}p)`}><rect x={-90} y={-90} width={180} height={290} fill={CK.k} />{range(9).map((i) => <path key={i} d={`M-90 ${-40 + i * 27}Q0 ${-18 + i * 27} 90 ${-40 + i * 27}`} stroke={CK.g} strokeWidth={6} fill="none" />)}<path d="M20-90H90V200H20Z" fill={CK.g} opacity={0.35} /></g>
        <path d="M0-80C60-76 74-20 72 40C70 110 40 180 0 184C-40 180-70 110-72 40C-74-20-60-76 0-80Z" fill="none" stroke={CK.o} strokeWidth={4} />
        {([1, -1] as const).map((z) => (
          <g key={z} transform={`scale(${z} 1)`}>
            <clipPath id={`${id}s${z}`}><path d={sayap} /></clipPath><path d={sayap} fill={z > 0 ? CK.a : '#8f4522'} />
            <g clipPath={`url(#${id}s${z})`}><path d="M-80-80H-46C-60-20-58 80-30 190H-80Z" fill={CK.t} opacity={0.85} />{range(9).map((i) => <path key={i} d={`M${-8 + i * 0.6}-66C${-16 - i * 5} ${-20 + i * 8} ${-20 - i * 5} ${60 + i * 8} ${-4 - i * 5} ${176 - i * 6}`} stroke={CK.g} strokeWidth={2.6} fill="none" opacity={0.75} />)}<path d="M-44-44C-54 0-52 56-40 104" stroke="#f0b277" strokeWidth={9} fill="none" opacity={0.75} strokeLinecap="round" /></g>
            <path d={sayap} fill="none" stroke={CK.o} strokeWidth={3.5} />
          </g>
        ))}
        {children}
        {kepala && <>{antena && [-1, 1].map((z) => <Antena key={z} x={z * 13} y={-146} a={z * 0.45} f={z} />)}
          <ellipse cy={-134} rx={30} ry={24} fill={CK.g} stroke={CK.o} strokeWidth={3} />{[-1, 1].map((z) => <g key={z}><ellipse cx={z * 23} cy={-138} rx={9} ry={14} fill="#170a05" transform={`rotate(${z * 22} ${z * 23} -138)`} /><circle cx={z * 23 - 3} cy={-144} r={3.4} fill="#ffe6bd" /></g>)}</>}
        {!kepala && <ellipse cy={-128} rx={17} ry={11} fill="#e8c48b" stroke={CK.g} strokeWidth={3} />}
        <path d="M0-134C44-134 66-108 64-84C62-62 34-54 0-54C-34-54-62-62-64-84C-66-108-44-134 0-134Z" fill={CK.k} stroke={CK.o} strokeWidth={4} />
        <path d="M-6-122C-40-122-52-102-44-84C-36-70-14-74-6-88ZM6-122C40-122 52-102 44-84C36-70 14-74 6-88Z" fill={CK.g} /><path d="M-46-112Q-26-128 0-128" stroke="#fbe0b0" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** kepala tampak samping, leher di 0,0, menghadap kanan */
export const KepalaKecoa: React.FC<{ kedip?: number; antena?: boolean; lirik?: number }> = ({ kedip = 0.35, antena = true, lirik = 0 }) => {
  const id = kunci(), t = useT(), e = 'M10-30C26-34 40-22 38-6C36 8 20 10 12 0C4-10 2-26 10-30Z';
  return (
    <g>
      {antena && <><Antena x={36} y={-22} a={0.75} f={1} w={5.5} /><Antena x={40} y={-14} a={1.15} f={2.4} w={5.5} /></>}
      <path d={`M36 ${34}Q${58 + S(t * 9) * 4} 44 ${50 + S(t * 9) * 5} 64M22 40Q${36 + S(t * 9 + 2) * 4} 54 ${26 + S(t * 9 + 2) * 5} 72`} stroke={CK.g} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M-14-26C0-46 36-42 48-18C58 6 46 36 28 44C10 46-8 30-14 8Z" fill={CK.a} stroke={CK.o} strokeWidth={4} /><path d="M30 44C46 30 54 14 46-16C38 10 22 30 6 38Z" fill={CK.g} opacity={0.6} /><path d="M18 24L42 18" stroke={CK.o} strokeWidth={3} />
      <clipPath id={id}><path d={e} /></clipPath><path d={e} fill="#ffe9bb" />
      <g clipPath={`url(#${id})`}><circle cx={24 + lirik * 7} cy={-10} r={11} fill="#1a0b05" /><circle cx={20 + lirik * 7} cy={-15} r={3.6} fill="#fff" /><path d={`M0-40H50V${-32 + kedip * 40}Q24 ${-26 + kedip * 40} 0 ${-34 + kedip * 40}Z`} fill={CK.g} /></g><path d={e} fill="none" stroke={CK.o} strokeWidth={3.5} />
    </g>
  );
};
/** Tampak samping menghadap kanan, telapak di y=0, badan x -190 sampai 130, tinggi sekitar 135.
 *  pipih 0-1 = ketindih, mati = telentang, lubang 0-1 = lubang napas menyala, xray = isi badan kelihatan */
export const KecoaSamping: React.FC<{ k: string; x: number; y: number; s: number; r?: number; flip?: boolean; fase?: number; pipih?: number; kepala?: boolean; kedip?: number; lirik?: number; mati?: boolean; lubang?: number; xray?: boolean; plester?: number; bayang?: boolean; dongak?: number; antena?: boolean }> = ({ k, x, y, s, r = 0, flip, fase, pipih = 0, kepala = true, kedip, lirik, mati, lubang = 0, xray, plester = 0, bayang = true, dongak = 0, antena = true }) => {
  const id = kunci(), t = useT();
  const kaki = (dx: number, gelap: boolean) => {
    const B: [XY, XY, XY, XY][] = [[[74, -66], [104, -104], [142, -22], [164, 0]], [[14, -62], [4, -118], [30, -26], [56, 0]], [[-46, -62], [-104, -112], [-128, -26], [-168, 0]]];
    return B.map((p, i) => {
      const f = fase === undefined ? 0 : fase + (i % 2 ? Math.PI : 0) + (gelap ? Math.PI : 0), g = fase === undefined ? 0 : S(f) * 30, u = fase === undefined ? 0 : Math.max(0, Math.cos(f)) * 24, ge = mati ? S(t * 7 + i * 2 + (gelap ? 1 : 0)) * 6 : 0;
      const q = p.map(([a, b], j): XY => j === 0 ? [a + dx, b] : mati ? [p[0][0] + dx + (a - p[0][0]) * [0, 0.7, 0.45, 0.2][j] + ge * j, b * [1, 1, 0.9, 0.85][j]] : [a + dx + g * [0, 0.35, 0.9, 1][j], b - u * [0, 0.4, 0.9, 1][j]]);
      return <Kaki key={i} p={q} w={i === 2 ? 17 : 14} gelap={gelap} duri={i === 2 ? -1 : 1} />;
    });
  };
  const badan = 'M-190-84C-150-134-60-146 30-138C92-134 128-112 130-88C128-66 90-50 30-46C-60-42-150-50-190-84Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      {bayang && <ellipse cx={-10} cy={2} rx={200 + pipih * 40} ry={15} fill="url(#bay)" />}
      <g transform={mati ? 'translate(0 -138) scale(1 -1)' : `scale(${1 + pipih * 0.2} ${1 - pipih * 0.66}) rotate(${-dongak} -120 0)`}>
        {kaki(16, true)}
        <path d="M-176-84L-226-106M-170-76L-222-80" stroke={CK.o} strokeWidth={10} strokeLinecap="round" />
        {kepala ? <g transform="translate(122 -84)"><KepalaKecoa kedip={kedip} lirik={lirik} antena={antena} /></g> : <g transform="translate(126 -86)"><path d="M-14-18Q18-20 20 0Q18 18-14 18Z" fill="#e8c48b" stroke={CK.g} strokeWidth={4} /><ellipse cx={12} rx={6} ry={11} fill="#c99a5a" />{plester > 0 && <g transform={`translate(14 0) scale(${plester})`}><rect x={-34} y={-13} width={68} height={26} rx={13} fill="#f3cfa4" stroke="#b07f50" strokeWidth={3} transform="rotate(72)" /><rect x={-11} y={-12} width={22} height={24} fill="#fff4df" transform="rotate(72)" /></g>}</g>}
        <clipPath id={id}><path d={badan} /></clipPath>
        <g clipPath={`url(#${id})`} opacity={xray ? 0.42 : 1}>
          <rect x={-210} y={-160} width={360} height={130} fill={CK.k} />
          {range(9).map((i) => <path key={i} d={`M${-168 + i * 28}-160Q${-150 + i * 28}-90 ${-172 + i * 28}-30`} stroke={CK.kg} strokeWidth={6} fill="none" />)}
          <path d="M-210-66Q-40-44 150-70V-20H-210Z" fill={CK.g} opacity={0.45} />
          {!xray && <><path d="M-210-82C-120-76 0-82 66-100V-170H-210Z" fill={CK.a} /><path d="M-210-82C-120-76 0-82 66-100" stroke={CK.o} strokeWidth={4} fill="none" />{range(6).map((i) => <path key={i} d={`M60 ${-136 + i * 6}C0 ${-132 + i * 8}-100 ${-126 + i * 8}-190 ${-92 + i * 2}`} stroke={CK.g} strokeWidth={3} fill="none" opacity={0.7} />)}<path d="M36-130C-30-136-90-132-136-116" stroke="#f0b277" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} /></>}
        </g>
        <path d={badan} fill="none" stroke={CK.o} strokeWidth={5} />
        <g opacity={xray ? 0.45 : 1}><path d="M52-140C100-142 142-116 138-86C134-70 112-62 88-62C66-74 50-104 52-140Z" fill={CK.k} stroke={CK.o} strokeWidth={5} /><path d="M72-126C100-124 118-106 116-90C102-86 84-96 72-126Z" fill={CK.g} /><path d="M66-132Q104-132 124-108" stroke="#fbe0b0" strokeWidth={6} fill="none" opacity={0.85} strokeLinecap="round" /></g>
        {xray && <g clipPath={`url(#${id})`}>
          <path d="M-190-92C-120-122 20-126 130-98" stroke="#fdf3a8" strokeWidth={24} fill="none" opacity={0.75} /><path d="M-190-66C-120-52 20-54 130-76" stroke="#fdf3a8" strokeWidth={30} fill="none" opacity={0.45} />
          {range(12).map((i) => { const u = ((t * 0.07 + i / 12) % 1), a = -186 + u * 312; return <g key={i}><ellipse cx={a} cy={-96 - S(u * 3.14) * 20} rx={11} ry={8} fill="#d8b52e" /><ellipse cx={-a - 58} cy={-68 + S(u * 3.14) * 12} rx={12} ry={8} fill="#d8b52e" opacity={0.8} /></g>; })}
        </g>}
        {(lubang > 0) && range(8).map((i) => { const a = -150 + i * 29, b = -66 + Math.abs(i - 3.8) * -1.6, z = 0.4 + 0.6 * Math.abs(S(t * 4 + i * 0.5)); return <g key={i} opacity={lubang}><ellipse cx={a} cy={b} rx={13} ry={10.500} fill="#fff1c9" /><ellipse cx={a} cy={b} rx={8.500 * (0.6 + 0.4 * z)} ry={7.500 * z} fill="#1a0a05" /></g>; })}
        {kaki(0, false)}
      </g>
    </g>
  );
};
/** Muka dari depan, sangat dekat. Dagu y=230, lebar kepala sekitar 400 */
export const KecoaDepan: React.FC<{ x: number; y: number; s: number; kedip?: number; lirik?: XY; r?: number }> = ({ x, y, s, kedip = 0.4, lirik = [0, 0], r = 0 }) => {
  const id = kunci(), t = useT(), m = S(t * 8);
  const kep = 'M0-210C120-214 206-150 204-50C202 60 120 190 0 230C-120 190-202 60-204-50C-206-150-120-214 0-210Z', e = 'M66-150C120-180 192-130 190-50C188 10 140 40 104 14C70-10 40-120 66-150Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[-1, 1].map((z) => <g key={z} transform={`scale(${z} 1)`}><Kaki p={[[150, 90], [330, 20], [392, 260], [440, 330]]} w={48} /></g>)}
      <path d="M0-330C250-330 380-200 372-40C364 90 210 150 0 150C-210 150-364 90-372-40C-380-200-250-330 0-330Z" fill={CK.k} stroke={CK.o} strokeWidth={9} /><path d="M-40-290C-210-280-300-180-280-60C-250 40-120 20-60-80ZM40-290C210-280 300-180 280-60C250 40 120 20 60-80Z" fill={CK.g} /><path d="M-310-130C-270-240-160-300-30-306" stroke="#fbe0b0" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.8} />
      {[-1, 1].map((z) => <Antena key={z} x={z * 52} y={-120} a={z * 0.36} n={17} l={44} w={15} f={z * 1.3} />)}
      {[-1, 1].map((z) => <g key={`p${z}`} stroke={CK.g} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${z * 60} 170L${z * (120 + m * 6)} 240L${z * (96 + m * 14)} 310`} strokeWidth={22} /><path d={`M${z * 26} 200L${z * (52 - m * 6)} 262L${z * (32 - m * 10)} 310`} strokeWidth={17} stroke={CK.a} /></g>)}
      <clipPath id={id}><path d={kep} /></clipPath><g clipPath={`url(#${id})`}><path d={kep} fill={CK.a} /><path d="M40-220C120-80 100 120 0 240H220V-220Z" fill={CK.g} opacity={0.5} /><path d="M-60 60Q0 40 60 60L40 150Q0 164-40 150Z" fill={CK.t} /><path d="M-60 60Q0 40 60 60" stroke={CK.o} strokeWidth={6} fill="none" /></g>
      <path d={`M-40 150Q0 168 40 150L30 ${206 + m * 5}Q0 ${222 + m * 5}-30 ${206 + m * 5}Z`} fill={CK.k} stroke={CK.o} strokeWidth={5} /><path d={kep} fill="none" stroke={CK.o} strokeWidth={8} />
      {[-1, 1].map((z) => <g key={`m${z}`} transform={`scale(${z} 1)`}><clipPath id={`${id}${z + 1}`}><path d={e} /></clipPath><path d={e} fill="#ffe9bb" /><g clipPath={`url(#${id}${z + 1})`}><circle cx={122 + lirik[0] * 26 * z} cy={-62 + lirik[1] * 26} r={44} fill="#1a0b05" /><circle cx={108 + lirik[0] * 26 * z} cy={-82 + lirik[1] * 26} r={13} fill="#fff" /><path d={`M30-200H210V${-150 + kedip * 180}Q120 ${-130 + kedip * 180} 30 ${-176 + kedip * 180}Z`} fill={CK.g} /></g><path d={e} fill="none" stroke={CK.o} strokeWidth={8} /><circle cx={52} cy={-120} r={19} fill={CK.k} stroke={CK.o} strokeWidth={6} /></g>)}
    </g>
  );
};

/** Sandal jepit dari atas, jari ke atas layar. 150 x 380, tumit di y=190 */
export const Sandal: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => {
  const sol = 'M-6-190C46-194 80-150 76-92C72-40 58 10 60 70C64 140 48 190 2 190C-46 190-62 140-58 70C-54 10-78-40-78-96C-78-150-50-188-6-190Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={sol} fill="#1f4f86" transform="translate(7 8)" /><path d={sol} fill="#f6f1e2" stroke="#1f4f86" strokeWidth={4} /><path d="M20-188C60-180 80-140 76-92C72-40 58 10 60 70C64 140 48 190 2 190C40 150 34 60 38-10C44-80 50-140 20-188Z" fill="#cfc6ad" opacity={0.7} />
      {range(26).map((i) => <path key={i} d={`M${rnd(`sa${i}`, -48, 34)} ${rnd(`sb${i}`, -150, 160)}h14`} stroke="#d9cfb4" strokeWidth={5} strokeLinecap="round" />)}
      <path d="M-4-128C-24-90-62-60-70-14M-4-128C20-90 60-60 66-14" stroke="#123a66" strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M-4-128C-24-90-62-60-70-14M-4-128C20-90 60-60 66-14" stroke="#2f78c0" strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M-14-110C-34-84-56-60-64-30" stroke="#8cc0ea" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={-4} cy={-130} r={13} fill="#123a66" />
    </g>
  );
};
/** kaki bersandal tampak samping, telapak sandal di y=0, jari ke kanan */
export const KakiSandal: React.FC<{ x: number; y: number; s: number; r?: number; celana?: string[] }> = ({ x, y, s, r = 0, celana = ['#51698a', '#3a4f6d'] }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-190-66C-200-150-170-190-160-260L-150-1500H20L4-300C10-220 60-180 130-150C196-124 226-100 224-66Z" fill="#cf9566" stroke="#7d4d2e" strokeWidth={4} /><path d="M-60-1500H20L4-300C10-220 60-180 130-150C196-124 226-100 224-66H60C40-140-40-200-50-300Z" fill="#b0774c" opacity={0.55} />
    {range(4).map((i) => <path key={i} d={`M${206 - i * 22} ${-68 - i * 3}q${-2 - i} -18 ${-16} -30`} stroke="#7d4d2e" strokeWidth={4} fill="none" strokeLinecap="round" />)}<path d="M204-104q18 4 18 22q-14 2-24-6Z" fill="#f3d9bd" /><circle cx={-118} cy={-190} r={17} fill="#dba679" opacity={0.8} />
    <path d="M-190-330L-160-1700H44L40-320Q-70-296-190-330Z" fill={celana[0]} /><path d="M-40-1700H44L40-320Q0-310-46-308Z" fill={celana[1]} />
    <path d="M-206-70H214Q240-68 236-44L230-24H-204Q-222-46-206-70Z" fill="#f6f1e2" stroke="#8d8364" strokeWidth={3} /><path d="M-206-30H232L222-4Q216 0 204 0H-190Q-204 0-206-12Z" fill="#2f78c0" stroke="#123a66" strokeWidth={4} />
    <path d="M-40-66C0-150 70-170 128-140L176-92" stroke="#123a66" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-40-66C0-150 70-170 128-140L176-92" stroke="#2f78c0" strokeWidth={21} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
