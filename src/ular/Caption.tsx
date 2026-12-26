import React from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';
import { iv } from './lib';

if (typeof document !== 'undefined') {
  const h = delayRender('font Baloo 2');
  new FontFace('Baloo2', `url(${staticFile('fonts/baloo-2-latin-800.woff2')})`, { weight: '800' })
    .load()
    .then((x) => { (document.fonts as unknown as Set<FontFace>).add(x); continueRender(h); });
}

/** *kata* = merah dan lebih besar. Fade masuk 4 frame, hilang langsung. */
export const Caption: React.FC<{ f: number; list: { from: number; to: number; text: string }[] }> = ({ f, list }) => {
  const c = list.find((l) => f >= l.from && f < l.to);
  if (!c) return null;
  const size = Math.min(76, 1500 / c.text.length);
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', opacity: iv(f, [c.from - 1, c.from + 3], [0, 1]) }}>
      <text x={540} y={1332} textAnchor="middle" fontFamily="Baloo2" fontWeight={800} fontSize={size} stroke="#120c0a" strokeWidth={size * 0.2} strokeLinejoin="round" style={{ paintOrder: 'stroke' }} xmlSpace="preserve">
        {c.text.split('*').map((s, i) => (
          <tspan key={i} fill={i % 2 ? '#f5432f' : '#fff'} fontSize={i % 2 ? size * 1.17 : size}>{s}</tspan>
        ))}
      </text>
    </svg>
  );
};
