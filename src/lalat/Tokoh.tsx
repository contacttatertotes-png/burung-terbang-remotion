import React from 'react';
import { INK, Pt } from '../ular/lib';
import { range } from '../kucing/tubuh';

const S = { stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const HIJAU = { c: '#3f8a78', d: '#2a6357', l: '#7cc4ab' }, ABU = { c: '#66707e', d: '#474f5c', l: '#97a2b0' };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** mata majemuk merah: pola segi enam, bintik gelap sebagai arah lihat, kelopak 0..1, marah = kelopak menukik */
export const MataLalat: React.FC<{ rx: number; ry: number; lid?: number; px?: number; py?: number; marah?: number; sisi?: 1 | -1; besar?: number; pejam?: number }> = ({ rx, ry, lid = 0, px = 0, py = 0, marah = 0, sisi = 1, besar = 1, pejam = 0 }) => {
  const id = React.useId().replace(/:/g, ''), h = 13 * besar, y = -ry * 1.1 + lid * ry * 2, k = marah * ry * 0.45 * sisi;
  return (
    <g>
      <defs><clipPath id={`${id}c`}><ellipse rx={rx} ry={ry} /></clipPath><pattern id={`${id}h`} width={h * 1.732} height={h * 3} patternUnits="userSpaceOnUse"><path d={`M0 ${h * 0.5}L${h * 0.866} 0L${h * 1.732} ${h * 0.5}V${h * 1.5}L${h * 0.866} ${h * 2}L0 ${h * 1.5}ZM${h * 0.866} ${h * 2}V${h * 3}`} fill="none" stroke="#7a1c18" strokeWidth={h * 0.17} /></pattern></defs>
      <ellipse rx={rx} ry={ry} fill="#c8402f" {...S} strokeWidth={12} />
      <g clipPath={`url(#${id}c)`}>
        <ellipse cx={rx * 0.3} cy={ry * 0.35} rx={rx} ry={ry} fill="#9c2a22" opacity={0.55} /><rect x={-rx} y={-ry} width={rx * 2} height={ry * 2} fill={`url(#${id}h)`} opacity={0.6} />
        <ellipse cx={px * rx * 0.45} cy={py * ry * 0.45} rx={rx * 0.3} ry={ry * 0.32} fill="#3a0b0c" /><ellipse cx={px * rx * 0.45 - rx * 0.1} cy={py * ry * 0.45 - ry * 0.12} rx={rx * 0.09} ry={ry * 0.09} fill="#fff" />
        <path d={`M${-rx * 0.66} ${-ry * 0.2}Q${-rx * 0.5} ${-ry * 0.72} ${-rx * 0.05} ${-ry * 0.76}`} stroke="#ffb4a0" strokeWidth={rx * 0.13} fill="none" strokeLinecap="round" opacity={0.9} />
        {(lid > 0.02 || marah > 0.02) && <path d={`M${-rx * 1.2} ${-ry * 1.6}H${rx * 1.2}V${y - k}L${-rx * 1.2} ${y + k}Z`} fill={ABU.c} {...S} />}
        {pejam > 0.5 && <><rect x={-rx * 1.1} y={-ry * 1.1} width={rx * 2.2} height={ry * 2.2} fill={ABU.c} /><path d={`M${-rx * 0.6 * sisi} ${-ry * 0.32}L${rx * 0.5 * sisi} 0L${-rx * 0.6 * sisi} ${ry * 0.32}`} {...S} strokeWidth={13} fill="none" /></>}
      </g>
      <ellipse rx={rx} ry={ry} fill="none" {...S} strokeWidth={12} />
    </g>
  );
};
const Kaki: React.FC<{ p: Pt[]; t?: number; kotor?: boolean }> = ({ p, t = 13, kotor }) => { const d = 'M' + p.map((q) => q.join(' ')).join('L'), e = p[p.length - 1]; return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={d} stroke={INK} strokeWidth={t + 16} /><path d={d} stroke={ABU.d} strokeWidth={t} />{kotor && <><path d={`M${p[p.length - 2].map((v, i) => mix(v, e[i], 0.5)).join(' ')}L${e.join(' ')}`} stroke="#7d8f2c" strokeWidth={t} /></>}<ellipse cx={e[0]} cy={e[1]} rx={t * 1.05} ry={t * 0.75} fill={kotor ? '#7d8f2c' : ABU.d} stroke={INK} strokeWidth={8} /></g>; };
const Sayap: React.FC<{ r: number; s?: number; o?: number }> = ({ r, s = 1, o = 0.72 }) => <g transform={`rotate(${r}) scale(1 ${s})`} {...S} strokeWidth={9}><path d="M0 0C-60 -70 -210 -110 -300 -62C-340 -30 -300 24 -220 36C-130 46 -50 30 0 0Z" fill="#dcebf2" fillOpacity={o} /><path d="M-14 -4C-100 -40 -200 -60 -280 -46M-60 -14C-130 -10 -190 0 -240 20M-150 -44L-160 -8" fill="none" strokeWidth={5} opacity={0.55} /></g>;

export type PLalat = { f: number; /** 0 berdiri .. 1 jongkok siap lompat */ jongkok?: number; terbang?: number; lid?: number; marah?: number; px?: number; py?: number; /** gosok-gosok kaki depan */ gosok?: number; kotor?: boolean; belalai?: number; pejam?: number; /** kaki depan maju mencicip */ cicip?: number; teler?: number };
/** lalat dari samping, hadap kanan. (0,0) = lantai di bawah dada, lebar sekitar 420 */
export const Lalat: React.FC<PLalat> = ({ f, jongkok: j = 0, terbang: t = 0, lid = 0.25, marah = 0, px = 0.4, py = 0, gosok = 0, kotor, belalai = 0.3, pejam = 0, cicip = 0, teler = 0 }) => {
  const b = j * 46 - Math.sin(f * 0.18) * 3 * (1 - j), g = Math.sin(f * 0.9) * 12 * gosok, kp = Math.sin(f * 2.6), w = t > 0.5;
  const kaki = (x: number, kx: number, fx: number, i: number): Pt[] => t > 0 ? [[x, -96 + b], [x + kx * 0.7, mix(-104, -40, t) + b], [mix(fx, x + kx * 0.4 - 26, t), mix(-4, 26 + Math.sin(f * 0.8 + i) * 8, t) + b]] : [[x, -96 + b], [x + kx * (1 + j * 0.35), -112 + b - j * 34], [fx, -8]];
  const depan = (i: number): Pt[] => { const a = kaki(58, 62, 142 + i * 26, i), k = Math.max(gosok, cicip); return k > 0 ? [a[0], [mix(a[1][0], 128, k), mix(a[1][1], -70 + b, k)], [mix(a[2][0], 196 + (i ? g : -g) * 0.6 + cicip * 24, k), mix(a[2][1], (gosok ? -84 + (i ? 12 : -6) + (i ? g : -g) * 0.7 : -18), k)]] : a; };
  return (
    <g {...S}>
      {[0, 1].map((i) => i === 0 && <g key={i}><Kaki p={depan(1)} kotor={kotor} t={11} /><Kaki p={kaki(4, 34, 46, 3)} kotor={kotor} t={11} /><Kaki p={kaki(-46, -52, -78, 4)} kotor={kotor} t={11} /></g>)}
      <g transform={`translate(-16 ${-206 + b})`}>{w ? <Sayap r={34 + kp * 34} s={0.9} o={0.5} /> : <Sayap r={-4} s={0.8} o={0.5} />}</g>
      <g transform={`translate(0 ${b})`}>
        <path d="M-60 -196C-130 -226 -236 -190 -262 -130C-276 -92 -240 -70 -190 -66C-130 -60 -70 -76 -40 -110Z" fill={HIJAU.c} />
        <path d="M-262 -130C-276 -92 -240 -70 -190 -66C-130 -60 -70 -76 -40 -110C-110 -92 -200 -96 -262 -130Z" fill={HIJAU.d} stroke="none" /><path d="M-206 -192Q-226 -130 -204 -68M-150 -208Q-172 -130 -146 -66" fill="none" strokeWidth={8} /><path d="M-190 -178Q-150 -196 -112 -192" stroke={HIJAU.l} strokeWidth={12} fill="none" />
        <ellipse cx={4} cy={-152} rx={98} ry={82} fill={ABU.c} /><path d="M-84 -118A98 82 0 0 0 98 -132A110 70 0 0 1 -84 -118Z" fill={ABU.d} stroke="none" /><path d="M-40 -216Q-10 -190 40 -196M-62 -190Q-20 -162 56 -170" stroke={ABU.d} strokeWidth={9} fill="none" /><path d="M-24 -228l-10 -22M10 -234l0 -24M44 -226l12 -20" strokeWidth={6} />
      </g>
      <g transform={`translate(-2 ${-212 + b})`}>{w ? <Sayap r={62 + kp * 40} s={1} o={0.62} /> : <Sayap r={8} o={0.78} />}</g>
      <Kaki p={kaki(-34, -62, -120, 0)} kotor={kotor} /><Kaki p={kaki(20, 40, 76, 1)} kotor={kotor} />
      <g transform={`translate(116 ${-170 + b + j * 14}) rotate(${j * 8 + teler * Math.sin(f * 0.3) * 10})`}>
        <path d={`M20 46C16 70 ${22 + belalai * 10} ${70 + belalai * 40} ${24 + belalai * 14} ${72 + belalai * 56}`} fill="none" strokeWidth={34} /><path d={`M20 40C16 70 ${22 + belalai * 10} ${70 + belalai * 40} ${24 + belalai * 14} ${72 + belalai * 56}`} fill="none" stroke={ABU.l} strokeWidth={17} /><ellipse cx={24 + belalai * 14} cy={76 + belalai * 56} rx={25} ry={12} fill="#b98a8a" strokeWidth={8} />
        <path d="M-52 -20C-50 -66 -10 -82 26 -74C66 -64 82 -26 74 12C66 48 34 62 2 58C-34 54 -54 20 -52 -20Z" fill={ABU.c} /><path d="M52 14C52 -14 78 -14 80 8C82 30 60 44 44 46Z" fill={ABU.l} strokeWidth={7} /><path d="M70 -14q22 -22 40 -12M76 -2q24 -8 36 6" fill="none" strokeWidth={8} />
        <g transform="translate(8 -18)"><MataLalat rx={50} ry={57} lid={lid} marah={marah} sisi={-1} px={px} py={py} pejam={pejam} /></g>
      </g>
      <Kaki p={depan(0)} kotor={kotor} />
    </g>
  );
};
/** kepala lalat dari depan, tengah (0,0), lebar sekitar 520 */
export const KepalaLalat: React.FC<{ f?: number; lid?: number; marah?: number; px?: number; py?: number; belalai?: number; pejam?: number; kaget?: number; senyum?: number; besar?: number; topi?: React.ReactNode }> = ({ f = 0, lid = 0.2, marah = 0, px = 0, py = 0, belalai = 0.3, pejam = 0, kaget = 0, senyum = 0, besar = 1.4, topi }) => (
  <g {...S}>
    <path d="M-150 -90C-120 -190 120 -190 150 -90C180 10 130 150 0 170C-130 150 -180 10 -150 -90Z" fill={ABU.c} strokeWidth={13} />
    <path d="M-54 -120C-60 -20 -66 60 -84 104Q0 176 84 104C66 60 60 -20 54 -120Q0 -150 -54 -120Z" fill={ABU.l} strokeWidth={8} /><path d="M20 -128C30 -20 40 70 40 138Q66 126 84 104C66 60 60 -20 54 -120Z" fill={ABU.d} opacity={0.35} stroke="none" />
    {[-1, 1].map((s) => <g key={s}><path d={`M${s * 20} -38C${s * 14} 0 ${s * 16} 26 ${s * 26} 40C${s * 40} 30 ${s * 40} -10 ${s * 28} -40Z`} fill={ABU.d} strokeWidth={7} /><path d={`M${s * 34} 6q${s * 24} -26 ${s * 40} ${-44 + Math.sin(f * 0.3) * 6}`} fill="none" strokeWidth={7} /></g>)}
    <path d={`M0 104V${140 + belalai * 90}`} strokeWidth={62} /><path d={`M0 98V${140 + belalai * 90}`} stroke={ABU.l} strokeWidth={42} /><path d={`M-20 ${120 + belalai * 30}h40M-18 ${140 + belalai * 50}h36`} strokeWidth={6} opacity={0.5} /><path d={`M-52 ${150 + belalai * 90}Q0 ${118 + belalai * 90 + senyum * 8} 52 ${150 + belalai * 90}Q0 ${186 + belalai * 90 + senyum * 14} -52 ${150 + belalai * 90}Z`} fill="#c58f8f" />
    {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 150} -44) rotate(${s * 8}) scale(${1 + kaget * 0.12})`}><MataLalat rx={112} ry={136} lid={lid} marah={marah} sisi={s < 0 ? -1 : 1} px={px} py={py} pejam={pejam} besar={besar} /></g>)}
    <path d="M-30 -160l-14 -34M0 -166v-38M30 -160l14 -34" strokeWidth={7} />{topi}
  </g>
);
/** lalat berdiri dari depan. (0,0) = lantai. lengan = ujung dua kaki depan, alat digambar di ujungnya */
export const LalatDepan: React.FC<React.ComponentProps<typeof KepalaLalat> & { lengan?: [Pt, Pt]; badan?: React.ReactNode; alat?: [React.ReactNode, React.ReactNode]; miring?: number; kepak?: number; f: number }> = ({ lengan = [[-150, -170], [150, -170]], alat, badan, miring = 0, kepak = 0, ...m }) => {
  const f = m.f, b = Math.sin(f * 0.14) * 4, y = -330;
  return (
    <g {...S}>
      {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 40} ${-300 + b}) scale(${-s * 1.15} 1.15)`}><Sayap r={-24 + Math.sin(f * 2.4) * 26 * kepak} o={0.6} /></g>)}
      {[-1, 1].map((s) => <Kaki key={s} t={17} p={[[s * 60, -110], [s * 124, -92], [s * 104, -10]]} />)}{[-1, 1].map((s) => <Kaki key={s} t={15} p={[[s * 90, -200 + b], [s * 186, -160 + b], [s * 200, -80 + b]]} />)}
      <path d={`M-104 -190C-116 -90 -70 -34 0 -34C70 -34 116 -90 104 -190Z`} fill={HIJAU.c} /><path d="M-106 -140Q0 -112 106 -140M-88 -88Q0 -62 88 -88" fill="none" strokeWidth={8} /><path d="M50 -44C100 -70 112 -120 104 -190H66C74 -130 70 -80 50 -44Z" fill={HIJAU.d} stroke="none" />
      <path d={`M-118 ${-250 + b}C-116 ${-340 + b} 116 ${-340 + b} 118 ${-250 + b}C116 ${-160 + b} -116 ${-160 + b} -118 ${-250 + b}Z`} fill={ABU.c} /><path d={`M70 ${-306 + b}C110 ${-290 + b} 124 ${-220 + b} 80 ${-196 + b}C90 ${-230 + b} 88 ${-270 + b} 70 ${-306 + b}Z`} fill={ABU.d} stroke="none" />{badan}
      <g transform={`translate(0 ${y - 120 + b}) rotate(${miring}) scale(.92)`}><KepalaLalat {...m} /></g>
      {([-1, 1] as const).map((s, i) => <g key={s}>{alat?.[i] && <g transform={`translate(${lengan[i][0]} ${lengan[i][1] + b})`}>{alat[i]}</g>}<Kaki t={17} p={[[s * 88, -262 + b], [mix(s * 88, lengan[i][0], 0.5) + s * 66, mix(-262, lengan[i][1], 0.6) + 26 + b], [lengan[i][0], lengan[i][1] + b]]} /></g>)}
    </g>
  );
};
/** kipas angin meja. (0,0) = alas. a = sudut baling-baling, cepat 0..1 bikin baling-balingnya kabur */
export const Kipas: React.FC<{ a: number; cepat?: number; r?: number; nyala?: boolean }> = ({ a, cepat = 0, r = 0, nyala }) => (
  <g {...S}>
    <path d="M-120 0C-120 -44 -60 -56 0 -56S120 -44 120 0Q0 26 -120 0Z" fill="#3f6fa3" /><path d="M-22 -50V-210H22V-50Z" fill="#dfe5e8" />{[-46, 0, 46].map((x, i) => <rect key={x} x={x - 15} y={-32} width={30} height={20} rx={5} fill={nyala && i === 0 ? '#ffd24a' : '#f3f5f5'} strokeWidth={6} />)}
    <g transform={`translate(0 -400) rotate(${r})`}><circle r={222} fill="#e9f1f3" fillOpacity={0.35} strokeWidth={24} /><circle r={222} fill="none" stroke="#dfe5e8" strokeWidth={9} />
      <g transform={`rotate(${a})`} opacity={1 - cepat * 0.45}>{range(3).map((i) => <path key={i} transform={`rotate(${i * 120})`} d="M0 0C-70 -50 -110 -140 -50 -188C10 -206 60 -150 40 -80Q30 -30 0 0Z" fill="#5f9bd0" strokeWidth={9} />)}</g>
      {cepat > 0.05 && <g opacity={cepat}><circle r={186} fill="#8fbfe6" stroke="none" opacity={0.45} />{range(3).map((i) => <path key={i} transform={`rotate(${a * 0.6 + i * 120})`} d="M0 -176A176 176 0 0 1 152 -88M0 -110A110 110 0 0 1 95 -55" stroke="#fff" strokeWidth={11} fill="none" opacity={0.75} />)}</g>}
      {range(16).map((i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M0 -48V-216" strokeWidth={4} opacity={0.6} />)}<circle r={122} fill="none" strokeWidth={4} opacity={0.6} /><circle r={48} fill="#3f6fa3" /><circle cx={-12} cy={-14} r={12} fill="#8fbfe6" stroke="none" /></g>
  </g>
);
/** sepiring nasi padang, (0,0) = tengah piring, lebar sekitar 460 */
export const NasiPadang: React.FC<{ f?: number; habis?: number }> = () => (
  <g {...S}>
    <path d="M-232 0C-232 -56 232 -56 232 0C226 66 110 92 0 92S-226 66 -232 0Z" fill="#cfd6d6" /><ellipse rx={232} ry={58} fill="#f6f4ea" /><path d="M-214 4C-180 -58 -60 -60 40 -56C130 -58 210 -30 206 6C150 54 -150 58 -214 4Z" fill="#4f8f3d" strokeWidth={7} /><path d="M-180 0Q0 -26 180 2" stroke="#7fb95e" strokeWidth={7} fill="none" />
    <path d="M-130 8C-140 -70 -80 -124 -14 -126C54 -124 100 -66 94 12Q-16 46 -130 8Z" fill="#fffaf0" /><path d="M40 -112C86 -84 100 -40 94 12Q66 24 30 28C60 -10 64 -60 40 -112Z" fill="#ddd2b8" stroke="none" />{range(16).map((i) => <path key={i} d={`M${-100 + ((i * 53) % 150)} ${-14 - ((i * 37) % 78)}q8 -6 16 -1`} strokeWidth={4} stroke="#b5a98c" fill="none" />)}
    <path d="M-120 -10C-100 -60 -60 -84 -20 -70C-24 -40 -60 -30 -64 14Q-100 16 -120 -10Z" fill="#c9702a" strokeWidth={7} opacity={0.95} />
    <path d="M62 -6C52 -52 96 -78 134 -64C176 -58 186 -20 166 4C140 26 84 26 62 -6Z" fill="#5a2a18" /><path d="M84 -40q24 -18 50 -8M96 -12q30 8 52 -6" stroke="#8c4a2a" strokeWidth={9} fill="none" /><path d="M100 26C96 -6 140 -18 166 -4C186 12 170 40 140 42C120 42 104 40 100 26Z" fill="#6d3520" />
    <path d="M-204 8C-196 -26 -150 -36 -124 -18C-110 4 -130 34 -164 34C-188 32 -202 24 -204 8Z" fill="#2f6b34" /><path d="M-186 6q20 -16 46 -8M-176 20q20 -10 40 -4" stroke="#5f9f4e" strokeWidth={7} fill="none" />
    <path d="M-70 32C-74 4 -30 -8 0 4C22 14 14 42 -14 46C-44 50 -66 46 -70 32Z" fill="#fff" /><ellipse cx={-26} cy={24} rx={22} ry={13} fill="#f2a72e" strokeWidth={6} /><path d="M34 36c4 -20 40 -22 50 -6c6 14 -10 22 -26 20c-14 0 -24 -4 -24 -14Z" fill="#c62f22" strokeWidth={7} />
  </g>
);
export const Tetes: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M0 -30C14 -8 22 4 22 16A22 22 0 0 1 -22 16C-22 4 -14 -8 0 -30Z" fill="#8fd3f0" {...S} strokeWidth={7} /><path d="M-9 14q0 10 9 13" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
/** keringat di muka, dipasang di dalam muka (satuan Kepala) */
export const Keringat: React.FC<{ f: number; o?: number }> = ({ f, o = 1 }) => <g opacity={o}>{([[-118, -128, 0.9, 0], [96, -140, 0.8, 30], [158, 10, 0.8, 55], [-162, 30, 0.75, 18]] as const).map(([x, y, s, d]) => <Tetes key={x} x={x} y={y + (((f + d + 600) * 0.5) % 45)} s={s} o={Math.min(1, 1.6 - (((f + d + 600) * 0.5) % 45) / 30)} />)}</g>;
export const Kuman: React.FC<{ f: number; d?: number; c?: string }> = ({ f, d = 0, c = '#8fbf3a' }) => <g transform={`rotate(${Math.sin(f * 0.12 + d) * 14}) scale(${1 + Math.sin(f * 0.25 + d) * 0.05} 1)`} {...S} strokeWidth={8}>{range(8).map((i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -44V-70" />)}<circle r={50} fill={c} /><circle cx={-17} cy={-8} r={13} fill="#fff" strokeWidth={5} /><circle cx={17} cy={-8} r={13} fill="#fff" strokeWidth={5} /><circle cx={-14} cy={-6} r={5} fill={INK} stroke="none" /><circle cx={14} cy={-6} r={5} fill={INK} stroke="none" /><path d="M-32 -30L-8 -20M32 -30L8 -20" /><path d="M-18 18Q0 34 18 18" fill="#5a0f14" strokeWidth={6} /></g>;
