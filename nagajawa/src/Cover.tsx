import React from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile } from 'remotion';
import { Logo } from './kit';
import { Frame } from './Scenes';
import { Naga } from './naga';
import { HutanJawa, Tumbang } from './tempat';

/** gambar cover: satu subjek besar di y 1000-1500, area logo dan judul bersih */
const SampulLatar: React.FC = () => (
  <Frame>
    <HutanJawa k="cv" h={1060}><Tumbang y={1440} k="cvt" />
      <Naga k="cvn" P={[[830, 1150], [740, 1190], [690, 1310], [600, 1430], [440, 1340], [300, 1425], [150, 1330], [0, 1430], [-160, 1370]]} R={64} putar={36} lidah={0.8} lihat={[0.3, 0]} galak={0.5} />
    </HutanJawa>
  </Frame>
);

if (typeof document !== 'undefined') {
  const h = delayRender('font Poppins');
  new FontFace('PoppinsCover', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')})`, { weight: '800' }).load().then((x) => { (document.fonts as unknown as Set<FontFace>).add(x); continueRender(h); });
}
const JUDUL: [string, number, number, string][] = [['ADA ULAR', 757, 106, '#ffffff'], ['MIRIP NAGA', 868, 112, '#f5c518'], ['DI HUTAN JAWA!', 972, 92, '#ffffff']];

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
