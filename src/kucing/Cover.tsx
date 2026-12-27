import React from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile } from 'remotion';
import { Logo } from '../ular/Watermark';
import { Hantu } from './Benda';
import { KucingDuduk } from './Kucing';
import { Pojok } from './Tempat';

const wait = delayRender('font Poppins');
const face = new FontFace('PoppinsCover', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')})`, { weight: '800' });
face.load().then(() => { (document.fonts as unknown as Set<FontFace>).add(face); continueRender(wait); });
const BARIS = [{ t: 'KUCING NGEONG', y: 757, size: 96, c: '#ffffff' }, { t: 'KE POJOK KOSONG', y: 868, size: 98, c: '#f5c518' }, { t: 'NGOMONG SAMA SIAPA?', y: 975, size: 79, c: '#ffffff' }];
/** Cover episode kucing: logo kiri atas judul, 3 baris judul, kucing di bawah dengan pocong di belakangnya */
export const KucingCover: React.FC = () => (
  <AbsoluteFill style={{ background: '#1d2650' }}>
    <AbsoluteFill style={{ filter: 'brightness(.8)' }}><Pojok f={0} cam={{ x: 0, y: 40, z: 1.25 }} blur={5} /></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="kb"><stop offset="0" stopColor="#070b22" stopOpacity={0.85} /><stop offset="0.5" stopColor="#070b22" stopOpacity={0.6} /><stop offset="1" stopColor="#070b22" stopOpacity={0} /></radialGradient>
        <radialGradient id="km"><stop offset="0" stopColor="#ff3a1e" stopOpacity={0.85} /><stop offset="1" stopColor="#ff3a1e" stopOpacity={0} /></radialGradient>
        <filter id="kt" x="-10%" y="-30%" width="120%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#05071a" floodOpacity="0.8" /></filter>
      </defs>
      <ellipse cx={790} cy={1400} rx={430} ry={520} fill="url(#km)" />
      <ellipse cx={540} cy={820} rx={900} ry={400} fill="url(#kb)" />
      <g transform="translate(800 1752) scale(.9)"><Hantu f={0} kaget={1} /></g>
      <g transform="translate(390 1770) scale(1.02)"><KucingDuduk f={0} px={0.9} py={-0.1} pupil={0.75} ngeong={0.6} miring={5} /></g>
      <Logo x={182} y={558} w={142} color="#ffffff" />
      <g filter="url(#kt)">{BARIS.map((l) => <text key={l.t} x={540} y={l.y} textAnchor="middle" fontFamily="PoppinsCover" fontWeight={800} fontSize={l.size} fill={l.c} letterSpacing={-0.5}>{l.t}</text>)}</g>
    </svg>
  </AbsoluteFill>
);
