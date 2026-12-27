import React from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile } from 'remotion';
import { Logo } from './kit';
import { Frame } from './Scenes';
import { KecoaSamping, Sandal } from './kecoa';
import { Dapur, Meja } from './rumah';

/** gambar cover: satu subjek besar di y 1000-1500, area logo dan judul bersih */
const SampulLatar: React.FC = () => (
  <Frame>
    <Dapur k="cv" h={1000}><Meja y={1230} k="cv" /></Dapur>
    <rect width={1080} height={1920} fill="#0d2338" opacity={0.12} />
    <Sandal x={870} y={1330} s={1.15} r={62} />
    <KecoaSamping k="cvk" x={560} y={1530} s={2.45} kepala={false} plester={1.1} />
  </Frame>
);

if (typeof document !== 'undefined') {
  const h = delayRender('font Poppins');
  new FontFace('PoppinsCover', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')})`, { weight: '800' }).load().then((x) => { (document.fonts as unknown as Set<FontFace>).add(x); continueRender(h); });
}
const JUDUL: [string, number, number, string][] = [['TANPA KEPALA,', 757, 98, '#ffffff'], ['KECOA INI MASIH', 868, 94, '#f5c518'], ['BISA HIDUP!', 975, 98, '#ffffff']];

/** Posisi logo dan judul ikut contoh cover channel. */
export const Cover: React.FC<{ lapis: 'semua' | 'gambar' | 'teks' }> = ({ lapis }) => (
  <AbsoluteFill>
    {lapis !== 'teks' && <SampulLatar />}
    {lapis !== 'gambar' && (
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="cb"><stop offset="0" stopColor="#0a1826" stopOpacity={0.8} /><stop offset=".5" stopColor="#0a1826" stopOpacity={0.58} /><stop offset="1" stopColor="#0a1826" stopOpacity={0} /></radialGradient>
          <filter id="ts" x="-10%" y="-30%" width="120%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#06101a" floodOpacity=".7" /></filter>
        </defs>
        <ellipse cx={540} cy={800} rx={900} ry={350} fill="url(#cb)" />
        <Logo x={182} y={558} w={142} color="#ffffff" />
        <g filter="url(#ts)">{JUDUL.map(([t, y, z, c]) => <text key={t} x={520} y={y} textAnchor="middle" fontFamily="PoppinsCover" fontWeight={800} fontSize={z} fill={c} letterSpacing={-0.5}>{t}</text>)}</g>
      </svg>
    )}
  </AbsoluteFill>
);
