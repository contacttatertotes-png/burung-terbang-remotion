/** Kecoa (atas, samping, depan), sandal, dan kaki bersandal. */
import React, { useId } from 'react';
import { range, rnd } from './kit';
import { S, useT } from './alat';

type XY = [number, number];
export const CK = { a: '#94421d', t: '#c4702f', g: '#54210f', o: '#2f1207', k: '#d49a55', kg: '#8a4d22', p: '#b5682f' };
const kunci = () => useId().replace(/:/g, '');
/** satu kaki berduri: pangkal, lutut, pergelangan, ujung */
const Kaki: React.FC<{ p: XY[]; w: number; gelap?: boolean; duri?: 1 | -1 }> = ({ p, w, gelap, duri = 1 }) => {
  const [a, b, c, d] = p, m = gelap ? CK.g : CK.a, L = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, ux = (c[0] - b[0]) / L, uy = (c[1] - b[1]) / L;
  const F = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, fx = (b[0] - a[0]) / F, fy = (b[1] - a[1]) / F, T = Math.hypot(d[0] - c[0], d[1] - c[1]) || 1, tx = (d[0] - c[0]) / T, ty = (d[1] - c[1]) / T;
  const f = (u: number, n: number) => `${a[0] + fx * F * u - fy * n * w} ${a[1] + fy * F * u + fx * n * w}`;
  // paha gemuk di tengah, tulang kering kurus berduri, telapak tipis bercakar
  const paha = `M${f(0, 0.42)}C${f(0.25, 0.78)} ${f(0.65, 0.66)} ${f(1, 0.34)}Q${f(1.09, 0)} ${f(1, -0.34)}C${f(0.65, -0.66)} ${f(0.25, -0.78)} ${f(0, -0.42)}Z`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${d}l${tx * 7 - ty * 7} ${ty * 7 + tx * 7}M${d}l${tx * 9 + ty * 5} ${ty * 9 - tx * 5}`} stroke={CK.o} strokeWidth={w * 0.16} />
      {range(7).map((i) => { const u = (0.14 + i * 0.13) * L, z = duri * (i % 2 ? 1 : -1); return <path key={i} d={`M${b[0] + ux * u} ${b[1] + uy * u}l${ux * 0.75 * w - uy * 0.85 * w * z} ${uy * 0.75 * w + ux * 0.85 * w * z}`} stroke={CK.o} strokeWidth={w * 0.15} />; })}
      <path d={`M${b}L${c}`} stroke={CK.o} strokeWidth={w * 0.52 + 3} /><path d={`M${c}L${d}`} stroke={CK.o} strokeWidth={w * 0.3 + 2} />
      <path d={`M${b}L${c}`} stroke={m} strokeWidth={w * 0.52} /><path d={`M${c}L${d}`} stroke={m} strokeWidth={w * 0.3} />
      <path d={paha} fill={m} stroke={CK.o} strokeWidth={Math.max(2.4, w * 0.16)} />{!gelap && <path d={`M${f(0.12, -0.2)}L${f(0.85, -0.12)}`} stroke={CK.t} strokeWidth={w * 0.26} opacity={0.8} />}
    </g>
  );
};
/** antena panjang yang bergoyang */
const Antena: React.FC<{ x: number; y: number; a: number; n?: number; l?: number; w?: number; f: number }> = ({ x, y, a, n = 14, l = 19, w = 5, f }) => {
  let px = x, py = y, q = a; const t = useT(), P: XY[] = [[x, y]];
  for (let i = 0; i < n; i++) { q += (S(t * 5 + f + i * 0.4) * 5 + 2.4 * Math.sign(a || 1)) * 0.0175 * 1.2; px += Math.sin(q) * l; py -= Math.cos(q) * l; P.push([px, py]); }
  return <><path d={`M${P.join('L')}`} stroke={CK.o} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${P.slice(0, 6).join('L')}`} stroke={CK.a} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" /></>;
};

/** Tampak atas (kecoa rumah Amerika), kepala ke atas layar, sekitar 140 x 370. Kepala ngumpet di bawah perisai,
 *  sayap lurus menutup badan dan saling tumpang. fase = langkah lari, gepeng 0-1 */
export const KecoaAtas: React.FC<{ x: number; y: number; s: number; r?: number; fase?: number; gepeng?: number; kepala?: boolean; bayang?: boolean; antena?: boolean; children?: React.ReactNode }> = ({ x, y, s, r = 0, fase, gepeng = 0, kepala = true, bayang = true, antena = true, children }) => {
  const id = kunci(), t = useT(), ay = (i: number) => (fase === undefined ? S(t * 3 + i * 2) * 1.5 : S(fase + (i % 2 ? Math.PI : 0)) * 15);
  const K: XY[][] = [[[34, -92], [92, -132], [112, -196], [104, -232]], [[44, -48], [118, -56], [176, 6], [206, 40]], [[42, -10], [114, 46], [172, 158], [196, 224]]];
  const perut = 'M-58-60C-74-10-76 60-70 116C-62 164-34 196 0 200C34 196 62 164 70 116C76 60 74-10 58-60Z';
  const sayap = 'M0-76C34-80 58-70 63-42C71 6 72 70 65 128C59 176 36 212 6 216C-34 214-58 178-65 128C-72 70-71 6-63-42C-58-70-34-80 0-76Z';
  const kiri = 'M0-76C-34-80-58-70-63-42C-71 6-72 70-65 128C-58 178-34 214 6 216C28 196 32 130 24 60C18 6 8-44 0-76Z';
  const perisai = 'M0-150C34-151 62-126 68-98C71-78 52-62 0-60C-52-62-71-78-68-98C-62-126-34-151 0-150Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {bayang && <ellipse cx={16} cy={44} rx={108} ry={186} fill="url(#bay)" />}
      <g transform={`scale(${1 + gepeng * 0.24} ${1 + gepeng * 0.05})`}>
        {[-1, 1].map((z) => K.map((p, i) => <g key={`${z}${i}`} transform={`scale(${z} 1) rotate(${ay(i + (z > 0 ? 0 : 1)) * (i === 0 ? -1 : 1)} ${p[0]})`}><Kaki p={p} w={[15, 17, 20][i]} /></g>))}
        {/* cerci: dua ekor pendek beruas */}
        {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 34} 176) rotate(${z * -30})`}><path d="M-7 0L-5 44Q0 60 5 44L7 0Z" fill={CK.g} stroke={CK.o} strokeWidth={3} strokeLinejoin="round" />{[14, 25, 36].map((q) => <path key={q} d={`M-6 ${q}H6`} stroke={CK.p} strokeWidth={2.4} />)}</g>)}
        <clipPath id={`${id}p`}><path d={perut} /></clipPath><path d={perut} fill={CK.p} /><g clipPath={`url(#${id}p)`}>{range(9).map((i) => <path key={i} d={`M-90 ${-34 + i * 26}H90`} stroke={CK.g} strokeWidth={5} />)}</g><path d={perut} fill="none" stroke={CK.o} strokeWidth={4} />
        <clipPath id={`${id}s`}><path d={sayap} /></clipPath><clipPath id={`${id}k`}><path d={kiri} /></clipPath>
        <path d={sayap} fill={CK.a} />
        <g clipPath={`url(#${id}s)`} fill="none"><path d="M54-80C64 0 66 90 50 190L90 200V-80Z" fill={CK.t} opacity={0.8} />
          {range(7).map((i) => <path key={i} d={`M${14 + i * 2}-74C${24 + i * 6} ${-20 + i * 4} ${30 + i * 7} ${70 + i * 4} ${26 + i * 6} ${212 - i * 14}`} stroke={CK.g} strokeWidth={2.2} opacity={0.7} />)}<path d="M4-72C36-40 40 0 26 34" stroke={CK.g} strokeWidth={3} /><path d="M10-66C30 10 38 130 20 214L4 216C36 150 26 0 4-76Z" fill={CK.o} opacity={0.35} /></g>
        <path d={sayap} fill="none" stroke={CK.o} strokeWidth={4} />
        <path d={kiri} fill="#a14a21" />
        <g clipPath={`url(#${id}k)`} fill="none"><path d="M-54-80C-64 0-66 90-50 190L-90 200V-80Z" fill={CK.t} opacity={0.9} />
          {range(10).map((i) => <path key={i} d={`M${-8 - i * 3}-74C${-10 - i * 5} ${-20 + i * 4} ${2 - i * 7} ${80 + i * 2} ${14 - i * 7} ${212 - i * 6}`} stroke={CK.g} strokeWidth={2.2} opacity={0.65} />)}<path d="M-2-72C-46-44-44 4-8 44" stroke={CK.g} strokeWidth={3.2} />
          {range(8).map((i) => <path key={i} d={`M${-34 + i * 1.5} ${44 + i * 19}l-22 ${12 + i}`} stroke={CK.g} strokeWidth={1.8} opacity={0.6} />)}<path d="M-46-46C-55 0-54 60-47 112" stroke="#eba868" strokeWidth={9} opacity={0.75} strokeLinecap="round" /><path d="M-26-30C-30 0-28 24-24 46" stroke="#eba868" strokeWidth={5} opacity={0.4} strokeLinecap="round" /></g>
        <path d={kiri} fill="none" stroke={CK.o} strokeWidth={3.4} strokeLinejoin="round" />
        {children}
        {kepala && <>{antena && [-1, 1].map((z) => <Antena key={z} x={z * 12} y={-160} a={z * 0.42} n={19} l={20} w={4.4} f={z} />)}
          <path d="M0-172C18-172 31-160 30-144C26-128-26-128-30-144C-31-160-18-172 0-172Z" fill={CK.g} stroke={CK.o} strokeWidth={3} />{[-1, 1].map((z) => <g key={z}><path d={`M${z * 14}-166C${z * 27}-166 ${z * 32}-154 ${z * 28}-142C${z * 20}-142 ${z * 13}-154 ${z * 14}-166Z`} fill="#0e0503" /><circle cx={z * 22} cy={-157} r={2.2} fill="#f6d9ae" /></g>)}</>}
        {!kepala && <ellipse cy={-146} rx={17} ry={11} fill="#e8c48b" stroke={CK.g} strokeWidth={3} />}
        <path d={perisai} fill={CK.k} stroke={CK.o} strokeWidth={4} />
        <path d="M0-132C-10-140-40-134-50-108C-55-88-34-76-12-80Q0-84 12-80C34-76 55-88 50-108C40-134 10-140 0-132Z" fill="#6a2a12" /><path d="M0-130V-84" stroke={CK.k} strokeWidth={3} opacity={0.55} /><path d="M-54-104Q-44-134-14-141" stroke="#ffe6b8" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" /><path d="M-36-112Q-28-124-14-126" stroke="#c9803f" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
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
    const B: [XY, XY, XY, XY][] = lubang > 0 && !gelap ? [[[96, -56], [126, -70], [148, -26], [172, 0]], [[58, -40], [18, -47], [0, -22], [-24, 0]], [[20, -40], [-70, -46], [-130, -22], [-170, 0]]] : [[[92, -60], [124, -84], [148, -26], [172, 0]], [[54, -54], [24, -92], [2, -28], [-24, 0]], [[14, -50], [-64, -88], [-126, -30], [-166, 0]]];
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
        <path d="M-168-96L-222-116Q-232-116-226-108L-170-82ZM-166-86L-216-88Q-226-84-216-78L-166-72Z" fill={CK.g} stroke={CK.o} strokeWidth={4} strokeLinejoin="round" />
        {kepala ? <g transform="translate(122 -84)"><KepalaKecoa kedip={kedip} lirik={lirik} antena={antena} /></g> : <g transform="translate(126 -86)"><path d="M-14-18Q18-20 20 0Q18 18-14 18Z" fill="#e8c48b" stroke={CK.g} strokeWidth={4} /><ellipse cx={12} rx={6} ry={11} fill="#c99a5a" />{plester > 0 && <g transform={`translate(14 0) scale(${plester})`}><rect x={-34} y={-13} width={68} height={26} rx={13} fill="#f3cfa4" stroke="#b07f50" strokeWidth={3} transform="rotate(72)" /><rect x={-11} y={-12} width={22} height={24} fill="#fff4df" transform="rotate(72)" /></g>}</g>}
        <clipPath id={id}><path d={badan} /></clipPath>
        <g clipPath={`url(#${id})`} opacity={xray ? 0.42 : 1}>
          <rect x={-210} y={-160} width={360} height={130} fill={xray ? CK.k : CK.p} />
          {range(9).map((i) => <path key={i} d={`M${-168 + i * 28}-160Q${-150 + i * 28}-90 ${-172 + i * 28}-30`} stroke={CK.kg} strokeWidth={6} fill="none" />)}
          <path d="M-210-66Q-40-44 150-70V-20H-210Z" fill={CK.g} opacity={0.45} />
          {!xray && <><path d="M-210-82C-120-76 0-82 66-100V-170H-210Z" fill={CK.a} /><path d="M-210-82C-120-76 0-82 66-100" stroke={CK.o} strokeWidth={4} fill="none" />{range(6).map((i) => <path key={i} d={`M60 ${-136 + i * 6}C0 ${-132 + i * 8}-100 ${-126 + i * 8}-190 ${-92 + i * 2}`} stroke={CK.g} strokeWidth={3} fill="none" opacity={0.7} />)}<path d="M36-130C-30-136-90-132-136-116" stroke="#f0b277" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} /></>}
        </g>
        <path d={badan} fill="none" stroke={CK.o} strokeWidth={5} />
        <g opacity={xray ? 0.45 : 1}><path d="M52-140C100-142 142-116 138-86C134-70 112-62 88-62C66-74 50-104 52-140Z" fill={CK.k} stroke={CK.o} strokeWidth={5} /><path d="M66-124C98-126 122-110 122-90C108-76 82-82 66-124Z" fill="#6a2a12" /><path d="M66-132Q104-132 124-108" stroke="#fbe0b0" strokeWidth={6} fill="none" opacity={0.85} strokeLinecap="round" /></g>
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
  const kep = 'M0-210C120-214 206-150 204-50C202 60 120 190 0 230C-120 190-202 60-204-50C-206-150-120-214 0-210Z', e = 'M86-142C130-166 194-122 192-50C190 8 144 36 110 12C78-12 60-116 86-142Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[-1, 1].map((z) => <g key={z} transform={`scale(${z} 1)`}><Kaki p={[[150, 90], [330, 20], [392, 260], [440, 330]]} w={48} /></g>)}
      <path d="M0-330C250-330 380-200 372-40C364 90 210 150 0 150C-210 150-364 90-372-40C-380-200-250-330 0-330Z" fill={CK.k} stroke={CK.o} strokeWidth={9} /><path d="M-40-290C-210-280-300-180-280-60C-250 40-120 20-60-80ZM40-290C210-280 300-180 280-60C250 40 120 20 60-80Z" fill={CK.g} /><path d="M-310-130C-270-240-160-300-30-306" stroke="#fbe0b0" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.8} />
      {[-1, 1].map((z) => <g key={`p${z}`} stroke={CK.g} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${z * 60} 170L${z * (120 + m * 6)} 240L${z * (96 + m * 14)} 310`} strokeWidth={22} /><path d={`M${z * 26} 200L${z * (52 - m * 6)} 262L${z * (32 - m * 10)} 310`} strokeWidth={17} stroke={CK.a} /></g>)}
      <clipPath id={id}><path d={kep} /></clipPath><g clipPath={`url(#${id})`}><path d={kep} fill={CK.a} /><path d="M40-220C120-80 100 120 0 240H220V-220Z" fill={CK.g} opacity={0.5} /><path d="M-60 60Q0 40 60 60L40 150Q0 164-40 150Z" fill={CK.t} /><path d="M-60 60Q0 40 60 60" stroke={CK.o} strokeWidth={6} fill="none" /></g>
      <path d={`M-40 150Q0 168 40 150L30 ${206 + m * 5}Q0 ${222 + m * 5}-30 ${206 + m * 5}Z`} fill={CK.k} stroke={CK.o} strokeWidth={5} /><path d={kep} fill="none" stroke={CK.o} strokeWidth={8} />
      {[-1, 1].map((z) => <g key={`m${z}`} transform={`scale(${z} 1)`}><clipPath id={`${id}${z + 1}`}><path d={e} /></clipPath><path d={e} fill="#ffe9bb" /><g clipPath={`url(#${id}${z + 1})`}><circle cx={122 + lirik[0] * 26 * z} cy={-62 + lirik[1] * 26} r={44} fill="#1a0b05" /><circle cx={108 + lirik[0] * 26 * z} cy={-82 + lirik[1] * 26} r={13} fill="#fff" /><path d={`M30-200H210V${-150 + kedip * 180}Q120 ${-130 + kedip * 180} 30 ${-176 + kedip * 180}Z`} fill={CK.g} /></g><path d={e} fill="none" stroke={CK.o} strokeWidth={8} /></g>)}
      {[-1, 1].map((z) => <g key={`a${z}`}><circle cx={z * 30} cy={-152} r={20} fill={CK.k} stroke={CK.o} strokeWidth={6} /><Antena x={z * 30} y={-156} a={z * 0.3} n={18} l={44} w={15} f={z * 1.3} /></g>)}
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
    <path d="M-190-66C-200-150-170-190-160-260L-150-1500H20L4-300C10-220 60-186 118-150C140-138 154-134 166-128C186-140 226-128 234-100C238-80 232-66 222-66Z" fill="#cf9566" stroke="#7d4d2e" strokeWidth={4} strokeLinejoin="round" /><path d="M-60-1500H20L4-300C10-220 60-186 118-150C140-138 154-134 162-126C166-104 160-84 150-66H60C40-140-40-200-50-300Z" fill="#b0774c" opacity={0.45} />
    <path d="M166-128C156-112 156-88 168-68" stroke="#7d4d2e" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M204-126C224-124 234-112 234-96C220-92 206-100 204-126Z" fill="#f6dfc6" stroke="#a87350" strokeWidth={2.5} /><path d="M182-104q10-6 18 0" stroke="#8d5836" strokeWidth={3} fill="none" strokeLinecap="round" /><path d="M-128-206C-112-222-88-214-86-196C-86-180-104-170-120-178" fill="#dba679" stroke="#8d5836" strokeWidth={3} strokeLinecap="round" /><path d="M-176-110q-8 20-4 36" stroke="#8d5836" strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M-190-330L-160-1700H44L40-320Q-70-296-190-330Z" fill={celana[0]} /><path d="M-40-1700H44L40-320Q0-310-46-308Z" fill={celana[1]} />
    <path d="M-206-70H214Q240-68 236-44L230-24H-204Q-222-46-206-70Z" fill="#f6f1e2" stroke="#8d8364" strokeWidth={3} /><path d="M-206-30H232L222-4Q216 0 204 0H-190Q-204 0-206-12Z" fill="#2f78c0" stroke="#123a66" strokeWidth={4} />
    <path d="M-60-66C-20-150 50-186 104-160Q146-138 160-104" stroke="#123a66" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-60-66C-20-150 50-186 104-160Q146-138 160-104" stroke="#2f78c0" strokeWidth={21} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
