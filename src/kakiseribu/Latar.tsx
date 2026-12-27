import React from 'react';
import { AbsoluteFill } from 'remotion';
import { INK } from '../ular/lib';
import { Cam, Layer } from '../ular/Yard';
import { lengkung, range } from '../kucing/tubuh';

const S = { stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const WARNA = { krem: ['#ecd9ae', '#d9bf8c', '#c4a670'], hijau: ['#a9c4a4', '#8fae8d', '#769777'], malam: ['#51629c', '#445389', '#384574'], bata: ['#d59a6c', '#c08458', '#a56d45'] };
/** tembok dari dekat: plester, retak, saklar */
export const Tembok: React.FC<{ cam: Cam; w?: keyof typeof WARNA; blur?: number; saklar?: boolean; depth?: number }> = ({ cam, w = 'krem', blur = 0, saklar = true, depth = 0.9 }) => { const c = WARNA[w]; return (
  <Layer cam={cam} depth={depth} blur={blur}><rect x={-700} y={-700} width={2500} height={3400} fill={c[0]} />
    {range(46).map((i) => { const x = (i * 397) % 2000 - 460, y = (i * 283) % 2500 - 300; return <path key={i} d={`M${x} ${y}q${20 + (i % 4) * 14} ${-14 + (i % 3) * 12} ${50 + (i % 5) * 18} 0`} stroke={c[1]} strokeWidth={9 + (i % 3) * 5} fill="none" strokeLinecap="round" />; })}
    <path d="M-700 1480H1800V2700H-700Z" fill={c[1]} /><path d="M-700 1480H1800" {...S} strokeWidth={7} /><path d="M-700 1452H1800V1486H-700Z" fill={c[2]} {...S} strokeWidth={7} />
    <path d="M1000 -200L960 -40L1010 90L950 230M1010 90L1080 150M960 -40L890 10" stroke={c[2]} strokeWidth={9} fill="none" /><path d="M-60 1020L0 1130L-30 1230L40 1330M0 1130L70 1160" stroke={c[2]} strokeWidth={9} fill="none" />
    {saklar && <g {...S}><rect x={70} y={180} width={170} height={210} rx={18} fill="#f7f1e2" /><rect x={112} y={226} width={86} height={118} rx={10} fill="#e3d9c2" strokeWidth={6} /><path d="M118 284H192" strokeWidth={5} /></g>}
  </Layer>
); };
/** bawah pintu dari dekat: daun pintu di atas, celah gelap, lantai ubin di bawah. Celah di y 700-790 */
export const Celah: React.FC<{ cam: Cam; malam?: boolean; dalam?: React.ReactNode; lantai?: React.ReactNode; tutup?: number }> = ({ cam, malam, dalam, lantai, tutup = 0 }) => (
  <Layer cam={cam} depth={1}>
    <rect x={-700} y={690} width={2500} height={2200} fill="#c9824f" />{range(12).map((i) => <path key={i} d={`M${540 + (i - 5.5) * 190} 780L${540 + (i - 5.5) * 560} 2600`} stroke="#9a5a34" strokeWidth={8} />)}{[850, 990, 1220, 1580, 2100].map((y) => <path key={y} d={`M-700 ${y}H1800`} stroke="#9a5a34" strokeWidth={8} />)}
    <rect x={-700} y={690} width={2500} height={96} fill={malam ? '#0b0a14' : '#2a1a12'} />{!malam && <path d="M-700 770H1800V790H-700Z" fill="#ffe9a8" opacity={0.55} />}
    {dalam}
    <g {...S} strokeWidth={11}><path d="M-700 -700H1800V700H-700Z" fill="#4a7f86" /><rect x={60} y={-500} width={420} height={1040} fill="#3b666c" strokeWidth={8} /><rect x={600} y={-500} width={420} height={1040} fill="#3b666c" strokeWidth={8} /><path d="M92 -500V506M632 -500V506" stroke="#6aa3aa" strokeWidth={12} /><path d="M-700 640H1800" strokeWidth={7} /></g>
    {tutup > 0 && <g {...S} strokeWidth={11}><path d={`M${1500 - tutup * 1900} 650H1900V806H${1500 - tutup * 1900}Z`} fill="#3a3f46" /><path d={`M${1520 - tutup * 1900} 690H1900M${1520 - tutup * 1900} 762H1900`} stroke="#6b737c" strokeWidth={10} /></g>}
    {lantai}
  </Layer>
);
/** tanah dibelah: hujan di atas, lorong kebanjiran di bawah. Permukaan tanah y 560 */
export const TanahBelah: React.FC<{ f: number; cam: Cam; air: number; children?: React.ReactNode }> = ({ f, cam, air, children }) => (
  <AbsoluteFill><Layer cam={cam} depth={0.4}><defs><linearGradient id="hjn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f3f55" /><stop offset="1" stopColor="#7f98a3" /></linearGradient></defs><rect x={-700} y={-700} width={2500} height={2200} fill="url(#hjn)" />{[[120, 90, 1.3], [700, 40, 1.6], [1010, 170, 1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#4a5b6e"><circle r={90} /><circle cx={100} cy={-24} r={104} /><circle cx={210} cy={10} r={84} /></g>)}</Layer>
    <Layer cam={cam} depth={1}>
      <path d="M-700 580Q-200 530 200 566T900 556T1800 580V2700H-700Z" fill="#7a4d2c" {...S} />
      <path d="M-700 900Q200 850 900 910T1800 890V2700H-700Z" fill="#643c22" /><path d="M-700 1300Q300 1250 1000 1310T1800 1290V2700H-700Z" fill="#4e2d1a" />
      {range(34).map((i) => <ellipse key={i} cx={(i * 331) % 1500 - 200} cy={660 + ((i * 197) % 1200)} rx={12 + (i % 4) * 8} ry={9 + (i % 3) * 5} fill={i % 2 ? '#96704a' : '#3f2415'} opacity={0.8} />)}
      {/* lorong */}
      <clipPath id="lbg"><path d="M-700 580Q-200 530 200 566T900 556T1800 580V2700H-700Z" /></clipPath>{['#24160f', '#352013'].map((c, k) => <path key={c} clipPath="url(#lbg)" d="M270 540C290 720 200 820 330 940S700 1010 760 1130S560 1290 640 1420M800 545C790 700 880 780 800 900S700 960 640 1000" stroke={c} strokeWidth={k ? 150 : 172} fill="none" strokeLinecap="round" />)}
      <mask id="lrm" maskUnits="userSpaceOnUse" x={-700} y={400} width={2500} height={1800}><path d="M270 540C290 720 200 820 330 940S700 1010 760 1130S560 1290 640 1420M800 545C790 700 880 780 800 900S700 960 640 1000" stroke="#fff" strokeWidth={150} fill="none" strokeLinecap="round" /></mask>
      <g mask="url(#lrm)"><path d={`M-700 ${1500 - air * 860}${range(24).map((i) => `q50 ${(i % 2 ? 1 : -1) * (16 + Math.sin(f * 0.3) * 6)} 100 0`).join('')}V2700H-700Z`} fill="#4f9fc4" opacity={0.85} />{range(12).map((i) => { const y = 1450 - ((f * 6 + i * 97) % 760); return y > 1530 - air * 860 ? <circle key={i} cx={230 + (i * 151) % 640} cy={y} r={7 + (i % 3) * 4} fill="none" stroke="#dff3ff" strokeWidth={5} /> : null; })}</g>
      {children}
      {range(44).map((i) => { const x = -340 + i * 42; return <path key={i} d={`M${x} ${572 + Math.sin(i) * 9}l-14 -${46 + (i % 4) * 12}l22 40l10 -58l12 60l20 -34l-14 40Z`} fill={i % 2 ? '#41692f' : '#5d8a3c'} {...S} strokeWidth={5} />; })}
    </Layer>
    <Layer cam={cam} depth={1.2}>{range(60).map((i) => { const y = ((i * i * 71 + i * 37 + f * 46) % 1000) - 380, x = (i / 60) * 1500 - 180 - y * 0.12; return <path key={i} d={`M${x} ${y}l-10 74`} stroke="#cfe6f2" strokeWidth={6} opacity={0.75} strokeLinecap="round" />; })}</Layer>
  </AbsoluteFill>
);
export const Semak: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>{range(9).map((i) => <path key={i} transform={`rotate(${-70 + i * 17.5})`} d="M-22 0Q-40 -150 0 -260Q40 -150 22 0Z" fill={i % 2 ? '#4b7a34' : '#6f9a45'} />)}</g>;
export const jalurDari = lengkung;
/** pojok kamar mandi lembap: dua dinding ubin ketemu, pipa netes, jamur, ember. Lantai mulai y 1010 di pojok */
export const PojokLembap: React.FC<{ f: number; cam: Cam; kering?: number }> = ({ f, cam, kering = 0 }) => { const t = (f % 26) / 26; return (
  <Layer cam={cam} depth={1}>
    <path d="M-700 -700H380V1000L-700 1420Z" fill="#8fb3ad" /><path d="M380 -700H1800V1330L380 1000Z" fill="#a9c9c0" />
    <g fill="none" stroke="#6d938d" strokeWidth={7}>{range(9).map((i) => <path key={i} d={`M-700 ${1420 - i * 250}L380 ${1000 - i * 190}L1800 ${1330 - i * 236}`} />)}{range(6).map((i) => <path key={i} d={`M${380 - (i + 1) * 170} -700V${1066 + i * 66}`} />)}{range(8).map((i) => <path key={i} d={`M${380 + (i + 1) * 180} -700V${1042 + i * 42}`} />)}</g>
    <path d="M380 1000L1800 1330V2700H-700V1420Z" fill="#8d8a80" /><g fill="none" stroke="#6f6c63" strokeWidth={7}>{range(9).map((i) => <path key={i} d={`M${380 + i * 190} ${1000 + i * 44}L${-700 + i * 230} ${1420 + i * 190}`} />)}{range(8).map((i) => <path key={i} d={`M${380 - i * 190} ${1000 + i * 74}L${1800} ${1330 + i * 200}`} />)}</g>
    <path d="M380 -700V1000L-700 1420M380 1000L1800 1330" {...S} fill="none" strokeWidth={8} />
    {/* jamur */}<g fill="#4c6b4a" opacity={0.75 * (1 - kering * 0.8)}>{range(26).map((i) => <circle key={i} cx={380 + (i % 2 ? 1 : -1) * ((i * 47) % 190)} cy={990 - ((i * 61) % 300) * (1 - ((i * 47) % 190) / 260)} r={9 + (i % 5) * 7} />)}</g>
    {/* pipa */}<g {...S}><path d="M560 -700V560Q560 640 640 640H700V720" fill="none" strokeWidth={88} strokeLinecap="butt" /><path d="M560 -700V560Q560 640 640 640H700V716" fill="none" stroke="#b9bfc0" strokeWidth={66} strokeLinecap="butt" /><path d="M546 -700V560Q548 652 640 654" fill="none" stroke="#e2e7e7" strokeWidth={12} /><rect x={506} y={330} width={108} height={46} rx={8} fill="#8f979a" /><rect x={650} y={690} width={100} height={36} rx={8} fill="#8f979a" /></g>
    {kering < 0.5 && <path transform={`translate(700 ${750 + t * t * 400})`} d="M0 -24C16 -2 18 18 0 20C-18 18 -16 -2 0 -24Z" fill="#a9d4e6" {...S} strokeWidth={5} opacity={t > 0.96 ? 0 : 1} />}
    {/* ember */}<g transform="translate(60 1190)" {...S}><path d="M-120 -190L-96 40Q0 70 96 40L120 -190Z" fill="#b5483a" /><path d="M60 -186L50 46Q80 44 96 40L120 -190Z" fill="#85301f" stroke="none" /><ellipse cx={0} cy={-190} rx={120} ry={30} fill="#5d1f15" /><path d="M-120 -186Q-60 -60 118 -186" fill="none" stroke="#d5dde0" strokeWidth={8} /></g>
  </Layer>
); };
