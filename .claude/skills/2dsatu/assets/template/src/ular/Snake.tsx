import React from 'react';
import { INK, Pt, ribbon, rot } from './lib';

const G = { base: '#5d9a38', dark: '#3f7429', light: '#86bd4e', belly: '#e6dc9a', bellyD: '#c4b56c' };

const SKULL =
  'M-112 6C-138 -40 -128 -100 -84 -136C-34 -172 44 -184 122 -170C152 -166 176 -160 200 -146C250 -134 300 -122 344 -108C392 -94 424 -72 428 -42C430 -18 420 -4 402 2C330 16 262 -10 182 6C116 20 56 30 0 26C-46 24 -92 30 -112 6Z';
const JAW =
  'M-84 12C-24 26 90 32 190 18C276 6 346 14 390 14C412 20 406 46 380 58C300 88 120 104 4 98C-66 94 -108 62 -84 12Z';
const NECK = 'M-264 -56C-196 -66 -140 -104 -50 -108L30 0L-20 88C-120 90 -190 66 -264 62Z';

const Scales: React.FC<{ x0: number; x1: number; y0: number; y1: number; c: string }> = ({ x0, x1, y0, y1, c }) => {
  const out: string[] = [];
  let row = 0;
  for (let y = y0; y < y1; y += 21, row++)
    for (let x = x0 + (row % 2) * 17; x < x1; x += 34) out.push(`M${x} ${y}q10 -13 22 0q-4 12 -13 15`);
  return <path d={out.join('')} fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" opacity={0.5} />;
};

/** Kepala ular (viper hijau) tampak samping, menghadap kanan. Engsel rahang = (0,0). */
export const SnakeHead: React.FC<{
  open?: number;
  pupil?: number;
  lookX?: number;
  lid?: number;
  tongue?: number;
  inMouth?: React.ReactNode;
  /** false = leher utuh (ular masih hidup) */
  cut?: boolean;
  /** gambar tambahan yang ikut gerak tengkorak (kantong bisa, saraf) */
  overlay?: React.ReactNode;
}> = ({ open = 0, pupil = 1, lookX = 0, lid = 0, tongue = 0, inMouth, cut = true, overlay }) => {
  const up = -open * 40;
  const lo = open * 30;
  const U = rot([330, 4], up);
  const L = rot([330, 18], lo);
  const fold = 78 - Math.min(1, open * 3.2) * 78;
  const fang = (x: number, k: number, fill: string) => (
    <g transform={`translate(${x} 0) rotate(${fold}) scale(${k})`}>
      <path d="M-20 -8C-24 36 -14 78 -34 118C6 92 24 40 22 -8Z" fill={fill} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-24 -10C-22 18 24 18 26 -10Z" fill="#e58a8a" stroke={INK} strokeWidth={5} />
    </g>
  );
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <clipPath id="sk"><path d={SKULL} /></clipPath>
        <clipPath id="jw"><path d={JAW} /></clipPath>
        <clipPath id="eye"><ellipse cx={142} cy={-86} rx={47} ry={41} /></clipPath>
        <clipPath id="nk"><path d={NECK} /></clipPath>
        <radialGradient id="iris" cx="45%" cy="40%"><stop offset="0" stopColor="#ffe873" /><stop offset=".65" stopColor="#efb51c" /><stop offset="1" stopColor="#a8650c" /></radialGradient>
      </defs>
      {/* leher + bekas potongan */}
      <path d={NECK} fill={G.base} stroke={INK} strokeWidth={11} />
      <g clipPath="url(#nk)">
        <path d="M-280 26C-190 30 -90 40 40 30V110H-280Z" fill={G.belly} />
        <path d="M-280 -70C-190 -78 -130 -110 -40 -120V-78C-130 -72 -190 -38 -280 -30Z" fill={G.light} opacity={0.8} />
        <Scales x0={-260} x1={-90} y0={-60} y1={26} c={G.dark} />
        <path d="M-150 -140C-190 -50 -170 40 -120 110H40V-140Z" fill="#1c3312" opacity={0.28} />
      </g>
      {cut && (<>
      <ellipse cx={-264} cy={3} rx={25} ry={60} fill="#a52a22" stroke={INK} strokeWidth={11} />
      <ellipse cx={-266} cy={3} rx={14} ry={42} fill="#d1564a" />
      <ellipse cx={-267} cy={-8} rx={8} ry={14} fill="#f3e6cb" stroke={INK} strokeWidth={4} />
      </>)}

      {/* rongga mulut */}
      {open > 0.02 && (
        <path d={`M-30 12L${U[0]} ${U[1]}Q${((U[0] + L[0]) / 2) * 0.42} ${((U[1] + L[1]) / 2) * 0.42} ${L[0]} ${L[1]}Z`} fill="#6d1620" stroke={INK} strokeWidth={8} />
      )}
      <g transform={`rotate(${lo})`}>
        {open > 0.02 && <path d="M0 24L384 20C372 -6 210 -26 20 -6Z" fill="#e88f8c" stroke={INK} strokeWidth={6} />}
        {tongue > 0 && (
          <path d={`M250 0C${330 + 40 * tongue} -14 ${400 + 50 * tongue} 6 ${410 + 90 * tongue} -4m0 0l44 -20m-44 20l48 14`} fill="none" stroke="#8e1f35" strokeWidth={10} />
        )}
      </g>
      <g transform={`rotate(${up})`}>
        {open > 0.02 && <path d="M0 2L396 -6C376 30 210 46 20 30Z" fill="#f0a39c" stroke={INK} strokeWidth={6} />}
        {open > 0.02 && fang(306, 0.82, '#d9cfb4')}
      </g>
      {inMouth}
      <g transform={`rotate(${up})`}>{open > 0.02 && fang(342, 1, '#fff8e6')}</g>

      {/* rahang bawah */}
      <g transform={`rotate(${lo})`}>
        <path d={JAW} fill={G.belly} stroke={INK} strokeWidth={11} />
        <g clipPath="url(#jw)">
          <path d="M-120 -10H420V34C300 46 120 62 -120 46Z" fill={G.base} />
          <path d="M-120 110C60 130 280 110 420 44V76C300 110 120 116 -120 100Z" fill={G.bellyD} />
          {[...Array(9)].map((_, i) => (
            <path key={i} d={`M${-30 + i * 44} ${54 - i}q6 24 -8 52`} stroke={G.bellyD} strokeWidth={4} fill="none" />
          ))}
        </g>
      </g>
      {/* tengkorak atas */}
      <g transform={`rotate(${up})`}>
        <path d={SKULL} fill={G.base} stroke={INK} strokeWidth={11} />
        <g clipPath="url(#sk)">
          <path d="M-140 -90C-40 -190 120 -190 210 -148C300 -128 400 -110 440 -50C360 -92 250 -112 170 -128C60 -148 -50 -120 -140 -50Z" fill={G.light} />
          <Scales x0={-124} x1={70} y0={-128} y1={10} c={G.dark} />
          <path d="M-130 -14C0 14 90 -4 190 -14C280 -26 340 -6 430 -14V40H-130Z" fill="#c9d67a" />
          <path d="M-130 -14C0 14 90 -4 190 -14C280 -26 340 -6 430 -14" fill="none" stroke={G.dark} strokeWidth={5} />
          {[210, 250, 290, 330, 370].map((x) => (
            <path key={x} d={`M${x} -20v28`} stroke={G.dark} strokeWidth={4} />
          ))}
          <path d="M60 -56C-10 -40 -70 -44 -130 -60V-24C-60 -14 10 -20 70 -36Z" fill={G.dark} opacity={0.75} />
        </g>
        {/* lubang sensor panas + hidung */}
        <ellipse cx={262} cy={-54} rx={15} ry={10} fill={INK} transform="rotate(20 262 -54)" />
        <ellipse cx={392} cy={-58} rx={9} ry={6} fill={INK} transform="rotate(35 392 -58)" />
        {/* mata */}
        <g>
          <ellipse cx={142} cy={-86} rx={51} ry={45} fill={INK} />
          <ellipse cx={142} cy={-86} rx={42} ry={36} fill="url(#iris)" />
          <ellipse cx={144 + lookX * 16} cy={-86} rx={3 + 13 * pupil} ry={33} fill="#130b06" />
          <ellipse cx={128 + lookX * 6} cy={-101} rx={9} ry={6} fill="#fff" opacity={0.9} />
          {lid > 0 && <path clipPath="url(#eye)" d={`M92 -128H192V${-128 + 88 * lid}Q142 ${-116 + 88 * lid} 92 ${-128 + 88 * lid}Z`} fill={G.dark} stroke={INK} strokeWidth={6} />}
          <path d="M78 -118C108 -142 168 -132 206 -90C166 -108 122 -112 78 -118Z" fill={G.dark} stroke={INK} strokeWidth={9} />
        </g>
        {overlay}
      </g>
    </g>
  );
};

/** titik tengah badan yang menggeliat */
export const bodyPts = (f: number): Pt[] =>
  [...Array(61)].map((_, i) => {
    const t = i / 60;
    const s = Math.sin(t * 9.5 - f * 0.17);
    return [t * 430 + Math.sin(t * 6 + f * 0.1) * 12, s * (18 + 62 * t) - t * 70 - 8 * Math.sin(f * 0.17)];
  });

/** Badan ular tanpa kepala, menggeliat. Titik potong = (0,0), ekor ke kanan. */
export const SnakeBody: React.FC<{ f: number }> = ({ f }) => {
  const pts = bodyPts(f);
  const w = (t: number) => (t < 0.72 ? 46 - t * 13 : 36.6 * (1 - (t - 0.72) / 0.28) + 3);
  const cut = Math.round(pts.length * 0.78);
  const bands = [...Array(17)].map((_, i) => 3 + i * 3).filter((i) => i < cut);
  const [a, b] = [pts[0], pts[2]];
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g strokeLinejoin="round">
      <path d={ribbon(pts, w)} fill={G.base} stroke={INK} strokeWidth={15} />
      <path d={ribbon(pts, w)} fill={G.base} />
      <path d={ribbon(pts, w, 0.42, 1)} fill={G.belly} />
      <path d={ribbon(pts, w, -0.86, -0.4)} fill={G.light} />
      {bands.map((i) => {
        const p = pts[i];
        return <ellipse key={i} cx={p[0]} cy={p[1] - 4} rx={9} ry={12} fill={G.dark} opacity={0.6} />;
      })}
      <path d={ribbon(pts.slice(cut), (t) => w(0.78 + t * 0.22))} fill="#b4492f" />
      <g transform={`translate(${a[0]} ${a[1]}) rotate(${ang})`}>
        <ellipse rx={17} ry={46} fill="#a52a22" stroke={INK} strokeWidth={8} />
        <ellipse rx={9} ry={31} fill="#d1564a" />
        <ellipse rx={5} ry={9} fill="#f3e6cb" />
      </g>
    </g>
  );
};

const ATAS = 'M0 -330C64 -326 98 -250 112 -160C130 -90 190 -20 190 70C190 150 110 190 78 214V390H-78V214C-110 190 -190 150 -190 70C-190 -20 -130 -90 -112 -160C-98 -250 -64 -326 0 -330Z';
/** Kepala ular dari atas, moncong ke atas. */
export const KepalaAtas: React.FC<{ pupil?: number }> = ({ pupil = 0.4 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d={ATAS} transform="translate(16 26)" fill="#1c0e05" opacity={0.35} style={{ filter: 'blur(10px)' }} />
    <path d={ATAS} fill={G.base} stroke={INK} strokeWidth={13} />
    <clipPath id="atas"><path d={ATAS} /></clipPath>
    <g clipPath="url(#atas)">
      <path d="M-34 -340C-60 -160 -90 0 -60 400H-20C-40 40 -20 -160 0 -340Z" fill={G.light} opacity={0.9} />
      <path d="M200 -200C120 -60 150 160 60 420H220Z" fill={G.dark} opacity={0.55} />
      <Scales x0={-190} x1={190} y0={-110} y1={390} c={G.dark} />
      <path d="M0 -250C30 -200 30 -150 0 -110C-30 -150 -30 -200 0 -250ZM-104 -20C-60 40 -40 110 -44 200M104 -20C60 40 40 110 44 200" fill="none" stroke={G.dark} strokeWidth={12} />
    </g>
    {[-1, 1].map((s) => (
      <g key={s} transform={`translate(${s * 94} -128) rotate(${s * 16})`}>
        <ellipse rx={34} ry={48} fill={INK} /><ellipse rx={25} ry={39} fill="url(#irisA)" /><ellipse rx={3 + 9 * pupil} ry={35} fill="#130b06" /><ellipse cx={-8} cy={-16} rx={6} ry={8} fill="#fff" />
        <path d={`M${-s * 34} -56C${-s * 46} -10 ${-s * 40} 30 ${-s * 20} 54C${-s * 12} 20 ${-s * 10} -20 ${-s * 6} -52Z`} fill={G.dark} stroke={INK} strokeWidth={8} />
        <ellipse cx={-s * 40} cy={-140} rx={8} ry={12} fill={INK} />
      </g>
    ))}
    <radialGradient id="irisA"><stop offset="0" stopColor="#ffe873" /><stop offset="1" stopColor="#e09a14" /></radialGradient>
    <ellipse cx={0} cy={392} rx={80} ry={26} fill="#a52a22" stroke={INK} strokeWidth={11} /><ellipse cx={0} cy={394} rx={54} ry={15} fill="#d1564a" /><ellipse cx={0} cy={394} rx={16} ry={8} fill="#f3e6cb" stroke={INK} strokeWidth={4} />
  </g>
);
