import React from 'react';
import { AbsoluteFill } from 'remotion';
import { A, Awan, B, HIJAU, JAUH, Kelapa, Kepala, Lebah, LebahJauh, Look, Mulut, Pohon, range, rnd, Ruas, Rumpun, Tajuk, Telapak, Warung } from './kit';

/** Satu adegan. Subtitle digambar terpisah (Board.tsx) supaya tidak kena filter cat. */
export const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="langit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fa6da" /><stop offset=".55" stopColor="#a3d0e6" /><stop offset="1" stopColor="#eaf2e2" /></linearGradient>
          <linearGradient id="air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc3e3" /><stop offset=".22" stopColor="#4b9fd0" /><stop offset="1" stopColor="#2a71ab" /></linearGradient>
          <linearGradient id="tanah" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b4d768" /><stop offset=".45" stopColor="#84bb48" /><stop offset="1" stopColor="#5b9a38" /></linearGradient>
          <radialGradient id="bay"><stop offset="0" stopColor="#1c3a14" stopOpacity=".7" /><stop offset=".6" stopColor="#1c3a14" stopOpacity=".38" /><stop offset="1" stopColor="#1c3a14" stopOpacity="0" /></radialGradient>
          <radialGradient id="bola" cx=".38" cy=".3" r=".75"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#f6f8f8" /><stop offset="1" stopColor="#c3d3dd" /></radialGradient>
          <radialGradient id="debu"><stop offset="0" stopColor="#d9bd8a" stopOpacity=".8" /><stop offset="1" stopColor="#d9bd8a" stopOpacity="0" /></radialGradient>
          <radialGradient id="vin" cy=".45" r=".8"><stop offset=".62" stopColor="#10202c" stopOpacity="0" /><stop offset="1" stopColor="#10202c" stopOpacity=".3" /></radialGradient>
        </defs>
        {children}
        <rect width={1080} height={1920} fill="url(#vin)" />
      </svg>
  </AbsoluteFill>
);

/** Langit, gunung, dan barisan pohon pucat. h = garis cakrawala */
export const Jauh: React.FC<{ h: number; k: string }> = ({ h, k }) => (
  <g>
    <rect width={1080} height={h + 40} fill="url(#langit)" />
    <path d={`M-120 ${h}C60 ${h - 90} 190 ${h - 250} 262 ${h - 352}Q300 ${h - 338} 340 ${h - 354}C420 ${h - 240} 560 ${h - 90} 780 ${h}Z`} fill="#a9c3d0" />
    <path d={`M340 ${h - 354}C420 ${h - 240} 560 ${h - 90} 780 ${h}H380C400 ${h - 120} 330 ${h - 220} 318 ${h - 344}Z`} fill="#93b1c1" />
    <path d={`M262 ${h - 352}Q300 ${h - 338} 340 ${h - 354}L352 ${h - 334}Q326 ${h - 316} 300 ${h - 326}Q276 ${h - 312} 248 ${h - 332}Z`} fill="#8aa7b6" />
    <rect y={h - 70} width={1080} height={78} fill="#a9cfae" />
    {range(9).map((i) => <Pohon key={i} k={`${k}${i}`} x={i * 134 + rnd(`${k}x${i}`, -22, 22)} y={h + 4} s={rnd(`${k}s${i}`, 0.5, 0.64)} c={JAUH} batang={['#a3a294', '#93948a']} n={70} />)}
  </g>
);

/** Kilau air: garis lensa tipis terang dan gelap */
export const Kilau: React.FC<{ y: [number, number]; n: number; k: string }> = ({ y, n, k }) => (
  <g>{range(n).map((i) => { const u = i / n, b = y[0] + (y[1] - y[0]) * u ** 1.25, a = rnd(`${k}${i}`, -60, 1080), L = rnd(`${k}l${i}`, 40, 150) * (0.6 + u), t = 1.6 + u * 4; return <ellipse key={i} cx={a} cy={b} rx={L / 2} ry={t} fill={i % 3 ? '#d9eff5' : '#1d5c94'} opacity={i % 3 ? 0.6 : 0.5} />; })}</g>
);

/** Lengan: siku, pergelangan, putaran tangan, jenis tangan */
export type Lengan = { e: [number, number]; w: [number, number]; r?: number; t?: 'telapak' | 'kepal' | 'none' };
export const Kepal: React.FC<{ x: number; y: number; r: number; l: Look; s?: number }> = ({ x, y, r, l, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={l.skinL} stroke={l.tepi} strokeWidth={1.5}><path d="M-22-14Q-24-24-10-25H12Q22-24 21-12V12Q20 22 8 22H-12Q-23 21-22 10Z" /><path d="M-22-9H8M-22 1H8M-22 11H8" fill="none" /></g>
);
const LenganBebas: React.FC<{ g: Lengan; s: 1 | -1; l: Look; b: string; bd: string; bo: string }> = ({ g, s, l, b, bd, bo }) => {
  const h: [number, number] = [s * 76, -594], m: [number, number] = [h[0] + (g.e[0] - h[0]) * 0.62, h[1] + (g.e[1] - h[1]) * 0.62];
  return (
    <>
      <Ruas a={g.e} b={g.w} r={[19, 14]} c={l.skin} d={l.skinD} o={l.tepi} sisi={s} /><Ruas a={m} b={g.e} r={[24, 19]} c={l.skin} d={l.skinD} o={l.tepi} sisi={s} />
      {g.t === 'kepal' ? <Kepal x={g.w[0]} y={g.w[1]} r={g.r ?? 0} l={l} /> : g.t !== 'none' && <Telapak x={g.w[0]} y={g.w[1]} r={g.r ?? 0} l={l} flip={s > 0} />}
      <Ruas a={h} b={m} r={[36, 31]} c={b} d={bd} o={bo} sisi={s} datar />
    </>
  );
};
/** Orang lari tampak samping, menghadap kanan. Kaki di y=0. */
export const Lari: React.FC<{ l: Look; x: number; y: number; s: number; baju: [string, string, string, string]; celana: [string, string, string]; sepatu: string; caping?: boolean; flip?: boolean; mulut?: Mulut }> = ({ l, x, y, s, baju: [b, , bd, bo], celana: [c, cd, co], sepatu, caping, flip, mulut = 'datar' }) => {
  const kaki = (k: P2, a: P2, r: number, w: [string, string]) => (<><g transform={`translate(${a[0]} ${a[1]}) rotate(${r})`}><path d="M-22-22Q-26 2-22 10H46Q50-2 34-8L14-22Z" fill={sepatu} /><path d="M-24 8H48V18H-24Z" fill="#efe9dc" /></g><Ruas a={k} b={a} r={[31, 22]} c={w[0]} d={w[1]} o={co} datar /><Ruas a={[0, -372]} b={k} r={[44, 32]} c={w[0]} d={w[1]} o={co} /></>);
  const tangan = (e: P2, w: P2, r: number) => (<><Ruas a={e} b={w} r={[19, 14]} c={l.skin} d={l.skinD} o={l.tepi} /><Ruas a={[44 + (e[0] - 44) * 0.55, -574 + (e[1] + 574) * 0.55]} b={e} r={[24, 19]} c={l.skin} d={l.skinD} o={l.tepi} /><Kepal x={w[0]} y={w[1]} r={r} l={l} /><Ruas a={[44, -574]} b={[44 + (e[0] - 44) * 0.6, -574 + (e[1] + 574) * 0.6]} r={[37, 31]} c={b} d={bd} o={bo} datar /></>);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={20} cy={8} rx={190} ry={26} fill="url(#bay)" />
      {tangan([128, -520], [196, -590], -40)}
      {kaki([-74, -196], [-206, -150], 58, [cd, cd])}{kaki([104, -236], [142, -40], -12, [c, cd])}
      <path d="M34-660V-600Q60-580 82-606V-660Z" fill={l.skinD} />
      <path d="M-58-388C-56-470-34-560-14-606Q10-640 50-632Q98-626 104-588C104-520 80-430 62-366Q0-350-58-366Z" fill={b} /><path d="M-58-388C-56-470-34-560-14-606L8-622C-4-540 0-440-12-358Q-36-358-58-366Z" fill={bd} /><path d="M-58-388C-56-470-34-560-14-606Q10-640 50-632Q98-626 104-588C104-520 80-430 62-366Q0-350-58-366Z" fill="none" stroke={bo} strokeWidth={1.6} opacity={0.35} />
      <g transform="translate(66 -704) scale(.74) rotate(7)"><Kepala l={l} mulut={mulut} mata={[0.6, 0]} caping={caping} hadap={1} /></g>
      {tangan([-54, -500], [-2, -424], 20)}
    </g>
  );
};
type P2 = [number, number];

/** Orang berdiri menghadap depan. Kaki di y=0, puncak kepala sekitar y=-765. */
export const Orang: React.FC<{ l: Look; x: number; y: number; s: number; baju: [string, string, string, string]; celana: [string, string, string]; sepatu: string; kemeja?: boolean; caping?: boolean; joran?: boolean; mata: [number, number]; mulut?: Mulut; lengan?: [Lengan, Lengan]; lari?: boolean; tanpaKaki?: boolean; hadap?: number; bengkak?: boolean; children?: React.ReactNode }> = ({ l, x, y, s, baju: [b, bl, bd, bo], celana: [c, cd, co], sepatu, kemeja, caping, joran, mata, mulut = 'teriak', lengan, lari, tanpaKaki, hadap, bengkak, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {!tanpaKaki && <ellipse cx={10} cy={4} rx={165} ry={30} fill="url(#bay)" />}
    {!tanpaKaki && [-1, 1].map((k) => <g key={k} transform={`translate(${k * 70} ${lari && k > 0 ? -104 : 0})`}><path d="M-26 0V-16Q-24-36 0-36T26-16V0Z" fill={sepatu} /><path d="M-28-8H28V4Q28 7 24 7H-24Q-28 7-28 4Z" fill="#efe9dc" /></g>)}
    {/* celana panjang */}
    {!tanpaKaki && [-1, 1].map((k) => <g key={k} transform={lari && k > 0 ? 'translate(0 -104) scale(1 .737)' : undefined}><path d={k < 0 ? 'M-74-396H6L-44-22H-98Z' : 'M-6-396H74L98-22H44Z'} fill={c} /><path d={k < 0 ? 'M-24-396H6L-44-22H-66Z' : 'M46-396H74L98-22H76Z'} fill={cd} /><path d={k < 0 ? 'M-74-396L-98-22H-44L-2-340' : 'M74-396L98-22H44L2-340'} fill="none" stroke={co} strokeWidth={1.6} opacity={0.35} /><path d={k < 0 ? 'M-97-34H-45' : 'M97-34H45'} stroke={co} strokeWidth={2.4} opacity={0.6} /></g>)}
    {/* leher */}
    <path d="M-24-672V-616Q0-590 24-616V-672Z" fill={l.skinD} />
    {/* badan */}
    <path d="M-34-634Q0-606 34-634Q74-628 82-600L74-470L76-384Q74-370 60-368Q0-362-60-368Q-74-370-76-384L-74-470L-82-600Q-74-628-34-634Z" fill={b} />
    <path d="M26-628L34-634Q74-628 82-600L74-470L76-384Q74-370 60-368Q40-366 26-365Q46-440 34-520Q28-580 26-628Z" fill={bd} />
    <path d="M-58-560Q-64-470-54-400L-46-400Q-54-480-48-560Z" fill={bl} opacity={0.8} /><path d="M-34-480Q-10-462 14-478M-30-430Q-6-416 20-428" stroke={bd} strokeWidth={2.6} fill="none" opacity={0.7} strokeLinecap="round" />
    <path d="M-34-634Q0-606 34-634Q74-628 82-600L74-470L76-384Q74-370 60-368Q0-362-60-368Q-74-370-76-384L-74-470L-82-600Q-74-628-34-634Z" fill="none" stroke={bo} strokeWidth={1.6} opacity={0.35} />
    {kemeja ? (
      <>
        <path d="M0-608V-366" stroke={bo} strokeWidth={3} opacity={0.8} />{range(5).map((i) => <circle key={i} cx={5} cy={-582 + i * 46} r={3.8} fill="#f4ecd8" />)}
        <path d="M-32-640L-4-606L-26-582L-46-626Z" fill={bl} stroke={bo} strokeWidth={1.5} /><path d="M32-640L4-606L26-582L46-626Z" fill={b} stroke={bo} strokeWidth={1.5} /><path d="M-56-552H-22V-514L-39-506L-56-514Z" fill={b} stroke={bo} strokeWidth={1.8} />
      </>
    ) : <path d="M-36-636Q0-600 36-636L30-642Q0-614-30-642Z" fill={bd} stroke={bo} strokeWidth={1.4} />}
    <g transform="translate(0 -712) scale(.74) rotate(-3)"><Kepala l={l} mulut={mulut} mata={mata} caping={caping} hadap={hadap} bengkak={bengkak} /></g>
    {lengan ? lengan.map((g, i) => <LenganBebas key={i} g={g} s={i ? 1 : -1} l={l} b={b} bd={bd} bo={bo} />) : (<>
    {/* lengan kiri layar: naik */}
    <Ruas a={[-150, -548]} b={[-172, -640]} r={[19, 14]} c={l.skin} d={l.skinD} o={l.tepi} /><Ruas a={[-118, -566]} b={[-150, -548]} r={[22, 19]} c={l.skin} d={l.skinD} o={l.tepi} sisi={1} />
    <Telapak x={-174} y={-648} r={-8} l={l} />
    <Ruas a={[-76, -594]} b={[-126, -564]} r={[36, 31]} c={b} d={bd} o={bo} sisi={-1} datar />
    {joran ? (
      <>
        <path d="M92-452L170-900" stroke="#6b4a22" strokeWidth={7} strokeLinecap="round" /><path d="M78-372L108-545" stroke="#3a2412" strokeWidth={12} strokeLinecap="round" /><path d="M170-900Q214-600 176-300T150 60" stroke="#f4f6ee" strokeWidth={2} fill="none" opacity={0.9} />
        <Ruas a={[104, -530]} b={[128, -484]} r={[24, 20]} c={l.skin} d={l.skinD} o={l.tepi} sisi={-1} /><Ruas a={[128, -484]} b={[104, -432]} r={[19, 15]} c={l.skin} d={l.skinD} o={l.tepi} sisi={-1} />
        <g transform="translate(92 -424) rotate(18)" fill={l.skinL} stroke={l.tepi} strokeWidth={1.5}><path d="M-22-14Q-24-24-10-25H12Q22-24 21-12V12Q20 22 8 22H-12Q-23 21-22 10Z" /><path d="M-22-9H8M-22 1H8M-22 11H8" fill="none" /></g>
        <Ruas a={[74, -592]} b={[102, -532]} r={[36, 31]} c={b} d={bd} o={bo} sisi={-1} datar />
      </>
    ) : (
      <>
        <Ruas a={[150, -548]} b={[172, -640]} r={[19, 14]} c={l.skin} d={l.skinD} o={l.tepi} /><Ruas a={[118, -566]} b={[150, -548]} r={[22, 19]} c={l.skin} d={l.skinD} o={l.tepi} />
        <Telapak x={174} y={-648} r={8} l={l} flip /><Ruas a={[76, -594]} b={[126, -564]} r={[36, 31]} c={b} d={bd} o={bo} datar />
      </>
    )}
    </>)}
    {children}
  </g>
);
export const ORANYE: [string, string, string, string] = ['#e07b2c', '#eb9a50', '#b85a1d', '#7a3710'];
export const TOSCA: [string, string, string, string] = ['#2f9188', '#52aba0', '#216b66', '#123f3e'];

/** Sarang lebah: sisir lilin setengah lingkaran, masih nempel di dahan patah */
export const Sarang: React.FC = () => {
  const p = 'M-150-92C-96-104-40-98 6-102C62-106 112-98 150-90C168-34 132 44 66 78C34 96-14 98-48 84C-124 56-168-20-150-92Z';
  return (
    <g>
      <ellipse cx={6} cy={88} rx={220} ry={32} fill="url(#bay)" />
      <g transform="rotate(-9)">
        <clipPath id="srg"><path d={p} /></clipPath>
        <path d={p} fill="#5d3710" transform="translate(13 7)" />
        <g clipPath="url(#srg)">
          <rect x={-190} y={-130} width={380} height={250} fill="#c98a34" />
          {range(16).flatMap((r) => range(22).map((c) => { const x = -180 + c * 17.4 + (r % 2) * 8.7, y = -108 + r * 15, v = rnd(`h${r}${c}`, 0, 1), t = y + 100 < 46 + Math.sin(x / 30) * 14; return <path key={`${r}-${c}`} d={`M${x} ${y - 8.5}l7.4 4.200v8.500l-7.400 4.200l-7.400-4.200v-8.500Z`} fill={t ? ['#e9c37a', '#dfb365', '#f0d194'][Math.floor(v * 3)] : v < 0.5 ? '#6d3e10' : v < 0.8 ? '#8a5317' : '#d99a3a'} />; }))}
          <path d="M44-130C112-50 92 40-10 110H200V-130Z" fill="#3d1f06" opacity={0.36} /><path d="M-140-80Q-156-10-100 40" stroke="#fbe3ad" strokeWidth={9} fill="none" opacity={0.4} strokeLinecap="round" />
        </g>
        <path d={p} fill="none" stroke="#3d2208" strokeWidth={2.2} />
        <path d="M-6-104L12-70L-8-44L18-10L6 22L16 40" stroke="#371c06" strokeWidth={5} fill="none" strokeLinejoin="round" />
        <path d="M-96 42C-96 66-92 74-88 84C-82 74-82 62-83 52M-34 84C-36 104-30 112-26 118C-20 108-21 98-22 88" fill="#e8a02a" stroke="#94590f" strokeWidth={1.2} />
        <path d="M-232-104C-150-128 60-130 246-98L272-114L260-90L280-76L246-72C90-98-110-100-222-72L-250-86Z" fill="#8a6848" /><path d="M-222-72C-110-100 90-98 246-72L251-85C90-114-120-112-236-88Z" fill="#5e432c" />
        {range(9).map((i) => <path key={i} d={`M${-190 + i * 48} ${-103 - Math.sin(i / 2.6) * 8}q18-4 32-1`} stroke="#4c3522" strokeWidth={2} fill="none" />)}
        {/* lebah nempel di sisir */}
        {range(7).map((i) => <LebahJauh key={i} x={rnd(`na${i}`, -118, 104)} y={rnd(`nb${i}`, -70, 56)} s={1.05} r={rnd(`nc${i}`, 0, 360)} />)}
        <Tajuk k="dhn" x={-196} y={-116} w={56} h={38} c={HIJAU} n={50} />
      </g>
    </g>
  );
};

export const Kolam: React.FC<{ y: number; k: string }> = ({ y, k }) => (
  <g>
    <path d={`M0 ${y - 16}C160 ${y - 40} 330 ${y + 4} 540 ${y - 14}S900 ${y - 38} 1080 ${y - 10}V1920H0Z`} fill="#6a5230" />
    <path d={`M0 ${y}C160 ${y - 24} 330 ${y + 20} 540 ${y + 2}S900 ${y - 22} 1080 ${y + 6}V1920H0Z`} fill="url(#air)" />
    <path d={`M0 ${y}C160 ${y - 24} 330 ${y + 20} 540 ${y + 2}S900 ${y - 22} 1080 ${y + 6}V${y + 26}C900 ${y} 700 ${y + 2} 540 ${y + 24}S160 ${y - 4} 0 ${y + 22}Z`} fill="#1f5b8c" opacity={0.35} />
    <Kilau k={k} n={44} y={[y + 40, 1890]} />
  </g>
);
export const Alang: React.FC<{ k: string; x: [number, number]; y: number; h: [number, number]; n: number }> = ({ k, x, y, h, n }) => <Rumpun k={k} n={n} x={x} y={[y - 6, y + 14]} h={h} c={['#3f7a35', '#8fb552', '#2c5e30', '#a9c768', '#4f8c3b']} />;

/** Kepala si kaos oranye nongol dari air, tengah di x=540 permukaan air y=1236 */
export const DiAir: React.FC<{ mulut: Mulut; mata: [number, number]; daun?: boolean }> = ({ mulut, mata, daun }) => {
  const k = React.useId().replace(/:/g, '');
  return (<>
    <g fill="none" stroke="#e3f3f7">{[[420, 78, 3, 0.4], [330, 58, 4, 0.6], [246, 40, 6, 0.9]].map(([a, b, w, o], i) => <ellipse key={i} cx={540} cy={1236} rx={a} ry={b} strokeWidth={w} opacity={o} />)}</g>
    <ellipse cx={540} cy={1244} rx={226} ry={34} fill="#184c78" opacity={0.6} />
    <clipPath id={k}><path d="M0 0H1080V1230Q900 1230 770 1232Q540 1276 310 1232Q200 1230 0 1230Z" /></clipPath>
    <g clipPath={`url(#${k})`}>
      <path d="M494 1130V1240Q540 1262 586 1240V1130Z" fill={A.skinD} />
      <path d="M322 1300Q324 1222 420 1204L492 1190Q540 1226 588 1190L660 1204Q756 1222 758 1300Z" fill={ORANYE[0]} /><path d="M588 1190L660 1204Q756 1222 758 1300H610Q616 1240 584 1200Z" fill={ORANYE[2]} /><path d="M322 1300Q324 1222 420 1204L492 1190Q540 1226 588 1190L660 1204Q756 1222 758 1300" fill="none" stroke={ORANYE[3]} strokeWidth={3} />
      <path d="M414 1206Q436 1230 432 1270M664 1206Q646 1230 650 1270" stroke={ORANYE[3]} strokeWidth={3} fill="none" opacity={0.7} /><path d="M488 1190Q540 1238 592 1190L584 1180Q540 1216 496 1180Z" fill={ORANYE[2]} stroke={ORANYE[3]} strokeWidth={2} />
      <g transform="translate(540 1006) rotate(-3) scale(2.15)">
        <Kepala l={A} mulut={mulut} mata={mata} basah />
        {daun && (<g transform="translate(14 -90) rotate(10)" stroke="#2c5e30" strokeWidth={1}><path d="M0 6C-30 6-44-6-38-18C-22-26-2-16 4 2Z" fill="#7fb34a" /><path d="M4 6C10-16 28-24 40-14C40 0 22 10 8 8Z" fill="#5b9440" /><path d="M0 4L-32-14M8 4L34-10" stroke="#c6e08a" strokeWidth={1.4} /></g>)}
        <g fill="#d8eef4" fillOpacity={0.9} stroke="#7fb0c4" strokeWidth={0.8}>{[[-38, 6, 0.9], [36, 34, 1], [-26, 46, 0.8], [31, -34, 0.7], [-13, 82, 0.8], [-35, -28, 0.6]].map(([a, b, s], i) => <path key={i} transform={`translate(${a} ${b}) scale(${s})`} d="M0-9C4-2 5 6 0 6S-4-2 0-9Z" />)}</g>
      </g>
    </g>
    <path d="M298 1232Q540 1288 782 1232" stroke="#f3fafb" strokeWidth={6} fill="none" strokeLinecap="round" />
  </>);
};

export const Hook: React.FC = () => (
  <Frame>
    <Jauh h={690} k="p" />
    <Awan k="a" x={440} y={200} s={0.95} /><Awan k="b" x={830} y={372} s={0.72} />
    <Kelapa k="k1" x={404} y={712} s={0.74} pucat /><Kelapa k="k4" x={716} y={706} s={0.62} pucat />
    <path d="M0 690H1080V1200H0Z" fill="url(#tanah)" />
    {/* petak sawah dan sorot cahaya di rumput */}
    {range(5).map((i) => <path key={i} d={`M0 ${706 + i * 17}Q540 ${698 + i * 19} 1080 ${708 + i * 16}`} stroke={i % 2 ? '#8fb84c' : '#d2e58a'} strokeWidth={4 + i} fill="none" opacity={0.75} />)}
    <path d="M300 800L0 1000V1200H130L420 800ZM640 800L760 1200H980L770 800Z" fill="#d3ec8a" opacity={0.22} />
    <Pohon k="t1" x={985} y={852} s={1.05} /><Kelapa k="k3" x={22} y={880} s={1.25} />
    <path d="M596 900C520 960 650 1010 560 1190H730C740 1010 640 970 690 900Z" fill="#c9a66c" opacity={0.85} />
    <Warung x={622} y={905} s={0.66} />
    <Rumpun k="r1" n={46} x={[0, 1080]} y={[930, 1160]} h={[14, 34]} c={['#4f8c38', '#b9d470', '#6fa844']} />
    <Kolam y={1200} k="om" />
    <Orang l={A} x={214} y={1146} s={0.85} baju={ORANYE} celana={['#51698a', '#3a4f6d', '#22324a']} sepatu="#3b2a22" mata={[0.35, 0.4]} />
    <Orang l={B} x={884} y={1146} s={0.85} baju={TOSCA} celana={['#a08a68', '#7f6b4d', '#54452f']} sepatu="#2f3438" mata={[-0.35, 0.4]} kemeja caping joran />
    <g>{range(13).map((i) => { const a = (i / 12) * Math.PI; return <circle key={i} cx={548 - Math.cos(a) * rnd(`db${i}`, 150, 215)} cy={1136 - Math.sin(a) * rnd(`dc${i}`, 0, 40)} r={rnd(`dr${i}`, 26, 52)} fill="url(#debu)" />; })}</g>
    <g transform="translate(548 1052)"><Sarang /></g>
    <g fill="#7a5a30">{range(22).map((i) => { const k = i % 2 ? 1 : -1; return <ellipse key={i} cx={548 + k * rnd(`kx${i}`, 130, 235)} cy={rnd(`ky${i}`, 1040, 1150)} rx={rnd(`kr${i}`, 2, 6)} ry={3} />; })}</g>
    {range(13).map((i) => { const x = rnd(`la${i}`, 390, 720), y = rnd(`lr${i}`, 420, 940); return x > 480 && x < 745 && y > 650 && y < 850 ? null : <LebahJauh key={i} x={x} y={y} s={rnd(`ls${i}`, 0.8, 1.35)} r={rnd(`lt${i}`, -35, 35)} flip={x > 550} />; })}
    <Lebah k="b1" x={452} y={846} s={0.86} r={12} /><Lebah k="b2" x={640} y={470} s={0.72} r={-14} flip /><Lebah k="b3" x={500} y={590} s={0.9} r={16} />
    <Alang k="r2" n={8} x={[-10, 90]} y={1222} h={[80, 190]} /><Alang k="r3" n={7} x={[1010, 1090]} y={1222} h={[70, 160]} />
    {/* dahan tempat sarang tadi */}
    <path d="M1090 104C900 120 760 176 612 186L604 170L622 164L608 150C760 142 900 66 1090 30Z" fill="#8a6848" /><path d="M1090 104C900 120 760 176 612 186L614 174C760 166 900 106 1090 84Z" fill="#5e432c" /><path d="M604 150l22 14l-16 8l14 14" fill="#e3c792" stroke="#e3c792" strokeWidth={5} />
    <Tajuk k="d1" x={960} y={16} w={330} h={150} c={HIJAU} n={230} /><Tajuk k="d2" x={70} y={-30} w={230} h={120} c={HIJAU} />
  </Frame>
);

export const Nongol: React.FC = () => (
  <Frame>
    <Jauh h={540} k="q" />
    <Awan k="c" x={330} y={120} s={1.1} /><Awan k="d" x={800} y={110} s={0.85} />
    <Kelapa k="n1" x={470} y={566} s={0.78} pucat />
    <path d="M0 540H1080V920H0Z" fill="url(#tanah)" /><path d="M420 600L120 900H400L560 600Z" fill="#d3ec8a" opacity={0.25} />
    <Kelapa k="n2" x={52} y={760} s={1.45} /><Pohon k="t2" x={1030} y={740} s={1.25} />
    <Warung x={792} y={764} s={1.02} tutup>
      <g transform="translate(-32 -118) scale(.68)">
        <path d="M-92 120Q-92 66-34 60H34Q92 66 92 120Z" fill={TOSCA[0]} /><path d="M20 60H34Q92 66 92 120H20Z" fill={TOSCA[2]} /><rect x={-20} y={44} width={40} height={36} fill={B.skinD} />
        <g transform="translate(0 -14)"><Kepala l={B} mulut="senyum" mata={[-0.8, 0.6]} caping /></g>
      </g>
    </Warung>
    <Rumpun k="nr" n={40} x={[0, 1080]} y={[790, 868]} h={[20, 48]} c={['#4f8c38', '#b9d470', '#6fa844']} />
    <Kolam y={890} k="no" />
    <Alang k="ns" n={12} x={[-20, 130]} y={930} h={[120, 270]} /><Alang k="nt" n={7} x={[1000, 1100]} y={920} h={[80, 190]} />
    <DiAir mulut="ngap" mata={[-0.4, -0.75]} daun />
    <g fill="#eaf6f9">{range(26).map((i) => { const k = i % 2 ? -1 : 1; return <ellipse key={i} cx={540 + k * rnd(`tx${i}`, 180, 330)} cy={rnd(`ty${i}`, 1060, 1225)} rx={rnd(`tr${i}`, 2.5, 7)} ry={rnd(`tr${i}`, 4, 10)} />; })}</g>
    {range(34).map((i) => { const x = rnd(`mx${i}`, 40, 1040), y = rnd(`my${i}`, 230, 760); return x > 540 && y > 370 ? null : <LebahJauh key={i} x={x} y={y} s={rnd(`ms${i}`, 1, 1.8)} r={rnd(`mr${i}`, -25, 25)} flip={x < 540} />; })}
    <Lebah k="B1" x={190} y={742} s={1.75} r={26} flip /><Lebah k="B2" x={410} y={606} s={1.35} r={34} flip />
    <Lebah k="B4" x={900} y={930} s={1.85} r={-18} /><Lebah k="B5" x={176} y={1040} s={1.4} r={2} flip />
  </Frame>
);
