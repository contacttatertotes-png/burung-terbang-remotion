import React from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile } from 'remotion';
import { Logo } from '../ular/Watermark';
import { Tembok } from './Latar';
import { gulung, KakiSeribu, MukaKelabang } from './Serangga';

const wait = delayRender('font Poppins');
const face = new FontFace('PoppinsCover', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')})`, { weight: '800' });
face.load().then(() => { (document.fonts as unknown as Set<FontFace>).add(face); continueRender(wait); });
const BARIS = [{ t: 'JALAN DI TEMBOK KAMU', y: 757, size: 75, c: '#ffffff' }, { t: 'GIGIT ATAU ENGGAK?', y: 868, size: 88, c: '#f5c518' }, { t: 'TEBAK DALAM 3 DETIK!', y: 975, size: 78, c: '#ffffff' }];
/** Cover episode kaki seribu: kelabang ngintip merah di kanan, kaki seribu disorot senter di kiri */
export const KakiCover: React.FC = () => (
  <AbsoluteFill style={{ background: '#1d2650' }}>
    <AbsoluteFill style={{ filter: 'brightness(.3) hue-rotate(185deg) saturate(1.5)' }}><Tembok cam={{ x: 0, y: 0, z: 1.1 }} w="krem" saklar={false} /></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="kb"><stop offset="0" stopColor="#070b22" stopOpacity={0.85} /><stop offset="0.5" stopColor="#070b22" stopOpacity={0.6} /><stop offset="1" stopColor="#070b22" stopOpacity={0} /></radialGradient>
        <radialGradient id="km"><stop offset="0" stopColor="#ff3a1e" stopOpacity={0.9} /><stop offset="1" stopColor="#ff3a1e" stopOpacity={0} /></radialGradient>
        <radialGradient id="ks"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.8" stopColor="#f0d489" stopOpacity={0.95} /><stop offset="1" stopColor="#e0bd6c" stopOpacity={0} /></radialGradient>
        <filter id="kt" x="-10%" y="-30%" width="120%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#05071a" floodOpacity="0.8" /></filter>
      </defs>
      <ellipse cx={800} cy={1330} rx={470} ry={460} fill="url(#km)" /><circle cx={320} cy={1480} r={400} fill="url(#ks)" />
      <ellipse cx={540} cy={820} rx={900} ry={380} fill="url(#kb)" />
      <g transform="translate(768 1350) rotate(6) scale(.72)"><MukaKelabang f={0} nengok={-0.6} px={-0.6} py={0.4} taring={0.7} lid={0.05} mangap={0.8} bisa={0.9} /></g>
      <g transform="translate(318 1500) rotate(4) scale(.98)"><g opacity={0.25} transform="translate(14 26)"><KakiSeribu polos f={0} r={58} kaki={0.6} kepala={1.4} pts={gulung(0.7, 800, 58)} /></g><KakiSeribu f={0} r={58} kaki={0.6} kepala={1.4} pts={gulung(0.7, 800, 58)} muka={{ lid: 0, panik: 0.55, px: 0.5, py: -0.7 }} /></g>
      <Logo x={182} y={558} w={142} color="#ffffff" />
      <g filter="url(#kt)">{BARIS.map((l) => <text key={l.t} x={540} y={l.y} textAnchor="middle" fontFamily="PoppinsCover" fontWeight={800} fontSize={l.size} fill={l.c} letterSpacing={-0.5}>{l.t}</text>)}</g>
    </svg>
  </AbsoluteFill>
);
