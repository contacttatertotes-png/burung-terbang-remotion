import React from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile } from 'remotion';
import { Logo } from './kit';
import { Frame } from './Scenes';
import { TanganDekat, Tokek } from './tokek';
import { Ruang } from './rumah';

/** gambar cover: satu subjek besar di y 1000-1500, area logo dan judul bersih */
const SampulLatar: React.FC = () => (
  <Frame>
    <Ruang k="cv" h={1660} m="siang" warna={["#f0a860", "#e6964a"]} jendela={false} jam={false}>
      <Tokek k="cv" x={470} y={1300} s={1.75} r={0} jatuh={58} lentur={0.5} kaki="panik" mata="takut" lihat={[-0.7, 0]} mulut={0.45} bagian="belakang" />
      <TanganDekat x={610} y={1302} s={7.6} r={90} />
      <Tokek k="cv" x={470} y={1300} s={1.75} r={0} jatuh={58} lentur={0.5} kaki="panik" mata="takut" lihat={[-0.7, 0]} mulut={0.45} bagian="depan" />
    </Ruang>
  </Frame>
);

if (typeof document !== 'undefined') {
  const h = delayRender('font Poppins');
  new FontFace('PoppinsCover', `url(${staticFile('fonts/poppins-latin-800-normal.woff2')})`, { weight: '800' }).load().then((x) => { (document.fonts as unknown as Set<FontFace>).add(x); continueRender(h); });
}
const JUDUL: [string, number, number, string][] = [['DIGIGIT TOKEK?', 757, 104, '#ffffff'], ['JANGAN DITARIK!', 868, 97, '#f5c518'], ['MALAH MAKIN KENCANG', 966, 72, '#ffffff']];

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
