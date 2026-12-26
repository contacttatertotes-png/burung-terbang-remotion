import React, { useId } from 'react';
import { continueRender, delayRender, random, staticFile, useCurrentFrame } from 'remotion';

if (typeof document !== 'undefined') {
  const h = delayRender('font Figtree');
  new FontFace('Sub', `url(${staticFile('fonts/figtree-latin-900-normal.woff2')})`, { weight: '900' })
    .load()
    .then((x) => { (document.fonts as unknown as Set<FontFace>).add(x); continueRender(h); });
}

export const rnd = (s: string, a: number, b: number) => a + random(s) * (b - a);
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const useKey = () => useId().replace(/:/g, '');

export type P = [number, number];
/** Ruas badan boneka: dua lingkaran beda jari-jari yang disatukan, satu sisi gelap, garis tepi tipis */
export const Ruas: React.FC<{ a: P; b: P; r: [number, number]; c: string; d: string; o: string; sisi?: 1 | -1; datar?: boolean }> = ({ a, b, r, c, d, o, sisi = 1, datar }) => {
  const k = useKey();
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  const p = datar
    ? `M0 ${-r[0]}L${L} ${-r[1]}Q${L + 5} 0 ${L} ${r[1]}L0 ${r[0]}A${r[0]} ${r[0]} 0 0 1 0 ${-r[0]}Z`
    : `M0 ${-r[0]}L${L} ${-r[1]}A${r[1]} ${r[1]} 0 0 1 ${L} ${r[1]}L0 ${r[0]}A${r[0]} ${r[0]} 0 0 1 0 ${-r[0]}Z`;
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${t})`}>
      <clipPath id={k}><path d={p} /></clipPath>
      <g clipPath={`url(#${k})`}>
        <path d={p} fill={c} />
        <path d={`M${-r[0] - 4} ${sisi * r[0] * 0.18}L${L + r[1] + 4} ${sisi * r[1] * 0.12}V${sisi * 90}H${-r[0] - 4}Z`} fill={d} opacity={0.6} />
      </g>
      {/* garis tepi cuma di sisi panjang, sendi tidak digaris supaya badan nyatu */}
      <path d={`M${r[0] * 0.5} ${-r[0]}L${L - r[1] * 0.4} ${-r[1]}M${r[0] * 0.5} ${r[0]}L${L - r[1] * 0.4} ${r[1]}`} fill="none" stroke={o} strokeWidth={1.4} opacity={0.2} />
      {datar && <path d={`M${L} ${-r[1]}Q${L + 5} 0 ${L} ${r[1]}`} fill="none" stroke={o} strokeWidth={1.8} opacity={0.4} />}
    </g>
  );
};

export type Look = { skin: string; skinL: string; skinD: string; tepi: string; hair: string; hairL: string };
export const A: Look = { skin: '#cf9566', skinL: '#dba679', skinD: '#b0774c', tepi: '#7d4d2e', hair: '#2c1c17', hairL: '#4a332a' };
export const B: Look = { skin: '#a66c47', skinL: '#b57b55', skinD: '#875233', tepi: '#5a321d', hair: '#1f1716', hairL: '#3b2d2a' };

export type Mulut = 'teriak' | 'ngap' | 'senyum' | 'kembung' | 'datar' | 'meringis';
/** Kepala lonjong dewasa. Lebar muka 100, dagu y=88, puncak rambut y=-92. */
export const Kepala: React.FC<{ l: Look; mata?: P; mulut: Mulut; basah?: boolean; caping?: boolean; peci?: boolean; hadap?: number; bengkak?: boolean; rapat?: boolean; punggung?: boolean; panik?: number }> = ({ l, mata = [0, 0], mulut, basah, caping, peci, hadap = 0, bengkak, rapat, punggung, panik }) => {
  const k = useKey();
  const senyum = mulut === 'senyum' || !!rapat;
  const muka = 'M-49-44C-50-20-49 6-47 22C-44 46-37 63-26 77Q-15 90 0 90Q15 90 26 77C37 63 44 46 47 22C49 6 50-20 49-44C40-74-40-74-49-44Z';
  return (
    <g>
      {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M46-14C56-24 67-14 64 4C62 20 55 30 46 27Z" fill={s < 0 ? l.skin : l.skinD} stroke={l.tepi} strokeWidth={1.2} /><path d="M50-6C57-12 60-2 57 8C55 15 52 18 49 17Z" fill={s < 0 ? l.skinD : l.tepi} opacity={0.65} /></g>)}
      <clipPath id={k}><path d={muka} /></clipPath>
      <g clipPath={`url(#${k})`}>
        <rect x={-60} y={-90} width={120} height={190} fill={l.skin} />
        <path d="M22-90L30-20L26 14L38 34L16 92H70V-90Z" fill={l.skinD} opacity={0.6} />
        <path d="M-42 8L-16 6L-14 28L-34 38Z" fill={l.skinL} opacity={0.75} /><path d="M-30-48L20-50L14-30L-26-28Z" fill={l.skinL} opacity={0.45} />
        <path d="M-30 62Q0 74 30 62L20 92H-20Z" fill={l.skinD} opacity={0.35} />
      </g>
      <path d={muka} fill="none" stroke={l.tepi} strokeWidth={1.2} opacity={0.35} />
      {/* rambut */}
      {basah
        ? <><path d="M-53 2C-61-50-46-92 0-95C46-92 61-50 53 2L46-18L43-36L37-14L30-40L22-20L13-44L4-22L-6-45L-14-24L-23-42L-30-12L-37-38L-43-20L-46 8Z" fill={l.hair} /><path d="M-34-60C-22-78 2-84 20-76M-24-50C-14-64 6-68 18-62M30-66Q40-54 42-40" stroke={l.hairL} strokeWidth={4} fill="none" strokeLinecap="round" /></>
        : <><path d="M-51-10C-57-52-46-90 0-93C46-90 57-52 51-10L46-18C46-32 43-42 38-50C22-44 6-56-12-50C-26-46-34-50-39-46C-43-38-45-28-46-18Z" fill={l.hair} /><path d="M-34-62C-24-78-4-84 12-80M-20-60C-8-70 12-72 26-66" stroke={l.hairL} strokeWidth={4} fill="none" strokeLinecap="round" /></>}
      {punggung ? <><path d="M-52-10C-59-52-46-92 0-95C46-92 59-52 52-10C51 22 44 44 30 56Q22 50 15 60Q6 52-1 61Q-9 52-17 59Q-23 50-31 55C-44 44-51 22-52-10Z" fill={l.hair} /><path d="M-34-58C-22-76 0-82 18-76M-38-24C-30-44-14-52 2-52M8-44C24-40 34-26 38-6M-30 14C-26 28-20 36-14 42M10 12C14 24 14 34 10 44" stroke={l.hairL} strokeWidth={4} fill="none" strokeLinecap="round" /></> :
      <g transform={`translate(${hadap * 9} 0)`}>
      {/* mata almond: kelopak atas tebal */}
      {/* panik gaya cat: almond kebuka lebar, iris cokelat, cuma kelopak atas yang tebal */}
      {panik !== undefined && [-1, 1].map((s) => { const e = 'M-17 4Q-11-14 4-15Q14-13 17-1Q12 14-1 15Q-12 14-17 4Z', ix = mata[0] * 5 + Math.sin(panik * 2.7 + s) * 0.8, iy = mata[1] * 5 - 0.5 + Math.cos(panik * 3.3) * 0.8; return <g key={s} transform={`translate(${s * 21.500} -6)`}>
        <clipPath id={`${k}p${s + 1}`}><path d={e} transform={`scale(${-s} 1)`} /></clipPath>
        <path d="M-19-2Q-2 26 19-2Q14 20 0 20Q-14 20-19-2Z" fill={l.skinD} opacity={0.55} />
        <g clipPath={`url(#${k}p${s + 1})`}><rect x={-20} y={-20} width={40} height={40} fill="#fffaf0" /><path d="M-20-20H20V-9Q0-13-20-7Z" fill="#d8c4b2" opacity={0.7} /><circle cx={ix} cy={iy} r={6.8} fill="#5a3218" /><circle cx={ix} cy={iy} r={3.4} fill="#170c07" /><circle cx={ix - 2.2} cy={iy - 2.2} r={1.6} fill="#fff" /></g>
        <path d="M-17 4Q-11-14 4-15Q14-13 17-1" transform={`scale(${-s} 1)`} stroke="#20120c" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        <path d="M-17-24Q-4-39 13-34Q-2-32-17-24Z" transform={`scale(${-s} 1)`} fill={l.hair} stroke={l.hair} strokeWidth={2} strokeLinejoin="round" />
      </g>; })}
      {panik === undefined && [-1, 1].map((s) => {
        const e = senyum ? 'M-13 2Q-3-7 13-1Q4 6-5 5Z' : 'M-14 3Q-5-12 7-9Q12-7 14-2Q8 9-3 9Q-10 8-14 3Z';
        const x = s * 21;
        return (
          <g key={s} transform={`translate(${x} -5) scale(${senyum ? 0.9 : 0.8})`}>
            <clipPath id={`${k}m${s + 1}`}><path d={e} transform={`scale(${-s} 1)`} /></clipPath>
            <g clipPath={`url(#${k}m${s + 1})`}><rect x={-20} y={-20} width={40} height={40} fill="#fffaf0" />
              <circle cx={mata[0] * 7} cy={mata[1] * 6} r={6.2} fill="#5a3218" /><circle cx={mata[0] * 7} cy={mata[1] * 6} r={3.4} fill="#170c07" /><circle cx={mata[0] * 7 - 2} cy={mata[1] * 6 - 2} r={1.4} fill="#fff" /></g>
            <path d={senyum ? 'M-13 2Q-3-7 13-1' : 'M-14 3Q-5-12 7-9Q12-7 14-2'} transform={`scale(${-s} 1)`} stroke="#20120c" strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d={senyum ? 'M-14-12Q-2-21 14-14Q0-17-14-12Z' : 'M-15-14Q-4-30 12-25Q-2-23-15-14Z'} transform={`scale(${-s} 1)`} fill={l.hair} stroke={l.hair} strokeWidth={2} strokeLinejoin="round" />
          </g>
        );
      })}
      {l === B && <path d="M-22 41Q-10 33 1 38Q12 33 24 40Q12 45 1 43Q-10 46-22 41Z" fill={l.hair} />}
      {/* hidung: sisi gelap dan dua lubang */}
      <path d={panik === undefined ? 'M8-10L13 26Q10 32 3 32Q6 14 4-8Z' : 'M4 15L13 26Q10 32 3 32Q5 24 4 15Z'} fill={l.skinD} opacity={0.85} /><path d="M-10 28Q0 36 12 28" stroke={l.skinD} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      <ellipse cx={-5} cy={30} rx={3} ry={2} fill={l.tepi} /><ellipse cx={6} cy={30} rx={3} ry={2} fill={l.tepi} />
      {mulut === 'kembung' && <><path d="M-45 20C-62 28-62 58-42 64C-26 66-16 56-17 42C-18 28-30 18-45 20Z" fill={l.skin} /><path d="M-45 20C-62 28-62 58-42 64" stroke={l.tepi} strokeWidth={1.6} fill="none" /><ellipse cx={-38} cy={37} rx={11} ry={10} fill={l.skinL} opacity={0.8} /><path d="M45 20C62 28 62 58 42 64C26 66 16 56 17 42C18 28 30 18 45 20Z" fill={l.skinD} /><path d="M45 20C62 28 62 58 42 64" stroke={l.tepi} strokeWidth={1.6} fill="none" /><ellipse cx={34} cy={37} rx={11} ry={10} fill={l.skin} opacity={0.8} /><path d="M-7 52Q0 47 8 52Q1 58-7 52Z" fill="#8a4136" stroke="#3b130d" strokeWidth={1.6} /></>}
      {mulut === 'datar' && <path d={rapat ? 'M-14 51Q4 58 18 48' : 'M-13 53Q2 49 16 53'} stroke="#3b130d" strokeWidth={3} fill="none" strokeLinecap="round" />}
      {mulut === 'meringis' && <><path d="M-20 46Q0 40 20 46Q23 60 17 64Q0 69-17 64Q-23 60-20 46Z" fill="#fffaf0" stroke="#3b130d" strokeWidth={2.4} /><path d="M-20 55H21M-11 44V65M-1 43V67M9 44V65" stroke="#6d5a50" strokeWidth={1.4} /></>}
      {bengkak && <g fill="#d9694e" stroke="#a33f2c" strokeWidth={1}><ellipse cx={-26} cy={24} rx={15} ry={12} opacity={0.9} /><ellipse cx={3} cy={25} rx={11} ry={10} /><ellipse cx={27} cy={-30} rx={12} ry={9} opacity={0.9} /></g>}
      {mulut === 'senyum'
        ? <><path d="M-17 48Q2 53 21 45Q15 66 1 66Q-12 65-17 48Z" fill="#51170f" stroke="#3b130d" strokeWidth={1.6} /><path d="M-13 49.500Q2 54 17 47.500L14 56Q1 60-10 56Z" fill="#fffaf0" /></>
        : panik !== undefined ? <g transform={`translate(0 ${Math.sin(panik * 2.1) * 0.8})`}><path d="M-22 47Q0 38 22 47Q27 66 14 81Q0 88-14 81Q-27 66-22 47Z" fill="#3d100c" stroke="#2b0b08" strokeWidth={1.2} /><path d="M-19 47Q0 40 19 47L17 54Q0 49-17 54Z" fill="#fffaf0" /><path d="M-12 80Q0 64 12 80Q0 87-12 80Z" fill="#bf4a43" /></g> : (mulut === 'teriak' || mulut === 'ngap') && <><path d={mulut === 'ngap' ? 'M-12 47Q0 38 12 47Q17 60 10 72Q0 80-10 72Q-17 60-12 47Z' : 'M-15 46Q0 38 15 46Q14 62 6 74Q0 79-6 74Q-14 62-15 46Z'} fill="#3d100c" stroke="#2b0b08" strokeWidth={1.6} /><path d="M-10 46Q0 41 10 46L8 50Q0 47-8 50Z" fill="#fffaf0" /><path d="M-6 71Q0 62 6 71Q0 77-6 71Z" fill="#bf4a43" /></>}
      </g>}
      {peci && <g><path d="M-55-44C-56-74-50-112-40-120Q0-134 40-120C50-112 56-74 55-44Q0-62-55-44Z" fill="#1c1c24" stroke="#0d0d12" strokeWidth={1.500} /><path d="M-40-120Q0-134 40-120Q0-108-40-120Z" fill="#35353f" /><path d="M-44-60C-42-84-38-100-32-110" stroke="#4b4b58" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} /></g>}
      {caping && (
        <g>
          <path d="M-50-38Q0-24 50-38L44-14Q0-32-44-14Z" fill="#3a2012" opacity={0.35} />
          <path d="M0-138L112-46Q60-26 0-26T-112-46Z" fill="#d9b36c" stroke="#8a6330" strokeWidth={2} /><path d="M0-138L112-46Q70-30 26-27Z" fill="#b58a45" opacity={0.75} />
          {range(9).map((i) => <path key={i} d={`M0-138L${-92 + i * 23} ${-34 + Math.abs(i - 4) * -1.6}`} stroke="#8a6330" strokeWidth={1.6} opacity={0.7} />)}
          {[0.35, 0.6, 0.82].map((u) => <path key={u} d={`M${-112 * u} ${-138 + 92 * u}Q0 ${-138 + 122 * u} ${112 * u} ${-138 + 92 * u}`} stroke="#8a6330" strokeWidth={1.8} fill="none" opacity={0.7} />)}
        </g>
      )}
    </g>
  );
};

/** Telapak kebuka: empat jari rapat dan jempol. Pergelangan di 0,0, jari ke atas. */
export const Telapak: React.FC<{ x: number; y: number; r: number; l: Look; flip?: boolean }> = ({ x, y, r, l, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -1 : 1} 1)`} stroke={l.tepi} strokeWidth={1.1} strokeOpacity={0.7} strokeLinejoin="round">
    <path d="M-13 4L-17-22Q-18-46-13-47Q-9-48-8-42Q-8-53-3-53Q2-53 2-45Q4-52 9-50Q12-49 11-41Q14-45 17-42Q19-38 16-20L13 4Z" fill={l.skinL} />
    <path d="M-8-42L-8-24M2-45V-24M11-41L10-23" fill="none" strokeWidth={1.8} opacity={0.5} /><path d="M12-14Q24-26 28-22Q31-17 14 2Z" fill={l.skin} /><path d="M-13-12Q0-20 12-12" fill="none" opacity={0.45} />
  </g>
);

/** Lebah madu realistis tampak samping, menghadap kiri. Lebar sekitar 130 unit. */
export const Lebah: React.FC<{ x: number; y: number; s: number; r?: number; flip?: boolean; k: string }> = ({ x, y, s, r = 0, flip, k }) => {
  const f = useCurrentFrame(), id = useKey();
  const kepak = f % 2 ? -12 : 6;
  const perut = 'M4-13C22-25 52-19 68 6C72 14 74 20 72 23C62 29 26 30 6 15Z';
  const bulu = (n: number, cx: number, cy: number, r0: number, r1: number, w: number, t: string) => range(n).map((i) => { const a = (i / n) * 6.283 + rnd(`${k}${t}a${i}`, -0.1, 0.1), q = rnd(`${k}${t}${i}`, r0, r1), v = Math.sin(a); return <path key={`${t}${i}`} d={`M${cx + Math.cos(a) * q * 0.45} ${cy + v * q * 0.45}Q${cx + Math.cos(a) * q * 0.8 + 2} ${cy + v * q * 0.8} ${cx + Math.cos(a) * q + 2} ${cy + v * q + 1}`} stroke={v > 0.3 ? ['#6b4218', '#81521f'][i % 2] : ['#c98a35', '#e0a94e', '#a86d26'][i % 3]} strokeWidth={w} strokeLinecap="round" fill="none" />; });
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 4 + rnd(k, 0, 6)) * 7}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <g opacity={0.55} transform={`rotate(${kepak - 10} -2 -12)`}><path d="M0-14C10-44 40-66 56-58C64-46 34-18 4-11Z" fill="#cfe3e6" stroke="#54483a" strokeWidth={1.2} /></g>
      <g stroke="#2a180d" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-18 14L-30 24L-27 38L-33 43M-8 17L-12 32L-5 43L-9 49M4 16L14 30L10 46L15 52" strokeWidth={4.2} /><path d="M14 30L10 46" stroke="#8a5a22" strokeWidth={6} />
      </g>
      <path d="M69 18L84 27L68 25Z" fill="#1f120a" />
      <clipPath id={id}><path d={perut} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect y={-30} width={90} height={70} fill="#d98f27" />
        {[13, 26, 39, 51, 62].map((a, i) => <path key={a} d={`M${a}-30Q${a + 13} ${2} ${a - 1} 40H${a + 7}Q${a + 21 - i} 2 ${a + 7}-30Z`} fill="#2a190e" />)}
        {[13, 26, 39, 51].map((a) => <path key={a} d={`M${a - 1}-30Q${a + 12} 2 ${a - 2} 40`} stroke="#f0bf62" strokeWidth={1.8} fill="none" />)}
        <path d="M0 10C24 20 50 22 76 12V44H0Z" fill="#40200a" opacity={0.42} /><path d="M10-10Q34-20 54-5" stroke="#ffe9b0" strokeWidth={3.4} fill="none" opacity={0.55} strokeLinecap="round" />
      </g>
      <path d={perut} fill="none" stroke="#1f120a" strokeWidth={1.8} />
      <ellipse cx={-9} cy={0} rx={18} ry={17} fill="#6d431a" />{bulu(74, -9, 0, 13, 22, 2.3, 'd')}{bulu(34, -9, -3, 5, 13, 2.2, 'e')}
      <path d="M-40-11Q-44-27-56-26L-63-20M-35-13Q-41-32-53-35L-62-31" stroke="#1f120a" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-26-13C-38-19-49-10-48 2C-48 13-42 21-36 21C-28 19-23 11-24 0Z" fill="#3a2413" stroke="#1f120a" strokeWidth={1.5} />{bulu(18, -31, -8, 7, 12, 1.7, 'k')}
      <path d="M-43 17L-46 27M-39 20L-40 30" stroke="#5a3617" strokeWidth={2.8} strokeLinecap="round" />
      <ellipse cx={-36.500} cy={1} rx={6.500} ry={11.500} transform="rotate(10 -36.500 1)" fill="#120a06" /><path d="M-40-5Q-38-9-35-8" stroke="#d9c7a8" strokeWidth={2} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${kepak} -6 -14)`}><path d="M-6-13C0-46 18-76 36-76C48-66 30-26 0-11Z" fill="#e6f1ee" fillOpacity={0.72} stroke="#54483a" strokeWidth={1.4} /><path d="M-3-14C8-42 22-62 33-70M0-14C14-34 28-48 38-56M9-37L20-34M17-51L30-46M24-61L25-49" stroke="#6b5d4b" strokeWidth={1} fill="none" /></g>
    </g>
  );
};

export const LebahJauh: React.FC<{ x: number; y: number; s: number; r: number; flip?: boolean }> = ({ x, y, s, r, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    <path d="M0-5C2-18 12-24 17-20C19-13 10-5 3-4ZM-3-5C-6-16 0-24 5-22C8-16 3-7 0-5Z" fill="#e6f1ee" opacity={0.75} />
    <path d="M2-6C12-9 20-3 24 4C16 10 6 8 0 5Z" fill="#d08a28" /><path d="M8-7.500Q12 0 8 8M15-6Q18 1 14 7.500" stroke="#2a190e" strokeWidth={3} fill="none" />
    <circle cx={-3} r={7.500} fill="#8a5820" /><ellipse cx={-12} cy={1} rx={5} ry={6} fill="#2f1c0f" /><path d="M-6 7L-9 13M0 7L0 14M4 6L9 12" stroke="#2a180d" strokeWidth={1.6} />
  </g>
);

/** Tajuk pohon dari ratusan gumpal daun: bawah gelap, kiri atas terang */
export const Tajuk: React.FC<{ k: string; x: number; y: number; w: number; h: number; c: string[]; n?: number }> = ({ k, x, y, w, h, c, n = 150 }) => {
  const m = Math.min(w, h);
  return (
    <g>
      <ellipse cx={x} cy={y} rx={w * 0.8} ry={h * 0.72} fill={c[0]} />
      {range(5).map((i) => <ellipse key={`g${i}`} cx={x + (i - 2) * w * 0.36} cy={y + h * (0.42 - Math.abs(i - 2) * 0.06) + rnd(`${k}g${i}`, -8, 8)} rx={w * rnd(`${k}h${i}`, 0.27, 0.36)} ry={h * rnd(`${k}j${i}`, 0.3, 0.42)} fill={c[i % 2]} />)}
      {range(13).map((i) => { const a = 3.0 + (i / 12) * 3.42; return <circle key={i} cx={x + Math.cos(a) * w * 0.78} cy={y + Math.sin(a) * h * 0.68} r={m * rnd(`${k}e${i}`, 0.18, 0.3)} fill={c[i % 3 ? 0 : 1]} />; })}
      {range(n).map((i) => {
        const u = i / n, a = rnd(`${k}a${i}`, 0, 6.283), q = Math.sqrt(rnd(`${k}q${i}`, 0, 1)) * 0.96;
        const px = Math.cos(a) * q, py = Math.sin(a) * q * 0.95;
        if (py > 0.52 - u * 0.36) return null;
        const terang = 0.52 - py * 0.5 - px * 0.16 + rnd(`${k}v${i}`, -0.2, 0.2);
        const t = Math.max(1, Math.min(c.length - 1, Math.round(terang * (c.length - 1) * (0.5 + u * 0.75))));
        const z = m * rnd(`${k}r${i}`, 0.13, 0.21) * (1.12 - u * 0.3);
        return <ellipse key={i} cx={x + px * w} cy={y + py * h} rx={z * 1.16} ry={z * 0.88} fill={c[t]} transform={`rotate(${rnd(`${k}t${i}`, -28, 28)} ${x + px * w} ${y + py * h})`} />;
      })}
    </g>
  );
};
export const HIJAU = ['#2a4f35', '#33603a', '#42783f', '#5b9148', '#7cab50', '#a2c661'];
export const JAUH = ['#7f9f7f', '#89a985', '#98b78c', '#a8c595', '#b8d19c', '#c8dda6'];

export const Pohon: React.FC<{ k: string; x: number; y: number; s: number; c?: string[]; batang?: [string, string]; n?: number }> = ({ k, x, y, s, c = HIJAU, batang = ['#7a5a41', '#5b412e'], n }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-17 0Q-10-60-16-110L-60-150L-52-158L-8-128L-4-170H8L12-124L58-160L66-150L20-104Q16-50 22 0Z" fill={batang[0]} /><path d="M4 0L2-110L12-124L58-160L66-150L20-104Q16-50 22 0Z" fill={batang[1]} />
    <Tajuk k={k} x={0} y={-226} w={212} h={112} c={c} n={n} />
  </g>
);

export const Kelapa: React.FC<{ x: number; y: number; s: number; pucat?: boolean; k: string }> = ({ x, y, s, pucat, k }) => {
  const [a, b, t, td] = pucat ? ['#83b08f', '#a3caa0', '#a89c88', '#93866f'] : ['#2c6138', '#5f9b45', '#94775a', '#6f553d'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-13 0C-6-120-4-240 22-352L36-350C16-230 14-110 15 0Z" fill={td} /><path d="M-13 0C-6-120-4-240 22-352L29-351C6-230 0-110 2 0Z" fill={t} />
      {range(18).map((i) => <path key={i} d={`M${-11 + i * 1.75} ${-14 - i * 18.500}q8 5 ${21 - i * 0.4} 2`} stroke={td} strokeWidth={2} fill="none" />)}
      {[-176, -156, -134, -110, -84, -58, -34, -12, 8, 28, 158].map((d, i) => {
        const L = rnd(`${k}l${i}`, 128, 172), kiri = Math.abs(d) > 90;
        return (
          <g key={i} transform={`translate(30 -352) rotate(${d})${kiri ? ' scale(1 -1)' : ''}`}>
            <path d={`M0 0Q${L * 0.55}-34 ${L} 38`} stroke={a} strokeWidth={4} fill="none" />
            {range(26).map((j) => { const u = 0.05 + j * 0.037, px = 2 * u * (1 - u) * L * 0.55 + u * u * L, py = -68 * u * (1 - u) + u * u * 38, q = 50 * (1 - u * 0.62); return <g key={j}><path d={`M${px} ${py}l${q * 0.42} ${q * 0.9}l-7-${q * 0.8}Z`} fill={a} /><path d={`M${px} ${py}l${q * 0.82}-${q * 0.3}l-11 ${q * 0.3}Z`} fill={b} /></g>; })}
          </g>
        );
      })}
      {!pucat && ([[16, -336], [42, -336], [29, -324]] as P[]).map(([u, v], i) => <g key={i}><circle cx={u} cy={v} r={13} fill="#66802f" /><circle cx={u - 3} cy={v - 4} r={7} fill="#8fa94a" /></g>)}
    </g>
  );
};

/** Rumpun rumput, tiga sampai enam helai melengkung per rumpun */
export const Rumpun: React.FC<{ k: string; n: number; x: P; y: P; h: P; c: string[] }> = ({ k, n, x, y, h, c }) => { const f = useCurrentFrame(); return (
  <g>{range(n).map((i) => [rnd(`${k}y${i}`, ...y), i]).sort((p, q) => p[0] - q[0]).map(([b, i]) => { const a = rnd(`${k}x${i}`, ...x); return range(3 + (i % 4)).map((j) => { const H = rnd(`${k}h${i}${j}`, ...h), m = (j - 2 + rnd(`${k}m${i}${j}`, -0.6, 0.6)) * H * 0.2 + Math.sin(f / 7 + a / 120) * H * 0.1, z = a + (j - 2) * H * 0.1, w = 1.6 + H * 0.035; return <path key={`${i}${j}`} d={`M${z - w} ${b}Q${z + m * 0.15} ${b - H * 0.6} ${z + m} ${b - H}Q${z + m * 0.4 + w} ${b - H * 0.5} ${z + w} ${b}Z`} fill={c[(i + j) % c.length]} />; }); })}</g>
); };

export const Awan: React.FC<{ x: number; y: number; s: number; k: string }> = ({ x, y, s, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={132} ry={27} fill="#eef3f5" /><ellipse cx={0} cy={27} rx={165} ry={7} fill="#eef5f7" opacity={0.45} />
    {range(11).map((i) => { const u = i / 10, puncak = Math.sin(0.25 + u * 2.7); return { a: -146 + u * 292 + rnd(`${k}a${i}`, -12, 12), b: 12 - puncak * rnd(`${k}b${i}`, 4, 74), r: 22 + puncak * rnd(`${k}r${i}`, 14, 36) }; }).sort((p, q) => p.b - q.b).map((o, i) => <circle key={i} cx={o.a} cy={o.b} r={o.r} fill="url(#bola)" />)}
  </g>
);

/** Logo channel sebagai bentuk berwarna */
export const Logo: React.FC<{ x: number; y: number; w: number; color: string }> = ({ x, y, w, color }) => {
  const id = useKey();
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 803}) translate(-736.5 -697)`}>
      <mask id={id} maskUnits="userSpaceOnUse" x={335} y={288} width={803} height={818}><image href={staticFile('brand/logo-sato.jpg')} width={1408} height={1408} /></mask>
      <rect x={335} y={288} width={803} height={818} fill={color} mask={`url(#${id})`} />
    </g>
  );
};
/** Papan kayu gantung, tengah atas di 0,0 */
export const Papan: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 1.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
    <path d="M-62 0V44M62 0V44" stroke="#5b4a35" strokeWidth={5} />
    <rect x={-100} y={40} width={200} height={206} rx={9} fill="#5e3a1e" /><rect x={-91} y={49} width={182} height={188} rx={5} fill="#7d5130" />
    {range(5).map((i) => <path key={i} d={`M-91 ${84 + i * 34}Q0 ${80 + (i % 2) * 9 + i * 34} 91 ${84 + i * 34}`} stroke="#694223" strokeWidth={2} fill="none" />)}
    <Logo x={0} y={143} w={156} color="#fbeecb" />
  </g>
);

/** Warung papan, lebar sekitar 380 unit, alas di y=0. children = orang di jendela. */
export const Warung: React.FC<{ x: number; y: number; s: number; tutup?: boolean; children?: React.ReactNode }> = ({ x, y, s, tutup, children }) => {
  const k = useKey();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={14} cy={2} rx={250} ry={22} fill="url(#bay)" />
      {range(12).map((i) => <rect key={i} x={-180} y={-250 + i * 21} width={360} height={21} fill={['#c9a878', '#bf9c6b', '#c4a271'][i % 3]} />)}
      {range(12).map((i) => <path key={i} d={`M-180 ${-250 + i * 21}H180`} stroke="#8d6b43" strokeWidth={1.6} />)}
      <path d="M-180-250H180V-226Q0-214-180-226Z" fill="#4b3018" opacity={0.4} /><rect x={92} y={-250} width={88} height={250} fill="#5a3a1c" opacity={0.2} />
      <rect x={-155} y={-196} width={186} height={112} fill="#33261f" />
      <clipPath id={k}><rect x={-155} y={-196} width={186} height={112} /></clipPath>
      <g clipPath={`url(#${k})`}>
        <rect x={-155} y={-160} width={186} height={6} fill="#6b4c30" />{range(9).map((i) => <rect key={i} x={-150 + i * 20} y={-182 + (i % 2) * 4} width={13} height={22 - (i % 2) * 4} rx={2} fill={['#a4473c', '#c99c47', '#4d8176', '#8a6b9c'][i % 4]} />)}
        {children}
      </g>
      <rect x={-155} y={-196} width={186} height={112} fill="none" stroke="#7a5836" strokeWidth={8} />
      <path d="M-170-88H46V-74H-170Z" fill="#94703f" stroke="#5e4224" strokeWidth={1.5} />
      {range(children ? 2 : 5).map((i) => <g key={i}><rect x={-150 + i * 22} y={-112} width={15} height={24} rx={3} fill={['#d5e3dc', '#e3cf9f'][i % 2]} stroke="#6b5a44" strokeWidth={1} /><rect x={-152 + i * 22} y={-117} width={19} height={7} rx={2} fill="#a8382f" /></g>)}
      <rect x={70} y={-190} width={84} height={190} fill={tutup ? '#6c9389' : '#2b201a'} stroke="#7a5836" strokeWidth={8} />
      {tutup && <><path d="M84-176H140V-106H84ZM84-92H140V-14H84Z" fill="#5d847b" stroke="#466a62" strokeWidth={3} /><circle cx={142} cy={-98} r={4.500} fill="#e0b64c" /></>}
      <path d="M-222-240L-176-346H176L222-240Z" fill="#a9573f" />
      {range(5).flatMap((r) => range(16).map((c) => { const a = r / 5, L = 176 + 46 * a, w = (2 * L) / 16; return <path key={`${r}${c}`} d={`M${-L + c * w} ${-346 + r * 21}h${w}v17q${-w / 2} 9 ${-w} 0Z`} fill={['#b8634a', '#a9573f', '#9c4d37', '#c07054'][Math.floor(rnd(`g${r}${c}`, 0, 4))]} stroke="#7d3b2a" strokeWidth={1} />; }))}
      <path d="M80-346H176L222-240H108Z" fill="#4a1f14" opacity={0.25} />
      <rect x={-104} y={-282} width={178} height={46} rx={3} fill="#efe0b8" stroke="#6b4626" strokeWidth={4} /><text x={-15} y={-246} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={36} fill="#7b2f22">WARUNG</text>
    </g>
  );
};
