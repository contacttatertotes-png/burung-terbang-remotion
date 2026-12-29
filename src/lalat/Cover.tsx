import React from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile } from 'remotion';
import { Logo } from '../ular/Watermark';
import { Belakang, lengan } from '../kucing/tubuh';
import { KAOS } from '../kucing/Orang';
import { Padang } from './Shots';
import { LalatDepan } from './Tokoh';

const wait = delayRender('font Poppins');
const face = new FontFace('PoppinsCover', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')})`, { weight: '800' });
face.load().then(() => { (document.fonts as unknown as Set<FontFace>).add(face); continueRender(wait); });
const BARIS = [{ t: 'DITEPOK SELALU KABUR?', y: 757, size: 70, c: '#ffffff' }, { t: 'LALAT LIHAT KAMU', y: 868, size: 92, c: '#f5c518' }, { t: 'KAYAK SLOW MOTION', y: 975, size: 80, c: '#ffffff' }];
/** Cover episode lalat: lalat santai sambil minum, tangan raksasa turun di belakang judul */
export const LalatCover: React.FC = () => (
  <AbsoluteFill style={{ background: '#1d2650' }}>
    <AbsoluteFill style={{ filter: 'brightness(.3) hue-rotate(185deg) saturate(1.5)' }}><Padang cam={{ x: 0, y: 0, z: 1.1 }} blur={5} /></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="kb"><stop offset="0" stopColor="#070b22" stopOpacity={0.85} /><stop offset="0.5" stopColor="#070b22" stopOpacity={0.6} /><stop offset="1" stopColor="#070b22" stopOpacity={0} /></radialGradient>
        <radialGradient id="km"><stop offset="0" stopColor="#ff3a1e" stopOpacity={0.9} /><stop offset="1" stopColor="#ff3a1e" stopOpacity={0} /></radialGradient>
        <filter id="kt" x="-10%" y="-30%" width="120%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#05071a" floodOpacity="0.8" /></filter>
      </defs>
      <ellipse cx={540} cy={1420} rx={640} ry={520} fill="url(#km)" />
      <g strokeLinejoin="round" strokeLinecap="round"><Belakang tb={13} a={lengan([1250, -900], { siku: [980, -420], tuju: [690, 215], tgn: 'tapak', putar: -4 }, KAOS, 1, { r: 120, panjang: 0.1, R: 160 })} /></g>
      <ellipse cx={540} cy={840} rx={900} ry={330} fill="url(#kb)" />
      <path d="M-200 1845Q540 1745 1300 1845V2300H-200Z" fill="#c98d5a" stroke="#241c17" strokeWidth={14} />
      <g transform="translate(540 1840) scale(1.28)"><LalatDepan f={0} lid={0.42} px={0} py={0.1} lengan={[[-190, -210], [200, -300]]} alat={[null, <g key="g" transform="translate(6 -8)" stroke="#241c17" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round"><path d="M-34 -96H34L26 0Q0 8 -26 0Z" fill="#e8f3f3" /><path d="M-31 -60H31L26 -4Q0 4 -26 -4Z" fill="#f29a2e" stroke="none" /><path d="M-34 -96H34L26 0Q0 8 -26 0ZM6 -60L30 -140L54 -150" fill="none" /></g>]} /></g>
      <Logo x={182} y={558} w={142} color="#ffffff" />
      <g filter="url(#kt)">{BARIS.map((l) => <text key={l.t} x={540} y={l.y} textAnchor="middle" fontFamily="PoppinsCover" fontWeight={800} fontSize={l.size} fill={l.c} letterSpacing={-0.5}>{l.t}</text>)}</g>
    </svg>
  </AbsoluteFill>
);
