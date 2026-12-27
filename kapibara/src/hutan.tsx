/** Hutan Papua: jalan setapak (perspektif), tampak samping yang bisa jalan, dan dari atas. */
import React from 'react';
import { HIJAU, range, rnd, Rumpun, Tajuk } from './kit';
import { LANGIT, S, Suasana, TINT, useT } from './alat';

const BT = ['#7d6349', '#5f4934', '#9b7f60', '#4a3827'], PK = ['#2f6b3c', '#4b8f43', '#7cb552'], TN = ['#c39a63', '#a87f4c', '#dcb880', '#8c683c'];
/** batang besar berakar papan, pangkal di y, tembus ke atas layar */
export const Batang: React.FC<{ k: string; x: number; y: number; w: number; pucat?: boolean; H?: number }> = ({ k, x, y, w, pucat, H = 1700 }) => {
  const c = pucat ? ['#8fa88a', '#7b967c', '#a9bf9d', '#6d886f'] : BT, a = w / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-a * 2.1} 12Q${-a * 1.1} ${-w * 0.3} ${-a} ${-w * 1.5}L${-a * 0.86} ${-H}H${a * 0.86}L${a} ${-w * 1.5}Q${a * 1.1} ${-w * 0.3} ${a * 2.2} 14Q${a} ${-4} ${a * 0.6} 20Q0 -4 ${-a * 0.7} 22Q${-a * 1.1} 2 ${-a * 2.1} 12Z`} fill={c[0]} />
      <path d={`M${a * 0.2} ${-H}H${a * 0.86}L${a} ${-w * 1.5}Q${a * 1.1} ${-w * 0.3} ${a * 2.2} 14Q${a} -4 ${a * 0.6} 20Q${a * 0.5} ${-w * 0.8} ${a * 0.2} ${-H}Z`} fill={c[1]} />
      <path d={`M${-a * 0.7} ${-H}L${-a * 0.74} ${-w * 1.3}Q${-a * 0.9} ${-w * 0.4} ${-a * 1.3} -2`} stroke={c[2]} strokeWidth={w * 0.09} fill="none" />
      {range(pucat ? 5 : 16).map((i) => { const u = rnd(`${k}q${i}`, -0.72, 0.72), v = -rnd(`${k}v${i}`, w * 0.5, H * 0.8), L = rnd(`${k}l${i}`, 40, 150); return <path key={i} d={`M${u * a} ${v}q${rnd(`${k}m${i}`, -8, 8)} ${L / 2} 0 ${L}`} stroke={i % 3 ? c[3] : c[2]} strokeWidth={3 + w * 0.02} fill="none" strokeLinecap="round" opacity={0.75} />; })}
      {!pucat && range(4).map((i) => <ellipse key={i} cx={rnd(`${k}lx${i}`, -0.7, 0.3) * a} cy={-rnd(`${k}ly${i}`, w * 0.4, H * 0.6)} rx={w * 0.17} ry={w * 0.1} fill={i % 2 ? '#7fa94c' : '#5d8a40'} opacity={0.85} />)}
    </g>
  );
};
/** pakis: pelepah melengkung bersirip, goyang pelan */
export const Pakis: React.FC<{ x: number; y: number; s: number; k: string; n?: number; c?: string[]; goyang?: number }> = ({ x, y, s, k, n = 9, c = PK, goyang = 1 }) => {
  const t = useT();
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{range(n).map((i) => { const a = -78 + (156 * i) / (n - 1) + rnd(`${k}a${i}`, -7, 7) + S(t * 2.4 + i + x) * 2.6 * goyang, L = rnd(`${k}l${i}`, 190, 270) * (1 - Math.abs(a) / 420), z = a < 0 ? -1 : 1; return <g key={i} transform={`rotate(${a})`}><path d={`M0 0Q${z * 4} ${-L * 0.6} ${z * 46} ${-L}`} stroke={c[0]} strokeWidth={7} fill="none" strokeLinecap="round" />{range(11).map((j) => { const u = 0.16 + j * 0.078, px = z * (8 * u * (1 - u) + 46 * u * u), py = -1.2 * L * u * (1 - u) - L * u * u, q = 58 * (1 - u * 0.72); return <g key={j} fill={c[1 + ((i + j) % 2)]}><path d={`M${px} ${py}q${-q * 0.5} ${-q * 0.38} ${-q} ${-q * 0.1}q${q * 0.5} ${q * 0.4} ${q} ${q * 0.24}Z`} /><path d={`M${px} ${py}q${q * 0.5} ${-q * 0.38} ${q} ${-q * 0.1}q${-q * 0.5} ${q * 0.4} ${-q} ${q * 0.24}Z`} fill={c[i % 2 ? 0 : 1]} /></g>; })}</g>; })}</g>;
};
/** daun lebar menggantung di tepi layar */
export const DaunLebar: React.FC<{ x: number; y: number; r: number; s: number; gelap?: boolean }> = ({ x, y, r, s, gelap }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C60-70 190-90 300 0C190 80 60 66 0 0Z" fill={gelap ? '#23502f' : '#3f7f3c'} /><path d="M0 0C60 66 190 80 300 0Q150 14 0 0Z" fill={gelap ? '#1a3f27' : '#2e6433'} />{range(6).map((i) => <path key={i} d={`M${40 + i * 38} 2l34-32M${40 + i * 38} 4l36 26`} stroke={gelap ? '#356b3c' : '#6fae4f'} strokeWidth={4} />)}<path d="M-30 2Q150-8 292 0" stroke={gelap ? '#356b3c' : '#8cc25e'} strokeWidth={7} fill="none" /></g>;
const Tirai: React.FC<{ k: string; h: number; m: Suasana }> = ({ k, h, m }) => {
  const l = LANGIT[m] ?? ['#8cc6d8', '#cfe9d2', '#f0f4cf'];
  return <g><defs><linearGradient id={`h${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={l[0]} /><stop offset=".6" stopColor={l[1]} /><stop offset="1" stopColor={l[2]} /></linearGradient></defs><rect x={-300} y={-300} width={1700} height={h + 400} fill={`url(#h${k})`} /></g>;
};
const Sinar: React.FC<{ h: number }> = ({ h }) => { const t = useT(); return <g fill="#fff6c4">{range(4).map((i) => <path key={i} d={`M${260 + i * 190} -60L${60 + i * 210 + S(t * 0.8 + i) * 16} ${h + 330}H${190 + i * 220 + S(t * 0.8 + i) * 16}L${330 + i * 190} -60Z`} opacity={0.13} />)}</g>; };
const Tint: React.FC<{ m: Suasana }> = ({ m }) => { const [c, o] = TINT[m]; return o > 0 ? <rect x={-300} y={-300} width={1700} height={2600} fill={c} opacity={o * 0.85} style={{ mixBlendMode: 'multiply' }} /> : null; };

/** jalan setapak menuju titik hilang di (vx, h). depan = bingkai pakis dan daun di tepi */
export const Hutan: React.FC<{ k: string; h?: number; vx?: number; m?: Suasana; bingkai?: boolean; jalan?: boolean; children?: React.ReactNode }> = ({ k, h = 760, vx = 540, m = 'siang', bingkai = true, jalan = true, children }) => (
  <g style={{ isolation: 'isolate' }}>
    <Tirai k={k} h={h} m={m} />
    {range(7).map((i) => <Batang key={i} k={`${k}p${i}`} x={i * 180 + rnd(`${k}px${i}`, -40, 40)} y={h + 10} w={rnd(`${k}pw${i}`, 26, 46)} pucat H={1100} />)}
    {range(8).map((i) => <Tajuk key={i} k={`${k}s${i}`} x={i * 154} y={h - 26 + rnd(`${k}sy${i}`, -20, 20)} w={130} h={78} c={['#6f9f72', '#7fae7a', '#93bf83', '#a9cf90', '#c0de9f']} n={46} />)}
    <path d={`M-300 ${h}H1380V2100H-300Z`} fill="url(#tanah)" /><path d={`M-300 ${h}H1380V${h + 60}Q540 ${h + 20}-300 ${h + 70}Z`} fill="#3f7339" opacity={0.6} /><path d={`M-300 ${h + 30}H1380V2100H-300Z`} fill="#8a7f3a" opacity={0.34} />
    {jalan && <><path d={`M${vx - 40} ${h}C${vx - 90} ${h + 200} ${vx - 20} ${h + 420} 60 1960H1010C${vx + 200} ${h + 460} ${vx + 90} ${h + 200} ${vx + 34} ${h}Z`} fill={TN[0]} /><path d={`M${vx + 34} ${h}C${vx + 90} ${h + 200} ${vx + 200} ${h + 460} 1010 1960H800C${vx + 120} ${h + 460} ${vx + 40} ${h + 200} ${vx + 12} ${h}Z`} fill={TN[1]} opacity={0.6} />
      {range(34).map((i) => { const u = rnd(`${k}bu${i}`, 0.05, 1), y = h + 20 + u * u * (1880 - h), w = 40 + u * u * 420; return <ellipse key={i} cx={vx + rnd(`${k}bx${i}`, -1, 1) * w} cy={y} rx={5 + u * 20} ry={2 + u * 6} fill={i % 3 ? TN[2] : TN[3]} opacity={0.75} />; })}</>}
    <Rumpun k={`${k}g`} n={90} x={[-40, 1120]} y={[h + 40, 1400]} h={[18, 58]} c={['#5d7a35', '#c2bd72', '#8a9a48']} />
    {jalan && range(13).map((i) => { const u = 0.1 + i * 0.07, y = h + u * (1960 - h), w = 40 + u * u * 430; return <g key={i}>{[-1, 1].map((z) => <Rumpun key={z} k={`${k}e${i}${z}`} n={4} x={[vx + z * w - 40, vx + z * w + 40]} y={[y - 20, y + 20]} h={[18 + u * 40, 30 + u * 90]} c={['#5d7a35', '#c2bd72', '#8a9a48']} />)}</g>; })}
    <Rumpun k={`${k}h`} n={46} x={[-40, 1120]} y={[1480, 1920]} h={[50, 120]} c={['#5d7a35', '#c2bd72', '#8a9a48']} />
    <Batang k={`${k}a`} x={150} y={h + 130} w={104} /><Batang k={`${k}b`} x={950} y={h + 110} w={92} /><Batang k={`${k}d`} x={318} y={h + 46} w={50} /><Batang k={`${k}e`} x={786} y={h + 40} w={46} />
    {range(6).map((i) => <Tajuk key={i} k={`${k}t${i}`} x={-20 + i * 224} y={rnd(`${k}ty${i}`, 20, 90) + Math.abs(i - 2.5) * 40} w={190} h={130} c={HIJAU} n={110} />)}
    <Sinar h={h} />
    <Pakis k={`${k}f`} x={60} y={h + 190} s={0.8} n={8} /><Pakis k={`${k}i`} x={1020} y={h + 176} s={0.86} n={8} /><Pakis k={`${k}j`} x={356} y={h + 70} s={0.34} n={7} /><Pakis k={`${k}l`} x={730} y={h + 66} s={0.32} n={7} />
    {children}
    {bingkai && <><Pakis k={`${k}m`} x={-10} y={1900} s={1.5} n={8} c={['#1f4a2b', '#2f6b3c', '#4b8f43']} /><Pakis k={`${k}o`} x={1090} y={1930} s={1.6} n={8} c={['#1f4a2b', '#2f6b3c', '#4b8f43']} /><DaunLebar x={-60} y={120} r={26} s={0.95} gelap /><DaunLebar x={1140} y={70} r={152} s={1} gelap /></>}
    <Tint m={m} />
  </g>
);
/** tampak samping, g = geseran (kamera ikut lari). y = tepi belakang tanah */
export const HutanSamping: React.FC<{ k: string; y?: number; g?: number; m?: Suasana; bingkai?: boolean; children?: React.ReactNode }> = ({ k, y = 1000, g = 0, m = 'siang', bingkai = false, children }) => {
  const u = (W: number, p: number) => { const q = g * p, i0 = Math.floor((q - 400) / W); return range(Math.ceil(1900 / W) + 1).map((j) => ({ i: i0 + j, x: (i0 + j) * W - q })); };
  return (
    <g style={{ isolation: 'isolate' }}>
      <Tirai k={k} h={y} m={m} />
      {u(150, 0.25).map(({ i, x }) => <Batang key={i} k={`${k}p${i}`} x={x + rnd(`${k}px${i}`, -30, 30)} y={y - 40} w={rnd(`${k}pw${i}`, 28, 50)} pucat H={1200} />)}
      {u(170, 0.35).map(({ i, x }) => <Tajuk key={i} k={`${k}s${i}`} x={x} y={y - 76 + rnd(`${k}sy${i}`, -20, 20)} w={150} h={96} c={['#5f9465', '#6fa56c', '#86b777', '#a0c986', '#bcdc98']} n={52} />)}
      <path d={`M-300 ${y - 20}H1400V2100H-300Z`} fill="url(#tanah)" /><path d={`M-300 ${y}H1400V2100H-300Z`} fill="#8a7f3a" opacity={0.34} /><path d={`M-300 ${y + 110}Q540 ${y + 90} 1400 ${y + 112}V1700Q540 1660-300 1690Z`} fill={TN[0]} /><path d={`M-300 ${y + 110}Q540 ${y + 90} 1400 ${y + 112}V${y + 136}Q540 ${y + 112}-300 ${y + 136}Z`} fill={TN[3]} opacity={0.6} />
      {u(430, 0.8).map(({ i, x }) => <Batang key={i} k={`${k}b${i}`} x={x + rnd(`${k}bx${i}`, -90, 90)} y={y + 40} w={rnd(`${k}bw${i}`, 70, 120)} />)}
      {u(230, 0.5).map(({ i, x }) => <Tajuk key={i} k={`${k}t${i}`} x={x} y={rnd(`${k}ty${i}`, 10, 130)} w={200} h={140} c={HIJAU} n={110} />)}
      <Sinar h={y} />
      {u(250, 0.9).map(({ i, x }) => <Pakis key={i} k={`${k}f${i}`} x={x + rnd(`${k}fx${i}`, -70, 70)} y={y + 84} s={rnd(`${k}fs${i}`, 0.42, 0.78)} n={7} />)}
      {u(74, 1).map(({ i, x }) => <ellipse key={i} cx={x + rnd(`${k}kx${i}`, -30, 30)} cy={rnd(`${k}ky${i}`, y + 170, 1640)} rx={rnd(`${k}kr${i}`, 9, 24)} ry={6} fill={i % 2 ? TN[2] : TN[3]} opacity={0.75} />)}
      {u(190, 1).map(({ i, x }) => <path key={i} d={`M${x} ${rnd(`${k}dy${i}`, y + 180, 1620)}q20-14 44-2q-22 14-44 2Z`} fill={i % 2 ? '#7f8a35' : '#b5662c'} />)}
      {u(200, 1).map(({ i, x }) => <g key={i}><Rumpun k={`${k}r${i}`} n={6} x={[x, x + 200]} y={[y + 100, y + 122]} h={[26, 60]} c={['#5d7a35', '#c2bd72', '#8a9a48']} /><Rumpun k={`${k}z${i}`} n={12} x={[x, x + 200]} y={[1660, 1900]} h={[60, 130]} c={['#5d7a35', '#c2bd72', '#8a9a48']} /></g>)}
      {children}
      {bingkai && <><Pakis k={`${k}m`} x={-10} y={1900} s={1.5} n={8} c={['#1f4a2b', '#2f6b3c', '#4b8f43']} /><Pakis k={`${k}o`} x={1090} y={1930} s={1.6} n={8} c={['#1f4a2b', '#2f6b3c', '#4b8f43']} /></>}
      <Tint m={m} />
    </g>
  );
};
/** tegak lurus dari atas: jalan setapak vertikal diapit semak */
export const HutanAtas: React.FC<{ k: string; children?: React.ReactNode }> = ({ k, children }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#76993f" /><Rumpun k={`${k}g`} n={170} x={[-60, 1140]} y={[-60, 1980]} h={[16, 46]} c={['#5d7a35', '#c2bd72', '#8a9a48']} />
    <path d="M250-300C200 300 300 700 236 1200S290 1900 250 2300H850C800 1900 880 1500 838 1100S880 300 836-300Z" fill={TN[0]} /><path d="M836-300C880 300 796 700 838 1100S800 1900 850 2300H780C740 1700 800 1400 766 1000S800 300 770-300Z" fill={TN[1]} opacity={0.6} />
    {range(46).map((i) => <ellipse key={i} cx={rnd(`${k}x${i}`, 290, 800)} cy={rnd(`${k}y${i}`, -20, 1920)} rx={rnd(`${k}r${i}`, 6, 20)} ry={rnd(`${k}q${i}`, 5, 11)} fill={i % 3 ? TN[2] : TN[3]} opacity={0.75} />)}
    {range(9).map((i) => <path key={i} transform={`translate(${rnd(`${k}lx${i}`, 300, 780)} ${rnd(`${k}ly${i}`, 60, 1800)}) rotate(${rnd(`${k}lr${i}`, 0, 360)})`} d="M-26 0Q0-20 30 0Q0 18-26 0Z" fill={i % 2 ? '#b5662c' : '#7f8a35'} />)}
    {children}
    {[[60, 140], [40, 620], [90, 1100], [30, 1560], [1030, 60], [1050, 500], [1000, 960], [1050, 1420], [1010, 1840]].map(([x, y], i) => <Tajuk key={i} k={`${k}t${i}`} x={x} y={y} w={rnd(`${k}w${i}`, 150, 220)} h={rnd(`${k}h${i}`, 150, 210)} c={HIJAU} n={120} />)}
  </g>
);
