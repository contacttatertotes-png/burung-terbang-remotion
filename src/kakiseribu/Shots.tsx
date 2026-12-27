import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame } from 'remotion';
import { blink, INK, iv, Pt } from '../ular/lib';
import { Dapur, RuangTamu, Warung } from '../ular/Loc';
import { Shadow } from '../ular/ShotsA';
import { PapanGantung, Pigura } from '../ular/Watermark';
import { Cam, Foreground, Layer, Vignette, Yard } from '../ular/Yard';
import { Toples } from '../kucing/Benda';
import { Kepala, KAOS, Orang } from '../kucing/Orang';
import { Bahaya, G, kam as kamAsli, MALAM, Miring, P, pop, Selimut, Warnai } from '../kucing/Shots';
import { Tembus } from '../kucing/Tembus';
import { Kamar, Teks } from '../kucing/Tempat';
import { Belakang, KULIT, lengan, lengkung, range, tangan } from '../kucing/tubuh';
import { Bust } from '../ular/Man';
import { Celah, Semak, TanahBelah, Tembok } from './Latar';
import { gel, gulung, KakiSeribu, Kelabang, MukaKelabang, MukaKS, rata, Siput, Stopwatch } from './Serangga';

/** kamera lebih kalem dari episode kucing: pemilik minta penonton tidak pusing */
const kam: typeof kamAsli = (f, len, a, b, e = Easing.inOut(Easing.sin)) => { const m = a.map((v, i) => (v + b[i]) / 2), d = (q: number[]) => q.map((v, i) => m[i] + (v - m[i]) * 0.6) as [number, number, number]; return kamAsli(f, len, d(a), d(b), e); };
const S = { stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const Senter: React.FC = () => <g {...S}><path d="M-34 60V-40L-58 -92H58L34 -40V60Z" fill="#c9452f" /><rect x={-58} y={-112} width={116} height={28} rx={8} fill="#ffe9a8" /><path d="M0 -20v30" stroke="#ffe9a8" strokeWidth={14} /></g>;
/** telapak tangan besar menghadap penonton, pergelangan (x,y) */
const Telapak: React.FC<{ x: number; y: number; dari?: Pt; s?: number; putar?: number; atas?: React.ReactNode }> = ({ x, y, dari = [760, 2080], s = 5.6, putar = 0, atas }) => <><Belakang tb={12} a={{ ...lengan(dari, { siku: [(x + dari[0]) / 2 + 20, (y + dari[1]) / 2], tuju: [x, y] }, KAOS, 1, { r: s * 21.5, panjang: 0.2 }), kain: undefined, ujung: tangan('buka', [x, y], putar, s, true, KULIT, 12) }} />{atas}</>;

/** Bayangan misterius di tembok malam, disorot senter. t=0 adalah frame pertama film dan frame setelah film habis:
 *  semua gerak menyambung lewat t. */
const TembokMalam: React.FC<{ t: number; jam: React.ReactNode }> = ({ t, jam }) => {
  const cam: Cam = { x: t * 0.6, y: -t * 0.2, z: 1.08 + t * 0.0016 }, x = 500 + t * 2, y = 800 + Math.sin(t * 0.09) * 14, lx = 540 + t * 1.6, ly = 800 + Math.sin(t * 0.07) * 20;
  return (
    <AbsoluteFill><Tembok cam={cam} w="krem" /><Warnai c="#31407e" o={0.94} />
      <Layer cam={cam} depth={0.95}><defs><radialGradient id="str"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.72" stopColor="#f3d98f" /><stop offset="0.94" stopColor="#e0bd6c" /><stop offset="1" stopColor="#e0bd6c" stopOpacity={0} /></radialGradient></defs><circle cx={lx} cy={ly} r={450} fill="url(#str)" /></Layer>
      <Layer cam={cam} depth={1}><G x={x} y={y} r={-13}><KakiSeribu polos f={t} r={46} kaki={1.75} cepat={0.5} pts={gulung(0, 640, 46, 0.9, t * 0.8)} /></G></Layer>
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>{jam}</svg><Vignette k={1.2} />
    </AbsoluteFill>
  );
};
/** 1A: sambungan dari 12B */
export const S1A: React.FC<P> = ({ len = 30 }) => { const f = useCurrentFrame(); const u = f / len; return <TembokMalam t={f} jam={<G x={540} y={300}><Stopwatch n={u < 0.6 ? 3 : 2} sisa={1 - u * 0.4} /></G>} />; };
const Papan: React.FC<{ x: number; y: number; r: number; c: string; children: string }> = ({ x, y, r, c, children }) => <G x={x} y={y} r={r}><path d="M0 60V330" {...S} strokeWidth={36} /><path d="M0 60V330" stroke="#c99a62" strokeWidth={18} /><rect x={-205} y={-100} width={410} height={176} rx={22} fill={c} {...S} strokeWidth={12} /><Teks x={0} y={16} s={86} c="#fff" garis={16}>{children}</Teks></G>;
/** 1B: bingung pilih yang mana */
export const S1B: React.FC<P> = ({ len = 36, k }) => {
  const f = useCurrentFrame(), a = k?.enggak ?? 44, g0 = k?.gigit ?? 22, naik = 960 * (1 - iv(f, [g0 - 8, g0 + 2], [0, 1], Easing.out(Easing.back(1.2)))), naik2 = 960 * (1 - iv(f, [a - 10, a], [0, 1], Easing.out(Easing.back(1.2)))), cam = kam(f, len, [0, 40, 1], [0, 10, 1.1]), z = f < a ? -1 : 1, q = iv(f, [0, g0 - 6, g0, a - 4, a + 3], [0, 0, -1, -1, 1]);
  return (
    <AbsoluteFill><Kamar f={f} cam={{ ...cam, x: 120, z: cam.z * 1.15 }} blur={9} />{MALAM}
      <Layer cam={cam} depth={1}><G x={540} y={680} s={1.12}><G x={0} y={390}><Bust cloth={KAOS.c} /></G><G x={0} y={0} r={q * 5}><Kepala f={f} panic={0.32} px={q} py={f < g0 - 6 ? -0.8 : 0.4} /></G></G>
        <Papan x={272} y={1120 + naik - (z < 0 ? 46 : 0)} r={-6 + Math.sin(f * 0.4) * 3} c="#d8462f">gigit</Papan><Papan x={808} y={1120 + naik2 - (z > 0 ? 46 : 0)} r={6 + Math.sin(f * 0.4 + 1) * 3} c="#3f8f57">enggak</Papan>
        {[272, 808].map((x, i) => <Belakang key={x} tb={11} a={lengan([540 + (i ? 1 : -1) * 260, 2050], { siku: [x + (i ? 60 : -60), 1760 + (i ? naik2 : naik)], tuju: [x, 1530 + (i ? naik2 : naik) - (i === (z > 0 ? 1 : 0) ? 46 : 0)], tgn: 'genggam' }, KAOS, i ? 1 : -1, { r: 54, panjang: 0.4, s: 2.700 })} />)}</Layer>
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}><G x={900} y={250} s={0.66}><Stopwatch n={f < g0 ? 2 : 1} sisa={0.6 * (1 - f / len)} /></G></svg><Vignette k={1.1} />
    </AbsoluteFill>
  );
};
/** 2A: gepeng, nyelip di bawah pintu, lalu ngebut */
export const S2A: React.FC<P> = ({ len = 70, k }) => {
  const f = useCurrentFrame(), a = k?.larinya ?? 30, cam = kam(f, len, [-40, -20, 1.03], [40, 40, 1.12]), d = f < a ? 640 + f * 10 : 640 + a * 10 + (f - a) * 34;
  // jalur: keluar dari celah, belok, lalu lari ke kanan
  const J = rata(lengkung([[640, -300], [600, 300], [560, 760], [420, 960], [420, 1130], [600, 1230], [860, 1160], [1200, 1040], [1700, 960], [2600, 900]]), 10), e = Math.min(J.length, Math.round((d + 420) / 10)), t = J.slice(Math.max(0, e - 76), e).map(([x, y], i): Pt => [x + Math.sin(i * 0.12 - f * 0.5) * 16, y + Math.cos(i * 0.12 - f * 0.5) * 8]);
  return <AbsoluteFill><Celah cam={cam} malam dalam={<><Shadow x={540} y={790} rx={240} ry={20} /></>} /><Layer cam={cam} depth={1}><clipPath id="klr"><path d="M-700 742H1800V2700H-700Z" /></clipPath><g clipPath="url(#klr)"><Kelabang f={f} pts={t} w={62} cepat={f < a ? 1.1 : 2.1} /></g>{f > a + 3 && range(5).map((i) => <path key={i} d={`M${t[0][0] - 60 - ((i * 97 + f * 40) % 260)} ${t[0][1] - 70 + i * 46}h${150 + (i % 3) * 60}`} stroke="#fffdf4" strokeWidth={12} strokeLinecap="round" opacity={0.7} />)}</Layer><Warnai c="#8f8fd0" o={0.45} /><Vignette k={1.2} /></AbsoluteFill>;
};
/** 2B: gigitannya berbisa, layar merah */
export const S2B: React.FC<P> = ({ len = 50, k }) => {
  const f = useCurrentFrame(), a = k?.gigitannya ?? 18, cam = kam(f, len, [0, 40, 1], [0, -10, 1.22]), o = iv(f, [a - 2, a + 1, len], [0, 1, 0.9]);
  return <Bahaya f={f} o={o}><Tembok cam={cam} w="hijau" blur={7} /><Layer cam={cam} depth={1}><G x={540} y={745} s={1.06} r={Math.sin(f * 0.14) * 4}><MukaKelabang f={f} taring={iv(f, [a, a + 5], [0.2, 1]) * (0.8 + Math.sin(f * 0.6) * 0.2)} bisa={iv(f, [a + 2, a + 6], [0, 1])} mangap={iv(f, [a, a + 5], [0, 1])} px={Math.sin(f * 0.1) * 0.5} py={0.1} /></G></Layer><Vignette k={1.3} /></Bahaya>;
};
/** 3: yang ini pelan, disalip siput, lalu melingkar dan kenalan. Di bawah pigura logo */
export const S3: React.FC<P> = ({ len = 125, k }) => {
  const f = useCurrentFrame(), a = k?.melingkar ?? 55, b = Math.max(a + 24, k?.kaki ?? 90), cam = kam(f, len, [-40, 20, 1.0], [30, 10, 1.16]);
  const u = iv(f, [a - 4, b - 6], [0, 1], Easing.inOut(Easing.quad)) - iv(f, [b, b + 14], [0, 0.32], Easing.out(Easing.back(1.5))), x = 470 + Math.min(f, a) * 1.1, d = { r: 56, pts: gulung(u, 820, 56, 0.8, Math.min(f, a) * 0.5) };
  return (
    <AbsoluteFill><Tembok cam={cam} w="krem" saklar={false} /><Layer cam={cam} depth={0.94}><G x={-326} y={-20} s={1.02}><Pigura /></G></Layer>
      <Layer cam={cam} depth={1}><G x={x} y={840} r={-3 + u * 24}><g opacity={0.2} transform="translate(12 22)"><KakiSeribu polos f={f} {...d} kaki={1 - u * 0.9} /></g><KakiSeribu f={f} cepat={0.35} {...d} kaki={1 - u * 0.9} kepala={1.05 + iv(f, [b, b + 10], [0, 0.4])} muka={{ lid: Math.max(iv(f, [0, a, b - 8, b, b + 6], [0.42, 0.42, 1, 1, 0.1]), blink(f, [22, b + 24])), px: 0.6 * (1 - u), senyum: 0.6 + iv(f, [b, b + 8], [0, 0.6]) }} /></G>
        <path d="M-700 1246H1800V1272H-700Z" fill="#a56d45" {...S} strokeWidth={7} /><G x={-160 + f * 12.5} y={1244} s={0.95}><Siput f={f} /></G></Layer><Vignette /></AbsoluteFill>
  );
};
const Pegang: React.FC<{ f: number; cam: Cam; u: number; turun?: number; muka: React.ComponentProps<typeof Kepala>; ks: MukaKS }> = ({ f, cam, u, turun = 0, muka, ks }) => (
  <><RuangTamu f={f} cam={cam} blur={8} /><Layer cam={cam} depth={0.92}><G x={500} y={470} s={1.02}><G x={0} y={390}><Bust cloth={KAOS.c} /></G><Kepala f={f} {...muka} /></G></Layer>
    <Layer cam={cam} depth={1.05}><g transform={`translate(${turun * 0.3} ${turun})`}><Telapak x={600} y={1300} dari={[900, 2100]} putar={-8} s={5.4} /><G x={560} y={1150}><g opacity={0.25} transform="translate(8 18)"><KakiSeribu polos f={f} r={33} kaki={0.4} pts={gulung(u, 520, 33, 0.7, f)} /></g><KakiSeribu f={f} r={33} kaki={1 - u * 0.9} kepala={1.2} pts={gulung(u, 520, 33, 0.7, f)} muka={ks} /></G></g></Layer></>
);
const cam45 = (f: number, len: number): Cam => ({ x: 0, y: 14, z: 1.02 + Math.min(1, f / len) * 0.07 });
/** 4: lega, lalu diambil pakai tangan */
export const S4: React.FC<P> = ({ len = 80, k }) => { const f = useCurrentFrame(), a = k?.ambil ?? 40, h = iv(f, [0, 14, a - 6, a], [0, 1, 1, 0]), y = iv(f, [a - 8, a + 6], [1150, 0], Easing.out(Easing.cubic)); return (
  <AbsoluteFill><Pegang f={f} cam={cam45(f, len)} turun={y} u={0.6} muka={{ lid: Math.max(0.2 + h * 0.75, blink(f, [a + 18])), px: 0.1, py: 0.95 }} ks={{ lid: 0.3, py: -0.8, senyum: 0.8 }} />
    <Layer cam={cam45(f, len)} depth={1}>{[0, 1, 2].map((i) => { const u = iv(f, [6 + i * 4, 24 + i * 4], [0, 1], Easing.linear); return u > 0 && u < 1 ? <circle key={i} cx={560 + u * 280} cy={680 + i * 24 - u * 30} r={16 + u * 42} fill="#fffdf4" stroke={INK} strokeWidth={8} opacity={1 - u * u} /> : null; })}</Layer><Vignette /></AbsoluteFill>
); };
/** 5A: sambungan langsung dari adegan 4 (kamera sama), layar jadi merah */
export const S5A: React.FC<P> = ({ len = 26 }) => { const f = useCurrentFrame(), c = cam45(1, 1); return <Bahaya f={f} o={iv(f, [0, 3, len], [0, 1, 0.9])}><Pegang f={f} cam={{ ...c, z: c.z + f * 0.002 }} u={iv(f, [0, 9], [0.6, 1])} muka={{ panic: iv(f, [0, 5], [0.1, 1]), py: 0.9 }} ks={{ lid: 0, panik: 1 }} /><Vignette k={1.2} /></Bahaya>; };
/** 5B: kaki seribu di telapak jadi transparan, kantong cairannya netes, kulitnya perih */
export const S5B: React.FC<P> = ({ len = 90, k }) => {
  const f = useCurrentFrame(), a = k?.kulit ?? 45, cam = kam(f, len, [20, 70, 1], [-10, 10, 1.14]), sc = iv(f, [2, 18], [-260, 260], Easing.linear), d = 0.5 + Math.sin(f * 0.4) * 0.5, u = iv(f, [16, a + 12], [0, 1]), z = iv(f, [a, a + 8], [0, 1]), t = gulung(1, 640, 42), q = rata(t, 46);
  return (
    <AbsoluteFill><Dapur f={f} cam={cam} blur={9} /><Layer cam={cam} depth={1}><Telapak x={560} y={1330} dari={[640, 2300]} s={8.6} putar={Math.sin(f * 1.1) * 1.2 * z} />
      <G x={556} y={1110} s={0.4 + u * 1.25}><path d="M-120 -40C-110 -110 -20 -120 30 -100C100 -110 140 -40 116 20C120 90 30 104 -20 90C-90 104 -140 30 -120 -40Z" fill="#c4502e" opacity={u * (0.5 + d * 0.3 * z)} /><path d="M-92 -30C-80 -84 0 -80 36 -68C80 -70 94 -20 78 26C74 66 10 70 -14 60C-70 66 -104 10 -92 -30Z" fill="#6b2f17" opacity={u * 0.7} /></G>
      <G x={556} y={1106}><Tembus batas={sc} organ={<>{q.slice(1, -1).map(([x, y], i) => { const g = 0.5 + Math.sin(f * 0.35 + i) * 0.5; return <g key={i}><circle cx={x} cy={y} r={19 + g * 8} fill="#ffb52c" opacity={0.35} /><circle cx={x} cy={y} r={15} fill="#ffb52c" stroke={INK} strokeWidth={6} /><circle cx={x - 4} cy={y - 5} r={4} fill="#fff" /></g>; })}</>}><KakiSeribu f={f} r={42} kaki={0.1} kepala={1.1} pts={t} muka={{ lid: 0, panik: 1 }} /></Tembus>
        {range(8).map((i) => { const v = ((f - 16 + i * 4) % 26) / 26, r = (i / 8) * Math.PI * 2 + 0.2; return f > 16 ? <path key={i} transform={`translate(${Math.cos(r) * (165 + v * 70)} ${Math.sin(r) * (165 + v * 70)}) rotate(${(r * 180) / Math.PI - 90}) scale(${1 - v * 0.4})`} d="M0 -24C16 -4 18 18 0 22C-18 18 -16 -4 0 -24Z" fill="#ffb52c" stroke={INK} strokeWidth={6} opacity={1 - v * v} /> : null; })}</G>
      {z > 0.02 && range(7).map((i) => <G key={i} x={556} y={1110} r={-90 + (i - 3) * 33} s={z * (1 + d * 0.1)}><path d="M320 0l34 -20l12 30l42 -18" stroke={INK} strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M320 0l34 -20l12 30l42 -18" stroke="#ffd24a" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></G>)}</Layer><Vignette k={1.1} /></AbsoluteFill>
  );
};
const Kertas: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g {...S}><path d="M-190 -20L-150 -84H150L190 -20Q0 14 -190 -20Z" fill="#fffdf4" /><path d="M-120 -40H110M-110 -60H60" stroke="#b9c3cf" strokeWidth={5} />{children}</g>;
/** 6: diangkat pakai kertas, lalu dibuang ke halaman */
export const S6: React.FC<P> = ({ len = 90, k }) => {
  const f = useCurrentFrame(), b = k?.buang ?? 50, ay = iv(f, [b - 4, b + 4], [0, 1]), hy = -470 + Math.sin(f * 0.2) * 5 - ay * 130, cam = kam(f, len, [-40, 20, 1.03], [50, 10, 1.12]), u = iv(f, [b + 1, b + 20], [0, 1], Easing.linear), x0 = 290 + 200 * 0.92, y0 = 1290 + (hy - 62) * 0.92, x = x0 + u * 390, y = y0 - Math.sin(u * Math.PI) * 300 + u * 380;
  return (
    <AbsoluteFill><Yard f={f} cam={cam} blur={2} house={false} /><Layer cam={cam} depth={1}><Shadow x={270} y={1300} rx={190} ry={26} /><G x={270} y={1290} s={0.92}><Orang f={f} miring={7} sandal muka={{ px: 0.8, py: 0.5 - ay * 0.6, lid: Math.max(0.3, blink(f, [20])) }} tangan={[{ siku: [-170, -420], tuju: [70, hy + 12], tgn: 'genggam', putar: 0 }, { siku: [236, -430], tuju: [306, hy + 14], tgn: 'genggam', putar: 0 }]} alat={<G x={196} y={hy} r={-ay * 26} s={0.72}><Kertas /></G>} /></G>
      <Semak x={880} y={1290} s={0.9} /><G x={x} y={y} r={u * 420}><KakiSeribu f={f} r={24} kaki={0.1} kepala={1.25} pts={gulung(1, 350, 24)} muka={{ panik: u > 0 ? 1 : 0, lid: u > 0 ? 0 : 0.6 }} /></G><Semak x={760} y={1330} s={0.7} /><Semak x={1010} y={1330} s={0.78} /></Layer><Foreground f={f} cam={cam} h={200} blur={3} /><Vignette /></AbsoluteFill>
  );
};
/** 7A: besoknya dateng lagi, bawa temen */
export const S7A: React.FC<P> = ({ len = 40 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [50, -40, 1.14], [-30, 40, 1.02]);
  return (
    <AbsoluteFill><Celah cam={cam} dalam={<path d="M-700 790L-200 1900H1300L1800 790Z" fill="#ffe9a8" opacity={0.35} />} />
      <Layer cam={cam} depth={1}><clipPath id="msk"><path d="M-700 735H1800V2700H-700Z" /></clipPath><g clipPath="url(#msk)">{[[190, 0.9, 9, 36], [900, 0.95, 4, 37], [540, 1.35, 0, 50]].map(([x, v, d, r], i) => { const y = Math.min(i === 2 ? 1130 : 1040, 740 + Math.max(0, f + 12 - d) * 9.5 * v); return <KakiSeribu key={x} f={f + d * 3} r={r} pts={gel(x + (i - 1) * 60, y - 620, x, y, 26, f * 0.12 + i, 7)} muka={{ lid: Math.max(0.35, blink(f, [16 + d])), py: 0.2, senyum: 0.9 }} />; })}</g></Layer><Vignette /></AbsoluteFill>
  );
};
/** 7B: rumahnya kebanjiran */
export const S7B: React.FC<P> = ({ len = 55 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-60, 210, 1.2], [50, -60, 1.02]), a = iv(f, [0, len], [0.45, 0.93], Easing.linear), n = f * 3.2;
  const L1 = rata([[640, 1420], [560, 1290], [760, 1130], [640, 1010], [330, 940], [225, 820], [280, 690], [270, 560], [250, 460]].reduce<Pt[]>((o, p, i, arr) => { if (!i) return [p as Pt]; const q = arr[i - 1]; range(10).forEach((k) => { const u = (k + 1) / 10; o.push([q[0] + (p[0] - q[0]) * u, q[1] + (p[1] - q[1]) * u]); }); return o; }, []), 8);
  const L2 = rata([[640, 1000], [800, 900], [850, 780], [800, 660], [800, 545], [830, 440]].reduce<Pt[]>((o, p, i, arr) => { if (!i) return [p as Pt]; const q = arr[i - 1]; range(10).forEach((k) => { const u = (k + 1) / 10; o.push([q[0] + (p[0] - q[0]) * u, q[1] + (p[1] - q[1]) * u]); }); return o; }, []), 8);
  const halus = (t: Pt[]) => t.map((_, i): Pt => { const w = t.slice(Math.max(0, i - 9), i + 10); return [w.reduce((s, p) => s + p[0], 0) / w.length, w.reduce((s, p) => s + p[1], 0) / w.length]; });
  const po = (t: Pt[], m: number, l: number) => { const h = halus(t), e = Math.min(h.length, Math.round(m + l)); return h.slice(Math.max(0, e - l), e); };
  return <AbsoluteFill><TanahBelah f={f} cam={cam} air={a}><KakiSeribu f={f} r={38} kepala={1.1} pts={po(L1, 42 + n * 0.5, 38)} muka={{ panik: 0.8, lid: 0, py: -0.8 }} /><KakiSeribu f={f + 9} r={36} kepala={1.1} pts={po(L2, 4 + n * 0.45, 34)} muka={{ panik: 0.7, lid: 0, py: -0.8 }} /></TanahBelah><Warnai c="#8fb0c4" o={0.25} /><Vignette k={1.1} /></AbsoluteFill>;
};
/** 8: dibiarin, malah nemplok di badan */
export const S8: React.FC<P> = ({ len = 62 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-60, 40, 1.18], [40, 0, 1.02]);
  return (
    <AbsoluteFill><RuangTamu f={f} cam={cam} blur={4} /><Layer cam={cam} depth={1}><Shadow x={540} y={1290} rx={380} ry={40} />
      <G x={540} y={1590} s={1.2}><Orang sila f={f} miring={3} muka={{ lid: Math.max(0.5, blink(f, [20, 44])), px: 0.1, py: 0.1 }} tangan={[{ siku: [-218, -470], tuju: [-196, -340], tgn: 'buka', putar: 6 }, { siku: [256, -432], tuju: [168, -590 + Math.sin(f * 0.12) * 8], tgn: 'genggam', putar: 10 }]} alat={<><G x={92} y={-676 + Math.sin(f * 0.12) * 8} s={0.8}><g {...S}><path d="M-46 -50V40Q0 54 46 40V-50Z" fill="#f3ead2" /><path d="M46 -34q44 0 34 34q-8 20 -34 16" fill="none" /></g></G></>} />
        <KakiSeribu f={f} r={19} kepala={1.25} pts={gel(-120, -912 + 6, 80, -1010, 14, f * 0.1, 7)} muka={{ lid: 0.5, senyum: 1 }} /><KakiSeribu f={f + 5} r={18} kepala={1.25} pts={gel(-70, -430, -120, -640, 12, f * 0.1, 7)} muka={{ lid: 0.45 }} /></G>
      <G x={910} y={760} r={-84}><KakiSeribu f={f + 8} r={25} pts={gulung(0, 330, 25, 0.8, f * 0.4)} muka={{ lid: 0.4 }} /></G></Layer><Vignette /></AbsoluteFill>
  );
};
/** 9: ada yang ngintip dari gelap, lalu nerkam */
export const S9: React.FC<P> = ({ len = 80, k }) => {
  const f = useCurrentFrame(), a = k?.kelabang ?? 34, cam = kam(f, len, [0, 40, 1.02], [0, 0, 1.2], Easing.linear), u = iv(f, [a - 3, a + 8], [0, 1], Easing.out(Easing.back(1.4))), g = Math.sin(f * 1.9) * (f > a ? 6 : 2);
  return (
    <Bahaya f={f} o={iv(f, [a - 1, a + 2, len], [0, 1, 0.85])}><Dapur f={f} cam={cam} blur={7} /><Warnai c="#4a55a0" o={0.75} />
      <Layer cam={cam} depth={0.96}><path d="M-500 -500H1600V980Q540 900 -500 980Z" fill="#06060f" opacity={0.82 * (1 - u)} /><G x={540} y={700 - u * 150} s={0.72 + u * 0.5}><g opacity={u}><MukaKelabang f={f} taring={u * (0.7 + Math.sin(f * 0.5) * 0.3)} mangap={u} py={1} /></g>{u < 0.5 && [-1, 1].map((s) => <g key={s} opacity={f > 6 ? 1 : 0}><path d={`M${s * 50} -46L${s * 178} -96Q${s * 190} 10 ${s * 112} 20Q${s * 50} 20 ${s * 50} -46Z`} fill="#ffd24a" /><ellipse cx={s * 112} cy={-26} rx={11} ry={32} fill="#1a0f0a" /></g>)}</G></Layer>
      <Layer cam={cam} depth={1.05}><Shadow x={500} y={1225} rx={330} ry={26} /><G x={500 + g} y={1140}><KakiSeribu f={f} r={50} kepala={1.25} cepat={0.2} pts={gulung(0, 560, 50, 0.7)} muka={{ panik: iv(f, [10, a], [0, 1]), lid: 0, px: iv(f, [12, 20], [0, -0.7]), py: iv(f, [12, 20], [0, -0.9]) }} /></G></Layer><Vignette k={1.3} /></Bahaya>
  );
};
/** 10: prasmanan buat kelabang, di warung */
export const S10: React.FC<P> = ({ len = 120, k }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-80, 10, 1.04], [60, 20, 1.14]), a = k?.seribu ?? 40, b = k?.makanan ?? 60, m = f > b ? 0.5 + Math.sin(f * 0.4) * 0.5 : 0.1;
  const kk = (s: number, x: number, y: number, r: number, alat: React.ReactNode) => <g key={s}><path d={`M${540 + s * 130} 1010Q${540 + s * 380} ${1000 + s * 0} ${x} ${y}`} stroke={INK} strokeWidth={56} fill="none" strokeLinecap="round" /><path d={`M${540 + s * 130} 1010Q${540 + s * 380} 1000 ${x} ${y}`} stroke="#f0a12c" strokeWidth={34} fill="none" strokeLinecap="round" /><G x={x} y={y} r={r}>{alat}</G></g>;
  return (
    <AbsoluteFill><Warung f={f} cam={cam} blur={5} /><Layer cam={cam} depth={0.8}><G x={690} y={20} s={0.95}><PapanGantung f={f} /></G></Layer>
      <Layer cam={cam} depth={1}><G x={415} y={800} s={0.8} r={Math.sin(f * 0.2) * 3}><g transform="translate(0 170)" {...S}>{range(4).map((i) => <path key={i} d={`M${-150 + i * 6} ${i * 110}Q0 ${-26 + i * 110} ${150 - i * 6} ${i * 110}V${120 + i * 110}Q0 ${150 + i * 110} ${-150 + i * 6} ${120 + i * 110}Z`} fill={i % 2 ? '#8f2a1c' : '#a83523'} />)}<path d="M-120 20Q0 -20 120 20L60 210Q0 240 -60 210Z" fill="#fffdf4" /><path d="M-90 60H90M-76 110H76M-64 160H64" stroke="#d8462f" strokeWidth={9} /></g><MukaKelabang f={f} taring={0.35 + m * 0.3} mangap={0.4 + m * 0.6} lid={0.35} py={0.9} px={0.1} /></G>
        <g transform="translate(-112 38)">{kk(-1, 290, 900 + Math.sin(f * 0.5) * 18, -10, <g {...S}><path d="M0 20V-120" strokeWidth={30} /><path d="M0 20V-120" stroke="#d5dde0" strokeWidth={14} /><path d="M-34 -200V-150Q-34 -110 0 -110Q34 -110 34 -150V-200M0 -200V-120" fill="none" strokeWidth={24} /><path d="M-34 -200V-150Q-34 -110 0 -110Q34 -110 34 -150V-200M0 -200V-120" fill="none" stroke="#d5dde0" /></g>)}{kk(1, 860, 900 - Math.sin(f * 0.5) * 18, 10, <g {...S}><path d="M0 20V-60" strokeWidth={30} /><path d="M0 20V-60" stroke="#d5dde0" strokeWidth={14} /><path d="M-18 -60V-190Q30 -170 22 -60Z" fill="#d5dde0" /></g>)}</g>
        <g {...S}><path d="M-400 1210H1500V1300H-400Z" fill="#c98f52" /><path d="M-400 1300H1500V2500H-400Z" fill="#8a5a30" /></g>
        {[[215, 0.9], [520, 1], [825, 0.9]].map(([x, s], i) => { const p = i === 0 ? 1 : pop(f, a - 22 + i * 12); return <G key={x} x={x} y={1206} s={s}><g {...S}><path d="M-150 -14Q0 40 150 -14Q0 -36 -150 -14Z" fill="#fffdf4" /></g><G x={0} y={-86 - (1 - p) * 300} s={Math.min(1, p)}><KakiSeribu f={f} r={26} kaki={0.1} kepala={1.25} pts={gulung(1, 400, 26)} muka={{ panik: 0.9, lid: 0, px: Math.sin(f * 0.3 + i) }} /></G></G>; })}</Layer><Vignette /></AbsoluteFill>
  );
};
/** 11: celah pintu ditutup karet, lalu genangannya dilap sampai kering */
export const S11: React.FC<P> = ({ len = 115, k }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-40, 10, 1.2], [40, 0, 1.06]), p = k?.pintu ?? 43, q0 = k?.keringin ?? 72, u = iv(f, [4, p + 4], [0.12, 1]), x = 1500 - u * 1900, w = iv(f, [p + 8, q0], [0, 1]), kering = iv(f, [q0, len - 8], [0, 1], Easing.linear), hx = Math.max(250, x + 250) + w * (290 + Math.sin((f - q0) * 0.32) * 190 * iv(f, [q0 - 4, q0 + 4], [0, 1])), hy = 940 + w * 170;
  return (
    <AbsoluteFill><Celah cam={cam} malam tutup={u} dalam={<>{[230, 640].map((q, i) => <g key={q}>{[-1, 1].map((s) => <g key={s}><path d={`M${q + s * 18} 722L${q + s * 76} 700Q${q + s * 82} 760 ${q + s * 46} 764Q${q + s * 18} 764 ${q + s * 18} 722Z`} fill="#ffd24a" /><circle cx={q + s * 46 + Math.min(16, Math.max(-16, (x - q) * 0.05))} cy={742} r={9} fill="#1a0f0a" /></g>)}<g opacity={x < q + 120 ? 0 : 1}><path d={`M${q - 30} 770Q${q - 90} ${830 + Math.sin(f * 0.4 + i) * 12} ${q - 120} ${850 + Math.sin(f * 0.4 + i) * 20}M${q + 30} 770Q${q + 90} ${830 + Math.cos(f * 0.4 + i) * 12} ${q + 120} ${850 + Math.cos(f * 0.4 + i) * 20}`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M${q - 30} 770Q${q - 90} ${830 + Math.sin(f * 0.4 + i) * 12} ${q - 120} ${850 + Math.sin(f * 0.4 + i) * 20}M${q + 30} 770Q${q + 90} ${830 + Math.cos(f * 0.4 + i) * 12} ${q + 120} ${850 + Math.cos(f * 0.4 + i) * 20}`} stroke="#f0a12c" strokeWidth={10} fill="none" strokeLinecap="round" /></g></g>)}</>} />
      <Layer cam={cam} depth={1}><g transform={`translate(520 1120) scale(${1 - kering * 0.85})`} opacity={1 - kering * 0.6}><path d="M-330 0C-340 -60 -210 -50 -150 -84C-60 -120 60 -70 160 -80C280 -86 360 -30 320 30C290 84 160 66 80 92C-20 118 -120 70 -200 80C-290 84 -330 50 -330 0Z" fill="#5aa9c9" {...S} /><path d="M-230 -10Q-150 -50 -70 -44M120 30Q180 30 220 6" stroke="#d6f3fb" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
        {kering > 0.75 && [[330, 1060], [620, 1010], [720, 1150]].map(([X, Y], i) => <path key={i} transform={`translate(${X} ${Y}) scale(${0.6 + Math.sin(f * 0.4 + i) * 0.4})`} d="M0 -50L12 -12L50 0L12 12L0 50L-12 12L-50 0L-12 -12Z" fill="#fff" {...S} strokeWidth={6} />)}
        {w > 0.05 && <path transform={`translate(${hx - 40} ${hy + 14}) scale(${w})`} d="M-130 -34Q-60 -66 10 -46T130 -30Q146 30 110 58Q40 40 -30 62T-128 44Q-150 6 -130 -34Z" fill="#e8c257" {...S} />}
        <Belakang tb={11} a={lengan([1240, 1720], { siku: [hx + 330, hy + 270], tuju: [hx, hy], tgn: 'genggam', putar: 24 }, KAOS, 1, { r: 62, panjang: 0.4, s: 3.100 })} /></Layer><Vignette /></AbsoluteFill>
  );
};
/** 12A: malamnya ada bayangan lagi di atas kepala */
export const S12A: React.FC<P> = ({ len = 70, k }) => {
  const f = useCurrentFrame(), a = k?.ada ?? 14, cam = kam(f, len, [0, -60, 1.18], [0, 30, 1.02]), h = iv(f, [a - 2, a + 4], [0, 1]);
  return (
    <AbsoluteFill><Tembok cam={cam} w="krem" blur={3} saklar={false} /><Warnai c="#3a4a8c" o={0.9} />
      <Layer cam={cam} depth={0.95}><path d="M560 -300L-60 760H820L1100 -300Z" fill="#a9c1f2" opacity={0.24} /><G x={-240 + f * 13} y={350} r={-5}><g opacity={0.92}><KakiSeribu polos f={f} r={52} kaki={1.8} pts={gulung(0, 700, 52, 0.9, f * 0.8)} /></g></G></Layer>
      <Layer cam={cam} depth={1.05}><path d="M150 880Q540 780 930 880Q1010 1100 950 1330Q540 1420 130 1330Q70 1100 150 880Z" fill="#e8ecf6" {...S} strokeWidth={11} /><G x={540} y={1010} s={0.98}><Kepala f={f} lid={(1 - h) * 0.95} panic={h * 0.6} px={iv(f, [a, len], [-1, 1], Easing.linear)} py={-1} /></G><Selimut y={1290} /></Layer><Warnai c="#8f9fe0" o={0.4} /><Vignette k={1.2} /></AbsoluteFill>
  );
};
/** 12B: balik ke bayangan di tembok, stopwatch-nya keluar lagi. Berakhir persis di frame pertama film */
export const S12B: React.FC<P> = ({ len = 60, k }) => { const f = useCurrentFrame(), a = Math.min(k?.nebak ?? 34, len - 14), s = f >= a + 10 ? 1 : pop(f, a); return <TembokMalam t={f - len + 1} jam={<G x={540} y={300} s={s}><Stopwatch n={3} sisa={1} /></G>} />; };

