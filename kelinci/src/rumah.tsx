/** Lokasi dalam rumah: dapur, kamar mandi, teras, ruang tengah, lantai dari atas, meja. */
import React, { useId } from 'react';
import { Logo, range, rnd } from './kit';
import { S, Suasana, useT } from './alat';

const SINAR: Record<Suasana, [string, number]> = { siang: ['#fff', 0], pagi: ['#ffe2ae', 0.5], sore: ['#ffb878', 0.62], malam: ['#6f86c4', 0.62] };
/** ubin lantai catur menuju titik hilang */
export const Ubin: React.FC<{ h: number; a: string; b: string; g: string }> = ({ h, a, b, g }) => {
  const N = 11, Y = (i: number) => h + (2060 - h) * Math.pow(i / N, 1.75), X = (c: number, y: number) => 540 + c * (96 + (y - h) * 0.26);
  return <g><rect x={-300} y={h} width={1700} height={2100 - h} fill={a} />{range(N).flatMap((i) => range(18).map((j) => { const c = j - 9, y0 = Y(i), y1 = Y(i + 1); return (i + j) % 2 ? <path key={`${i}-${j}`} d={`M${X(c, y0)} ${y0}H${X(c + 1, y0)}L${X(c + 1, y1)} ${y1}H${X(c, y1)}Z`} fill={b} /> : null; }))}{range(N).map((i) => <path key={i} d={`M-300 ${Y(i)}H1380`} stroke={g} strokeWidth={2 + i * 0.6} opacity={0.7} />)}{range(19).map((j) => <path key={j} d={`M${X(j - 9, h)} ${h}L${X(j - 9, 2060)} 2060`} stroke={g} strokeWidth={4} opacity={0.6} />)}</g>;
};
const Jendela: React.FC<{ x: number; y: number; w: number; h: number; m: Suasana; gorden?: string }> = ({ x, y, w, h, m, gorden }) => {
  const t = useT(), L = { siang: ['#8fcdf0', '#d6eef5'], pagi: ['#9fd4ea', '#fdeccb'], sore: ['#8fa6d8', '#f8b98a'], malam: ['#14264a', '#33538a'] }[m], id = useId().replace(/:/g, '');
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}><rect width={w} height={h} /></clipPath>
      <g clipPath={`url(#${id})`}><rect width={w} height={h} fill={L[1]} /><rect width={w} height={h * 0.55} fill={L[0]} opacity={0.75} />{m === 'malam' ? <><circle cx={w * 0.7} cy={h * 0.28} r={h * 0.12} fill="#fdf3cf" />{range(9).map((i) => <circle key={i} cx={rnd(`j${i}`, 0, w)} cy={rnd(`jj${i}`, 0, h * 0.6)} r={3} fill="#fff" />)}</> : range(4).map((i) => <ellipse key={i} cx={((i * 90 + t * 14) % (w + 120)) - 40} cy={h * 0.25 + (i % 2) * 26} rx={52} ry={17} fill="#fff" opacity={0.85} />)}{range(7).map((i) => <circle key={i} cx={i * (w / 6)} cy={h * 0.92 + S(t * 1.6 + i) * 4} r={h * 0.2} fill={i % 2 ? '#4b8a45' : '#66a551'} opacity={m === 'malam' ? 0.35 : 1} />)}</g>
      <path d={`M0 0H${w}V${h}H0ZM${w / 2} 0V${h}M0 ${h / 2}H${w}`} fill="none" stroke="#7b5230" strokeWidth={15} /><path d={`M-20 ${h + 6}H${w + 20}V${h + 28}H-20Z`} fill="#8f623b" />
      {gorden && [0, 1].map((q) => <path key={q} d={`M${q ? w + 26 : -26}-26H${q ? w * 0.64 : w * 0.36}Q${(q ? w * 0.8 : w * 0.2) + S(t * 2 + q) * 12} ${h * 0.5} ${(q ? w * 0.9 : w * 0.1) + S(t * 2 + q) * 16} ${h * 0.98}H${q ? w + 26 : -26}Z`} fill={gorden} stroke="#00000033" strokeWidth={3} />)}
    </g>
  );
};
const Debu: React.FC<{ k: string; h: number }> = ({ k, h }) => { const t = useT(); return <g fill="#fff8df">{range(16).map((i) => <circle key={i} cx={rnd(`${k}d${i}`, 0, 1080) + S(t * 0.9 + i) * 40} cy={rnd(`${k}e${i}`, 200, h + 400) - t * 22} r={rnd(`${k}f${i}`, 2.500, 5.500)} opacity={0.5} />)}</g>; };
const Nuansa: React.FC<{ m: Suasana }> = ({ m }) => SINAR[m][1] > 0 ? <rect x={-300} y={-300} width={1700} height={2600} fill={SINAR[m][0]} opacity={SINAR[m][1]} style={{ mixBlendMode: 'multiply' }} /> : null;
/** jam dinding, detiknya jalan */
const Jam: React.FC<{ x: number; y: number }> = ({ x, y }) => { const t = useT(); return <g transform={`translate(${x} ${y})`}><circle r={62} fill="#7b4a26" /><circle r={50} fill="#fff8e6" />{range(12).map((i) => <path key={i} d="M0-44V-36" stroke="#5a3a20" strokeWidth={5} transform={`rotate(${i * 30})`} />)}<path d="M0 0V-28" stroke="#2b1a10" strokeWidth={8} strokeLinecap="round" transform="rotate(300)" /><path d="M0 0V-38" stroke="#2b1a10" strokeWidth={5} strokeLinecap="round" transform="rotate(48)" /><path d="M0 8V-42" stroke="#c9382c" strokeWidth={3} transform={`rotate(${Math.floor(t * 4) * 12})`} /></g>; };

export const Dapur: React.FC<{ k: string; h: number; m?: Suasana; geser?: number; polos?: boolean; children?: React.ReactNode }> = ({ k, h, m = 'siang', geser = 0, polos, children }) => {
  const t = useT();
  return (
    <g style={{ isolation: 'isolate' }}>
      <rect x={-300} y={-300} width={1700} height={h + 320} fill="#f3dca6" />{range(24).map((i) => <path key={i} d={`M${-260 + i * 70}-300V${h}`} stroke="#ecd092" strokeWidth={26} opacity={0.55} />)}
      <g transform={`translate(${geser} ${h - 640})`}>
        <Jendela x={120} y={-20} w={270} h={230} m={m} gorden="#d9674d" />
        <path d="M520 60H1040V84H520Z" fill="#8a5b34" /><path d="M560 84L548 118M1000 84L1012 118" stroke="#6b4526" strokeWidth={12} />
        {range(5).map((i) => <g key={i} transform={`translate(${560 + i * 100} 60)`}><path d={`M-32 0V-${66 + (i % 2) * 22}H32V0Z`} fill={['#c94f3d', '#4d8f84', '#e0a640', '#7b6aa5', '#5f8f4c'][i]} /><rect x={-37} y={-82 - (i % 2) * 22} width={74} height={18} rx={6} fill="#5b3a21" /><path d="M-22-10V-48" stroke="#fff" strokeWidth={7} opacity={0.4} strokeLinecap="round" /></g>)}
        {range(4).map((i) => <g key={i} transform={`translate(${590 + i * 116} 118) rotate(${S(t * 2.4 + i) * 5})`}><path d="M0 0V70" stroke="#5b4a35" strokeWidth={9} strokeLinecap="round" />{i % 2 ? <circle cy={104} r={38} fill="#4a4f55" /> : <ellipse cy={98} rx={25} ry={34} fill="#b9bfc2" />}{i % 2 ? <circle cx={-8} cy={96} r={22} fill="#686f76" /> : null}</g>)}
        {!polos && <>
          <path d="M-200 370H1300V416H-200Z" fill="#c9ced0" /><path d="M-200 402H1300V416H-200Z" fill="#99a1a5" /><path d="M-200 416H1300V640H-200Z" fill="#a8683c" />{range(6).map((i) => <g key={i}><rect x={-170 + i * 240} y={436} width={214} height={186} rx={5} fill="#bd7a48" stroke="#7b4826" strokeWidth={6} /><circle cx={20 + i * 240} cy={520} r={9} fill="#ecd092" /></g>)}
          <g transform="translate(260 370)"><path d="M-150-24H150V0H-150Z" fill="#3b4045" /><path d="M-84-40H-20M20-40H84" stroke="#22262a" strokeWidth={14} />{range(5).map((i) => <path key={i} d={`M${-78 + i * 13}-28q-6-${12 + S(t * 20 + i) * 4} 0-${18 + S(t * 24 + i * 2) * 5}q7 10 0 18Z`} fill="#4ea3e6" />)}<path d="M-96-46H-8L-18-124H-86Z" fill="#c94f3d" /><path d="M-30-124L-18-124L-8-46H-36Z" fill="#8f3427" /><path d="M-14-104L22-132" stroke="#c94f3d" strokeWidth={15} strokeLinecap="round" /><path d="M-84-126Q-52-168-20-126" stroke="#3b2a20" strokeWidth={10} fill="none" />{range(5).map((i) => { const u = (t * 0.8 + i / 5) % 1; return <circle key={i} cx={30 + u * 40 + S(u * 9 + i) * 14} cy={-140 - u * 170} r={14 + u * 30} fill="#fff" opacity={0.6 * (1 - u)} />; })}</g>
          <g transform="translate(860 370)"><path d="M-120 0L-100-80H110L130 0Z" fill="#dfe3e3" stroke="#8b9497" strokeWidth={5} />{range(5).map((i) => <ellipse key={i} cx={-66 + i * 36} cy={-78} rx={13} ry={54} fill={i % 2 ? '#f7f3e6' : '#bcd7dc'} stroke="#8b9497" strokeWidth={3} />)}</g>
        </>}
      </g>
      <Ubin h={h} a="#f2e6cb" b="#c98a63" g="#a56d49" /><path d={`M-300 ${h - 14}H1380V${h + 12}H-300Z`} fill="#8a5b34" />
      {children}<Debu k={k} h={h} /><Nuansa m={m} />
    </g>
  );
};
export const Mandi: React.FC<{ k: string; h: number; besar?: number; polos?: boolean; children?: React.ReactNode }> = ({ k, h, besar = 1, polos, children }) => {
  const t = useT(), u = (t * 1.3) % 1, w = 108 * besar;
  return (
    <g>
      <rect x={-300} y={-300} width={1700} height={h + 320} fill="#8fcdc8" />{range(17).flatMap((i) => range(18).map((j) => <rect key={`${i}-${j}`} x={-300 + j * w} y={h - (i + 1) * w} width={w - 6} height={w - 6} rx={4} fill={['#a9ddd6', '#9bd3cd', '#b7e4dc'][Math.floor(rnd(`${k}u${i}${j}`, 0, 3))]} />))}
      {!polos && <><g transform={`translate(720 ${h - 330})`}><path d="M0 0H700V330H0Z" fill="#5f9fc0" /><path d="M0 0H700V34H0Z" fill="#c8e6ee" />{range(5).map((i) => <path key={i} d={`M${i * 112} 40V330`} stroke="#4b86a6" strokeWidth={5} />)}<path d="M60-250H-6Q-46-250-46-206" stroke="#a9b1b5" strokeWidth={28} fill="none" /><path d="M20-264V-296M-4-300H44" stroke="#c9382c" strokeWidth={16} strokeLinecap="round" /></g><path d={`M674 ${h - 520 + u * u * 520}q13 20 0 30q-13-10 0-30Z`} fill="#e9fbff" /><ellipse cx={674} cy={h + 22} rx={150 + S(t * 8) * 6} ry={20} fill="#d2f0f5" opacity={0.7} /><g transform={`translate(230 ${h - 150})`}><path d="M-110 0H110L90 150H-90Z" fill="#d9674d" /><path d="M30 0H110L90 150H40Z" fill="#a9432f" /><path d="M-116-10H116V14H-116Z" fill="#ec866b" /></g></>}
      <Ubin h={h} a="#dfeceb" b="#5f9b9b" g="#3f7476" />{children}<Debu k={k} h={h} />
    </g>
  );
};
export const Teras: React.FC<{ k: string; h: number; m?: Suasana; children?: React.ReactNode }> = ({ k, h, m = 'malam', children }) => {
  const t = useT(), a = S(t * 1.9) * 5;
  return (
    <g style={{ isolation: 'isolate' }}>
      <rect x={-300} y={-300} width={1700} height={h + 320} fill="#6fa7a0" /><path d={`M-300 ${h - 190}H1380V${h}H-300Z`} fill="#3f7a76" /><path d={`M-300 ${h - 204}H1380V${h - 184}H-300Z`} fill="#f3e6c4" />
      <Jendela x={90} y={h - 640} w={280} h={330} m={m} gorden="#e8c25a" /><g transform={`translate(700 ${h - 700})`}><path d="M-24-24H304V700H-24Z" fill="#5f3c20" /><path d="M0 0H280V700H0Z" fill="#a8683c" /><path d="M34 40H128V300H34ZM152 40H246V300H152ZM34 350H128V650H34ZM152 350H246V650H152Z" fill="#8c5330" /><circle cx={24} cy={352} r={14} fill="#e9c659" /></g>
      <Ubin h={h} a="#c7744f" b="#a95838" g="#7e3d25" /><Nuansa m={m} />{children}
      <g transform={`translate(540 -80) rotate(${a})`}><path d="M0 0V250" stroke="#2b2320" strokeWidth={7} /><path d="M-66 292L-26 238H26L66 292Z" fill="#3f6b62" /><circle cy={302} r={27} fill="#fff3bf" />{m === 'malam' && <><circle cy={302} r={120} fill="#ffe89a" opacity={0.22} /><path d="M-60 300L-520 1500H520L60 300Z" fill="#ffe89a" opacity={0.09} />{range(5).map((i) => <circle key={i} cx={S(t * 5 + i * 1.7) * (60 + i * 14)} cy={302 + Math.cos(t * 6.3 + i * 2) * (46 + i * 10)} r={6} fill="#fff6d8" />)}</>}</g>
    </g>
  );
};
export const Ruang: React.FC<{ k: string; h: number; m?: Suasana; warna?: [string, string]; jendela?: boolean; jam?: boolean; children?: React.ReactNode }> = ({ k, h, m = 'siang', warna = ['#dfe8c4', '#cfdcab'], jendela = true, jam = true, children }) => (
  <g style={{ isolation: 'isolate' }}>
    <rect x={-300} y={-300} width={1700} height={h + 320} fill={warna[0]} />{range(13).map((i) => <path key={i} d={`M${-270 + i * 130}-300V${h}`} stroke={warna[1]} strokeWidth={58} />)}
    {jendela && <Jendela x={90} y={h - 660} w={290} h={320} m={m} gorden="#5b8fb0" />}{jam && <Jam x={880} y={h - 560} />}
    <g transform={`translate(860 ${h})`}><path d="M-170-250H170V0H-170Z" fill="#8a5b34" /><path d="M-150-232H150V-130H-150ZM-150-112H150V-14H-150Z" fill="#a8734a" /><circle cy={-180} r={10} fill="#ecd092" /><circle cy={-62} r={10} fill="#ecd092" /><path d="M-60-250L-46-340H46L60-250Z" fill="#d9674d" />{range(9).map((i) => <path key={i} d={`M0-336Q${(i - 4) * 26}-420 ${(i - 4) * 44} ${-400 + Math.abs(i - 4) * 24}`} stroke={i % 2 ? '#4b8a45' : '#6fae55'} strokeWidth={15} fill="none" strokeLinecap="round" />)}</g>
    <Ubin h={h} a="#ead9b4" b="#d8bf8f" g="#b2935f" /><path d={`M-300 ${h - 14}H1380V${h + 12}H-300Z`} fill="#8a5b34" />{children}<Debu k={k} h={h} /><Nuansa m={m} />
  </g>
);
/** permukaan meja kayu, tepi atas di y. dipasang di depan orang */
export const Meja: React.FC<{ y: number; k: string; kain?: string }> = ({ y, k, kain }) => <g><path d={`M-300 ${y}H1380V2100H-300Z`} fill={kain ?? '#b07a48'} /><path d={`M-300 ${y}H1380V${y + 14}H-300Z`} fill="#fff" opacity={0.25} />{!kain && range(8).map((i) => <path key={i} d={`M-300 ${y + 40 + i * i * 13}Q540 ${y + 30 + i * i * 13 + rnd(`${k}m${i}`, -16, 16)} 1380 ${y + 42 + i * i * 13}`} stroke="#8a5a30" strokeWidth={4 + i * 0.6} fill="none" opacity={0.7} />)}{kain && range(9).flatMap((i) => range(6).map((j) => <circle key={`${i}${j}`} cx={-40 + i * 150 + (j % 2) * 75} cy={y + 60 + j * 110} r={19} fill="#fff6e0" opacity={0.75} />))}</g>;
export const Gelas: React.FC<{ x: number; y: number; s: number; isi?: string; penuh?: number }> = ({ x, y, s, isi = '#5b3218', penuh = 0.75 }) => { const t = useT(); return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={2} rx={62} ry={9} fill="url(#bay)" /><path d={`M${-39 - penuh * 9} ${-140 * penuh}Q0 ${-140 * penuh + S(t * 3) * 3} ${39 + penuh * 9} ${-140 * penuh}L39-6H-39Z`} fill={isi} opacity={0.9} /><path d="M-52-150H52L40 0H-40Z" fill="#e6f5f8" fillOpacity={0.32} stroke="#8fb0b8" strokeWidth={5} /><path d="M-34-130L-28-24" stroke="#fff" strokeWidth={8} opacity={0.75} strokeLinecap="round" /></g>; };
/** lantai tegak lurus dari atas */
export const LantaiAtas: React.FC<{ k: string }> = ({ k }) => <g><rect x={-400} y={-400} width={1900} height={2800} fill="#b9805c" />{range(8).flatMap((i) => range(11).map((j) => <g key={`${i}-${j}`} transform={`translate(${-330 + i * 236} ${-330 + j * 236})`}><rect width={226} height={226} rx={5} fill={(i + j) % 2 ? '#d59a72' : '#f4e8cd'} /><path d="M12 14H150" stroke="#fff" strokeWidth={7} opacity={0.35} strokeLinecap="round" /></g>))}{range(26).map((i) => <circle key={i} cx={rnd(`${k}r${i}`, 40, 1040)} cy={rnd(`${k}q${i}`, 100, 1800)} r={rnd(`${k}w${i}`, 4, 9)} fill={i % 2 ? '#a9673f' : '#fff6df'} />)}</g>;
/** kalender sobek dengan logo channel. coret = berapa hari sudah dicoret */
export const Kalender: React.FC<{ x: number; y: number; s: number; coret: number; r?: number }> = ({ x, y, s, coret, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0-46L-70 0M0-46L70 0" stroke="#5b4a35" strokeWidth={5} /><circle cy={-48} r={8} fill="#3b2a20" /><rect x={-244} y={6} width={500} height={650} rx={8} fill="#000" opacity={0.18} /><rect x={-250} width={500} height={650} rx={8} fill="#fffaf0" stroke="#b9a987" strokeWidth={4} /><rect x={-250} width={500} height={236} rx={8} fill="#1f6f68" /><Logo x={0} y={120} w={210} color="#fff6da" />
    <text y={296} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={46} fill="#c9382c">MINGGU INI</text>
    {range(14).map((i) => { const a = -204 + (i % 7) * 68, b = 372 + Math.floor(i / 7) * 124, u = Math.max(0, Math.min(1, coret - i)); return <g key={i}><rect x={a - 30} y={b - 46} width={60} height={92} rx={6} fill={i < 7 ? '#f3e6c4' : '#f8f1de'} /><text x={a} y={b + 16} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={44} fill={i % 7 === 6 ? '#c9382c' : '#3b2a20'}>{i + 1}</text>{u > 0 && <path d={`M${a - 26} ${b - 34}L${a - 26 + 52 * Math.min(1, u * 2)} ${b - 34 + 68 * Math.min(1, u * 2)}${u > 0.5 ? `M${a + 26} ${b - 34}L${a + 26 - 52 * (u * 2 - 1)} ${b - 34 + 68 * (u * 2 - 1)}` : ''}`} stroke="#d8322a" strokeWidth={11} strokeLinecap="round" />}</g>; })}
  </g>
);
