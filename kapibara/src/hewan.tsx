/** Kapibara, buaya, roti buaya, ikan, telur. Semua digambar dari kode. */
import React, { useId } from 'react';
import { P, range, rnd } from './kit';
import { S, useT } from './alat';

const KP = ['#a5764a', '#7f5430', '#c39763', '#5a3a22'];
const bulu = (k: string, n: number, x: P, y: P, L: number, c = [KP[1], KP[2]]) => range(n).map((i) => { const a = rnd(`${k}x${i}`, ...x), b = rnd(`${k}y${i}`, ...y); return <path key={i} d={`M${a} ${b}q${-L * 0.5} ${L * 0.06} ${-L} ${rnd(`${k}d${i}`, 3, 12)}`} stroke={c[i % 2]} strokeWidth={rnd(`${k}w${i}`, 2, 4.2)} fill="none" strokeLinecap="round" opacity={0.6} />; });
/** telinga kecil bulat */
const Kuping: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-17 12C-26-14-14-32 2-32C18-32 24-12 16 12Z" fill={KP[1]} stroke={KP[3]} strokeWidth={1.6} strokeOpacity={0.5} /><path d="M-8 8C-14-10-6-21 3-21C12-21 14-8 9 8Z" fill={KP[3]} opacity={0.75} /></g>;

/** Tampak samping menghadap kanan. alas di y=0, panjang sekitar 400. duduk = kaki dilipat di bawah badan */
export const Kapi: React.FC<{ k?: string; x: number; y: number; s: number; flip?: boolean; r?: number; duduk?: boolean; kedip?: number; mata?: P; angguk?: number; fase?: number; anak?: boolean; bayang?: boolean; kunyah?: number; kaget?: boolean; nunggang?: boolean }> = ({ nunggang, k = 'kp', x, y, s, flip, r = 0, duduk, kedip = 0.35, mata = [0.3, 0], angguk = 0, fase, anak, bayang = true, kunyah = 0, kaget }) => {
  const id = useId().replace(/:/g, ''), t = useT(), nafas = 1 + S(t * 3.4 + x) * 0.028, ang = angguk + S(t * 2.8 + x) * 3.5, kaki = (px: number, z: number, gelap: boolean) => { const a = fase === undefined ? 0 : S(fase + z) * 20, u = fase === undefined ? 0 : Math.max(0, Math.cos(fase + z)) * 12; return <g transform={`translate(${px} ${-104}) rotate(${a})`}><path d={`M-30-16C-30 30-22 60-20 ${92 - u}H22C22 60 30 30 34-16Z`} fill={gelap ? KP[1] : KP[0]} /><path d={`M8-10C12 30 12 60 12 ${92 - u}H22C22 60 30 30 34-16Z`} fill={KP[1]} opacity={0.6} /><path d={`M-22 ${88 - u}H26Q38 ${92 - u} 36 ${104 - u}H-20Q-28 ${98 - u}-22 ${88 - u}Z`} fill={KP[3]} /></g>; };
  const h = anak ? 1.28 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${r})`}>
      {bayang && <ellipse cx={0} cy={2} rx={250} ry={24} fill="url(#bay)" />}
      {!duduk && <>{kaki(-122, 3.14, true)}{kaki(112, 0, true)}</>}
      <g transform={duduk ? 'translate(0 74)' : undefined}>
        <g transform={`translate(0 -80) scale(1 ${nafas}) translate(0 80)`}>
          <clipPath id={`b${id}`}><path d="M-206-150C-216-252-120-296-10-290C70-288 130-268 156-226L150-122C128-82 40-74-60-76C-150-74-200-94-206-150Z" /></clipPath>
          <g clipPath={`url(#b${id})`}><rect x={-230} y={-310} width={420} height={260} fill={KP[0]} /><path d="M-230-140Q-40-96 190-160V-40H-230Z" fill={KP[1]} opacity={0.65} /><path d="M-180-246Q-60-300 100-268L110-240Q-40-262-170-214Z" fill={KP[2]} opacity={0.6} />{bulu(k, 74, [-170, 170], [-282, -84], 34)}</g>
          <path d="M-206-150C-216-252-120-296-10-290C70-288 130-268 156-226M150-122C128-82 40-74-60-76C-150-74-200-94-206-150" fill="none" stroke={KP[3]} strokeWidth={2.4} opacity={0.4} />
          {duduk && <><path d="M-196-96C-204-168-140-196-92-172C-52-150-52-100-70-74H-186Z" fill={KP[0]} /><path d="M-196-96C-204-168-140-196-92-172C-52-150-52-100-70-74" fill="none" stroke={KP[3]} strokeWidth={3} opacity={0.45} />{bulu(`${k}p`, 14, [-90, -70], [-160, -96], 30)}<path d="M-190-90H-60Q-34-88-34-74H-186Z" fill={KP[3]} /><path d="M70-104Q120-112 156-98Q196-92 198-74H70Z" fill={KP[1]} /><path d="M150-90Q200-94 206-74H140Z" fill={KP[3]} /></>}
        </g>
        <g transform={`translate(118 -206) rotate(${ang}) scale(${h})`}>
          <path d="M-52 24C-70-40-50-92-6-108C30-120 72-112 104-94L158-76C186-66 194-46 192-14C190 22 170 40 124 42L52 54C8 74-34 72-52 24Z" fill={KP[0]} />
          <path d="M-52 24C-30 34 40 20 100 14Q160 12 190 2C184 30 164 40 124 42L52 54C8 74-34 72-52 24Z" fill={KP[1]} opacity={0.65} />
          <path d="M-30-86Q30-116 100-88L96-74Q40-96-30-66Z" fill={KP[2]} opacity={0.6} />{bulu(`${k}h`, 24, [0, 110], [-84, 34], 24)}
          <path d="M150-79C188-68 196-46 192-14C190 10 182 22 168 30C146 8 138-40 150-79Z" fill={KP[3]} opacity={0.8} /><path d="M170-54q14-6 16 8q-10 6-16-8Z" fill="#1d120b" />
          <path d={`M182 ${12 + kunyah * 3}Q150 ${22 + kunyah * 6} 112 8`} stroke="#2a190e" strokeWidth={4.500} fill="none" strokeLinecap="round" />
          <Kuping x={-10} y={-96} r={-14} />
          <g transform="translate(66 -66)"><ellipse rx={17} ry={14} fill="#1a100a" /><circle cx={3 + mata[0] * 5} cy={-3 + mata[1] * 5} r={4.600} fill="#fff" opacity={0.9} />{!kaget && <path d={`M-20-17H20V${-14 + kedip * 25}Q0 ${-9 + kedip * 27}-20 ${-14 + kedip * 25}Z`} fill={KP[0]} />}<path d={`M-20 ${kaget ? -14 : -14 + kedip * 25}Q0 ${kaget ? -22 : -9 + kedip * 27} 20 ${kaget ? -14 : -14 + kedip * 25}`} stroke={KP[3]} strokeWidth={4} fill="none" strokeLinecap="round" /></g>
        </g>
      </g>
      {!duduk && <>{kaki(-146, 0, false)}{kaki(88, 3.14, false)}</>}
      {nunggang && [[-104, 0], [96, 1.2]].map(([a, f], i) => <g key={i} transform={`translate(${a} -48) rotate(${S(t * 6 + f) * 9 - 6})`}><path d="M-34-22C-40 30-24 70-22 108H24C26 70 40 30 36-22Q0-44-34-22Z" fill={KP[0]} /><path d="M12-32Q30-32 36-22C40 30 26 70 24 108H12C14 60 22 20 12-32Z" fill={KP[1]} opacity={0.6} /><path d="M-34-14C-38 30-24 70-22 108M36-14C40 30 26 70 24 108" stroke={KP[3]} strokeWidth={2.500} opacity={0.4} fill="none" /><path d="M-24 104H28Q42 108 40 122H-22Q-32 116-24 104Z" fill={KP[3]} /></g>)}
    </g>
  );
};
/** Muka dari depan plus badan. pusat muka di 0,0 (lebar 300), alas badan di y=430. gigi 0-1 */
export const KapiDepan: React.FC<{ x: number; y: number; s: number; gigi?: number; kedip?: number; miring?: number; mata?: P; badan?: boolean }> = ({ x, y, s, gigi = 0, kedip = 0.35, miring = 0, mata = [0, 0], badan = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {badan && <><ellipse cy={428} rx={270} ry={30} fill="url(#bay)" /><path d="M-190 420C-250 260-226 40-120-20H120C226 40 250 260 190 420Z" fill={KP[1]} /><path d="M-120 420C-150 280-130 120-80 80H80C130 120 150 280 120 420Z" fill={KP[0]} />{range(60).map((i) => { const a = rnd(`kdx${i}`, -190, 190), b = rnd(`kdy${i}`, 120, 390); return <path key={i} d={`M${a} ${b}q${a * 0.03} 14 ${a * 0.08} 30`} stroke={i % 2 ? KP[3] : KP[2]} strokeWidth={3} opacity={0.5} strokeLinecap="round" />; })}{[-1, 1].map((z) => <g key={z}><path d={`M${z * 40} 250Q${z * 46} 350 ${z * 40} 410H${z * 116}Q${z * 118} 330 ${z * 108} 250`} fill={KP[0]} stroke={KP[3]} strokeWidth={2} strokeOpacity={0.4} /><path d={`M${z * 30} 432Q${z * 28} 402 ${z * 50} 400H${z * 104}Q${z * 128} 404 ${z * 126} 432Z`} fill={KP[3]} /></g>)}</>}
    <g transform={`rotate(${miring})`}>
      <Kuping x={-96} y={-150} r={-34} s={1.35} /><Kuping x={96} y={-150} r={34} s={1.35} />
      {gigi > 0 && (() => { const b = 124 + gigi * 84; return <g><path d={`M-134 30C-136 ${b * 0.72}-96 ${b} 0 ${b}C96 ${b} 136 ${b * 0.72} 134 30Z`} fill={KP[0]} stroke={KP[3]} strokeWidth={2} strokeOpacity={0.45} /><path d={`M40 ${b - 1}C104 ${b - 8} 136 ${b * 0.72} 134 30H96C110 ${b * 0.6} 92 ${b - 24} 40 ${b - 1}Z`} fill={KP[1]} opacity={0.6} /><path d={`M-82 78C-86 ${b * 0.76}-60 ${b - 22} 0 ${b - 22}C60 ${b - 22} 86 ${b * 0.76} 82 78Z`} fill="#5f2523" stroke={KP[3]} strokeWidth={6} /><path d={`M-50 ${b - 30}Q0 ${b - 66} 50 ${b - 30}Q0 ${b - 20}-50 ${b - 30}Z`} fill="#c9706b" /><path d={`M-22 ${b - 26}V${b - 52}Q-11 ${b - 58}-1 ${b - 52}V${b - 24}ZM1 ${b - 24}V${b - 52}Q11 ${b - 58} 22 ${b - 52}V${b - 26}Z`} fill="#f0c869" stroke="#8f6524" strokeWidth={2.500} /></g>; })()}
      <path d="M-104-150C-60-182 60-182 104-150C146-112 150-40 146 20C144 92 104 124 0 126C-104 124-144 92-146 20C-150-40-146-112-104-150Z" fill={KP[0]} />
      <path d="M60-172C110-150 150-112 146 20C144 92 104 124 30 126C100 60 96-90 60-172Z" fill={KP[1]} opacity={0.5} /><path d="M-86-146Q-30-168 40-158Q-20-120-96-104Z" fill={KP[2]} opacity={0.55} />
      {range(50).map((i) => { const a = rnd(`kmx${i}`, -120, 120), b = rnd(`kmy${i}`, -150, 0); return <path key={i} d={`M${a} ${b}q${a * 0.04}-12 ${a * 0.1}-24`} stroke={i % 2 ? KP[1] : KP[2]} strokeWidth={3} opacity={0.55} strokeLinecap="round" />; })}
      <path d="M-92 0C-88-36-46-46 0-46C46-46 88-36 92 0C100 60 78 112 0 114C-78 112-100 60-92 0Z" fill={KP[3]} opacity={0.88} /><path d="M-70-14Q0-46 70-14Q0-28-70-14Z" fill={KP[1]} />
      <ellipse cx={-40} cy={8} rx={17} ry={12} transform="rotate(24 -40 8)" fill="#1a0f09" /><ellipse cx={40} cy={8} rx={17} ry={12} transform="rotate(-24 40 8)" fill="#1a0f09" />
      {gigi > 0 ? <><path d="M-32 92V142Q-19 154-2 145V92Z" fill="#f4cf74" stroke="#8f6524" strokeWidth={3} /><path d="M2 92V145Q19 154 32 142V92Z" fill="#e8bd5c" stroke="#8f6524" strokeWidth={3} /><path d="M-24 104V134" stroke="#fff6d2" strokeWidth={6} strokeLinecap="round" /><path d="M-88 62C-88 104-46 122 0 98C46 122 88 104 88 62Q46 84 0 70Q-46 84-88 62Z" fill={KP[3]} /><path d="M0 42V92M-86 72C-80 108-42 118 0 98C42 118 80 108 86 72" stroke="#1a0f09" strokeWidth={5} fill="none" strokeLinecap="round" /></> : <path d="M0 40V72M-44 82Q-22 92 0 72Q22 92 44 82" stroke="#1a0f09" strokeWidth={5} fill="none" strokeLinecap="round" />}
      {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 104} -74)`}><ellipse rx={19} ry={18} fill="#180e08" /><circle cx={-4 + mata[0] * 6} cy={-5 + mata[1] * 6} r={6} fill="#fff" opacity={0.92} /><path d={`M-24-22H24V${-18 + kedip * 32}Q0 ${-12 + kedip * 34}-24 ${-18 + kedip * 32}Z`} fill={KP[0]} /><path d={`M-23 ${-18 + kedip * 32}Q0 ${-12 + kedip * 34} 23 ${-18 + kedip * 32}`} stroke={KP[3]} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
      <g stroke="#e9d9bd" strokeWidth={2} opacity={0.55} fill="none">{[-1, 1].flatMap((z) => [0, 1, 2].map((i) => <path key={`${z}${i}`} d={`M${z * 70} ${40 + i * 14}Q${z * 120} ${34 + i * 18} ${z * 160} ${44 + i * 22}`} />))}</g>
    </g>
  </g>
);

export type Kulit = { a: string; d: string; l: string; g: string; perut: string; mata: string };
export const HJ: Kulit = { a: '#5d6b45', d: '#3b482f', l: '#8a9763', g: '#27311f', perut: '#ddd2a0', mata: '#f0c33a' };
export const TUA: Kulit = { a: '#4a534b', d: '#2d352f', l: '#717c6d', g: '#1c221e', perut: '#cfc9a8', mata: '#d9b23c' };
export const BETINA: Kulit = { a: '#7a8650', d: '#525f38', l: '#a9b374', g: '#353f24', perut: '#ece2b2', mata: '#f3cf55' };
export const ROTI: Kulit = { a: '#c98237', d: '#96531c', l: '#efb765', g: '#6d3911', perut: '#e6ab58', mata: '#2a160a' };
export const ABU: Kulit = { a: '#8f8a7c', d: '#6e695d', l: '#aca797', g: '#57534a', perut: '#bdb8a8', mata: '#77736a' };
export const Bunga: React.FC<{ x: number; y: number; s: number; c?: string }> = ({ x, y, s, c = '#ee5f86' }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{range(5).map((i) => <ellipse key={i} transform={`rotate(${i * 72})`} cy={-15} rx={11} ry={14} fill={c} stroke="#a52b52" strokeWidth={1.4} />)}<circle r={8} fill="#f8d24c" /></g>;

/** Buaya tampak samping menghadap kanan. alas y=0, dari -580 (ujung ekor) sampai 470 (moncong). mangap 0-1, kedip 0-1 */
export const Buaya: React.FC<{ k?: string; x: number; y: number; s: number; w?: Kulit; flip?: boolean; r?: number; mangap?: number; kedip?: number; fase?: number; bayang?: boolean; bunga?: boolean; ekor?: number; gigi?: boolean; renang?: boolean; isi?: React.ReactNode }> = ({ k = 'by', x, y, s, w = HJ, flip, r = 0, mangap = 0, kedip = 0, fase, bayang = true, bunga, ekor, gigi = true, renang, isi }) => {
  const id = useId().replace(/:/g, ''), t = useT(), roti = w === ROTI, e = ekor ?? (roti ? 0 : S(t * 4 + x) * 10), nf = roti ? 0 : S(t * 3 + x);
  const badan = 'M-250-126C-90-168 90-170 200-142L240-120V-46C150-14 0-8-150-14C-200-16-230-20-250-26Z';
  const kaki = (px: number, z: number, gelap: boolean) => { const a = fase === undefined ? 0 : S(fase + z) * 22; return <g transform={`translate(${px} -62) rotate(${a + (renang ? 48 : 0)})`}><path d="M-40-30C-44 6-20 22-34 48L-30 58H20C24 34 44 10 42-26Z" fill={gelap ? w.d : w.a} /><path d="M10-28C16 4 4 28 6 58H20C24 34 44 10 42-26Z" fill={w.d} opacity={0.6} /><path d="M-36 50H26L54 58Q56 66 46 66H-34Q-46 60-36 50Z" fill={gelap ? w.g : w.d} />{!roti && <path d="M30 60l22 4M20 62l18 5" stroke={w.perut} strokeWidth={3} strokeLinecap="round" />}</g>; };
  const sisik = (n: number, X: P, Y: P, q: string) => range(n).map((i) => { const a = rnd(`${k}${q}x${i}`, ...X), b = rnd(`${k}${q}y${i}`, ...Y), z = rnd(`${k}${q}r${i}`, 7, 14); return <path key={i} d={`M${a - z} ${b}L${a - z * 0.4} ${b - z * 0.7}H${a + z * 0.6}L${a + z} ${b}L${a + z * 0.4} ${b + z * 0.7}H${a - z * 0.5}Z`} fill={i % 3 ? w.d : w.l} opacity={0.5} />; });
  const taring = (n: number, x0: number, x1: number, f: (u: number) => number, z: 1 | -1) => <path d={range(n).map((i) => { const u = (i + 0.5) / n, a = x0 + (x1 - x0) * u, b = f(u), L = 15 + (i % 3) * 5; return `M${a - 7} ${b}L${a} ${b + z * L}L${a + 7} ${b}Z`; }).join('')} fill="#fbf6e2" stroke="#8c8156" strokeWidth={1.4} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${r})`}>
      {bayang && <ellipse cx={-40} cy={2} rx={540} ry={26} fill="url(#bay)" />}
      {kaki(-150, 3.14, true)}{kaki(150, 0, true)}
      <g transform={`rotate(${e} -240 -70)`}>
        <path d="M-236-128C-350-112-460-70-584-10C-460-6-350-14-236-24Z" fill={w.a} /><path d="M-236-56C-350-40-470-20-584-10C-460-6-350-14-236-24Z" fill={w.d} opacity={0.8} />
        {range(11).map((i) => { const u = i / 11, a = -244 - u * 310, b = -126 + u * u * 40 + u * 66; return <path key={i} d={`M${a + 16} ${b + 4}L${a - 12} ${b - 24 + u * 8}L${a - 16} ${b + 14}Z`} fill={w.d} />; })}
        {range(9).map((i) => { const u = i / 9, a = -262 - u * 270; return <path key={i} d={`M${a} ${-116 + u * 84}Q${a - 10} ${-70 + u * 44} ${a + 2} ${-24 + u * 10}`} stroke={w.g} strokeWidth={3} fill="none" opacity={0.4} />; })}
      </g>
      <clipPath id={`c${id}`}><path d={badan} /></clipPath>
      {range(13).map((i) => { const a = -240 + i * 34, b = -132 - S((i / 12) * 3.14) * 32; return <path key={i} d={`M${a - 15} ${b + 12}L${a - 4} ${b - 14}L${a + 17} ${b + 10}Z`} fill={w.d} />; })}
      <g clipPath={`url(#c${id})`}><rect x={-260} y={-180} width={520} height={180} fill={w.a} /><path d="M-260-40Q0-34 250-66V0H-260Z" fill={w.perut} /><path d="M-260-60Q0-58 250-88V-62Q0-32-260-38Z" fill={w.d} opacity={0.6} /><path d="M-240-124Q0-176 200-136L190-118Q0-150-240-104Z" fill={w.l} opacity={0.6} />{sisik(64, [-240, 230], [-150, -60], 's')}{range(20).map((i) => <path key={i} d={`M${-250 + i * 26}-44q6 16 2 34`} stroke={w.g} strokeWidth={2} opacity={0.3} fill="none" />)}</g>
      {kaki(-190, 0, false)}{kaki(110, 3.14, false)}
      <g transform={`rotate(${mangap * 11} 200 -66)`}>
        {mangap > 0.05 && <path d="M200-74L446-54Q300-34 200-44Z" fill="#c9605a" />}
        <path d="M176-84L446-56Q470-46 452-34L300-18Q214-12 176-30Z" fill={w.perut} /><path d="M176-46L454-42Q466-38 452-34L300-18Q214-12 176-30Z" fill={w.d} opacity={0.35} />
        {gigi && mangap > 0.05 && taring(9, 262, 440, (u) => -66 + u * 10, -1)}
      </g>
      {isi}
      <g transform={`rotate(${-mangap * 24 - Math.max(0, nf) * 2.2} 200 -84)`}>
        {mangap > 0.05 && <path d="M200-70L458-70L450-60Q320-54 210-50Z" fill="#a8443f" />}
        <path d="M170-140C196-156 214-162 226-166C240-184 270-182 278-160C286-140 306-126 340-118C376-112 404-112 424-120C450-128 474-112 470-86Q468-70 456-64Q380-74 300-64L176-56Z" fill={w.a} />
        <path d="M176-84Q300-92 470-92Q468-70 456-64Q380-74 300-64L176-56Z" fill={w.l} opacity={0.7} /><path d="M284-146Q330-122 424-118L420-106Q330-108 276-128Z" fill={w.l} opacity={0.6} />
        <g>{sisik(22, [184, 440], [-116, -92], 'h')}</g>
        <path d="M428-118q10-12 24-4l4 12q-16 6-28-8Z" fill={w.g} />
        {gigi && taring(11, 262, 458, (u) => -66 + u * 3 - S(u * 3.1) * 4, 1)}
        <path d="M178-66Q240-50 300-64Q380-74 456-64" stroke={w.g} strokeWidth={4} fill="none" strokeLinecap="round" />
        <g transform="translate(250 -152)"><ellipse rx={20} ry={16} fill={w.g} /><ellipse rx={15} ry={12} fill={w.mata} />{!roti && <ellipse cx={3} rx={3.600} ry={11} fill="#0f0d08" />}{roti && <circle r={9} fill="#120a05" />}<circle cx={7} cy={-5} r={3} fill="#fff" /><path d={`M-22-20H22V${-17 + kedip * 28}Q0 ${-10 + kedip * 30}-22 ${-17 + kedip * 28}Z`} fill={w.a} /><path d={`M-21 ${-17 + kedip * 28}Q0 ${-10 + kedip * 30} 21 ${-17 + kedip * 28}`} stroke={w.g} strokeWidth={5} fill="none" strokeLinecap="round" />{bunga && <path d="M-14-13L-26-28M-4-17L-9-35M7-16L11-34M16-11L28-24" stroke="#171309" strokeWidth={4.500} strokeLinecap="round" />}</g>
        {bunga && <Bunga x={200} y={-172} s={1.7} />}
      </g>
    </g>
  );
};
/** Buaya dari depan. dagu di y=0 kalau mingkem, lebar moncong 330. air = cuma kepala di atas air */
export const BuayaDepan: React.FC<{ k?: string; x: number; y: number; s: number; w?: Kulit; mangap?: number; kedip?: number; lirik?: number; air?: boolean; bunga?: boolean; miring?: number; gigit?: React.ReactNode }> = ({ gigit, k = 'bd', x, y, s, w = HJ, mangap = 0, kedip = 0, lirik = 0, air, bunga, miring = 0 }) => {
  const id = useId().replace(/:/g, ''), t = useT(), up = -mangap * 96;
  const sisik = (n: number, X: P, Y: P, q: string) => range(n).map((i) => { const a = rnd(`${k}${q}x${i}`, ...X), b = rnd(`${k}${q}y${i}`, ...Y), z = rnd(`${k}${q}r${i}`, 8, 16); return <path key={i} d={`M${a - z} ${b}L${a - z * 0.4} ${b - z * 0.7}H${a + z * 0.6}L${a + z} ${b}L${a + z * 0.4} ${b + z * 0.7}H${a - z * 0.5}Z`} fill={i % 3 ? w.d : w.l} opacity={0.5} />; });
  const atas = 'M-150-250C-150-330-70-330-60-268Q0-284 60-268C70-330 150-330 150-250C166-190 196-140 190-84C186-36 110-18 0-18C-110-18-186-36-190-84C-196-140-166-190-150-250Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {!air && <><ellipse cy={24} rx={420} ry={40} fill="url(#bay)" /><path d="M-300 10C-340-190-170-330 0-330C170-330 340-190 300 10Z" fill={w.d} />{range(7).map((i) => { const a = -210 + i * 70, b = -318 + (a * a) / 520; return <path key={i} d={`M${a - 24} ${b + 16}L${a} ${b - 26}L${a + 24} ${b + 16}Z`} fill={w.g} />; })}{sisik(40, [-250, 250], [-240, -20], 'b')}{[-1, 1].map((z) => <g key={z} transform={`scale(${z} 1)`}><path d="M210-130C320-130 350-50 334 8H236C250-40 220-70 200-80Z" fill={w.a} /><path d="M290-110C340-70 344-20 334 8H296C310-40 300-80 290-110Z" fill={w.d} opacity={0.6} /><path d="M222 4H346L372 20Q366 32 350 30H224Q206 18 222 4Z" fill={w.d} /><path d="M238 30l-8 10M276 32v10M314 32l6 10M350 30l12 8" stroke={w.perut} strokeWidth={6} strokeLinecap="round" /></g>)}</>}
      {air && [0, 1, 2].map((i) => <ellipse key={i} cy={-22 + i * 4} rx={236 + i * 56 + S(t * 2.4 + i) * 10} ry={26 + i * 13} fill="none" stroke="#e6f5f6" strokeWidth={6 - i} opacity={0.75 - i * 0.2} />)}
      <g transform={`translate(${S(t * 1.9 + x) * 7} ${S(t * 3.1 + x) * 6}) rotate(${miring + S(t * 2.6 + x) * 2.4} 0 -40)`}>
        {(!air || gigit) && <><path d={`M-186-84Q-176 ${26 + mangap * 26} 0 ${34 + mangap * 30}Q176 ${26 + mangap * 26} 186-84Z`} fill={w.perut} stroke={w.g} strokeWidth={3} strokeOpacity={0.4} />{mangap > 0.03 && <><path d={`M-168-70Q-150 0 0 6Q150 0 168-70L150 ${-90 + up}H-150Z`} fill="#8f3330" /><path d={`M-104-24Q0 ${-70 - mangap * 16} 104-24Q60 8 0 8Q-60 8-104-24Z`} fill="#e08a84" /><path d={range(11).map((i) => { const u = (i - 5) / 5, a = u * 158, b = 4 - 66 * u * u; return `M${a - 11} ${b}L${a} ${b - 30 - (i % 2) * 10}L${a + 11} ${b}Z`; }).join('')} fill="#fbf6e2" stroke="#8c8156" strokeWidth={2} /></>}</>}
        {gigit && <><g transform={`translate(0 ${-34 + up * 0.52})`}>{gigit}</g><path d={range(7).map((i) => { const u = (i - 3) / 3, a = u * 118, b = 0 - 34 * u * u; return `M${a - 12} ${b}L${a} ${b - 34 - (i % 2) * 8}L${a + 12} ${b}Z`; }).join('')} fill="#fbf6e2" stroke="#8c8156" strokeWidth={2} /></>}
        <g transform={`translate(0 ${up})`}>
          <clipPath id={`d${id}`}><path d={air ? `${atas}` : atas} /></clipPath>
          {(!air || gigit) && <path d={range(12).map((i) => { const u = (i - 5.5) / 5.5, a = u * 168, b = -26 - 24 * u * u; return `M${a - 11} ${b}L${a} ${b + 30 + (i % 3) * 7}L${a + 11} ${b}Z`; }).join('')} fill="#fbf6e2" stroke="#8c8156" strokeWidth={2} />}
          <g clipPath={`url(#d${id})`}><rect x={-210} y={-340} width={420} height={340} fill={w.a} /><path d="M40-340H210V0H60C140-60 120-240 40-340Z" fill={w.d} opacity={0.55} /><path d="M-190-110Q0-50 190-110V0H-190Z" fill={w.l} opacity={0.5} />{sisik(58, [-190, 190], [-262, -40], 'm')}<path d="M-34-262Q-46-190-70-140M34-262Q46-190 70-140" stroke={w.g} strokeWidth={5} opacity={0.45} fill="none" /></g>
          <path d={atas} fill="none" stroke={w.g} strokeWidth={3} opacity={0.45} />
          <path d="M-74-136C-70-164-20-168 0-150C20-168 70-164 74-136C70-112 20-112 0-122C-20-112-70-112-74-136Z" fill={w.d} /><ellipse cx={-38} cy={-138} rx={17} ry={11} fill="#0d100a" /><ellipse cx={38} cy={-138} rx={17} ry={11} fill="#0d100a" />
          {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 104} -272)`}><ellipse rx={35} ry={29} fill={w.g} /><ellipse rx={28} ry={23} fill={w.mata} /><ellipse cx={lirik * 12} rx={6} ry={21} fill="#0f0d08" /><circle cx={lirik * 12 + 9} cy={-9} r={5} fill="#fff" /><path d={`M-37 ${Math.max(-14, -29 + kedip * 50)}V-14Q-32-38 0-38Q32-38 37-14V${Math.max(-14, -29 + kedip * 50)}Q0 ${-18 + kedip * 54}-37 ${Math.max(-14, -29 + kedip * 50)}Z`} fill={w.a} /><path d={`M-36 ${-29 + kedip * 50}Q0 ${-18 + kedip * 54} 36 ${-29 + kedip * 50}`} stroke={w.g} strokeWidth={7} fill="none" strokeLinecap="round" />{bunga && <path d={`M${z * 14}-26L${z * 26}-48M${z * 26}-18L${z * 44}-34M0-29L${z * 4}-52`} stroke="#171309" strokeWidth={6} strokeLinecap="round" />}</g>)}
          {bunga && <Bunga x={-20} y={-300} s={2.3} />}
        </g>
        {air && !gigit && <><path d="M-184-62Q-120-34 0-34Q120-34 184-62" stroke={w.g} strokeWidth={8} fill="none" strokeLinecap="round" /><path d={range(8).map((i) => { const u = (i - 3.5) / 3.5, a = u * 150, b = -36 - 16 * u * u; return `M${a - 9} ${b}L${a} ${b + 20 + (i % 2) * 7}L${a + 9} ${b}Z`; }).join('')} fill="#fbf6e2" stroke="#8c8156" strokeWidth={2} /></>}
      </g>
      {air && <><path d="M-250-16Q0 24 250-26Q240 44 0 50Q-240 44-250-16Z" fill={w === TUA ? '#3f7286' : '#3f88b4'} opacity={0.92} /></>}
    </g>
  );
};
/** dari atas, kepala ke atas layar */
export const BuayaAtas: React.FC<{ x: number; y: number; s: number; r?: number; w?: Kulit }> = ({ x, y, s, r = 0, w = HJ }) => { const t = useT(), g = S(t * 2) * 16; return (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={14} cy={20} rx={110} ry={250} fill="url(#bay)" />
    {[-1, 1].flatMap((z) => [-70, 110].map((b) => <path key={`${z}${b}`} d={`M${z * 50} ${b}L${z * 120} ${b + 14}L${z * 132} ${b + 52}L${z * 108} ${b + 46}L${z * 92} ${b + 40}L${z * 50} ${b + 46}Z`} fill={w.d} />))}
    <path d={`M-62 120Q-46 260 ${g} 440Q46 260 62 120Z`} fill={w.a} /><path d="M-56-130C-84-40-80 90-58 150H58C80 90 84-40 56-130Z" fill={w.a} /><path d="M20-130C60-40 50 90 30 150H58C80 90 84-40 56-130Z" fill={w.d} opacity={0.6} />
    <path d="M-52-120C-60-180-40-200-32-250Q-26-300 0-302Q26-300 32-250C40-200 60-180 52-120Z" fill={w.a} /><circle cx={-34} cy={-186} r={13} fill={w.mata} stroke={w.g} strokeWidth={5} /><circle cx={34} cy={-186} r={13} fill={w.mata} stroke={w.g} strokeWidth={5} /><path d="M-12-286v8M12-286v8" stroke={w.g} strokeWidth={9} strokeLinecap="round" />
    {range(14).map((i) => <path key={i} d={`M-26 ${-100 + i * 26}l10-14 10 14ZM6 ${-100 + i * 26}l10-14 10 14Z`} fill={w.g} opacity={0.8} />)}{range(8).map((i) => <path key={i} d={`M${-10 + (g * i) / 9} ${276 + i * 18}l10-16 10 16Z`} fill={w.g} opacity={0.8} />)}
  </g>); };
export const KapiAtas: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse cx={12} cy={16} rx={110} ry={180} fill="url(#bay)" /><path d="M0-90C80-90 100 20 88 100C76 170-76 170-88 100C-100 20-80-90 0-90Z" fill={KP[0]} /><path d="M30-86C80-60 100 20 88 100C80 140 40 150 20 152C60 60 60-20 30-86Z" fill={KP[1]} opacity={0.6} />{range(44).map((i) => { const a = rnd(`kax${i}`, -66, 66), b = rnd(`kay${i}`, -60, 120); return <path key={i} d={`M${a} ${b}q2 12 0 26`} stroke={i % 2 ? KP[1] : KP[2]} strokeWidth={4} opacity={0.6} strokeLinecap="round" />; })}<ellipse cx={-46} cy={-120} rx={14} ry={12} fill={KP[3]} /><ellipse cx={46} cy={-120} rx={14} ry={12} fill={KP[3]} /><path d="M-48-80C-56-150-44-216 0-218C44-216 56-150 48-80Z" fill={KP[0]} stroke={KP[3]} strokeWidth={2} strokeOpacity={0.4} /><path d="M-36-184C-30-222 30-222 36-184Q0-172-36-184Z" fill={KP[3]} /></g>;

export const Ikan: React.FC<{ x: number; y: number; s: number; r?: number; flip?: boolean; c?: [string, string] }> = ({ x, y, s, r = 0, flip, c = ['#b9c7cc', '#7d929b'] }) => { const t = useT(), e = S(t * 16 + x) * 9; return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${r})`}><path d={`M-56 0L-104 ${-34 + e}Q-92 ${e}-104 ${34 + e}Z`} fill={c[1]} /><path d="M-10-28Q10-58 34-30Z" fill={c[1]} /><path d="M-66 0Q-10-46 60-24Q88-10 90 2Q84 18 56 28Q-10 44-66 0Z" fill={c[0]} /><path d="M-66 0Q0 24 90 2Q84 18 56 28Q-10 44-66 0Z" fill="#eef3f0" opacity={0.8} /><path d="M44-24Q30 0 44 27" stroke={c[1]} strokeWidth={4} fill="none" />{range(8).map((i) => <path key={i} d={`M${-36 + (i % 4) * 18} ${-14 + Math.floor(i / 4) * 16}q8 6 0 12`} stroke={c[1]} strokeWidth={2.500} fill="none" />)}<circle cx={64} cy={-6} r={8} fill="#fff" /><circle cx={66} cy={-6} r={4.500} fill="#111" /></g>; };
export const Hati: React.FC<{ x: number; y: number; s: number; r?: number; o?: number; patah?: boolean }> = ({ x, y, s, r = 0, o = 1, patah }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${Math.max(0.001, s)})`} opacity={o}><path d="M0 44C-60 4-58-44-26-44C-10-44 0-30 0-20C0-30 10-44 26-44C58-44 60 4 0 44Z" fill="#e8415f" stroke="#99203a" strokeWidth={4} /><path d="M-36-22Q-32-34-20-34" stroke="#ffb7c4" strokeWidth={7} fill="none" strokeLinecap="round" />{patah && <path d="M0-24L-12-6L8 8L-4 26L0 46" stroke="#5d1022" strokeWidth={6} fill="none" />}</g>;
export const Telur: React.FC<{ x: number; y: number; s: number; r?: number; c?: string; children?: React.ReactNode }> = ({ x, y, s, r = 0, c = '#f6efdc', children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse rx={46} ry={62} fill={c} stroke="#a89a74" strokeWidth={3} /><path d="M10-60Q46-40 46 0Q44 48 4 62Q36 10 10-60Z" fill="#b9ab84" opacity={0.45} /><ellipse cx={-16} cy={-26} rx={9} ry={16} fill="#fff" opacity={0.8} />{children}</g>;
