import React from 'react';
import { staticFile } from 'remotion';
import { INK } from './lib';

/** Logo channel sebagai bentuk (putih di file = warna). (x,y) = tengah, w = lebar. */
export const Logo: React.FC<{ x: number; y: number; w: number; color: string }> = ({ x, y, w, color }) => {
  const id = `logo-${Math.round(x)}-${Math.round(y)}`;
  // area logo di file 1408x1408: x 335..1138, y 288..1106
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 803}) translate(-736.5 -697)`}>
      <mask id={id} maskUnits="userSpaceOnUse" x={335} y={288} width={803} height={818}>
        <image href={staticFile('brand/logo-sato.jpg')} width={1408} height={1408} />
      </mask>
      <rect x={335} y={288} width={803} height={818} fill={color} mask={`url(#${id})`} />
    </g>
  );
};

const S = { stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const };

/** papan kayu gantung di warung */
export const PapanGantung: React.FC<{ f: number }> = ({ f }) => (
  <g transform={`rotate(${Math.sin(f * 0.07) * 2.2} 190 40)`} {...S}>
    <path d="M90 30V130M290 30V130" stroke={INK} strokeWidth={16} /><path d="M90 30V130M290 30V130" stroke="#b9a27a" strokeWidth={7} />
    <rect x={36} y={124} width={308} height={318} rx={22} fill="#5a3418" />
    <rect x={54} y={142} width={272} height={282} rx={14} fill="#7a4a26" strokeWidth={5} />
    <path d="M60 220H320M60 330H320" stroke="#5a3418" strokeWidth={5} />
    <Logo x={190} y={283} w={232} color="#fbeecb" />
  </g>
);

/** kalender dinding di puskesmas */
export const Kalender: React.FC = () => (
  <g {...S}>
    <path d="M215 60L120 130M215 60L310 130" fill="none" strokeWidth={6} /><circle cx={215} cy={58} r={10} fill="#8d969b" strokeWidth={5} />
    <rect x={64} y={122} width={302} height={470} rx={8} fill="#fffdf4" />
    <rect x={64} y={122} width={302} height={270} fill="#17191b" />
    <Logo x={215} y={258} w={222} color="#ffffff" />
    {[...Array(28)].map((_, i) => (<rect key={i} x={88 + (i % 7) * 37} y={414 + Math.floor(i / 7) * 42} width={26} height={26} rx={5} fill={i % 7 === 0 ? '#d8321f' : '#8fa0a6'} stroke="none" />))}
  </g>
);

/** pigura di ruang tamu */
export const Pigura: React.FC = () => (
  <g {...S}>
    <path d="M860 90L750 170M860 90L970 170" fill="none" strokeWidth={6} />
    <rect x={690} y={166} width={340} height={350} rx={8} fill="#7a4a26" /><rect x={714} y={190} width={292} height={302} fill="#17191b" strokeWidth={6} />
    <Logo x={860} y={341} w={236} color="#ffffff" />
  </g>
);
