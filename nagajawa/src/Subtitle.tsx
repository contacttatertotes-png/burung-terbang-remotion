import React from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

if (typeof document !== 'undefined') {
  const h = delayRender('font Inter');
  new FontFace('InterSub', `url(${staticFile('fonts/inter-latin-700.woff2')})`, { weight: '700' })
    .load()
    .then((x) => { (document.fonts as unknown as Set<FontFace>).add(x); continueRender(h); });
}

/** hapus tanda baca; tanda hubung (berjam-jam) dan apostrof (don't) tetap karena bagian dari ejaan */
export const tanpaTandaBaca = (s: string) => s.replace(/[.,?!:;"“”…]/g, '');

/** Dua baris: atas Indonesia (putih), bawah Inggris (kuning pucat). Posisi & ukuran diukur dari foto acuan. */
export const Subtitle: React.FC<{ id: string; en: string; opacity?: number }> = ({ id: rawId, en: rawEn, opacity = 1 }) => {
  const [id, en] = [rawId, rawEn].map(tanpaTandaBaca);
  const t = { x: 540, textAnchor: 'middle' as const, fontFamily: 'InterSub', fontWeight: 700 };
  return (
    <>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1235, height: 290, opacity, background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(8,5,2,.62) 0%, rgba(8,5,2,.46) 45%, rgba(8,5,2,0) 100%)' }} />
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', opacity, filter: 'drop-shadow(0 2px 5px rgba(0,0,0,.65))' }}>
      <text {...t} y={1375} fontSize={57} letterSpacing={-1.6} fill="#fdfefb">{id}</text>
      <text {...t} y={1433} fontSize={38.5} letterSpacing={-0.9} fill="#e8d596">{en}</text>
    </svg>
    </>
  );
};
