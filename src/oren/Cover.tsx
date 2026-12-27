import React from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile } from 'remotion';
import { Logo } from '../ular/Watermark';
import { Dapur } from '../ular/Loc';
import { KucingDuduk } from './Kucing';
import { GelasKopi } from './Tokoh';

const wait = delayRender('font Poppins');
const face = new FontFace('PoppinsCover', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')})`, { weight: '800' });
face.load().then(() => { (document.fonts as unknown as Set<FontFace>).add(face); continueRender(wait); });
const BARIS = [{ t: 'KUCING OREN KAMU', y: 757, size: 84, c: '#ffffff' }, { t: 'NAKAL BANGET?', y: 872, size: 104, c: '#f5c518' }, { t: 'INI ALASANNYA', y: 978, size: 88, c: '#ffffff' }];
/** Cover episode oren: kucing natap kamu sambil dorong gelas kopi */
export const OrenCover: React.FC = () => (
  <AbsoluteFill style={{ background: '#1d2650' }}>
    <AbsoluteFill style={{ filter: 'brightness(.32) hue-rotate(185deg) saturate(1.4)' }}><Dapur f={600} cam={{ x: 0, y: 0, z: 1.1 }} blur={6} /></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="kb"><stop offset="0" stopColor="#070b22" stopOpacity={0.85} /><stop offset="0.5" stopColor="#070b22" stopOpacity={0.6} /><stop offset="1" stopColor="#070b22" stopOpacity={0} /></radialGradient>
        <radialGradient id="km"><stop offset="0" stopColor="#ff7a1e" stopOpacity={0.85} /><stop offset="1" stopColor="#ff7a1e" stopOpacity={0} /></radialGradient>
        <filter id="kt" x="-10%" y="-30%" width="120%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#05071a" floodOpacity="0.8" /></filter>
      </defs>
      <ellipse cx={540} cy={1480} rx={660} ry={520} fill="url(#km)" /><ellipse cx={540} cy={840} rx={900} ry={330} fill="url(#kb)" />
      <path d="M-200 1768H960L1010 1850V2300H-200Z" fill="#c98d5a" stroke="#241c17" strokeWidth={14} strokeLinejoin="round" /><path d="M-200 1850H1010" stroke="#241c17" strokeWidth={12} />
      <g transform="translate(388 1822) scale(1.08)"><KucingDuduk ekorKiri f={0} px={0} py={0.05} pupil={0.3} lid={0.3} miring={-4} kanan={{ siku: [206, -196], ke: [322, -86], r: 4 }} /><g transform="translate(462 -6) rotate(9)"><GelasKopi /></g></g>
      <Logo x={182} y={558} w={142} color="#ffffff" />
      <g filter="url(#kt)">{BARIS.map((l) => <text key={l.t} x={540} y={l.y} textAnchor="middle" fontFamily="PoppinsCover" fontWeight={800} fontSize={l.size} fill={l.c} letterSpacing={-0.5}>{l.t}</text>)}</g>
    </svg>
  </AbsoluteFill>
);
