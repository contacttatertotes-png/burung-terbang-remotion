/** Sungai: tepi berumput dengan hutan, perahu (samping, depan, dari dalam, dari atas), rawa. */
import React from 'react';
import { HIJAU, Kelapa, Logo, Pohon, range, rnd, Rumpun, Tajuk } from './kit';
import { Kampung, S, Suasana, useT } from './alat';
import { DaunLebar, Pakis } from './hutan';

export const KY = ['#a06a3c', '#7a4c28', '#c48f57', '#4c2d16'];
const RP = ['#4d7a31', '#b7c766', '#7ea043'];
/** riak kecil di permukaan air */
export const Riak: React.FC<{ k: string; y: [number, number]; n?: number; v?: number }> = ({ k, y, n = 30, v = 95 }) => { const t = useT(); return <g>{range(n).map((i) => { const u = rnd(`${k}y${i}`, 0, 1), b = y[0] + u * (y[1] - y[0]), L = 30 + u * 120, X = ((rnd(`${k}x${i}`, 0, 1400) + v * t * (0.4 + u)) % 1400) - 160; return <path key={i} d={`M${X} ${b}q${L / 2} ${-6 - u * 8} ${L} 0`} stroke="#d8eff5" strokeWidth={3 + u * 5} fill="none" strokeLinecap="round" opacity={0.55} />; })}</g>; };
export type Gaya = 'hutan' | 'bukit' | 'kelapa' | 'bambu' | 'alang';
/** latar jauh selain hutan rapat, supaya tiap adegan beda tempat */
const Latar: React.FC<{ k: string; h: number; gaya: Gaya }> = ({ k, h, gaya }) => { const t = useT(); return (
  <g>
    {gaya === 'bukit' && <><path d={`M-300 ${h + 10}L-60 ${h - 250}Q60 ${h - 330} 170 ${h - 240}L330 ${h - 90}L520 ${h - 330}Q600 ${h - 420} 690 ${h - 320}L900 ${h - 100}L1040 ${h - 210}Q1120 ${h - 260} 1400 ${h}Z`} fill="#8fb4b8" /><path d={`M690 ${h - 320}L900 ${h - 100}L1040 ${h - 210}Q1120 ${h - 260} 1400 ${h}H760Q820 ${h - 170} 690 ${h - 320}ZM170 ${h - 240}L330 ${h - 90}L300 ${h}H190Q250 ${h - 120} 170 ${h - 240}Z`} fill="#6d979f" opacity={0.7} /><path d={`M-300 ${h + 10}Q-40 ${h - 130} 240 ${h - 70}T760 ${h - 90}T1400 ${h - 60}V${h + 20}H-300Z`} fill="#7fae6d" /><Pohon k={`${k}P1`} x={130} y={h + 50} s={0.8} /><Pohon k={`${k}P2`} x={960} y={h + 46} s={0.95} /></>}
    {gaya === 'kelapa' && <>{[[90, 1.25], [330, 0.8], [560, 0.62], [800, 0.86], [1010, 1.2]].map(([x, z], i) => <Kelapa key={i} k={`${k}K${i}`} x={x} y={h + 50} s={z} />)}</>}
    {gaya === 'bambu' && range(5).map((r) => <g key={r} transform={`translate(${40 + r * 250} ${h + 40})`}>{range(9).map((i) => { const a = (i - 4) * 6 + rnd(`${k}ba${r}${i}`, -3, 3) + S(t * 1.4 + i + r) * 0.8, L = rnd(`${k}bl${r}${i}`, 420, 640); return <g key={i} transform={`translate(${(i - 4) * 11} 0) rotate(${a})`}><path d={`M0 0V${-L}`} stroke={['#7fa03c', '#5f8432', '#9cb954'][i % 3]} strokeWidth={15} strokeLinecap="round" />{range(8).map((j) => <path key={j} d={`M-8 ${-40 - j * 66}h16`} stroke="#46632a" strokeWidth={4} />)}{range(8).map((j) => { const z = j % 2 ? 1 : -1, y = -L * 0.42 - j * L * 0.075; return <path key={j} d={`M0 ${y}q${z * 40}-34 ${z * 104}-8q${-z * 50} 34 ${-z * 104} 8Z`} fill={['#4b8f43', '#7cb552', '#2f6b3c'][(i + j) % 3]} />; })}</g>; })}</g>)}
    {gaya === 'alang' && <><Tajuk k={`${k}A1`} x={-20} y={h - 40} w={240} h={150} c={HIJAU} n={110} /><Tajuk k={`${k}A2`} x={1100} y={h - 60} w={260} h={180} c={HIJAU} n={120} />{range(70).map((i) => { const x = rnd(`${k}ax${i}`, 120, 980), L = rnd(`${k}al${i}`, 120, 270), g = S(t * 2 + x * 0.01) * 10; return <g key={i}><path d={`M${x} ${h + 50}Q${x + g * 0.4} ${h - L * 0.5} ${x + g} ${h + 40 - L}`} stroke={['#6f9a34', '#94b446', '#4d7a31'][i % 3]} strokeWidth={8} fill="none" strokeLinecap="round" />{i % 3 === 0 && <path d={`M${x + g} ${h + 46 - L}v-46`} stroke="#8a5a30" strokeWidth={17} strokeLinecap="round" />}</g>; })}</>}
  </g>); };
/** angin: bagian atas ikut condong, pangkal diam */
const Goyang: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => { const t = useT(); return <g transform={`translate(0 ${y}) skewX(${S(t * 2.6) * 1.8}) translate(0 ${-y})`}>{children}</g>; };
/** daun kebawa angin, digambar di depan latar */
const DaunJatuh: React.FC<{ k: string }> = ({ k }) => { const t = useT(); return <g>{range(9).map((i) => { const v = rnd(`${k}dv${i}`, 90, 170), X = ((rnd(`${k}dx${i}`, 0, 1300) + t * v) % 1300) - 110, Y = ((rnd(`${k}dy${i}`, 0, 1200) + t * v * 0.9) % 1200) + 60 + S(t * 4 + i) * 26; return <path key={i} transform={`translate(${X} ${Y}) rotate(${i * 50 + S(t * 4 + i) * 50}) scale(${rnd(`${k}ds${i}`, 0.7, 1.25)})`} d="M-24 0Q0-17 26 0Q0 17-24 0Z" fill={['#8fbf45', '#d2b13c', '#5d9440'][i % 3]} stroke="#3f6a2c" strokeWidth={1.5} />; })}</g>; };
/** tepi sungai: hutan di belakang, tanah berumput dari h sampai air */
export const TepiSungai: React.FC<{ k: string; h?: number; air?: number; m?: Suasana; geser?: number; rimbun?: boolean; pinggir?: boolean; gaya?: Gaya; children?: React.ReactNode }> = ({ gaya = 'hutan', k, h = 660, air = 1120, m = 'siang', geser = 0, rimbun = true, pinggir = true, children }) => (
  <g>
    <Kampung h={h} k={k} m={m} air={air} pohon={false}>
      {gaya !== 'hutan' && <g transform={`translate(${geser * 0.4} 0)`}><Goyang y={h + 50}><Latar k={k} h={h} gaya={gaya} /></Goyang></g>}
      {rimbun && gaya === 'hutan' && range(9).map((i) => <g key={i} transform={`translate(${geser * 0.4} 0)`}><rect x={-40 + i * 160 + rnd(`${k}bx${i}`, -30, 30)} y={h - 200} width={rnd(`${k}bw${i}`, 20, 34)} height={230} fill={i % 2 ? '#5f4934' : '#7a6147'} /><Tajuk k={`${k}t${i}`} x={-30 + i * 160} y={h - 190 + rnd(`${k}ty${i}`, -60, 40)} w={190} h={rnd(`${k}th${i}`, 130, 190)} c={HIJAU} n={95} /></g>)}
      {range(9).map((i) => <Tajuk key={i} k={`${k}s${i}`} x={i * 140 + geser * 0.6} y={h + 14} w={110} h={54} c={['#33603a', '#42783f', '#5b9148', '#7cab50', '#a2c661', '#b9d470']} n={40} />)}
      <g transform={`translate(${geser} 0)`}><Pakis k={`${k}f`} x={40} y={h + 110} s={0.62} n={8} /><Pakis k={`${k}g`} x={1030} y={h + 120} s={0.7} n={8} /><Rumpun k={`${k}h`} n={70} x={[-200, 1280]} y={[h + 70, air - 20]} h={[20, 54]} c={RP} /></g>
      <path d={`M-300 ${air - 34}Q200 ${air - 52} 540 ${air - 36}T1380 ${air - 40}V${air + 40}H-300Z`} fill="#8a6f42" /><path d={`M-300 ${air - 14}Q200 ${air - 30} 540 ${air - 14}T1380 ${air - 18}V${air + 40}H-300Z`} fill="#5f4a2b" />
      {k !== 'lp' && <DaunJatuh k={k} />}
      {children}
    </Kampung>
    <Riak k={`${k}r`} y={[air + 40, 1900]} />
    {pinggir && <><Rumpun k={`${k}p`} n={16} x={[-30, 190]} y={[air - 10, air + 40]} h={[80, 190]} c={RP} /><Rumpun k={`${k}q`} n={16} x={[890, 1110]} y={[air - 10, air + 40]} h={[80, 190]} c={RP} /></>}
  </g>
);
/** air sungai polos sebagai latar (kamera di tengah sungai), tepi jauh di h */
export const TengahSungai: React.FC<{ k: string; h?: number; m?: Suasana; geser?: number; gaya?: Gaya; children?: React.ReactNode }> = ({ k, h = 640, m = 'siang', geser = 0, gaya, children }) => <g><TepiSungai gaya={gaya} k={k} h={h} air={h + 110} m={m} geser={geser} pinggir={false} />{children}</g>;

/** perahu kayu tampak samping, garis air di y=0, panjang 760. orangnya digambar sebelum ini */
export const PerahuSamping: React.FC<{ x: number; y: number; s: number; r?: number; logo?: boolean }> = ({ x, y, s, r = 0, logo }) => { const t = useT(); return (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
    <path d="M-400-128Q-380-96-300-86Q0-70 300-86Q390-98 420-146Q400-30 330 14Q0 40-310 14Q-380-30-400-128Z" fill={KY[0]} /><path d="M-368-40Q0 0 376-46Q356-6 330 14Q0 40-310 14Q-350-10-368-40Z" fill={KY[1]} /><path d="M-400-128Q-380-96-300-86Q0-70 300-86Q390-98 420-146" stroke={KY[2]} strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M-380-66Q0-28 390-74" stroke={KY[3]} strokeWidth={4} fill="none" opacity={0.6} />
    {logo && <Logo x={60} y={-42} w={74} color="#fff3d2" />}
    {range(5).map((i) => <path key={i} d={`M${-420 + i * 180 + S(t * 3 + i) * 12} ${20 + (i % 2) * 14}q60-12 120 0`} stroke="#e9f6f8" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />)}
  </g>); };
/** bagian dalam perahu samping: digambar SEBELUM orangnya, supaya kelihatan duduk di dalam */
export const PerahuDalam: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}><path d="M-400-128Q-370-140-290-126Q0-108 290-126Q380-138 420-146Q390-98 300-80Q0-60-300-80Q-380-96-400-128Z" fill="#54351c" /><path d="M-400-128Q-370-140-290-126Q0-108 290-126Q380-138 420-146" stroke={KY[1]} strokeWidth={11} fill="none" strokeLinecap="round" /></g>;
/** perahu dilihat dari depan: haluan ke kamera, menutup pinggang orang. tepi atas di y */
export const PerahuDepan: React.FC<{ y: number; x?: number; s?: number; r?: number }> = ({ y, x = 540, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-460-6Q-440 330-120 560Q0 640 120 560Q440 330 460-6Q300 60 0 66Q-300 60-460-6Z" fill={KY[0]} /><path d="M60 64Q300 60 460-6Q440 330 120 560Q60 600 20 604Q130 340 60 64Z" fill={KY[1]} opacity={0.75} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-440 + i * 44} ${84 + i * 110}Q0 ${190 + i * 120} ${440 - i * 44} ${84 + i * 110}`} stroke={KY[3]} strokeWidth={5} fill="none" opacity={0.55} />)}
    <path d="M-20 50L-16 600H16L20 50Z" fill={KY[1]} stroke={KY[3]} strokeWidth={3} /><path d="M-470-14Q-300 48 0 54Q300 48 470-14" stroke={KY[2]} strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M-470 2Q-300 64 0 70Q300 64 470 2" stroke={KY[3]} strokeWidth={5} fill="none" opacity={0.6} />
  </g>
);
/** haluan perahu dari mata orang di dalamnya */
export const Haluan: React.FC<{ r?: number; dy?: number }> = ({ r = 0, dy = 0 }) => (
  <g transform={`translate(0 ${dy}) rotate(${r} 540 2000)`}>
    <path d="M40 2100C120 1820 330 1590 540 1500C750 1590 960 1820 1040 2100Z" fill={KY[1]} /><path d="M140 2100C210 1860 380 1660 540 1590C700 1660 870 1860 940 2100Z" fill="#5a3a1f" />
    {range(4).map((i) => <path key={i} d={`M${250 - i * 30} ${1770 + i * 80}H${830 + i * 30}V${1800 + i * 86}H${250 - i * 30}Z`} fill={i % 2 ? KY[0] : '#8c5c33'} stroke={KY[3]} strokeWidth={4} />)}
    <path d="M40 2100C120 1820 330 1590 540 1500C750 1590 960 1820 1040 2100" stroke={KY[2]} strokeWidth={34} fill="none" /><path d="M516 1500Q540 1440 564 1500L556 1570H524Z" fill={KY[0]} stroke={KY[3]} strokeWidth={4} />
  </g>
);
export const PerahuAtas: React.FC<{ x: number; y: number; s: number; r?: number; children?: React.ReactNode }> = ({ x, y, s, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse cx={20} cy={24} rx={130} ry={330} fill="url(#bay)" /><path d="M0-340C90-240 118-100 112 60C108 180 90 260 64 300H-64C-90 260-108 180-112 60C-118-100-90-240 0-340Z" fill={KY[0]} stroke={KY[2]} strokeWidth={14} /><path d="M0-290C66-210 88-90 84 60C80 170 68 230 48 268H-48C-68 230-80 170-84 60C-88-90-66-210 0-290Z" fill="#6b4425" />{[-120, 30, 180].map((b) => <path key={b} d={`M-90 ${b}H90V${b + 38}H-90Z`} fill={KY[0]} stroke={KY[3]} strokeWidth={3} />)}{children}</g>;
/** dayung vertikal di titik genggam 0,0 (satuan orang) */
export const Dayung: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-8-150H8V230H-8Z" fill={KY[2]} stroke={KY[3]} strokeWidth={2} /><path d="M-9 220H9L30 270V390Q0 416-30 390V270Z" fill={KY[0]} stroke={KY[3]} strokeWidth={2} /><path d="M-24-158H24V-142H-24Z" fill={KY[0]} stroke={KY[3]} strokeWidth={2} /></g>;

/** sungai dari atas: air di kiri, daratan mulai x=batas */
export const SungaiAtas: React.FC<{ k: string; children?: React.ReactNode }> = ({ k, children }) => { const t = useT(), tepi = (d: number) => `M1400-300H${d}${range(20).map((i) => `Q${d + S(i * 2.1) * 60} ${-240 + i * 130} ${d + S(i * 1.3) * 34} ${-170 + i * 130}`).join('')}V2300H1400Z`; return (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#3f93b0" />{range(46).map((i) => <path key={i} d={`M${rnd(`${k}x${i}`, -40, 700) + S(t * 1.4 + i) * 12} ${((rnd(`${k}y${i}`, 0, 2000) + t * 40) % 2000) - 40}q${rnd(`${k}l${i}`, 20, 50)}-10 ${rnd(`${k}m${i}`, 50, 110)} 0`} stroke="#a9dbe6" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />)}
    <path d={tepi(640)} fill="#cfe9e6" opacity={0.7} /><path d={tepi(664)} fill="#8a6f42" /><path d={tepi(700)} fill="#76a243" /><Rumpun k={`${k}g`} n={90} x={[730, 1120]} y={[-20, 1960]} h={[18, 48]} c={RP} />
    {children}
    {[40, 420, 1240, 1640].map((y, i) => <Tajuk key={i} k={`${k}t${i}`} x={1010 + (i % 2) * 40} y={y} w={210} h={200} c={HIJAU} n={120} />)}<Tajuk k={`${k}u`} x={-10} y={250} w={170} h={200} c={HIJAU} n={110} /><Tajuk k={`${k}v`} x={-30} y={1700} w={190} h={220} c={HIJAU} n={110} />
  </g>); };
/** rawa: pohon rawa berakar lebar dengan lumut menggantung, air hijau */
export const Rawa: React.FC<{ k: string; h?: number; m?: Suasana; children?: React.ReactNode }> = ({ k, h = 760, m = 'sore', children }) => { const t = useT(); return (
  <g>
    <TepiSungai k={k} h={h} air={h + 90} m={m} pinggir={false} rimbun={false}>{[60, 330, 800, 1040].map((x, i) => <g key={i} transform={`translate(${x} ${h + 80}) scale(${[1.2, 0.7, 0.8, 1.3][i]})`}><path d="M-90 10Q-34-60-28-260L-22-760H24L30-260Q38-60 96 10Z" fill="#7d6b57" /><path d="M6-760H24L30-260Q38-60 96 10H40Q14-120 6-760Z" fill="#574839" opacity={0.8} />{range(5).map((j) => <path key={j} d={`M${-50 + j * 26} 6Q${-20 + j * 10}-60 ${-16 + j * 8}-200`} stroke="#4a3c2e" strokeWidth={4} fill="none" opacity={0.6} />)}</g>)}</TepiSungai>
    {range(6).map((i) => <Tajuk key={i} k={`${k}T${i}`} x={-20 + i * 224} y={110 + Math.abs(i - 2.5) * 50} w={200} h={140} c={HIJAU} n={110} />)}
    {range(22).map((i) => { const x = rnd(`${k}lx${i}`, 0, 1080), y = 190 + Math.abs(x - 540) * 0.2, L = rnd(`${k}ll${i}`, 90, 220), g = S(t * 1.5 + i) * 10; return <path key={i} d={`M${x} ${y}q${g} ${L / 2} ${g * 0.6} ${L}M${x + 12} ${y}q${g} ${L * 0.4} ${g * 0.6} ${L * 0.76}`} stroke="#a3ad8a" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />; })}
    {children}
  </g>); };
export const Bingkai: React.FC = () => <><DaunLebar x={-60} y={120} r={26} s={0.95} gelap /><DaunLebar x={1140} y={70} r={152} s={1} gelap /></>;
