import React from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile } from 'remotion';
import { Logo } from '../ular/Watermark';
import { Dapur } from '../ular/Loc';
import { AnjingDuduk, Mangkuk, Uap, Virus } from './Tokoh';

const wait = delayRender('font Poppins');
const face = new FontFace('PoppinsCover', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')})`, { weight: '800' });
face.load().then(() => { (document.fonts as unknown as Set<FontFace>).add(face); continueRender(wait); });
const BARIS = [{ t: 'DITAWARIN TONGSENG ANJING?', y: 757, size: 60, c: '#ffffff' }, { t: 'JANGAN DIMAKAN DULU!', y: 868, size: 76, c: '#f5c518' }, { t: 'BAHAYANYA PAS DIPOTONG', y: 975, size: 68, c: '#ffffff' }];
/** Cover episode tongseng: anjing rabies merah di belakang, mangkuk tongseng dan virus di depan */
export const TongsengCover: React.FC = () => (
  <AbsoluteFill style={{ background: '#1d2650' }}>
    <AbsoluteFill style={{ filter: 'brightness(.3) hue-rotate(185deg) saturate(1.5)' }}><Dapur f={0} cam={{ x: 0, y: 0, z: 1.1 }} blur={5} /></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="kb"><stop offset="0" stopColor="#070b22" stopOpacity={0.85} /><stop offset="0.5" stopColor="#070b22" stopOpacity={0.6} /><stop offset="1" stopColor="#070b22" stopOpacity={0} /></radialGradient>
        <radialGradient id="km"><stop offset="0" stopColor="#ff3a1e" stopOpacity={0.9} /><stop offset="1" stopColor="#ff3a1e" stopOpacity={0} /></radialGradient>
        <filter id="kt" x="-10%" y="-30%" width="120%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#05071a" floodOpacity="0.8" /></filter>
      </defs>
      <ellipse cx={540} cy={1400} rx={640} ry={520} fill="url(#km)" />
      <ellipse cx={540} cy={820} rx={900} ry={380} fill="url(#kb)" />
      <g transform="translate(690 1990) scale(1.25)"><AnjingDuduk f={0} nengok={-0.25} gila={1} mangap={0.75} kibas={0} px={-0.4} py={0.4} /></g>
      <g transform="translate(290 1610) scale(1.45)"><g transform="translate(-10 -60)"><Uap f={12} n={2} lebar={60} o={0.8} /></g><Mangkuk f={0} /></g>
      <g transform="translate(160 1240) rotate(-14) scale(1.1)"><Virus f={0} /></g><g transform="translate(985 1180) rotate(16) scale(.72)"><Virus f={4} d={3} /></g><g transform="translate(365 1130) rotate(10) scale(.62)"><Virus f={8} d={7} /></g>
      <Logo x={182} y={558} w={142} color="#ffffff" />
      <g filter="url(#kt)">{BARIS.map((l) => <text key={l.t} x={540} y={l.y} textAnchor="middle" fontFamily="PoppinsCover" fontWeight={800} fontSize={l.size} fill={l.c} letterSpacing={-0.5}>{l.t}</text>)}</g>
    </svg>
  </AbsoluteFill>
);
