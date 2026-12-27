import React from 'react';
import { INK, Pt } from '../ular/lib';
import { Anggota, jalur, lengkung, range, tabung, tangan, Tubuh, Warna } from './tubuh';

export const BULU: Warna = { c: '#7d5a3e', d: '#5a3e2a', l: '#a17a55' };
const KULITM: Warna = { c: '#dba888', d: '#b98364', l: '#efc4a6' };

/** Kepala monyet depan, tengah (0,0). Telinga menyatu dengan kepala. */
export const KepalaMonyet: React.FC<{ mulut?: number; lid?: number; px?: number; py?: number; alis?: number }> = ({ mulut: m = 0, lid = 0, px = 0, py = 0, alis = 0 }) => {
  const id = React.useId().replace(/:/g, '');
  const siluet = 'M-150 -60C-160 -170 -80 -222 -20 -214L-8 -240L10 -214C90 -220 160 -166 150 -60C176 -84 226 -70 226 -14C226 40 180 58 148 36C140 110 100 176 0 180C-100 176 -140 110 -148 36C-180 58 -226 40 -226 -14C-226 -70 -176 -84 -150 -60Z';
  const muka = 'M0 -96C-30 -138 -112 -120 -112 -42C-112 -10 -98 8 -96 34C-104 96 -70 160 0 162C70 160 104 96 96 34C98 8 112 -10 112 -42C112 -120 30 -138 0 -96Z', bh = m * 74;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <clipPath id={id}><path d={siluet} /></clipPath>
      <path d={siluet} fill={INK} stroke={INK} strokeWidth={22} /><path d={siluet} fill={BULU.c} />
      <g clipPath={`url(#${id})`}><path d="M90 -240H260V200H20C130 110 140 -80 90 -240Z" fill={BULU.d} opacity={0.6} /><path d="M-90 -180q30 -18 60 -12M-120 -130q14 -24 36 -34" stroke={BULU.l} strokeWidth={9} fill="none" /></g>
      {[-1, 1].map((s) => <path key={s} transform={`scale(${s} 1)`} d="M164 -30C182 -50 206 -40 204 -12C202 16 182 26 164 12C176 0 176 -16 164 -30Z" fill={KULITM.d} stroke={INK} strokeWidth={6} />)}
      <path d={muka} fill={KULITM.c} stroke={INK} strokeWidth={8} /><path d="M40 -112C92 -110 114 -70 112 -42C112 -10 98 8 96 34C104 96 70 160 10 162C70 110 90 -10 40 -112Z" fill={KULITM.d} opacity={0.5} />
      <ellipse cx={0} cy={92} rx={84} ry={60} fill={KULITM.l} />
      {[-1, 1].map((s) => <g key={s}><clipPath id={`${id}${s}`}><ellipse cx={s * 50} cy={-36} rx={36} ry={38} /></clipPath><g clipPath={`url(#${id}${s})`}><rect x={s * 50 - 50} y={-90} width={100} height={110} fill="#fffaf0" /><circle cx={s * 50 + px * 14} cy={-34 + py * 14} r={20} fill="#5b3417" /><circle cx={s * 50 + px * 14} cy={-34 + py * 14} r={11} fill="#140a06" /><circle cx={s * 50 + px * 14 - 6} cy={-41 + py * 14} r={5} fill="#fff" /><path d={`M${s * 50 - 50} -90h100v${20 + 76 * lid}h-100Z`} fill={KULITM.d} /><path d={`M${s * 50 - 50} ${-70 + 76 * lid}h100`} stroke={INK} strokeWidth={8} /></g><ellipse cx={s * 50} cy={-36} rx={36} ry={38} fill="none" stroke={INK} strokeWidth={8} />
        <path d={`M${s * 18} ${-88 - alis * 12}Q${s * 56} ${-112 - alis * 26} ${s * 92} ${-82 - alis * 6}`} stroke={BULU.d} strokeWidth={15} fill="none" /></g>)}
      <path d="M-20 38Q-12 22 -4 36M20 38Q12 22 4 36" stroke={INK} strokeWidth={8} fill="none" />
      {m > 0.05 ? <><path d={`M-58 84Q0 66 58 84C70 ${100 + bh} 36 ${112 + bh} 0 ${112 + bh}C-36 ${112 + bh} -70 ${100 + bh} -58 84Z`} fill="#5a141b" stroke={INK} strokeWidth={9} /><path d={`M-46 86Q0 72 46 86V${96 + m * 8}Q0 ${88 + m * 8} -46 ${96 + m * 8}Z`} fill="#fffdf2" /><ellipse cx={0} cy={100 + bh * 0.8} rx={32} ry={5 + m * 13} fill="#e0757c" /></> : <path d="M-60 96Q0 122 60 96M-68 88q6 4 6 12M68 88q-6 4 -6 12" stroke={INK} strokeWidth={9} fill="none" />}
    </g>
  );
};
/** Monyet duduk depan. Pantat di y=0, tengah kepala y=-470. tangan = [siku, pergelangan] tiap sisi */
export const Monyet: React.FC<React.ComponentProps<typeof KepalaMonyet> & { tgn: [[Pt, Pt], [Pt, Pt]]; miring?: number; f?: number; genggam?: boolean }> = ({ tgn, miring = 0, f = 0, genggam, ...m }) => {
  const e = Math.sin(f * 0.1) * 26, et = lengkung([[90, -30], [230, -6], [320, -90], [290 + e, -220], [350 + e, -300]]);
  const lg = (i: 0 | 1): Anggota => { const z = i ? 1 : -1, [s, t] = tgn[i], a = (Math.atan2(t[1] - s[1], t[0] - s[0]) * 180) / Math.PI + 90; return { t: jalur([z * 92, -300], s, t, 70), r: (u) => 38 - u * 13, w: BULU, sisi: z as 1 | -1, mulai: 0.2, ujung: tangan(genggam ? 'genggam' : 'buka', t, a, 1.45, i === 1, KULITM) }; };
  const kk = (z: 1 | -1): Anggota => { const x = z * 170, p = `M${x - 46} -16C${x - 62} 8 ${x - 56} 28 ${x - 30} 28H${x + 30}C${x + 56} 28 ${x + 62} 8 ${x + 46} -16Q${x} -40 ${x - 46} -16Z`; return { t: jalur([z * 60, -70], [z * 196, -150], [x, -16], 70), r: (u) => 52 - u * 20, w: BULU, sisi: -z as 1 | -1, mulai: 0.24, ujung: { ink: <path d={p} fill={INK} stroke={INK} strokeWidth={18} />, isi: <><path d={p} fill={KULITM.c} /><path d={`M${x - 20} 27v-18M${x} 27v-20M${x + 20} 27v-18`} stroke={INK} strokeWidth={4} /></> } }; };
  return (
    <g>
      <Tubuh inti={[{ d: tabung(et, (u) => 22 - u * 6), c: BULU.c }, { d: 'M-70 -400C-120 -350 -136 -300 -134 -230C-150 -150 -160 -60 -120 -6Q0 28 120 -6C160 -60 150 -150 134 -230C136 -300 120 -350 70 -400Z', c: BULU.c }]} depan={[kk(-1), kk(1), lg(0), lg(1)]}>
        <path d="M-52 -330C-90 -240 -96 -100 -60 -24Q0 0 60 -24C96 -100 90 -240 52 -330Z" fill={BULU.l} /><path d="M80 -380C130 -280 120 -100 90 6L120 -6C160 -60 150 -150 134 -230C136 -300 120 -350 80 -380Z" fill={BULU.d} opacity={0.6} />
      </Tubuh>
      <g transform={`translate(0 ${-470 + Math.sin(f * 0.12) * 3}) rotate(${miring}) scale(.9)`}><KepalaMonyet {...m} /></g>
    </g>
  );
};

/** Burung beo (tiong emas) menghadap kanan, bertengger. Kaki di (0,0). paruh 0..1 */
export const Beo: React.FC<{ f?: number; paruh?: number; miring?: number; lid?: number; kepalaSaja?: boolean; tembus?: React.ReactNode }> = ({ f = 0, paruh = 0, miring = 0, lid = 0, tembus }) => {
  const nap = Math.sin(f * 0.14) * 3, C = { c: '#23263a', d: '#12131f', l: '#4a5a8c' };
  const badan = lengkung([[-150, -70], [-90, -150], [-20, -240], [40, -340], [70, -430]]);
  return (
    <g strokeLinejoin="round" strokeLinecap="round" transform={`translate(0 ${nap * 0.4})`}>
      {[-34, 26].map((x) => <g key={x}><path d={`M${x} -80V-6M${x} -8l34 8M${x} -8l-30 8M${x} -8l6 14`} stroke={INK} strokeWidth={28} fill="none" /><path d={`M${x} -80V-6M${x} -8l34 8M${x} -8l-30 8M${x} -8l6 14`} stroke="#f0b52c" strokeWidth={13} fill="none" /></g>)}
      <Tubuh inti={[{ d: 'M-110 -170L-300 30L-236 74L-60 -60Z', c: C.c }, { d: tabung(badan, (u) => 74 + Math.sin(u * Math.PI) * 46 - u * 10), c: C.c }]}>
        <path d="M-130 -130L-262 46M-96 -110L-216 58" stroke={C.l} strokeWidth={7} />
        <path d="M92 -330C112 -250 80 -150 20 -90C56 -160 78 -250 74 -330Z" fill={C.l} opacity={0.6} />
        <path d="M-60 -300C20 -280 40 -180 -20 -120C-90 -60 -190 -30 -230 6C-210 -90 -150 -250 -60 -300Z" fill={C.d} stroke={INK} strokeWidth={9} /><path d="M-160 -96C-130 -90 -100 -104 -84 -126L-110 -164C-136 -146 -152 -122 -160 -96Z" fill="#f4f1e4" stroke={INK} strokeWidth={6} />
        <path d="M-70 -270C-10 -250 6 -190 -30 -150" stroke={C.l} strokeWidth={10} fill="none" />
      </Tubuh>
      <g transform={`translate(74 -440) rotate(${miring})`}>
        {/* paruh bawah lalu atas, pangkalnya masuk ke kepala */}
        <path d="M60 14L176 30Q150 62 60 52Z" transform={`rotate(${paruh * 26} 60 20)`} fill="#e07a1f" stroke={INK} strokeWidth={10} />
        {paruh > 0.1 && <path d={`M50 -6L${128 + paruh * 10} ${16 - paruh * 14}L96 24L${126} ${36 + paruh * 34}L50 46Z`} fill="#5a141b" />}
        <path d="M56 -36C120 -44 180 -14 204 32C160 18 110 22 56 24Z" transform={`rotate(${-paruh * 12} 60 0)`} fill="#f59a2c" stroke={INK} strokeWidth={10} /><path d="M76 -22C120 -26 150 -12 170 4" transform={`rotate(${-paruh * 12} 60 0)`} stroke="#ffd07a" strokeWidth={8} fill="none" />
        <path d="M-92 60C-116 -20 -80 -104 0 -106C76 -104 104 -40 86 24C76 60 40 90 -4 92Z" fill={C.c} /><path d="M-94 40C-112 -30 -76 -104 0 -106C62 -104 94 -62 92 -18M88 22C76 60 60 74 44 84" fill="none" stroke={INK} strokeWidth={10} /><path d="M-60 -50C-40 -82 -10 -88 20 -84" stroke={C.l} strokeWidth={11} fill="none" />
        <path d="M44 14C10 6 -40 14 -76 -10C-96 10 -90 44 -64 40C-60 64 -30 62 -24 44C0 46 34 44 44 14Z" fill="#f6c935" stroke={INK} strokeWidth={8} />
        <circle cx={30} cy={-34} r={25} fill="#7a3d16" stroke={INK} strokeWidth={8} /><circle cx={33} cy={-34} r={12} fill="#0f0a08" /><circle cx={27} cy={-42} r={6} fill="#fff" />{lid > 0 && <><ellipse cx={30} cy={-34 - 21 * (1 - lid)} rx={21} ry={21 * lid} fill={C.l} />{lid > 0.6 && <path d="M8 -32Q30 -20 52 -32" stroke={INK} strokeWidth={7} fill="none" />}</>}
        {tembus}
      </g>
    </g>
  );
};
export { range };
