/** Angsa kampung putih (samping, depan, dari atas, muka dekat), sarung kotak-kotak, dan sandal jepit. */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { range, rnd } from './kit';
import { Badan, P2 } from './orang';

const PU = '#f8f6ee', PT = '#d5dad8', PG = '#a9b2b2', TP = '#6c7676', JG = '#ee9a2c', JD = '#c46f16', JT = '#7a3f0b';
const mix = (a: P2, b: P2, u: number): P2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const kubik = (a: P2, b: P2, c: P2, d: P2, n = 26): P2[] => range(n + 1).map((i) => { const u = i / n, v = 1 - u; return [0, 1].map((k) => v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * d[k]) as P2; });
const bulu = (L: number, w: number) => `M0 0C${L * 0.25} ${-w} ${L * 0.8} ${-w} ${L} ${w * 0.1}C${L * 0.82} ${w} ${L * 0.3} ${w} 0 0Z`;

/** Sayap terbuka: tiga lapis bulu dari pangkal 0,0. b 0..1 = seberapa kebuka. Arah dasar ke kanan. */
export const Sayap: React.FC<{ b: number; L?: number; gelap?: boolean; dari?: number; sampai?: number }> = ({ b, L = 300, gelap, dari = -82, sampai = 34 }) => {
  const [a1, a2] = [dari * b, sampai];
  const lapis = (n: number, p: number, w: number, c: string[], o: number) => range(n).map((i) => { const u = i / (n - 1), a = a2 + (a1 - a2) * u; return <path key={i} d={bulu(L * p * (0.62 + 0.42 * Math.sin(0.5 + u * 1.9)), w)} transform={`rotate(${a})`} fill={c[i % c.length]} stroke={TP} strokeWidth={1.6} strokeOpacity={o} />; });
  const c = gelap ? ['#c3cbcb', '#b4bebe'] : [PU, '#eceee8'];
  return <g>{lapis(12, 1, 25, c, 0.55)}{lapis(10, 0.66, 24, gelap ? ['#ced5d4'] : ['#fdfcf6', '#f1f1ea'], 0.4)}{lapis(8, 0.38, 21, gelap ? ['#d8dddb'] : ['#ffffff'], 0.3)}</g>;
};

/** Kepala samping menghadap kanan, pangkal leher di 0,0 */
export const KepalaAngsa: React.FC<{ mangap?: number; r?: number; kedip?: boolean }> = ({ mangap = 0, r = 0, kedip }) => (
  <g transform={`rotate(${r})`}>
    <g transform={`translate(26 8) rotate(${mangap * 24})`}><path d="M-6-4L58 0Q68 6 58 11Q24 20-8 12Z" fill={JD} stroke={JT} strokeWidth={1.8} /><path d="M0-2L52 2L48 6L0 6Z" fill="#8e2a22" /></g>
    {mangap > 0.1 && <path d="M24-4L70-8L76 14L30 20Z" fill="#5f1712" opacity={0.9} />}
    {mangap > 0.1 && <path d={`M28 10Q52 ${8 + mangap * 6} 72 ${2 + mangap * 14}`} stroke="#e0736a" strokeWidth={8} strokeLinecap="round" fill="none" />}
    <g transform={`rotate(${-mangap * 9} 10 0)`}>
      <path d="M-28 12C-34-22-10-40 14-34C34-29 40-10 34 10C22 24-16 28-28 12Z" fill={PU} /><path d="M-28 12C-16 28 22 24 34 10Q6 10-28 4Z" fill={PT} /><path d="M-29 4C-32-24-10-40 14-34C24-32 32-24 35-14" fill="none" stroke={TP} strokeWidth={1.8} opacity={0.6} />
      <path d="M26-20C36-30 46-22 44-12L88-3Q97 4 88 9L30 13Q22-2 26-20Z" fill={JG} stroke={JT} strokeWidth={1.8} /><circle cx={35} cy={-22} r={12} fill={JG} stroke={JT} strokeWidth={1.8} /><circle cx={32} cy={-26} r={4.500} fill="#ffc773" /><path d="M30 6Q60 10 90 4" stroke={JD} strokeWidth={4} fill="none" /><ellipse cx={58} cy={-3} rx={4.500} ry={2} fill={JT} />
      {mangap > 0.1 && range(8).map((i) => <path key={i} d={`M${36 + i * 6} 9l3 6l3-6Z`} fill="#fff4dc" />)}
      {kedip ? <path d="M0-9Q9-4 18-9" stroke="#1b1512" strokeWidth={4} fill="none" strokeLinecap="round" /> : <><circle cx={9} cy={-10} r={8.500} fill="#2f7fb5" stroke="#1b1512" strokeWidth={2.200} /><circle cx={11} cy={-10} r={4.500} fill="#120c0a" /><circle cx={12} cy={-12} r={1.800} fill="#fff" /></>}
      <path d="M-4-25L23-15" stroke="#3b3f40" strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);

const Kaki: React.FC<{ a: P2; fase?: number; gelap?: boolean }> = ({ a, fase, gelap }) => {
  const s = fase === undefined ? 0 : Math.sin(fase), n = fase === undefined ? 0 : Math.max(0, Math.cos(fase)), m: P2 = [a[0] + s * 46, -8 - n * 30], lt: P2 = [(a[0] + m[0]) / 2 - 12, (a[1] + m[1]) / 2 - 4], c = gelap ? JD : JG;
  return <g><path d={`M${a[0]} ${a[1]}L${lt[0]} ${lt[1]}L${m[0]} ${m[1]}`} stroke={JT} strokeWidth={17} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${a[0]} ${a[1]}L${lt[0]} ${lt[1]}L${m[0]} ${m[1]}`} stroke={c} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path transform={`translate(${m[0]} ${m[1]}) rotate(${n * 34})`} d="M-14 8Q-8-8 4-7L48 2L42 8L50 12Z" fill={c} stroke={JT} strokeWidth={2} strokeLinejoin="round" /></g>;
};

/** Angsa samping menghadap kanan, telapak di y=0. sosor 0 = leher tegak, 1 = leher lurus nyerang ke depan. sayap 0..1. */
export const Angsa: React.FC<{ x: number; y: number; s: number; flip?: boolean; r?: number; sosor?: number; turun?: number; sayap?: number; mangap?: number; fase?: number; duduk?: boolean; kedip?: boolean; bayang?: boolean }> = ({ x, y, s, flip, r = 0, sosor = 0, turun = 0, sayap = 0, mangap = 0, fase, duduk, kedip, bayang = true }) => {
  const f = useCurrentFrame(), id = useId().replace(/:/g, ''), hop = fase === undefined ? Math.sin(f / 9) * 2 : -Math.abs(Math.sin(fase)) * 9, dy = duduk ? 82 : hop;
  const kp = mix([150, -432], [352, -238 + turun * 130], sosor), L = kubik([84, -178], mix([190, -224], [170, -268], sosor), mix([64, -372], [262, -262 + turun * 80], sosor), kp);
  const badan = 'M-218-232C-184-214-158-238-96-252C-14-272 78-262 116-212C142-174 120-112 62-94C0-77-88-82-130-112C-166-138-192-180-218-232Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      {bayang && <ellipse cx={0} cy={4} rx={190} ry={22} fill="url(#bay)" />}
      {!duduk && <><Kaki a={[-20, -100]} fase={fase === undefined ? undefined : fase + Math.PI} gelap /></>}
      <g transform={`translate(0 ${dy})`}>
        {sayap > 0.05 && <g transform="translate(18 -222) scale(-1 1) rotate(6)"><Sayap b={sayap} gelap dari={92} sampai={8} L={290} /></g>}
        <clipPath id={id}><path d={badan} /></clipPath>
        <path d={badan} fill={PU} /><g clipPath={`url(#${id})`}><path d="M-230-150C-120-130 20-140 150-190V-60H-230Z" fill={PT} /><path d="M-230-112C-120-96 20-100 150-140V-60H-230Z" fill={PG} opacity={0.7} /></g><path d={badan} fill="none" stroke={TP} strokeWidth={2} opacity={0.6} />
        <path d="M-214-228L-150-196L-196-192Z" fill={PT} />
        <Badan t={L} r={(u) => 41 - 17 * Math.min(1, u * 1.5)} c={PU} d={PT} o={TP} sisi={1} />
        <path d="M40-240C86-232 118-206 118-172C112-130 74-104 40-100C10-140 10-200 40-240Z" fill={PU} />
        <g transform={`translate(${kp[0]} ${kp[1]})`}><KepalaAngsa mangap={mangap} r={sosor * 6 + turun * sosor * 26} kedip={kedip} /></g>
        {sayap > 0.05
          ? <g transform="translate(30 -214) scale(-1 1) rotate(-4)"><Sayap b={sayap} dari={84} sampai={-8} L={320} /></g>
          : <g><path d="M46-226C10-250-70-240-120-214C-150-198-184-190-206-196C-170-160-110-126-40-132C20-138 60-176 46-226Z" fill="#fdfcf6" stroke={TP} strokeWidth={2} strokeOpacity={0.6} />{range(4).map((i) => <path key={i} d={`M${20 - i * 12} ${-164 + i * 7}Q${-60 - i * 10} ${-150 + i * 8} ${-150 - i * 12} ${-184 + i * 5}`} stroke={PG} strokeWidth={3} fill="none" />)}{range(3).map((i) => <path key={i} d={`M${24 - i * 26} ${-216 + i * 10}q-14 18-34 18`} stroke={PG} strokeWidth={2.500} fill="none" />)}</g>}
      </g>
      {!duduk && <Kaki a={[26, -100]} fase={fase} />}
    </g>
  );
};

/** Muka angsa dari depan, tengah di 0,0. Lebar sekitar 120. */
export const MukaAngsa: React.FC<{ mangap?: number; lirik?: number }> = ({ mangap = 1, lirik = 0 }) => (
  <g>
    <path d="M-52 6C-60-46-34-74 0-74S60-46 52 6C46 38 26 50 0 50S-46 38-52 6Z" fill={PU} stroke={TP} strokeWidth={2} strokeOpacity={0.6} /><path d="M18-71C48-62 58-34 52 6C46 38 26 50 6 50C30 10 34-34 18-71Z" fill={PT} />
    {mangap > 0.05 && <><path d={`M-34 14Q0-6 34 14L${28} ${30 + mangap * 58}Q0 ${54 + mangap * 66}-28 ${30 + mangap * 58}Z`} fill={JD} stroke={JT} strokeWidth={2.400} /><path d={`M-27 14Q0 0 27 14L22 ${26 + mangap * 54}Q0 ${44 + mangap * 58}-22 ${26 + mangap * 54}Z`} fill="#5f1712" /><path d={`M-10 ${22 + mangap * 14}Q0 ${14 + mangap * 14} 10 ${22 + mangap * 14}L12 ${24 + mangap * 50}Q0 ${38 + mangap * 50}-12 ${24 + mangap * 50}Z`} fill="#e0736a" />{[-1, 1].map((z) => range(5).map((i) => <path key={`${z}${i}`} d={`M${z * (25 - i * 0.8)} ${24 + i * 10 * mangap}l${-z * 8} 3l${z * 7} 4Z`} fill="#fff4dc" />))}</>}
    <path d="M-36 20C-42-10-24-30 0-30S42-10 36 20Q20 32 0 32T-36 20Z" fill={JG} stroke={JT} strokeWidth={2.400} /><path d="M8-29C28-26 40-8 36 20Q24 28 10 31Q22 2 8-29Z" fill={JD} opacity={0.75} />
    <ellipse cy={-30} rx={23} ry={20} fill={JG} stroke={JT} strokeWidth={2.400} /><ellipse cx={-7} cy={-37} rx={8} ry={6} fill="#ffc773" /><ellipse cx={-11} cy={4} rx={3} ry={5} fill={JT} /><ellipse cx={11} cy={4} rx={3} ry={5} fill={JT} />
    {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 39} -26)`}><ellipse rx={11} ry={12} fill="#2f7fb5" stroke="#1b1512" strokeWidth={2.600} /><circle cx={lirik * 4 - z * 2} cy={1} r={5.500} fill="#120c0a" /><circle cx={lirik * 4 - z * 2 + 2} cy={-2} r={2} fill="#fff" /><path d={`M${z * 14}-19L${-z * 12}-8`} stroke="#3b3f40" strokeWidth={7} strokeLinecap="round" /></g>)}
  </g>
);

/** Angsa dari depan, telapak y=0. sayap 0..1. kp = posisi muka (tegak: 0,-400; nyosor ke kamera: 0,-150). */
export const AngsaDepan: React.FC<{ x: number; y: number; s: number; sayap?: number; kp?: P2; sk?: number; mangap?: number; fase?: number; lirik?: number; bayang?: boolean; tanpaKaki?: boolean }> = ({ tanpaKaki, x, y, s, sayap = 0, kp = [0, -400], sk = 1, mangap = 1, fase, lirik, bayang = true }) => {
  const f = useCurrentFrame(), g = Math.sin(f / 3) * 4 * sayap, L = kubik([0, -190], [kp[0] * 0.2 + 34, -290], [kp[0] * 0.7 - 26, kp[1] + 60], [kp[0], kp[1] + 14]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {bayang && <ellipse cy={4} rx={150 + sayap * 80} ry={24} fill="url(#bay)" />}
      {!tanpaKaki && [-1, 1].map((z) => { const u = fase === undefined ? 0 : Math.max(0, Math.sin(fase + (z > 0 ? Math.PI : 0))) * 34; return <g key={z} transform={`translate(${z * 40} ${-u})`}><path d="M0-110V-10" stroke={JT} strokeWidth={19} /><path d="M0-110V-10" stroke={z > 0 ? JD : JG} strokeWidth={15} /><path d="M0-16C-12-10-26 2-34 12L-14 8L0 14L14 8L34 12C26 2 12-10 0-16Z" fill={z > 0 ? JD : JG} stroke={JT} strokeWidth={2} strokeLinejoin="round" /></g>; })}
      {sayap > 0.05 && [-1, 1].map((z) => <g key={z} transform={`translate(${z * 66} -236) scale(${z} 1) rotate(${-4 + g})`}><Sayap b={sayap} L={370} dari={-86} sampai={40} /></g>)}
      {tanpaKaki ? <><path d="M-112-170C-116-250-60-286 0-286S116-250 112-170Q124-60 132 420H-132Q-124-60-112-170Z" fill={PU} stroke={TP} strokeWidth={2} strokeOpacity={0.6} /><path d="M20-285C78-278 116-240 112-170Q124-60 132 420H44C70 60 66-200 20-285Z" fill={PT} /></> : <><path d="M-112-170C-116-250-60-286 0-286S116-250 112-170C106-108 60-84 0-84S-106-108-112-170Z" fill={PU} /><path d="M20-285C78-278 116-240 112-170C106-108 60-84 10-84C62-140 60-230 20-285Z" fill={PT} /><path d="M-92-122C-40-104 40-104 92-122C70-94 40-84 0-84S-70-94-92-122Z" fill={PG} opacity={0.7} /><path d="M-112-170C-116-250-60-286 0-286S116-250 112-170C106-108 60-84 0-84S-106-108-112-170Z" fill="none" stroke={TP} strokeWidth={2} opacity={0.5} /></>}
      {sayap <= 0.05 && [-1, 1].map((z) => <path key={z} d={`M${z * 70}-262C${z * 130}-240 ${z * 138}-150 ${z * 96}-104C${z * 84}-150 ${z * 70}-200 ${z * 70}-262Z`} fill={z > 0 ? PT : '#fdfcf6'} stroke={TP} strokeWidth={2} strokeOpacity={0.5} />)}
      <Badan t={L} r={(u) => 44 - 12 * u + u * u * (sk - 1) * 18} c={PU} d={PT} o={TP} sisi={-1} />
      <g transform={`translate(${kp[0]} ${kp[1]}) scale(${sk})`}><MukaAngsa mangap={mangap} lirik={lirik} /></g>
    </g>
  );
};

/** Angsa dari atas menghadap ke atas layar */
export const AngsaAtas: React.FC<{ x: number; y: number; s: number; r?: number; sayap?: number }> = ({ x, y, s, r = 0, sayap = 1 }) => {
  const f = useCurrentFrame(), k = Math.sin(f / 2) * 10;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={18} cy={26} rx={150} ry={120} fill="url(#bay)" />
      {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 36} -20) scale(${z} 1) rotate(${k})`}><Sayap b={sayap} L={210} dari={-30} sampai={64} /></g>)}
      <path d="M0-92C52-80 66-10 50 46C38 86 16 112 0 134C-16 112-38 86-50 46C-66-10-52-80 0-92Z" fill={PU} stroke={TP} strokeWidth={2} strokeOpacity={0.6} /><path d="M0-92C52-80 66-10 50 46C38 86 16 112 0 134C22 60 24-20 0-92Z" fill={PT} />
      <Badan t={kubik([0, -70], [Math.sin(f / 3) * 14, -110], [-Math.sin(f / 3) * 14, -160], [0, -206])} r={(u) => 27 - 9 * u} c={PU} d={PT} o={TP} sisi={1} />
      <path d="M-9-236L0-290L9-236Z" fill={JG} stroke={JT} strokeWidth={2} /><ellipse cy={-222} rx={21} ry={26} fill={PU} stroke={TP} strokeWidth={2} strokeOpacity={0.6} /><circle cy={-242} r={10} fill={JG} stroke={JT} strokeWidth={1.500} /><circle cx={-15} cy={-228} r={4} fill="#120c0a" /><circle cx={15} cy={-228} r={4} fill="#120c0a" />
    </g>
  );
};

/** Sarung kotak-kotak dibentangkan seperti sayap. Digambar di koordinat Orang. t1/t2 = tangan kiri/kanan, u = seberapa turun. */
export const Sarung: React.FC<{ t1: P2; t2: P2; u?: number; tinggi?: number; leher?: number }> = ({ t1, t2, u = 1, tinggi = 430, leher = -566 }) => {
  const f = useCurrentFrame(), id = useId().replace(/:/g, ''), b = Math.sin(f / 5) * 10, H = tinggi * u, x1 = t1[0] - 26, x2 = t2[0] + 26;
  const bawah = range(25).map((i) => { const m = i / 24, dasar = t2[1] + (t1[1] - t2[1]) * m + H * 0.94; return `L${x2 + (x1 - x2) * m + b * 0.6} ${dasar + Math.sin(m * Math.PI) * 62 + Math.sin(m * Math.PI * 7 + f / 6) * 9}`; }).join('');
  const p = `M${x1} ${t1[1] - 10}Q${(x1 + 0) / 2} ${(t1[1] + leher) / 2 + 22} 0 ${leher}Q${x2 / 2} ${(t2[1] + leher) / 2 + 22} ${x2} ${t2[1] - 10}L${x2 + b * 0.5} ${t2[1] + H * 0.94}${bawah}Z`;
  return (
    <g>
      <clipPath id={id}><path d={p} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-500} y={-900} width={1000} height={1000} fill="#8c2f3a" />
        {range(18).map((i) => <g key={i}><rect x={-480 + i * 56} y={-900} width={22} height={1000} fill="#2c3f6b" opacity={0.75} /><rect x={-452 + i * 56} y={-900} width={4} height={1000} fill="#f0d9a0" opacity={0.9} /></g>)}
        {range(18).map((i) => <g key={i}><rect x={-500} y={-880 + i * 56} width={1000} height={22} fill="#2c3f6b" opacity={0.6} /><rect x={-500} y={-852 + i * 56} width={1000} height={4} fill="#f0d9a0" opacity={0.9} /></g>)}
        {range(7).map((i) => { const a = x1 + ((x2 - x1) * (i + 0.6)) / 7; return <path key={i} d={`M${a} -900L${a + 26} -900L${a + 34 + b} 100H${a - 6 + b}Z`} fill="#1d0f1c" opacity={0.26} />; })}
      </g>
      <path d={p} fill="none" stroke="#3a1018" strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};
/** Sarung diselempangkan di badan, koordinat Orang */
export const Selempang: React.FC = () => {
  const id = useId().replace(/:/g, ''), p = 'M-84-556Q-60-590-26-584Q40-470 92-352L60-300Q-26-420-84-520Z';
  return <g><clipPath id={id}><path d={p} /></clipPath><path d={p} fill="#8c2f3a" /><g clipPath={`url(#${id})`}>{range(8).map((i) => <g key={i} transform={`translate(${-90 + i * 26} ${-580 + i * 40}) rotate(58)`}><rect x={-10} y={-90} width={13} height={190} fill="#2c3f6b" opacity={0.8} /><rect x={8} y={-90} width={3} height={190} fill="#f0d9a0" /></g>)}<path d="M-70-560Q10-440 70-320" stroke="#f0d9a0" strokeWidth={3} fill="none" /><path d="M-84-530Q-10-420 60-300" stroke="#1d0f1c" strokeWidth={16} opacity={0.3} fill="none" /></g><path d={p} fill="none" stroke="#3a1018" strokeWidth={2.500} /></g>;
};

/** Sandal jepit dilihat serong dari atas, panjang sekitar 200 */
export const Sandal: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-100 8C-104-24-70-38-34-30C0-22 20-44 62-42C104-38 116-4 100 20C80 44 30 40-10 36C-50 38-94 40-100 8Z" fill="#1f4f86" transform="translate(4 14)" /><path d="M-100 8C-104-24-70-38-34-30C0-22 20-44 62-42C104-38 116-4 100 20C80 44 30 40-10 36C-50 38-94 40-100 8Z" fill="#f4efe2" stroke="#1f3a5c" strokeWidth={3} /><path d="M-84 8C-86-14-62-24-34-18C0-10 24-30 60-30C88-28 98-6 86 12C66 30 26 28-10 24C-46 26-80 28-84 8Z" fill="#e1dac8" />
    <path d="M66-8Q20-56-30-32M66-8Q30 38-24 38" stroke="#153c69" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M66-8Q20-56-30-32M66-8Q30 38-24 38" stroke="#3a86cf" strokeWidth={12} fill="none" strokeLinecap="round" /><circle cx={66} cy={-8} r={9} fill="#3a86cf" stroke="#153c69" strokeWidth={2.500} />
  </g>
);
export const Telur: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0-50C26-50 38-10 38 10C38 34 20 46 0 46S-38 34-38 10C-38-10-26-50 0-50Z" fill="#fbf5e4" stroke="#a99a78" strokeWidth={2} /><path d="M10-48C30-40 38-8 38 10C38 34 20 46 4 46C26 20 26-20 10-48Z" fill="#dccfae" /></g>;
export const Jerami: React.FC<{ x: number; y: number; w: number; h: number; k: string; n?: number }> = ({ x, y, w, h, k, n = 90 }) => <g><ellipse cx={x} cy={y} rx={w} ry={h} fill="#8a6a34" />{range(n).map((i) => { const a = rnd(`${k}${i}`, 0, 6.283), q = rnd(`${k}q${i}`, 0.7, 1.04), px = x + Math.cos(a) * w * q, py = y + Math.sin(a) * h * q; return <path key={i} d={`M${px - Math.sin(a) * 60 - 20} ${py + Math.cos(a) * 12}Q${px} ${py - 10} ${px + Math.sin(a) * 60 + rnd(`${k}z${i}`, -10, 40)} ${py - Math.cos(a) * 12 + rnd(`${k}e${i}`, -16, 10)}`} stroke={['#d9b765', '#c59d4a', '#eed590', '#a88038'][i % 4]} strokeWidth={7} strokeLinecap="round" fill="none" />; })}</g>;
