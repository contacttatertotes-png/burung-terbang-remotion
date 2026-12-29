import React from 'react';
import { AbsoluteFill } from 'remotion';
import { INK, Pt } from '../ular/lib';
import { Cam, Layer } from '../ular/Yard';
import { Logo } from '../ular/Watermark';
import { range } from './tubuh';

type Loc = { f: number; cam: Cam; blur?: number };
const S = { stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const Wrap: React.FC<{ blur?: number; children: React.ReactNode }> = ({ blur = 0, children }) => <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>{children}</AbsoluteFill>;
export const Teks: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; garis?: number }> = ({ x, y, s, c = '#fff', garis = 0, children }) => (
  <text x={x} y={y} fontSize={s} fontFamily="InterSub" fontWeight={700} textAnchor="middle" fill={c} stroke={garis ? INK : 'none'} strokeWidth={garis} paintOrder="stroke" strokeLinejoin="round">{children}</text>
);

export const JamMeja: React.FC<{ f: number; jam?: string }> = ({ f, jam = '02.00' }) => (
  <g {...S}><path d="M-150 -96Q-150 -120 -124 -120H124Q150 -120 150 -96V0H-150Z" fill="#2b2f3c" /><rect x={-124} y={-96} width={248} height={74} rx={10} fill="#12080a" strokeWidth={6} />
    <Teks x={0} y={-36} s={70} c="#ff4a36">{f % 30 < 18 ? jam : jam.replace('.', ' ')}</Teks><path d="M-110 0v14M110 0v14" /></g>
);
/** kamar tidur malam */
export const Kamar: React.FC<Loc> = ({ f, cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.6}>
      <defs><linearGradient id="kmr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2850" /><stop offset="1" stopColor="#3a4a7c" /></linearGradient><linearGradient id="lgt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1738" /><stop offset="1" stopColor="#355089" /></linearGradient></defs>
      <rect x={-400} y={-300} width={1900} height={1500} fill="url(#kmr)" />{range(26).map((i) => <path key={i} d={`M${-380 + i * 74} -300V1100`} stroke="#334372" strokeWidth={16} opacity={0.5} />)}
      <g {...S}><rect x={640} y={170} width={360} height={460} fill="url(#lgt)" /><circle cx={860} cy={310} r={66} fill="#f3ecc8" strokeWidth={6} /><circle cx={836} cy={296} r={13} fill="#ddd3a2" stroke="none" /><circle cx={880} cy={336} r={18} fill="#ddd3a2" stroke="none" />
        {[[690, 240], [740, 420], [930, 480], [700, 540]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + Math.sin(f * 0.2 + i * 2) * 1.5} fill="#fff" stroke="none" />)}
        <path d="M820 170V630M640 400H1000" stroke={INK} strokeWidth={22} /><path d="M820 170V630M640 400H1000" stroke="#7c86a8" strokeWidth={9} /><rect x={640} y={170} width={360} height={460} fill="none" stroke={INK} strokeWidth={34} /><rect x={640} y={170} width={360} height={460} fill="none" stroke="#7c86a8" strokeWidth={17} />
        <path d="M596 130C650 300 640 520 590 700H520V130ZM1044 130C990 300 1000 520 1050 700H1130V130Z" fill="#6d3d58" /><path d="M480 128H1160" strokeWidth={26} /></g>
      <path d="M640 640L300 1500H1180L1000 640Z" fill="#a9c1f2" opacity={0.13} />
      <rect x={-400} y={1090} width={1900} height={46} fill="#56659a" {...S} /><rect x={-400} y={1136} width={1900} height={1200} fill="#3b3350" />{range(9).map((i) => <path key={i} d={`M${-400} ${1190 + i * 90}H1500`} stroke="#2c2640" strokeWidth={7} />)}
      <g transform="translate(150 1110)" {...S}><rect x={-170} y={-170} width={340} height={300} fill="#5a3f4a" /><rect x={-140} y={-120} width={280} height={96} fill="#6d4d59" strokeWidth={6} /><circle cx={0} cy={-72} r={12} fill="#caa45a" strokeWidth={5} /><rect x={-190} y={-196} width={380} height={34} fill="#6d4d59" /><g transform="translate(0 -210)"><JamMeja f={f} /></g></g>
    </Layer>
  </Wrap>
);
/** pojok kamar kosong. gerak = bayangan di pojok yang geser pelan 0..1 */
export const Pojok: React.FC<Loc & { gerak?: number }> = ({ cam, blur, gerak = 0 }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.85}>
      <defs><linearGradient id="pj1" x1="0" x2="1"><stop offset="0" stopColor="#6a7cba" /><stop offset="1" stopColor="#27315e" /></linearGradient><linearGradient id="pj2" x1="1" x2="0"><stop offset="0" stopColor="#56669f" /><stop offset="1" stopColor="#1d2650" /></linearGradient><radialGradient id="pj3"><stop offset="0" stopColor="#04050d" stopOpacity={0.95} /><stop offset="1" stopColor="#04050d" stopOpacity={0} /></radialGradient></defs>
      <path d="M-500 -400H540V900L-500 1330Z" fill="url(#pj1)" /><path d="M1580 -400H540V900L1580 1330Z" fill="url(#pj2)" /><path d="M540 900L-500 1330V2500H1580V1330Z" fill="#4a3f63" />
      <path d="M540 -400V900L-500 1330M540 900L1580 1330" {...S} fill="none" /><path d="M540 860L-500 1282M540 860L1580 1282" {...S} strokeWidth={6} fill="none" />
      {range(7).map((i) => <path key={i} d={`M${540 - i * 230 - 160} ${970 + i * 95}L${540 + i * 230 + 160} ${970 + i * 95}`} stroke="#382f4d" strokeWidth={6} />)}
      <g stroke="#8f9bc9" strokeWidth={4} fill="none" opacity={0.75}><path d="M540 60L340 -60M540 60L740 -60M540 60V240M540 60L400 170M540 60L690 170M470 18Q470 70 494 96Q520 110 540 120Q566 110 588 94Q606 66 606 20M400 -24Q400 90 450 132Q500 160 540 180Q590 160 636 130Q680 84 674 -22" /></g>
      <ellipse cx={540 + gerak * 40} cy={760 - gerak * 40} rx={250} ry={430 + gerak * 60} fill="url(#pj3)" />
      <path d="M-500 1330L-120 1180L120 2000L-500 2200Z" fill="#c4d2ff" opacity={0.1} />
    </Layer>
  </Wrap>
);
/** kasur dilihat dari atas */
export const KasurAtas: React.FC<{ cam: Cam; children?: React.ReactNode; selimut?: React.ReactNode }> = ({ cam, children, selimut }) => (
  <Layer cam={cam} depth={1}>
    <rect x={-600} y={-500} width={2300} height={3000} fill="#332c48" />{range(20).map((i) => <path key={i} d={`M${-600 + i * 120} -500V2500`} stroke="#282239" strokeWidth={8} />)}
    <g {...S}><rect x={90} y={60} width={900} height={2000} rx={40} fill="#5a3f4a" /><rect x={130} y={130} width={820} height={1900} rx={30} fill="#b9c3df" /><path d="M250 210Q540 150 830 210Q880 330 840 500Q540 550 240 500Q200 330 250 210Z" fill="#e8ecf6" /><path d="M300 250q40 60 10 130M780 250q-40 70 -6 140" fill="none" stroke="#a3aecb" strokeWidth={8} /></g>
    {children}
    <g {...S} transform="translate(0 110)"><path d="M130 800Q540 730 950 800V1920H130Z" fill="#5b4b8c" /><path d="M130 800Q540 730 950 800V900Q540 830 130 900Z" fill="#8373b8" />{range(4).map((r) => range(5).map((i) => <path key={`${r}${i}`} d={`M${210 + i * 165 + (r % 2) * 70} ${1010 + r * 240}l22 34l-22 34l-22 -34Z`} fill="#8373b8" strokeWidth={0} />))}<path d="M300 960Q260 1300 330 1700M800 960Q850 1300 770 1700" fill="none" stroke="#43366d" strokeWidth={10} /></g>
    {selimut}
  </Layer>
);
/** teras rumah kampung, siang */
export const Teras: React.FC<Loc> = ({ cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.7}>
      <rect x={-400} y={-300} width={1900} height={1500} fill="#d9b87a" />{range(16).map((i) => <path key={i} d={`M-400 ${-280 + i * 92}H1500`} stroke="#b8945a" strokeWidth={8} />)}
      <g {...S}><rect x={620} y={150} width={400} height={950} fill="#4a7f86" /><rect x={664} y={200} width={312} height={350} fill="#3b666c" strokeWidth={7} /><rect x={664} y={610} width={312} height={430} fill="#3b666c" strokeWidth={7} /><circle cx={650} cy={640} r={17} fill="#e8c257" strokeWidth={6} />
        <rect x={40} y={260} width={400} height={420} fill="#7fb4bb" /><path d="M240 260V680M40 470H440" strokeWidth={20} /><path d="M20 690H460" strokeWidth={30} /><path d="M20 690H460" stroke="#f3ead2" strokeWidth={13} /><path d="M70 420l90 -120M280 640l110 -140" stroke="#d6f0f0" strokeWidth={14} opacity={0.7} /></g>
      <rect x={-400} y={1070} width={1900} height={36} fill="#f3ead2" {...S} /><rect x={-400} y={1106} width={1900} height={1400} fill="#a5532f" />{range(12).map((i) => <path key={i} d={`M${-1200 + i * 320} 2500L${240 + i * 55} 1106`} stroke="#7d3a1e" strokeWidth={7} />)}{range(6).map((i) => <path key={i} d={`M-400 ${1150 + i * i * 32 + i * 20}H1500`} stroke="#7d3a1e" strokeWidth={7} />)}
    </Layer>
  </Wrap>
);
/** genteng rumah, malam terang bulan */
export const Genteng: React.FC<Loc> = ({ f, cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.3}>
      <defs><linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141034" /><stop offset=".6" stopColor="#5b3a78" /><stop offset="1" stopColor="#c0708a" /></linearGradient></defs>
      <rect x={-500} y={-500} width={2100} height={3000} fill="url(#gt)" /><circle cx={540} cy={560} r={330} fill="#f6ecc6" opacity={0.18} /><circle cx={540} cy={560} r={262} fill="#f6ecc6" {...S} />{[[450, 470, 40], [640, 620, 56], [560, 430, 22], [430, 650, 26]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#e0d3a0" />)}
      {range(34).map((i) => <circle key={i} cx={(i * 373) % 1300 - 100} cy={(i * 211) % 900 - 60} r={3 + (i % 3) + Math.sin(f * 0.15 + i)} fill="#fff" opacity={0.8} />)}
    </Layer>
    <Layer cam={cam} depth={0.6}><path d="M-300 1130L-60 960L180 1130L300 1040L460 1130H640L820 990L1010 1130L1400 960V1800H-300Z" fill="#2e2148" {...S} />{[[-60, 1040], [120, 1100], [820, 1070], [300, 1110]].map(([x, y]) => <rect key={x} x={x} y={y} width={36} height={40} fill="#f6c25a" strokeWidth={5} stroke={INK} />)}</Layer>
    <Layer cam={cam} depth={1}><g {...S}><path d="M-400 1240H1500V2400H-400Z" fill="#8d3f38" />{range(9).map((r) => range(17).map((i) => <path key={`${r}-${i}`} d={`M${-420 + i * 120 + (r % 2) * 60} ${1290 + r * 84}q60 74 120 0`} fill={(i + r) % 3 ? '#a24c40' : '#93443b'} strokeWidth={7} />))}<path d="M-400 1240Q540 1200 1500 1240V1300Q540 1262 -400 1300Z" fill="#c26a55" /></g></Layer>
  </Wrap>
);
/** kertas biru x-ray */
export const Biru: React.FC<Loc> = ({ f, cam }) => (
  <Layer cam={cam} depth={0.5}><defs><radialGradient id="bru"><stop offset="0" stopColor="#1c5a9c" /><stop offset="1" stopColor="#081a3c" /></radialGradient></defs><rect x={-700} y={-700} width={2500} height={3400} fill="url(#bru)" />{range(36).map((i) => <path key={i} d={`M${-700 + i * 72} -700V2700M-700 ${-700 + i * 96}H1800`} stroke="#3f7fc4" strokeWidth={i % 4 ? 2 : 4} opacity={0.4} />)}<rect x={-700} y={((f * 17) % 2600) - 500} width={2500} height={130} fill="#8fd0ff" opacity={0.12} /></Layer>
);
/** lantai ubin dari atas */
export const Ubin: React.FC<{ cam: Cam }> = ({ cam }) => (
  <Layer cam={cam} depth={1}><rect x={-700} y={-700} width={2500} height={3400} fill="#d9c9a4" />{range(12).map((r) => range(9).map((i) => (r + i) % 2 ? <rect key={`${r}-${i}`} x={-540 + i * 240} y={-480 + r * 240} width={240} height={240} fill="#9fb8a0" /> : null))}{range(14).map((i) => <path key={i} d={`M${-780 + i * 240} -700V2700M-700 ${-720 + i * 240}H1800`} stroke="#6d6148" strokeWidth={7} />)}</Layer>
);

/* ---------- profil tembus pandang ---------- */
const MANUSIA = 'M-60 -340C-214 -340 -296 -226 -284 -90C-276 0 -236 56 -230 130C-228 230 -300 300 -420 350V640H260V390C160 350 98 290 106 216C150 224 200 216 210 182C216 162 200 148 206 130C224 118 228 104 214 96C214 84 226 78 236 70C266 62 276 48 258 26C234 -10 208 -50 206 -100C208 -236 92 -340 -60 -340Z';
const MONYET = 'M-70 -240C-206 -240 -262 -150 -250 -46C-244 20 -222 70 -228 130C-236 240 -310 300 -400 350V640H230V390C130 350 76 290 88 222C150 240 244 234 268 194C282 164 266 144 276 122C290 88 262 46 218 24C182 4 166 -18 160 -56C172 -74 160 -104 140 -112C100 -206 14 -240 -70 -240Z';
export const Otak: React.FC<{ s?: number; glow?: number }> = ({ s = 1, glow = 0 }) => (
  <g transform={`scale(${s})`} {...S} strokeWidth={9 / s}>{glow > 0 && <ellipse cx={0} cy={0} rx={250} ry={200} fill="#ffb3d0" stroke="none" opacity={0.25 * glow} />}
    <path d="M-60 104C-30 130 0 120 6 170H56C50 120 70 100 60 80Z" fill="#c96a86" /><path d="M-176 40C-206 -10 -186 -70 -140 -80C-126 -126 -66 -146 -26 -124C16 -150 84 -136 104 -100C156 -96 186 -44 168 0C186 40 150 84 106 80C70 108 20 104 0 90C-40 116 -100 112 -118 88C-150 90 -178 70 -176 40Z" fill="#f29bb4" />
    <path d="M-130 -30q40 -30 70 0t70 -6M-20 -100q-20 40 20 56M60 -90q-10 40 30 50M-120 40q30 -26 60 0M0 40q34 -30 70 0M110 20q20 -20 40 -10M-60 60q10 -20 0 -40" fill="none" stroke="#a84c6b" strokeWidth={9} /></g>
);
/** kepala tampak samping menghadap kanan. kabel: 0..1 nyambung; putus = ujungnya menggantung */
export const Profil: React.FC<{ jenis: 'manusia' | 'monyet'; f: number; mangap?: number; kabel?: number; putus?: boolean; otak?: boolean; sorot?: number }> = ({ jenis, f, mangap = 0, kabel = 0, putus, otak = true, sorot = 0 }) => {
  const mn = jenis === 'monyet', d = mn ? MONYET : MANUSIA, mx = mn ? 236 : 176, by = mn ? -120 : -186, bs = mn ? 0.62 : 1.02, m = mangap * 34, y0 = by + 150 * bs, ay = Math.sin(f * 0.14) * 16;
  const kb = putus ? `M${-54 + 24 * bs} ${y0}C-60 ${y0 + 60} -170 ${y0 + 50} ${-150 + ay} 120` : `M${-54 + 24 * bs} ${y0}C-50 ${y0 + 80} -160 40 -160 130S-150 270 -96 300`;
  return (
    <g {...S}>
      <path d={d} fill="#7fc3f0" fillOpacity={0.26} stroke="#dff3ff" strokeWidth={11} />
      {/* saluran napas dan mulut */}
      <path d={`M${mx} ${118 - m * 0.3}C120 ${92 - m * 0.3} 20 84 -40 96C-96 110 -100 200 -100 280L-116 640H-44L-30 300C-26 240 -10 190 30 180C90 ${176 + m} 150 ${166 + m} ${mx - 6} ${146 + m}Z`} fill="#0b2347" fillOpacity={0.85} stroke={sorot ? '#ffd24a' : '#dff3ff'} strokeWidth={6 + sorot * 7} />
      <path d={`M${mx - 40} ${140 + m}C110 ${106 + m * 0.6} 30 ${104 + m * 0.4} -6 150C-20 190 0 200 30 184C90 ${182 + m} 140 ${168 + m} ${mx - 40} ${140 + m}Z`} fill="#e0757c" stroke={INK} strokeWidth={6} />
      {range(4).map((i) => <g key={i} fill="#fffdf2" strokeWidth={4}><rect x={mx - 30 - i * 26} y={98 - m * 0.3} width={20} height={24} rx={5} /><rect x={mx - 34 - i * 26} y={144 + m} width={20} height={22} rx={5} /></g>)}
      {/* pita suara */}
      <rect x={-122} y={270} width={104} height={92} rx={18} fill="#f0b52c" strokeWidth={8} /><path d={`M-106 ${306 + Math.sin(f * 1.6) * 4 * mangap}Q-70 ${318 + Math.sin(f * 1.6) * 6 * mangap} -34 ${306 + Math.sin(f * 1.6) * 4 * mangap}M-106 334H-34`} stroke="#8a4a10" strokeWidth={8} fill="none" />
      {range(6).map((i) => <path key={i} d={`M${-116 - i * 2} ${392 + i * 40}H${-44 - i * 2}`} stroke="#dff3ff" strokeWidth={6} opacity={0.6} />)}
      {otak && <g transform={`translate(-54 ${by})`}><Otak s={bs} glow={0.6 + Math.sin(f * 0.2) * 0.4} /></g>}
      {(kabel > 0 || putus) && <><path d={kb} fill="none" strokeWidth={30} pathLength={1} strokeDasharray={`${putus ? 1 : kabel} 2`} /><path d={kb} fill="none" stroke="#ffd24a" strokeWidth={15} pathLength={1} strokeDasharray={`${putus ? 1 : kabel} 2`} />
        {!putus && kabel > 0.95 && range(3).map((i) => <path key={i} d={kb} fill="none" stroke="#fff" strokeWidth={13} pathLength={1} strokeDasharray="0.05 2" strokeDashoffset={-((f * 0.045 + i / 3) % 1)} />)}</>}
      {putus && <g transform={`translate(${-150 + ay} 120) rotate(${ay * 0.8})`}><rect x={-22} y={0} width={44} height={42} rx={8} fill="#e9ecef" strokeWidth={8} /><path d="M-10 42v22M10 42v22" strokeWidth={9} /><path d="M-34 78l-16 18M0 84v24M34 78l16 18" stroke="#ffd24a" strokeWidth={8} opacity={f % 12 < 6 ? 1 : 0} /></g>}
    </g>
  );
};

export const Bunyi: React.FC<{ x: number; y: number; r?: number; f: number; c?: string; s?: number; n?: number }> = ({ x, y, r = 0, f, c = '#ffe9a8', s = 1, n = 3 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill="none" strokeLinecap="round">{range(n).map((i) => { const u = ((f * 0.05 + i / n) % 1), a = 40 + u * 120; return <g key={i} opacity={Math.min(1, (1 - u) * 2)}><path d={`M${a} ${-a * 0.7}Q${a * 1.45} 0 ${a} ${a * 0.7}`} stroke={INK} strokeWidth={22} /><path d={`M${a} ${-a * 0.7}Q${a * 1.45} 0 ${a} ${a * 0.7}`} stroke={c} strokeWidth={10} /></g>; })}</g>
);
export const Balon: React.FC<{ x: number; y: number; w: number; h: number; ekor: Pt; k?: number; children: React.ReactNode }> = ({ x, y, w, h, ekor: [ex, ey], k = 1, children }) => {
  const e = `M${x + (ex > x ? 1 : -1) * w * 0.1} ${y + h * 0.3}L${ex} ${ey}L${x + (ex > x ? 1 : -1) * w * 0.34} ${y + h * 0.24}Z`;
  return <g transform={`translate(${ex} ${ey}) scale(${k}) translate(${-ex} ${-ey})`} strokeLinejoin="round"><ellipse cx={x} cy={y} rx={w / 2 + 6} ry={h / 2 + 6} fill={INK} /><path d={e} fill={INK} stroke={INK} strokeWidth={14} /><ellipse cx={x} cy={y} rx={w / 2 - 5} ry={h / 2 - 5} fill="#fffdf4" /><path d={e} fill="#fffdf4" />{children}</g>;
};
export const PapanTulis: React.FC<{ n: number }> = ({ n }) => (
  <g {...S}><path d="M60 700L20 1250M560 700L600 1250" stroke={INK} strokeWidth={34} /><path d="M60 700L20 1250M560 700L600 1250" stroke="#a87442" strokeWidth={17} /><rect x={0} y={250} width={620} height={500} rx={12} fill="#8a5a30" /><rect x={30} y={280} width={560} height={440} fill="#2e5d4a" strokeWidth={7} />
    {['A', 'I', 'U', 'E', 'O'].map((h, i) => <g key={h} opacity={i <= n ? 1 : 0.28}><Teks x={92 + i * 109} y={440} s={110} c={i === Math.floor(n) ? '#ffe07a' : '#f4f6ee'}>{h}</Teks></g>)}
    <g transform="translate(180 600)" stroke="#f4f6ee" fill="none" strokeWidth={8}><path d="M-80 0Q0 -62 80 0Q0 70 -80 0ZM-60 0Q0 -12 60 0" /></g><path d="M300 600h70m-24 -22l24 22l-24 22" stroke="#f4f6ee" fill="none" /><Teks x={480} y={630} s={76} c="#f4f6ee">halo</Teks></g>
);
export { Logo };
