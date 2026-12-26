import React from 'react';
import { AbsoluteFill, continueRender, delayRender, random, staticFile } from 'remotion';
import { INK } from './lib';
import { SnakeHead } from './Snake';
import { Logo } from './Watermark';

const wait = delayRender('font Poppins');
const face = new FontFace('PoppinsCover', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')})`, { weight: '800' });
face.load().then(() => { (document.fonts as unknown as Set<FontFace>).add(face); continueRender(wait); });

const range = (n: number) => [...Array(n).keys()];
type Line = { t: string; y: number; size: number; c: string };

/** Cover: logo kiri atas, 3 baris judul di tengah, subjek di bawah. Posisi ikut contoh dari pemilik channel. */
export const Cover: React.FC<{ lines?: Line[] }> = ({
  lines = [
    { t: 'KEPALA ULAR PUTUS?', y: 757, size: 73, c: '#ffffff' },
    { t: 'JANGAN PEGANG', y: 868, size: 101, c: '#f5c518' },
    { t: 'MASIH BISA GIGIT!', y: 975, size: 92, c: '#ffffff' },
  ],
}) => (
  <AbsoluteFill style={{ background: '#a8734a' }}>
    <svg viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="cg" cx="0.5" cy="0.68" r="0.75"><stop offset="0" stopColor="#c48d58" /><stop offset="0.6" stopColor="#a8734a" /><stop offset="1" stopColor="#6d472e" /></radialGradient>
        <radialGradient id="cb"><stop offset="0" stopColor="#2a1508" stopOpacity={0.82} /><stop offset="0.45" stopColor="#2a1508" stopOpacity={0.62} /><stop offset="0.75" stopColor="#2a1508" stopOpacity={0.22} /><stop offset="1" stopColor="#2a1508" stopOpacity={0} /></radialGradient>
        <filter id="cs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
        <filter id="ts" x="-10%" y="-30%" width="120%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1a0d05" floodOpacity="0.65" /></filter>
      </defs>
      <rect width={1080} height={1920} fill="url(#cg)" />
      {range(9).map((i) => (<ellipse key={i} cx={random(`cx${i}`) * 1080} cy={random(`cy${i}`) * 1920} rx={130 + random(`cr${i}`) * 150} ry={50 + random(`cq${i}`) * 60} fill={i % 2 ? '#c99561' : '#8e5f3b'} opacity={0.35} />))}
      {range(34).filter((i) => { const y = random(`dy${i}`) * 1920; return y < 430 || y > 1560; }).map((i) => (
        <g key={i} transform={`translate(${random(`dx${i}`) * 1120 - 20} ${random(`dy${i}`) * 1920}) rotate(${random(`dr${i}`) * 360}) scale(${0.9 + random(`ds${i}`) * 0.8})`} opacity={0.8}>
          {i % 3 ? <path d="M-46 0Q-10 -26 50 0Q-10 22 -46 0Z" fill={['#8a9a48', '#c08a40', '#8a5a2c'][i % 3]} stroke={INK} strokeWidth={5} /> : <ellipse rx={17} ry={11} fill="#b79a78" stroke={INK} strokeWidth={5} />}
        </g>
      ))}
      <ellipse cx={540} cy={820} rx={900} ry={430} fill="url(#cb)" />
      <Logo x={182} y={558} w={142} color="#ffffff" />
      <g filter="url(#ts)">
        {lines.map((l) => (<text key={l.t} x={520} y={l.y} textAnchor="middle" fontFamily="PoppinsCover" fontWeight={800} fontSize={l.size} fill={l.c} letterSpacing={-0.5}>{l.t}</text>))}
      </g>
      <ellipse cx={540} cy={1482} rx={470} ry={52} fill="#2a1508" opacity={0.6} filter="url(#cs)" />
      <g transform="translate(476 1322) scale(1.24)"><SnakeHead open={0.32} pupil={0.2} lid={0.08} /></g>
    </svg>
  </AbsoluteFill>
);
