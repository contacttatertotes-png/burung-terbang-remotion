/** Lokasi selain hutan: pegunungan honai, kampung panggung, sekolah, pantai, air terjun. */
import React from 'react';
import { Kelapa, Papan, Pohon, range, rnd, Rumpun, Tajuk } from './kit';
import { Kampung, S, Suasana, useT } from './alat';
import { Pakis } from './hutan';

const RP = ['#5d7a35', '#c2bd72', '#8a9a48'], TN = ['#c39a63', '#a87f4c', '#dcb880', '#8c683c'], JR = ['#c9a25c', '#a9823f', '#e0c07c', '#7f5f2c'];
const Jerami: React.FC<{ k: string; n: number; f: (u: number, v: number) => [number, number, number, number] }> = ({ k, n, f }) => <g fill="none" strokeLinecap="round">{range(n).map((i) => { const [x, y, a, b] = f(rnd(`${k}u${i}`, 0, 1), rnd(`${k}v${i}`, 0, 1)); return <path key={i} d={`M${x} ${y}l${a} ${b}`} stroke={JR[i % 4]} strokeWidth={rnd(`${k}w${i}`, 3, 6)} />; })}</g>;
/** honai: dinding papan bulat, atap jerami kubah. alas di y=0, lebar 300 */
export const Honai: React.FC<{ x: number; y: number; s: number; k: string }> = ({ x, y, s, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={4} rx={190} ry={20} fill="url(#bay)" />
    <path d="M-130-130H130V-6Q0 18-130-6Z" fill="#8a6240" /><path d="M50-130H130V-6Q90 6 50 9Z" fill="#6b492d" />{range(12).map((i) => <path key={i} d={`M${-118 + i * 21.500}-128V${2 + S((i / 11) * 3.14) * 8}`} stroke="#573a22" strokeWidth={4} />)}
    <path d="M-34 8V-84Q0-112 34-84V8Z" fill="#2c1c12" />
    <path d="M-186-112C-170-230-70-300 0-304C70-300 170-230 186-112Q0-70-186-112Z" fill={JR[0]} /><path d="M40-298C110-280 172-220 186-112Q120-92 70-88C110-160 90-250 40-298Z" fill={JR[1]} opacity={0.8} />
    <Jerami k={k} n={90} f={(u, v) => { const a = (u - 0.5) * 2, r = 0.15 + v * 0.8; return [a * 178 * r, -304 + 172 * r * r + Math.abs(a) * 26 * r, a * 26, 34]; }} />
    <Jerami k={`${k}b`} n={40} f={(u) => { const a = (u - 0.5) * 2; return [a * 180, -106 + (1 - a * a) * 20, a * 4, 24]; }} />
  </g>
);
/** rumah panggung kayu. alas tiang di y=0, lebar 420 */
export const Panggung: React.FC<{ x: number; y: number; s: number; k: string; flip?: boolean }> = ({ x, y, s, k, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cy={2} rx={230} ry={18} fill="url(#bay)" />{[-170, -60, 60, 170].map((a) => <path key={a} d={`M${a - 10} 0V-110H${a + 10}V0Z`} fill="#5b3b22" />)}
    <path d="M-206-124H206V-102H-206Z" fill="#7a5231" /><path d="M-180-300H180V-124H-180Z" fill="#a9764a" /><path d="M70-300H180V-124H70Z" fill="#8c5f3a" />{range(8).map((i) => <path key={i} d={`M-180 ${-280 + i * 21}H180`} stroke="#74492a" strokeWidth={3} />)}
    <path d="M-40-124V-250H34V-124Z" fill="#3a2516" /><path d="M-150-250h70v62h-70ZM80-250h70v62h-70Z" fill="#33454a" stroke="#5b3b22" strokeWidth={8} /><path d="M-115-250v62M115-250v62" stroke="#5b3b22" strokeWidth={6} />
    <path d="M-44-112L-74 0M38-112L8 0M-50-86H32M-58-56H24M-66-26H16" stroke="#6b4526" strokeWidth={11} strokeLinecap="round" />
    <path d="M-236-280L-130-430H130L236-280Q0-264-236-280Z" fill={JR[0]} /><path d="M60-430H130L236-280Q160-272 90-271Z" fill={JR[1]} opacity={0.8} />
    <Jerami k={k} n={110} f={(u, v) => { const a = (u - 0.5) * 2, h = v * 126; return [a * (126 + h * 0.72), -428 + h, a * 16, 30]; }} />
  </g>
);
/** gedung sekolah satu lantai. alas di y=0, lebar 900 */
export const Sekolah: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const t = useT(), g = (a: number) => S(t * 5 + a) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-450-230H450V0H-450Z" fill="#f0e2bd" /><path d="M-450-66H450V0H-450Z" fill="#b5533a" /><path d="M-470-6H470V22H-470Z" fill="#c9c3b2" />
      {[-360, -130, 200].map((a) => <g key={a}><path d={`M${a - 70}-190h140v92h-140Z`} fill="#5b8290" stroke="#fff8e6" strokeWidth={10} /><path d={`M${a - 23}-190v92M${a + 23}-190v92`} stroke="#fff8e6" strokeWidth={7} /><path d={`M${a - 60}-180l40 0-40 50Z`} fill="#a9cdd2" opacity={0.6} /></g>)}
      {[-10, 340].map((a) => <path key={a} d={`M${a - 8}-4V-192h76V-4Z`} fill="#7a4a2a" stroke="#4d2c16" strokeWidth={5} />)}
      {[-450, -235, 95, 440].map((a) => <path key={a} d={`M${a - 9}-236h20V10h-20Z`} fill="#fff8e6" />)}
      <path d="M-500-226L-420-350H420L500-226Z" fill="#b4482f" /><path d="M200-350H420L500-226H270Z" fill="#8f3522" opacity={0.7} />{range(6).map((i) => <path key={i} d={`M${-490 + i * 13} ${-240 - i * 20}H${490 - i * 13}`} stroke="#8a3220" strokeWidth={4} />)}
      <g transform="translate(-150 -286)"><rect x={-118} y={-32} width={236} height={62} rx={8} fill="#fff8e6" stroke="#6b3420" strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={38} fill="#7a2f1c">SEKOLAH</text></g>
      <path d="M-300 20V-520" stroke="#dfe3e4" strokeWidth={9} /><path d={`M-300-518Q-250 ${-530 + g(0)}-190 ${-514 + g(1)}V${-472 + g(1)}Q-250 ${-488 + g(0)}-300-476Z`} fill="#d8342b" /><path d={`M-300-476Q-250 ${-488 + g(0)}-190 ${-472 + g(1)}V${-430 + g(1)}Q-250 ${-446 + g(0)}-300-434Z`} fill="#fdfbf4" />
    </g>
  );
};
/** tiang gantungan buat papan nama channel */
export const Tiang: React.FC<{ x: number; y: number; kaki: number; s?: number }> = ({ x, y, kaki, s = 1.1 }) => { const t = useT(); return <g><path d={`M${x + 178} ${y - 190}h30V${kaki}h-30Z`} fill="#7a5231" /><path d={`M${x + 196} ${y - 190}h12V${kaki}h-12Z`} fill="#573a22" /><path d={`M${x - 130} ${y - 168}H${x + 214}V${y - 142}H${x - 130}Z`} fill="#8c5f3a" /><path d={`M${x + 90} ${y - 146}L${x + 184} ${y - 60}`} stroke="#6b4526" strokeWidth={14} /><path d={`M${x - 58} ${y - 146}V${y + 40}M${x + 58} ${y - 146}V${y + 40}`} stroke="#4a2d16" strokeWidth={6} /><Papan x={x} y={y} s={s} r={S(t * 2.4) * 2} /></g>; };

/** lapangan terbuka. jalan: datar = tampak samping, depan = menuju kamera */
export const Lapang: React.FC<{ k: string; h: number; m?: Suasana; isi: 'honai' | 'panggung' | 'sekolah'; jalan?: 'datar' | 'depan'; geser?: number; children?: React.ReactNode }> = ({ k, h, m, isi, jalan, geser = 0, children }) => (
  <Kampung h={h} k={k} m={m} pohon={false}>
    <path d={`M-300 ${h + 20}H1380V2100H-300Z`} fill="#8a7f3a" opacity={0.32} />
    {jalan === 'datar' && <><path d={`M-300 ${h + 210}Q540 ${h + 190} 1380 ${h + 212}V1690Q540 1660-300 1690Z`} fill={TN[0]} /><path d={`M-300 ${h + 210}Q540 ${h + 190} 1380 ${h + 212}V${h + 236}Q540 ${h + 212}-300 ${h + 236}Z`} fill={TN[3]} opacity={0.6} /></>}
    {jalan === 'depan' && <path d={`M500 ${h + 30}C470 ${h + 260} 420 ${h + 480} 60 1980H1020C700 ${h + 480} 610 ${h + 260} 580 ${h + 30}Z`} fill={TN[0]} />}
    {jalan && range(30).map((i) => <ellipse key={i} cx={540 + rnd(`${k}bx${i}`, -1, 1) * (jalan === 'datar' ? 600 : 230)} cy={rnd(`${k}by${i}`, h + 270, 1640)} rx={rnd(`${k}br${i}`, 7, 20)} ry={6} fill={TN[2 + (i % 2)]} opacity={0.75} />)}
    {isi === 'honai' && <><Honai x={250} y={h + 60} s={0.62} k={`${k}1`} /><Honai x={840} y={h + 78} s={0.78} k={`${k}2`} /><Honai x={548} y={h + 34} s={0.42} k={`${k}3`} /></>}
    {isi === 'panggung' && <><Panggung x={200} y={h + 74} s={0.78} k={`${k}1`} /><Panggung x={770} y={h + 50} s={0.6} k={`${k}2`} flip /><Kelapa x={1010} y={h + 90} s={0.95} k={`${k}3`} /><Kelapa x={470} y={h + 40} s={0.6} k={`${k}4`} /></>}
    {isi === 'sekolah' && <><Pohon k={`${k}p`} x={1040} y={h + 40} s={0.9} /><Sekolah x={560 + geser} y={h + 60} s={0.98} /></>}
    <Rumpun k={`${k}g`} n={40} x={[-40, 1120]} y={[h + 96, h + 220]} h={[20, 52]} c={RP} />
    {jalan !== 'datar' && <Rumpun k={`${k}i`} n={60} x={[-40, 1120]} y={[h + 230, 1470]} h={[24, 62]} c={RP} />}
    <Rumpun k={`${k}h`} n={56} x={[-40, 1120]} y={[1650, 1920]} h={[60, 130]} c={RP} />
    {children}
  </Kampung>
);
/** pantai pinggir hutan, laut di belakang */
export const Pantai: React.FC<{ k: string; h: number; children?: React.ReactNode }> = ({ k, h, children }) => {
  const t = useT(), L = h + 210;
  return (
    <Kampung h={h} k={k} pohon={false}>
      <path d={`M-300 ${h}H1380V2100H-300Z`} fill="#3f9fb8" /><path d={`M-300 ${h}H1380V${h + 60}H-300Z`} fill="#2f7f9f" /><path d={`M-300 ${h + 130}Q540 ${h + 116} 1380 ${h + 130}V${L + 20}H-300Z`} fill="#6cc3c4" />
      {range(26).map((i) => { const y = h + 14 + rnd(`${k}o${i}`, 0, 1) * 150; return <path key={i} d={`M${rnd(`${k}ox${i}`, -40, 1060) + S(t * 1.6 + i) * 16} ${y}q${20 + (y - h) * 0.2}-6 ${40 + (y - h) * 0.4} 0`} stroke="#d9f1ee" strokeWidth={2 + (y - h) * 0.02} fill="none" opacity={0.7} />; })}
      <path d={`M-300 ${L + S(t * 1.8) * 12}${range(15).map((i) => `Q${-240 + i * 120} ${L - 14 + S(t * 1.8 + i) * 12} ${-180 + i * 120} ${L + S(t * 1.8 + i * 0.7) * 12}`).join('')}V2100H-300Z`} fill="#f7fbf4" /><path d={`M-300 ${L + 22 + S(t * 1.8) * 12}${range(15).map((i) => `Q${-240 + i * 120} ${L + 6 + S(t * 1.8 + i) * 12} ${-180 + i * 120} ${L + 22 + S(t * 1.8 + i * 0.7) * 12}`).join('')}V2100H-300Z`} fill="#c9a873" /><path d={`M-300 ${L + 66}Q540 ${L + 44} 1380 ${L + 70}V2100H-300Z`} fill="#e6cd98" />
      {range(50).map((i) => <ellipse key={i} cx={rnd(`${k}sx${i}`, -20, 1100)} cy={rnd(`${k}sy${i}`, L + 90, 1900)} rx={rnd(`${k}sr${i}`, 6, 22)} ry={5} fill={i % 2 ? '#cfae74' : '#f5e4bb'} />)}
      <Kelapa x={70} y={L + 90} s={1.25} k={`${k}1`} /><Kelapa x={1010} y={L + 60} s={1.05} k={`${k}2`} /><Pakis k={`${k}f`} x={20} y={L + 120} s={0.7} n={8} /><Pakis k={`${k}j`} x={1060} y={L + 96} s={0.7} n={8} />
      <Rumpun k={`${k}h`} n={30} x={[-40, 1120]} y={[1740, 1930]} h={[60, 130]} c={RP} />
      {children}
    </Kampung>
  );
};
/** pantai tegak lurus dari atas: laut di kiri, semak di kanan */
export const PantaiAtas: React.FC<{ k: string; children?: React.ReactNode }> = ({ k, children }) => {
  const t = useT(), tepi = (d: number, f: number) => `M-300-300H${d}${range(20).map((i) => `Q${d + S(i * 1.9 + t * 1.6 + f) * 34 + 30} ${-240 + i * 130} ${d + S(i * 1.3 + t * 1.6 + f) * 22} ${-170 + i * 130}`).join('')}H-300Z`;
  return (
    <g>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#e6cd98" />{range(90).map((i) => <ellipse key={i} cx={rnd(`${k}x${i}`, 260, 900)} cy={rnd(`${k}y${i}`, -20, 1920)} rx={rnd(`${k}r${i}`, 5, 18)} ry={rnd(`${k}q${i}`, 4, 10)} fill={i % 3 ? '#cfae74' : '#f5e4bb'} />)}
      <path d={tepi(262, 0.3)} fill="#c9a873" /><path d={tepi(222, 0)} fill="#f7fbf4" /><path d={tepi(186, 0)} fill="#6cc3c4" /><path d={tepi(70, 1)} fill="#3f9fb8" />{range(20).map((i) => <path key={i} d={`M${rnd(`${k}wx${i}`, -10, 130) + S(t * 1.6 + i) * 8} ${i * 98}q18 22 0 46`} stroke="#d9f1ee" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />)}
      {children}
      {[60, 500, 960, 1420, 1840].map((y, i) => <Tajuk key={i} k={`${k}t${i}`} x={1040 + (i % 2) * 30} y={y} w={210} h={200} c={['#2a4f35', '#33603a', '#42783f', '#5b9148', '#7cab50', '#a2c661']} n={120} />)}
    </g>
  );
};
/** tebing dan air terjun, dipasang di dalam Hutan. dasar kolam di y */
export const AirTerjun: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const t = useT(), H = 520;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-290 30L-270 ${-H + 40}Q-180 ${-H - 40}-60 ${-H}H70Q190 ${-H - 50} 250 ${-H + 70}L300 30Z`} fill="#7d8377" />{range(16).map((i) => { const a = rnd(`atx${i}`, -270, 200), b = rnd(`aty${i}`, -H + 40, -40), w = rnd(`atw${i}`, 60, 110); return <path key={i} d={`M${a} ${b}l${w * 0.6}-24l${w * 0.5} 20l-8 52l${-w * 0.9} 6Z`} fill={i % 2 ? '#666c62' : '#969c8d'} />; })}
      <path d={`M-64 ${-H}H72L96 40H-88Z`} fill="#a9d9e2" />{range(16).map((i) => { const a = -60 + i * 8.500, v = ((t * 900 + i * 137) % (H + 100)) - 60; return <path key={i} d={`M${a} ${-H + Math.max(0, v)}L${a * 1.2} ${-H + Math.min(H + 20, v + 130)}`} stroke={i % 2 ? '#fff' : '#d8f0f3'} strokeWidth={8} strokeLinecap="round" />; })}
      <path d="M-330 20Q-160-20 20-6T340 24Q420 90 500 330T640 1200H-640Q-420 300-330 20Z" fill="#5fb3bd" /><path d="M-240 40Q0 10 250 44Q330 120 380 330H-360Q-320 140-240 40Z" fill="#8fd0d3" opacity={0.6} />
      {range(18).map((i) => { const q = rnd(`ar${i}`, 40, 700); return <path key={i} d={`M${rnd(`ax${i}`, -260, 200) * (1 + q / 500) + S(t * 2 + i) * 14} ${q}q${20 + q * 0.06}-8 ${40 + q * 0.12} 0`} stroke="#e6f7f6" strokeWidth={3 + q * 0.007} fill="none" opacity={0.75} strokeLinecap="round" />; })}
      {range(9).map((i) => <circle key={i} cx={-110 + i * 27 + S(t * 6 + i) * 8} cy={20 + S(t * 9 + i * 2) * 8} r={30} fill="#f4fcfb" opacity={0.75} />)}
      <Tajuk k="ata" x={-190} y={-H + 10} w={170} h={90} c={['#2a4f35', '#33603a', '#42783f', '#5b9148', '#7cab50', '#a2c661']} n={70} /><Tajuk k="atb" x={190} y={-H + 10} w={150} h={90} c={['#2a4f35', '#33603a', '#42783f', '#5b9148', '#7cab50', '#a2c661']} n={70} />
      <Pakis k="atf" x={-260} y={60} s={0.55} n={8} /><Pakis k="atg" x={250} y={60} s={0.5} n={8} />
    </g>
  );
};
/** kabut pagi melayang */
export const Kabut: React.FC<{ y: number }> = ({ y }) => { const t = useT(); return <g fill="#f6f4e6">{range(9).map((i) => <ellipse key={i} cx={-100 + i * 160 + S(t * 0.7 + i) * 50} cy={y + (i % 3) * 60} rx={260} ry={46} opacity={0.2} />)}</g>; };
