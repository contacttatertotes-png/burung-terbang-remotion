import React from 'react';
import { INK } from '../ular/lib';

const S = { stroke: INK, strokeWidth: 11, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** Pocong. Kaki di y=0, tinggi sekitar 720. polos = siluet sederhana untuk pantulan di mata */
export const Hantu: React.FC<{ f: number; kaget?: number; polos?: boolean }> = ({ f, kaget = 0, polos }) => {
  const badan = 'M-52 -650C-120 -610 -150 -540 -142 -460C-190 -400 -196 -300 -170 -200C-156 -130 -120 -60 -84 -6Q0 20 84 -6C120 -60 156 -130 170 -200C196 -300 190 -400 142 -460C150 -540 120 -610 52 -650C30 -664 26 -676 34 -690C70 -720 84 -752 66 -776C40 -752 20 -756 0 -782C-20 -756 -40 -752 -66 -776C-84 -752 -70 -720 -34 -690C-26 -676 -30 -664 -52 -650Z';
  return (
    <g transform={`rotate(${Math.sin(f * 0.22) * 3}) translate(0 ${-Math.abs(Math.sin(f * 0.22)) * 16}) scale(.8 1)`} {...S}>
      <path d={badan} fill={INK} strokeWidth={26} /><path d={badan} fill="#eceadd" stroke="none" />
      {!polos && <><path d="M60 -640C110 -540 90 -460 110 -400C130 -260 90 -110 40 4Q66 4 84 -6C120 -60 156 -130 170 -200C196 -300 190 -400 142 -460C150 -540 120 -610 52 -650Z" fill="#b9b8b0" stroke="none" />
        <path d="M-40 -684Q0 -668 40 -684M-140 -452Q0 -400 140 -452M-172 -210Q0 -160 172 -210" stroke="#8a7a5c" strokeWidth={20} fill="none" /><path d="M-120 -380Q-60 -330 -80 -250M100 -380Q70 -320 84 -260M-90 -150Q-40 -110 -44 -40" stroke="#a5a398" strokeWidth={7} fill="none" /></>}
      <path d="M0 -636C-66 -636 -98 -590 -94 -540C-90 -486 -50 -462 0 -462C50 -462 90 -486 94 -540C98 -590 66 -636 0 -636Z" fill="#4b5a52" strokeWidth={8} />
      {[-1, 1].map((s) => <g key={s}><ellipse cx={s * 40} cy={-560} rx={27} ry={26 + kaget * 7} fill="#0f0a08" strokeWidth={5} /><circle cx={s * 40} cy={-558} r={polos ? 12 : 9} fill="#fff" stroke="none" /></g>)}
      {!polos && <path d={`M-22 ${-506}Q0 ${-520} 22 ${-506}Q${18} ${-496 + kaget * 24} 0 ${-494 + kaget * 24}Q-18 ${-496 + kaget * 24} -22 -506Z`} fill="#0f0a08" strokeWidth={5} />}
    </g>
  );
};
export const Buku: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y}) rotate(-6)`} {...S}><rect x={-170} y={40} width={340} height={64} rx={10} fill="#4f7f9a" /><rect x={-150} y={-22} width={300} height={62} rx={10} fill="#d8a23f" /><rect x={-120} y={-80} width={260} height={58} rx={10} fill="#b4532f" /><path d="M-130 72H130M-110 10H110M-84 -50H104" stroke="#f3ead2" strokeWidth={8} /></g>;
export const Bola: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} {...S}><path d="M90 60Q190 110 260 60T420 90" fill="none" strokeWidth={20} /><path d="M90 60Q190 110 260 60T420 90" fill="none" stroke="#c9557a" strokeWidth={9} /><circle r={112} fill="#c9557a" /><path d="M-96 -40Q0 -90 90 -50M-108 10Q0 -40 108 0M-90 60Q0 10 98 50M-50 -96Q-90 0 -40 100M20 -108Q-20 0 40 104" fill="none" stroke="#8c3350" strokeWidth={8} /></g>;
export const Toples: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => <g transform={`translate(${x} ${y})`} {...S}><path d="M-100 -130H100Q124 -100 124 -60V150H-124V-60Q-124 -100 -100 -130Z" fill="#cfe3e0" /><path d="M-108 -40H108V136H-108Z" fill={c} stroke="none" /><rect x={-112} y={-184} width={224} height={58} rx={14} fill="#d8462f" /><path d="M-84 -90V60" stroke="#fff" strokeWidth={14} opacity={0.7} /></g>;
