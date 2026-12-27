/** Kelinci (samping, depan), wortel, rumput kering, mangkuk, kandang, elang. Semua digambar dari kode. */
import React, { useId } from 'react';
import { P, range, rnd } from './kit';
import { S, useT } from './alat';

export const KL = { a: '#a89d93', d: '#7c7069', l: '#cdc3b8', g: '#4d433e', w: '#f7f0e4', wd: '#d9cbb8', p: '#e9a79d', pd: '#c77f76' };
const kunci = () => useId().replace(/:/g, '');
/** helai bulu pendek mengikuti arah (dx, dy) */
const Bulu: React.FC<{ k: string; n: number; x: P; y: P; dx: number; dy: number; c?: string[]; w?: P }> = ({ k, n, x, y, dx, dy, c = [KL.d, KL.l], w = [2, 4] }) => <g fill="none" strokeLinecap="round" opacity={0.62}>{range(n).map((i) => <path key={i} d={`M${rnd(`${k}x${i}`, ...x)} ${rnd(`${k}y${i}`, ...y)}q${dx * 0.5} ${dy * 0.2} ${dx} ${dy + rnd(`${k}d${i}`, -5, 5)}`} stroke={c[i % c.length]} strokeWidth={rnd(`${k}w${i}`, ...w)} />)}</g>;
/** kuping panjang, pangkal di 0,0, mengarah ke atas */
const Kuping: React.FC<{ r: number; s?: number; sy?: number; gelap?: boolean; dalam?: boolean }> = ({ r, s = 1, sy = 1, gelap, dalam = true }) => (
  <g transform={`rotate(${r}) scale(${s} ${s * sy})`}>
    <path d="M-20 10C-38-52-42-140-8-190C28-150 38-60 20 10Q0 34-20 10Z" fill={gelap ? KL.d : KL.a} /><path d="M-22 0C-38-52-42-140-8-190C28-150 38-60 22 0" fill="none" stroke={KL.g} strokeWidth={2.4} strokeOpacity={0.55} />
    <path d="M-8-190C28-150 38-60 20 10Q16-4 8-14C24-60 16-140-8-190Z" fill={KL.g} opacity={gelap || dalam ? 0.35 : 0.2} />
    {dalam && <><path d="M-8-8C-24-60-24-120-7-158C12-122 18-60 8-8Z" fill={KL.p} /><path d="M-7-158C12-122 18-60 8-8H1C10-60 6-120-7-158Z" fill={KL.pd} opacity={0.55} /></>}
  </g>
);

/** Tampak samping, duduk, menghadap kanan. telapak di y=0, panjang sekitar 400, puncak kepala -330, kuping sampai -520.
 *  lemas 0-1: kepala jatuh ke lantai. kembung 0-1: perut membesar. kuping 0 tegak .. 1 rebah ke belakang. children = isi perut (jendela bulat) */
/** pinggiran bulu mengikuti garis: titik + arah keluar */
const Pinggir: React.FC<{ k: string; tt: [number, number, number][]; L?: number; m?: number }> = ({ k, tt, L = 15, m = 1.2 }) => <g fill="none" strokeLinecap="round">{tt.map(([x, y, a], i) => { const q = a - m + rnd(`${k}q${i}`, -0.16, 0.16), l = L * rnd(`${k}${i}`, 0.7, 1.3), u = Math.cos(a) * -3, v = Math.sin(a) * -3; return <path key={i} d={`M${x + u} ${y + v}q${Math.cos(q + 0.3) * l * 0.6} ${Math.sin(q + 0.3) * l * 0.6} ${Math.cos(q) * l} ${Math.sin(q) * l}`} stroke={i % 3 ? KL.a : i % 2 ? '#8f8379' : '#b8aca0'} strokeWidth={rnd(`${k}w${i}`, 3, 5.500)} />; })}</g>;
/** titik di sepanjang kurva bezier dengan arah tegak lurus */
const Titik = (p: number[], n: number): [number, number, number][] => range(n).map((i) => { const t = (i + 0.5) / n, u = 1 - t, X = (o: number) => u * u * u * p[o] + 3 * u * u * t * p[o + 2] + 3 * u * t * t * p[o + 4] + t * t * t * p[o + 6], dx = 3 * (u * u * (p[2] - p[0]) + 2 * u * t * (p[4] - p[2]) + t * t * (p[6] - p[4])), dy = 3 * (u * u * (p[3] - p[1]) + 2 * u * t * (p[5] - p[3]) + t * t * (p[7] - p[5])); return [X(0), X(1), Math.atan2(-dx, dy)]; });
const PUNGGUNG = [...Titik([-182, -86, -206, -190, -136, -268, -30, -266], 90), ...Titik([-30, -266, 52, -264, 118, -238, 146, -196], 50)];
const elips = (cx: number, cy: number, rx: number, ry: number, a: number, b: number, n: number): [number, number, number][] => range(n).map((i) => { const q = a + ((b - a) * (i + 0.5)) / n; return [cx + Math.cos(q) * rx, cy + Math.sin(q) * ry, q]; });

export const Kelinci: React.FC<{ k?: string; x: number; y: number; s: number; flip?: boolean; r?: number; kedip?: number; mata?: P; kuping?: number; kunyah?: number; lemas?: number; kembung?: number; angguk?: number; bayang?: boolean; bungkuk?: number; napas?: number; lompat?: number; children?: React.ReactNode }> = ({ k = 'kl', x, y, s, flip, r = 0, kedip = 0.12, mata = [0.3, 0], kuping = 0, kunyah = 0, lemas: q = 0, kembung: b = 0, angguk = 0, bayang = true, bungkuk = 0, napas: np = 1, lompat = 0, children }) => {
  const id = kunci(), t = useT(), nf = S(t * 5 + x) * 0.014 * np, n = (a: number, c: number) => a + (c - a) * q;
  const badan = 'M-182-86C-206-190-136-268-30-266C52-264 118-238 146-196C172-146 166-66 132-26C60-10-90-8-150-18C-178-34-184-60-182-86Z';
  const lutut = 'M-172-40C-196-130-146-196-78-190C-14-184 20-126 4-66C-2-34-24-18-50-14H-150C-164-18-170-28-172-40Z';
  const hx = n(158 + bungkuk * 8, 214), hy = n(-256 + bungkuk * 46, -66), sk = kuping + (1 - kuping) * q;
  const ear = (z: number) => -8 - sk * 92 + z * (16 - sk * 8) + (S(t * 4.6 + z * 2 + x) * 6 + S(t * 11 + z) * 2) * (1 - q);
  const sd = Math.min(1, Math.max(bungkuk, q, b)), putar = n(bungkuk * 10, 9) + angguk, kd = Math.max(kedip, q * 0.62), kaki = (gelap: boolean) => q > 0.35 ? <g transform={`translate(${(gelap ? 40 : 4) + q * 6} 0)`}><path d="M84-44C120-46 160-34 196-28Q216-24 214-8Q210 0 196 0H92C66-4 62-38 84-44Z" fill={gelap ? KL.wd : KL.w} stroke={KL.g} strokeWidth={2} strokeOpacity={0.4} /><path d="M196-20v12M206-18v10" stroke={KL.g} strokeWidth={2.4} opacity={0.6} strokeLinecap="round" /></g> : <g transform={`translate(${gelap ? 122 : 94} ${-96})`}><path d={`M-30-30C-26 24-18 54-17 80H20C22 54 34 16 32-34Q0-62-30-30Z`} fill={gelap ? KL.d : KL.w} /><path d="M24 0C20 30 12 54 10 80H20C22 54 30 24 31-6Z" fill={gelap ? KL.g : KL.wd} opacity={0.6} /><path d="M-19 76H26Q42 80 40 97H-17Q-24 90-19 76Z" fill={gelap ? KL.wd : KL.w} stroke={KL.g} strokeWidth={2} strokeOpacity={0.45} /><path d="M20 86v9M31 87v8" stroke={KL.g} strokeWidth={2.4} opacity={0.6} strokeLinecap="round" /></g>;
  return (
    <g transform={`translate(${x} ${y - lompat}) scale(${flip ? -s : s} ${s}) rotate(${r})`}>
      {bayang && <ellipse cx={n(10, 40)} cy={lompat / s} rx={250 + b * 40 + q * 50} ry={26} fill="url(#bay)" />}
      {kaki(true)}
      <g transform={`scale(${1 + q * 0.1} ${(1 - q * 0.34) * (1 + nf)})`}>
        {/* ekor kapas */}
        <g transform="translate(-186 -96)"><circle r={36} fill={KL.w} /><path d="M-30 18Q0 44 28 20Q16-2-30 18Z" fill={KL.wd} />{range(12).map((i) => <path key={i} d="M0-28q4-8 2-15" stroke={i % 2 ? KL.wd : '#fff'} strokeWidth={4} strokeLinecap="round" fill="none" transform={`rotate(${i * 30})`} />)}</g>
        <Pinggir k={`${k}pg`} tt={b > 0.05 ? elips(-12, -128 - b * 50, 148 + b * 62, 116 + b * 56, 2.9, 5.9, 150) : PUNGGUNG} />
        <clipPath id={`${id}b`}><path d={badan} />{b > 0 && <ellipse cx={-12} cy={-128 - b * 50} rx={150 + b * 62} ry={118 + b * 56} />}</clipPath>
        <g clipPath={`url(#${id}b)`}><rect x={-330} y={-460} width={660} height={480} fill={KL.a} />
          <path d={`M-260 ${-250 - b * 90}Q-40 ${-350 - b * 130} 170 ${-230 - b * 50}L160 ${-200 - b * 40}Q-40 ${-300 - b * 110}-250 ${-200 - b * 70}Z`} fill={KL.l} opacity={0.75} />
          <path d="M-230-110Q-40-30 90-90V20H-230Z" fill={KL.d} opacity={0.6} />
          <path d="M112-206C116-150 112-90 84-10H220V-206Z" fill={KL.w} opacity={1 - q} /><path d="M100-20Q150-60 158-140L190-10Z" fill={KL.wd} opacity={0.8 * (1 - q)} />
          <Bulu k={`${k}b`} n={210} x={[-190, 110]} y={[-262 - b * 80, -30]} dx={-24} dy={9} c={[KL.d, KL.l, '#b8aca0', '#8f8379']} w={[1.600, 3.600]} /><Bulu k={`${k}e`} n={70} x={[-170, 120]} y={[-262 - b * 80, -200 - b * 40]} dx={-22} dy={5} c={['#ded5ca', KL.l]} w={[1.600, 3.200]} /><Bulu k={`${k}c`} n={q > 0.5 ? 0 : 26} x={[96, 158]} y={[-210, -60]} dx={-6} dy={22} c={[KL.wd, '#fff']} /></g>
        <path d={badan} fill="none" stroke={KL.g} strokeWidth={2.4} opacity={b > 0.05 ? 0 : 0.35} />{b > 0.05 && <ellipse cx={-12} cy={-128 - b * 50} rx={150 + b * 62} ry={118 + b * 56} fill="none" stroke={KL.g} strokeWidth={2.4} opacity={0.35} />}
        {b > 0.05 && <path d={`M${-120 - b * 40} ${-190 - b * 60}Q${-60} ${-262 - b * 90} 20 ${-252 - b * 90}`} stroke="#fff" strokeWidth={13} opacity={0.5 * b} fill="none" strokeLinecap="round" />}
        <clipPath id={`${id}l`}><path d={lutut} /></clipPath><path d={lutut} fill={KL.a} /><g clipPath={`url(#${id}l)`}><path d="M-180-60Q-80-10 20-90V0H-180Z" fill={KL.d} opacity={0.55} /><path d="M-160-120Q-120-186-60-184L-56-168Q-110-166-146-104Z" fill={KL.l} opacity={0.8} /><Bulu k={`${k}l`} n={84} x={[-160, 10]} y={[-184, -36]} dx={-18} dy={13} c={[KL.d, KL.l, '#b8aca0', '#8f8379']} w={[1.600, 3.400]} /></g><path d={lutut} fill="none" stroke={KL.g} strokeWidth={2.6} opacity={0.42} />
      </g>
      {/* telapak belakang panjang */}
      <path d="M-160-32C-150-46-96-44-50-42H-6C22-42 34-26 30 0H-146C-164 0-170-18-160-32Z" fill={KL.w} stroke={KL.g} strokeWidth={2.4} strokeOpacity={0.45} /><path d="M-158-14Q-60-4 30-10V0H-146Q-156-2-158-14Z" fill={KL.wd} /><path d="M12-24v18M22-20v16" stroke={KL.g} strokeWidth={2.6} opacity={0.55} strokeLinecap="round" />
      {kaki(false)}
      {children && <g transform={`translate(-14 ${-140 - b * 40})`}><circle r={118 + b * 26} fill="#5b2f2c" /><circle r={106 + b * 26} fill="#f3b8a4" /><clipPath id={`${id}i`}><circle r={106 + b * 26} /></clipPath><g clipPath={`url(#${id}i)`}>{children}</g><circle r={111 + b * 26} fill="none" stroke="#fff3df" strokeWidth={9} /></g>}
      {/* kepala: leher menyatu ke dada */}
      <g transform={`translate(${hx} ${hy}) rotate(${n(bungkuk * 10, 9) + angguk + S(t * 3.6 + x) * 3.4 * (1 - q)})`}>
        <g transform="translate(-16 -52)"><Kuping r={ear(1)} gelap dalam={false} /></g>
        <Pinggir k={`${k}ph`} L={11} tt={[...Titik([0, -84, 48, -84, 88, -54, 112, -24], 40), ...Titik([104, 40, 76, 58, 34, 72, -10, 68], 40).map(([a, c]): [number, number, number] => [a, c, 3.700])]} />
        <clipPath id={`${id}h`}><path d="M-74 4C-82-48-46-84 0-84C48-84 88-54 114-20C128-4 128 24 108 38C76 58 34 72-10 68C-50 64-70 40-74 4Z" /></clipPath>
        <g clipPath={`url(#${id}h)`}><rect x={-100} y={-100} width={250} height={190} fill={KL.a} /><path d="M-60-60Q0-92 70-52L62-38Q0-70-60-36Z" fill={KL.l} opacity={0.8} /><path d="M-90 10Q-30 74 60 40V100H-90Z" fill={KL.d} opacity={0.5} />
          <path d="M128-34C96-30 74-12 66 12C54 44 22 48-6 74H150V-34Z" fill={KL.w} /><path d="M10 74Q80 60 126 22V90H10Z" fill={KL.wd} opacity={0.75} /><Bulu k={`${k}h`} n={74} x={[-60, 84]} y={[-80, 56]} dx={-15} dy={6} c={[KL.d, KL.l, '#b8aca0', '#8f8379']} w={[1.500, 3]} /></g>
        <path d="M-40-70C-20-82 0-84 0-84C48-84 88-54 114-20C128-4 128 24 108 38C76 58 34 72-10 68" fill="none" stroke={KL.g} strokeWidth={2.4} opacity={0.4} />
        {/* hidung bergerak, mulut, kumis */}
        <path d={`M102 ${-24 + S(t * 15) * 1.6}Q124 ${-24 + S(t * 15) * 1.6} 123-6Q112 0 104-8Z`} fill={KL.p} stroke={KL.pd} strokeWidth={2} />
        <path d="M104 4Q130 0 166-12M106 10Q132 14 168 14M104 18Q128 28 156 38" stroke="#fffaf0" strokeWidth={2.6} fill="none" opacity={0.85} /><path d={`M114-3Q112 10 ${100 - kunyah * 4} ${16 + kunyah * 5}Q84 ${24 - sd * 15 + kunyah * 9} 70 ${17 + sd * 9 + kunyah * 4}`} stroke={KL.g} strokeWidth={4} fill="none" strokeLinecap="round" />
        <g transform="translate(30 -20)"><ellipse rx={25} ry={24} fill={KL.w} opacity={0.85} /><ellipse rx={20} ry={20} fill="#1b110d" /><ellipse cx={3} cy={4} rx={13} ry={12} fill="#4a2a1b" /><circle cx={3} cy={3} r={9} fill="#0f0806" /><circle cx={6 + mata[0] * 5} cy={-7 + mata[1] * 5} r={5.500} fill="#fff" /><clipPath id={`${id}m`}><ellipse rx={26} ry={25} /></clipPath><g transform={`rotate(${-putar - sd * 9})`}><path clipPath={`url(#${id}m)`} d={`M-30-50H30V${-4 + kd * 14}Q0 ${-42 + kd * 44 + Math.max(0, kd - 0.7) * 100} -30 ${-4 + kd * 14}Z`} fill={KL.a} /><path d={`M-23 ${-6 + kd * 15}Q0 ${-38 + kd * 44 + Math.max(0, kd - 0.7) * 100} 23 ${-6 + kd * 15}`} stroke={KL.g} strokeWidth={4.500} fill="none" strokeLinecap="round" /></g></g>
        <g transform="translate(-30 -58)"><Kuping r={ear(-1)} dalam={sk < 0.6} /></g>
      </g>
    </g>
  );
};

/** Tampak depan. pusat muka 0,0 (lebar 240), telapak y=390. sakit 0-1: mata dipicing, kuping turun */
export const KelinciDepan: React.FC<{ k?: string; x: number; y: number; s: number; miring?: number; kedip?: number; mata?: P; kunyah?: number; kuping?: number; sakit?: number; badan?: boolean; bayang?: boolean; kakiKanan?: boolean; depan?: React.ReactNode }> = ({ k = 'kd', x, y, s, miring = 0, kedip = 0.12, mata = [0, 0], kunyah = 0, kuping = 0, sakit = 0, badan = true, bayang = true, kakiKanan = true, depan }) => {
  const id = kunci(), t = useT(), kd = Math.max(kedip, sakit);
  const muka = 'M-66-100C-28-126 28-126 66-100C106-70 122-8 114 40C104 92 56 114 0 114C-56 114-104 92-114 40C-122-8-106-70-66-100Z';
  const tubuh = 'M-86 40C-150 110-186 230-172 330C-166 376-130 392 0 392C130 392 166 376 172 330C186 230 150 110 86 40Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {badan && <g>{bayang && <ellipse cy={390} rx={240} ry={26} fill="url(#bay)" />}
        <g transform={`translate(0 390) scale(${1 + S(t * 5) * 0.012} 1) translate(0 -390)`}><clipPath id={`${id}t`}><path d={tubuh} /></clipPath><Pinggir k={`${k}q`} tt={[...Titik([-86, 40, -150, 110, -186, 230, -172, 330], 80), ...Titik([172, 330, 186, 230, 150, 110, 86, 40], 80)].map(([a, c]): [number, number, number] => [a, c, a < 0 ? 2.050 : 1.100])} m={0} /><path d={tubuh} fill={KL.a} /><g clipPath={`url(#${id}t)`}><path d="M60 40C120 160 120 300 60 400H200V40Z" fill={KL.d} opacity={0.6} /><Bulu k={`${k}t`} n={190} x={[-175, 175]} y={[50, 370]} dx={2} dy={24} c={[KL.d, KL.l, '#b8aca0', '#8f8379']} w={[1.800, 3.800]} /><path d="M-78 60C-96 160-92 280-60 400H60C92 280 96 160 78 60Z" fill={KL.w} /><Bulu k={`${k}u`} n={40} x={[-66, 66]} y={[110, 340]} dx={1} dy={26} c={[KL.wd, '#fff']} /></g><path d={tubuh} fill="none" stroke={KL.g} strokeWidth={2.4} opacity={0.35} /></g>
        {[-1, 1].map((z) => <g key={z}><path d={`M${z * 84} 392C${z * 80} 344 ${z * 104} 326 ${z * 136} 328C${z * 172} 330 ${z * 186} 356 ${z * 180} 392Z`} fill={KL.w} stroke={KL.g} strokeWidth={2.4} strokeOpacity={0.45} /><path d={`M${z * 118} 392v-24M${z * 146} 392v-24`} stroke={KL.g} strokeWidth={3} opacity={0.5} strokeLinecap="round" /></g>)}
        {[-1, 1].map((z) => (z > 0 && !kakiKanan ? null : <g key={`d${z}`}><path d={`M${z * 14} 250C${z * 12} 300 ${z * 14} 344 ${z * 12} 370Q${z * 10} 394 ${z * 36} 394Q${z * 68} 394 ${z * 66} 368C${z * 64} 330 ${z * 74} 290 ${z * 72} 250`} fill={KL.w} stroke={KL.g} strokeWidth={2.4} strokeOpacity={0.4} /><path d={`M${z * 30} 392v-18M${z * 46} 392v-18`} stroke={KL.g} strokeWidth={3} opacity={0.5} strokeLinecap="round" /></g>))}
      </g>}
      <g transform={`rotate(${miring})`}>
        {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 46} -92) scale(${z} 1)`}><Kuping r={8 + kuping * 84 + S(t * 4.6 + z * 1.4) * 7} s={1.16} sy={1 - kuping * 0.12} /></g>)}
        <clipPath id={`${id}m`}><path d={muka} /></clipPath><Pinggir k={`${k}r`} L={10} m={0} tt={elips(0, 6, 112, 106, -3.500, 0.400, 130)} /><path d={muka} fill={KL.a} />
        <g clipPath={`url(#${id}m)`}><path d="M40-120C100-60 110 40 40 120H140V-120Z" fill={KL.d} opacity={0.5} /><Bulu k={`${k}m`} n={130} x={[-112, 112]} y={[-96, 90]} dx={0} dy={-17} c={[KL.d, KL.l, '#b8aca0', '#8f8379']} w={[1.600, 3.400]} /><path d="M0-122C12-70 16-26 44 0C84 26 84 116 0 120C-84 116-84 26-44 0C-16-26-12-70 0-122Z" fill={KL.w} /></g>
        <path d={muka} fill="none" stroke={KL.g} strokeWidth={2.6} opacity={0.4} />
        {/* gigi, bantalan kumis, hidung */}
        <path d={`M-13 ${70 + kunyah * 4}H13V${88 + kunyah * 5}Q6 ${93 + kunyah * 5} 0 ${88 + kunyah * 5}Q-6 ${93 + kunyah * 5}-13 ${88 + kunyah * 5}Z`} fill="#fffdf2" stroke={KL.g} strokeWidth={2.400} />
        <path d={`M0 40C${10 + kunyah * 5} 32 58 30 60 58C60 80 22 86 0 70C-22 86-60 80-60 58C-58 30-10 32 0 40Z`} fill="#fffaf0" stroke={KL.wd} strokeWidth={3} /><path d={`M0 44V66M-44 ${72 + sakit * 4}Q-20 ${82 - sakit * 14} 0 66Q20 ${82 - sakit * 14} 44 ${72 + sakit * 4}`} stroke={KL.g} strokeWidth={4.500} fill="none" strokeLinecap="round" />
        <path d={`M-19 ${24 + S(t * 15) * 1.5}Q0 ${14 + S(t * 15) * 1.5} 19 ${24 + S(t * 15) * 1.5}Q14 42 0 46Q-14 42-19 ${24 + S(t * 15) * 1.5}Z`} fill={KL.p} stroke={KL.pd} strokeWidth={2.400} />
        {[-1, 1].flatMap((z) => [0, 1, 2].map((i) => <path key={`${z}${i}`} d={`M${z * 48} ${52 + i * 8}Q${z * 100} ${42 + i * 14} ${z * 156} ${34 + i * 24}`} stroke="#fffaf0" strokeWidth={2.600} fill="none" opacity={0.85} />))}
        {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 76} -20)`}><ellipse rx={27} ry={28} fill={KL.w} opacity={0.8} /><ellipse rx={22} ry={24} fill="#1b110d" /><ellipse cy={5} rx={14} ry={14} fill="#4a2a1b" /><circle cx={mata[0] * 6} cy={3 + mata[1] * 5} r={10} fill="#0f0806" /><circle cx={5 + mata[0] * 6} cy={-8 + mata[1] * 5} r={6.500} fill="#fff" /><clipPath id={`${id}e${z}`}><ellipse rx={28} ry={29} /></clipPath><path clipPath={`url(#${id}e${z})`} d={`M-32-50H32V${-4 + kd * 16}Q0 ${-48 + kd * 52 + Math.max(0, kd - 0.7) * 107} -32 ${-4 + kd * 16}Z`} fill={KL.a} /><path d={`M-25 ${-6 + kd * 17}Q0 ${-44 + kd * 52 + Math.max(0, kd - 0.7) * 107} 25 ${-6 + kd * 17}`} stroke={KL.g} strokeWidth={5} fill="none" strokeLinecap="round" />{sakit > 0.2 && <path d={`M${z * -26}-52L${z * 20}-38`} stroke={KL.g} strokeWidth={8} strokeLinecap="round" opacity={sakit} />}</g>)}
      </g>
      {depan}
    </g>
  );
};

export const Wortel: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[-26, -9, 9, 26].map((q, i) => <path key={q} d={`M0-96C${q * 0.6}-130 ${q * 1.6}-160 ${q * 2.2} ${-184 - (i % 3) * 14}`} stroke={i % 2 ? '#5b9148' : '#7cab50'} strokeWidth={13} fill="none" strokeLinecap="round" />)}<path d="M-38-88C-20-108 20-108 38-88C46-30 22 70 0 122C-22 70-46-30-38-88Z" fill="#ec8a2f" /><path d="M12-102C30-100 38-88 38-88C46-30 22 70 0 122C18 50 28-40 12-102Z" fill="#c4641c" opacity={0.75} /><path d="M-30-60H-8M-28-18H-12M2-40H24M-2 22H14M-14 48H0" stroke="#b45814" strokeWidth={5} strokeLinecap="round" /><path d="M-26-80Q-28-30-14 20" stroke="#ffc078" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} /></g>;
/** gundukan rumput kering, alas di y */
export const Jerami: React.FC<{ k: string; x: number; y: number; w: number; h: number; n?: number }> = ({ k, x, y, w, h, n = 170 }) => <g transform={`translate(${x} ${y})`}><ellipse cy={2} rx={w * 1.08} ry={22} fill="url(#bay)" /><path d={`M${-w} 0C${-w * 0.86} ${-h * 0.62} ${-w * 0.42} ${-h} 0 ${-h}C${w * 0.42} ${-h} ${w * 0.86} ${-h * 0.62} ${w} 0Z`} fill="#b79a4c" />{range(n).map((i) => { const a = rnd(`${k}a${i}`, -0.96, 0.96), u = Math.sqrt(1 - a * a), b = -rnd(`${k}b${i}`, 0.02, 1) * h * u, g = rnd(`${k}g${i}`, -1.3, 1.3), L = rnd(`${k}l${i}`, 40, 96); return <path key={i} d={`M${a * w} ${b}q${S(g) * L * 0.5} ${-Math.abs(Math.cos(g)) * 14 - 8} ${S(g) * L} ${-Math.cos(g) * L * 0.3 + rnd(`${k}q${i}`, -8, 14)}`} stroke={['#e6d084', '#cdb25a', '#a9bb62', '#f0e0a0', '#8f7a38'][i % 5]} strokeWidth={rnd(`${k}w${i}`, 3.500, 7)} fill="none" strokeLinecap="round" />; })}</g>;
/** seikat rumput kering yang dipegang di tengahnya */
export const Ikat: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{range(22).map((i) => { const a = (i - 10.5) * 4.6; return <path key={i} d={`M${a * 0.35} 70Q${a * 0.3} 0 ${a * 1.7 + S(i * 3) * 8} ${-120 - (i % 4) * 16}`} stroke={['#e6d084', '#cdb25a', '#a9bb62', '#f0e0a0'][i % 4]} strokeWidth={6} fill="none" strokeLinecap="round" />; })}</g>;
export const Mangkuk: React.FC<{ x: number; y: number; s: number; isi?: number; c?: string }> = ({ x, y, s, isi = 0, c = '#4d8fb0' }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={0} rx={150} ry={18} fill="url(#bay)" /><ellipse cy={-74} rx={132} ry={30} fill="#23455a" /><ellipse cy={-68} rx={116} ry={21} fill="#34627c" />{isi > 0 && range(34).map((i) => { const a = rnd(`mx${i}`, -1, 1), b = rnd(`my${i}`, 0, 1); return <ellipse key={i} cx={a * 98} cy={-66 - b * 44 * isi * (1 - Math.abs(a) * 0.8)} rx={12} ry={8} transform={`rotate(${rnd(`mr${i}`, -50, 50)} ${a * 98} ${-66 - b * 30})`} fill={['#9a7a3c', '#7f6430', '#b08f4c'][i % 3]} stroke="#4d3b18" strokeWidth={2} />; })}<path d="M-132-74C-128-20-100 0-84 2H84C100 0 128-20 132-74C100-42-100-42-132-74Z" fill={c} /><path d="M132-74C128-20 100 0 84 2H20C70-14 84-34 92-54Q116-60 132-74Z" fill="#000" opacity={0.2} /><path d="M-112-46Q-104-20-84-12" stroke="#fff" strokeWidth={9} fill="none" opacity={0.55} strokeLinecap="round" /></g>;
/** kandang kayu berkaki dengan kawat ram, alas kaki di y */
export const Kandang: React.FC<{ x: number; y: number; s: number; isi?: React.ReactNode; buka?: boolean }> = ({ x, y, s, isi, buka }) => { const id = kunci(); return (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={0} rx={330} ry={26} fill="url(#bay)" />{[-250, 226].map((a) => <path key={a} d={`M${a}-130H${a + 28}V0H${a}Z`} fill="#6e4526" />)}
    <path d="M-280-460H280V-110H-280Z" fill="#8f5f36" /><path d="M-250-430H250V-140H-250Z" fill="#4a2f1b" /><path d="M-250-168H250V-140H-250Z" fill="#d6bb68" />{range(30).map((i) => <path key={i} d={`M${-244 + i * 16.5}-150l${rnd(`kj${i}`, -14, 14)}-26`} stroke={i % 2 ? '#e9d68e' : '#b99c4a'} strokeWidth={5} strokeLinecap="round" />)}
    {isi}{!buka && <><clipPath id={id}><path d="M-250-430H250V-140H-250Z" /></clipPath><g clipPath={`url(#${id})`} stroke="#cfd6d8" strokeWidth={3} opacity={0.7}>{range(24).map((i) => <path key={i} d={`M${-560 + i * 48}-440L${-240 + i * 48}-120M${-240 + i * 48}-440L${-560 + i * 48}-120`} />)}</g></>}
    <path d="M-280-460H280V-430H-280ZM-280-140H280V-110H-280ZM-280-460H-250V-110H-280ZM250-460H280V-110H250Z" fill="#a8734a" /><path d="M-280-126H280V-110H-280Z" fill="#6e4526" /><path d="M-330-456L-280-540H280L330-456Z" fill="#c9553f" /><path d="M-330-456H330V-436H-330Z" fill="#8f3427" /><path d="M-190-540L-222-456M-70-540L-82-456M70-540L82-456M190-540L222-456" stroke="#8f3427" strokeWidth={6} opacity={0.6} /></g>
); };
/** elang terbang dilihat dari bawah/samping, menghadap kanan */
export const Elang: React.FC<{ x: number; y: number; s: number; r?: number; f: number; siluet?: boolean }> = ({ x, y, s, r = 0, f, siluet }) => { const a = S(f) * 22, c = siluet ? ['#1f2a18', '#1f2a18', '#1f2a18', '#1f2a18'] : ['#6d4a2c', '#4a3120', '#94694a', '#f2ead8']; const sayap = (z: number, g: boolean) => <g transform={`translate(0 -6) scale(1 ${z}) rotate(${a})`}><path d="M-34 0C-50-90-90-170-70-262C-40-250-22-236-8-216C4-206 16-190 24-170C40-130 46-60 40 0Z" fill={g ? c[1] : c[0]} />{!siluet && range(6).map((i) => <path key={i} d={`M${-20 + i * 9}-20Q${-46 + i * 12}-120 ${-62 + i * 16} ${-236 + i * 14}`} stroke={g ? c[0] : c[1]} strokeWidth={5} fill="none" opacity={0.7} />)}</g>; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{sayap(-1, true)}<path d="M-90-10L-190-46L-176-6L-196 34L-90 18Z" fill={c[1]} /><path d="M-110 0C-90-40 20-44 82-26C98-20 98 18 82 24C20 40-90 34-110 0Z" fill={c[0]} /><path d="M66-32C96-46 130-34 134-8C130 18 96 30 66 24C76 6 76-14 66-32Z" fill={c[3]} /><path d="M128-20C152-20 164-4 158 14C148 6 140 4 126 6Z" fill={siluet ? c[0] : '#e9a92c'} />{!siluet && <><circle cx={112} cy={-12} r={7} fill="#1b110d" /><path d="M98-24L122-18" stroke="#1b110d" strokeWidth={5} strokeLinecap="round" /></>}{sayap(1, false)}</g>; };
