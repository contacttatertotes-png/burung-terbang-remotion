import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame } from 'remotion';
import { blink, INK, iv, Pt } from '../ular/lib';
import { Dapur, RuangTamu, Warung } from '../ular/Loc';
import { Shadow } from '../ular/ShotsA';
import { PapanGantung, Pigura } from '../ular/Watermark';
import { Cam, Foreground, Layer, Vignette, Yard } from '../ular/Yard';
import { Kepala, KAOS, Orang } from '../kucing/Orang';
import { Bahaya, G, kam as kamAsli, MALAM, Miring, P, pop, Selimut, Warnai } from '../kucing/Shots';
import { Tembus } from '../kucing/Tembus';
import { Kamar, Teks, Teras } from '../kucing/Tempat';
import { Belakang, Depan, lengan, lengkung, range, tangan } from '../kucing/tubuh';
import { Bust } from '../ular/Man';
import { Celah, PojokLembap, Semak, TanahBelah, Tembok } from './Latar';
import { LenganTadah } from './Tangan';
import { gel, gulung, KakiSeribu, Kelabang, MukaKelabang, MukaKS, rata, Siput, Stopwatch } from './Serangga';

/** kamera lebih kalem dari episode kucing: pemilik minta penonton tidak pusing */
export const kam: typeof kamAsli = (f, len, a, b, e = Easing.inOut(Easing.sin)) => { const m = a.map((v, i) => (v + b[i]) / 2), d = (q: number[]) => q.map((v, i) => m[i] + (v - m[i]) * 0.6) as [number, number, number]; return kamAsli(f, len, d(a), d(b), e); };
const S = { stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** sudut kamera nyerong: bidang diputar ke samping dengan perspektif. + = sisi kanan menjauh */
export const Nyerong: React.FC<{ d: number; z?: number; children: React.ReactNode }> = ({ d, z = 1.16, children }) => <AbsoluteFill style={{ transform: `perspective(1500px) rotateY(${d}deg) scale(${z})` }}>{children}</AbsoluteFill>;

/** Bayangan misterius di tembok malam, disorot senter. t=0 adalah frame pertama film dan frame setelah film habis:
 *  semua gerak menyambung lewat t. */
const TembokMalam: React.FC<{ t: number; jam: React.ReactNode }> = ({ t, jam }) => {
  const cam: Cam = { x: t * 0.6, y: -t * 0.2, z: 1.08 + t * 0.0016 }, x = 500 + t * 2, y = 800 + Math.sin(t * 0.09) * 14, lx = 540 + t * 1.6, ly = 800 + Math.sin(t * 0.07) * 20;
  return (
    <AbsoluteFill><Tembok cam={cam} w="krem" /><Warnai c="#31407e" o={0.94} />
      <Layer cam={cam} depth={0.95}><defs><radialGradient id="str"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.72" stopColor="#f3d98f" /><stop offset="0.94" stopColor="#e0bd6c" /><stop offset="1" stopColor="#e0bd6c" stopOpacity={0} /></radialGradient></defs><circle cx={lx} cy={ly} r={450} fill="url(#str)" /></Layer>
      <Layer cam={cam} depth={1}><G x={x} y={y} r={-13}><KakiSeribu polos f={t} r={44} kaki={2.3} renggang={2} cepat={0.45} pts={gulung(0, 640, 46, 0.9, t * 0.8)} /></G></Layer>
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
      <Layer cam={cam} depth={1}><G x={540} y={680} s={1.12}><G x={0} y={390}><Bust cloth={KAOS.c} /></G><G x={q * 14} y={0} r={q * 4}><Kepala f={f} nengok={q * 0.85} panic={0.32} px={q * 0.8} py={f < g0 - 6 ? -0.8 : 0.4} /></G></G>
        <Papan x={272} y={1190 + naik - (z < 0 ? 40 : 0)} r={-6 + Math.sin(f * 0.4) * 3} c="#d8462f">gigit</Papan><Papan x={808} y={1190 + naik2 - (z > 0 ? 40 : 0)} r={6 + Math.sin(f * 0.4 + 1) * 3} c="#3f8f57">enggak</Papan>
        {[272, 808].map((x, i) => <Belakang key={x} tb={11} a={lengan([540 + (i ? 1 : -1) * 260, 2050], { siku: [x + (i ? 60 : -60), 1810 + (i ? naik2 : naik)], tuju: [x, 1590 + (i ? naik2 : naik) - (i === (z > 0 ? 1 : 0) ? 40 : 0)], tgn: 'genggam' }, KAOS, i ? 1 : -1, { r: 60, panjang: 0.4, s: 3.200 })} />)}</Layer>
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}><G x={900} y={250} s={0.66}><Stopwatch n={f < g0 ? 2 : 1} sisa={0.6 * (1 - f / len)} /></G></svg><Vignette k={1.1} />
    </AbsoluteFill>
  );
};
/** 2A: gepeng, nyelip di bawah pintu, lalu ngebut */
export const S2A: React.FC<P> = ({ len = 70, k }) => {
  const f = useCurrentFrame(), a = k?.larinya ?? 30, cam = kam(f, len, [-40, -20, 1.03], [40, 40, 1.12]), d = f < a ? 640 + f * 10 : 640 + a * 10 + (f - a) * 34;
  // jalur: keluar dari celah, belok, lalu lari ke kanan
  const J = rata(lengkung([[640, -300], [600, 300], [560, 760], [420, 960], [420, 1130], [600, 1230], [860, 1160], [1200, 1040], [1700, 960], [2600, 900]]), 10), e = Math.min(J.length, Math.round((d + 420) / 10)), t = J.slice(Math.max(0, e - 76), e).map(([x, y], i): Pt => [x + Math.sin(i * 0.12 - f * 0.5) * 16, y + Math.cos(i * 0.12 - f * 0.5) * 8]);
  return <AbsoluteFill><Nyerong d={-20} z={1.22}><Celah cam={cam} malam dalam={<><Shadow x={540} y={790} rx={240} ry={20} /></>} /><Layer cam={cam} depth={1}><clipPath id="klr"><path d="M-700 742H1800V2700H-700Z" /></clipPath><g clipPath="url(#klr)"><Kelabang f={f} pts={t} w={62} cepat={f < a ? 1.1 : 2.1} /></g>{f > a + 3 && t[0][1] > 860 && range(5).map((i) => <path key={i} d={`M${t[0][0] - 60 - ((i * 97 + f * 40) % 260)} ${t[0][1] - 70 + i * 46}h${150 + (i % 3) * 60}`} stroke="#fffdf4" strokeWidth={12} strokeLinecap="round" opacity={0.7} />)}</Layer></Nyerong><Warnai c="#8f8fd0" o={0.45} /><Vignette k={1.2} /></AbsoluteFill>;
};
/** 2B: gigitannya berbisa, layar merah */
export const S2B: React.FC<P> = ({ len = 50, k }) => {
  const f = useCurrentFrame(), a = k?.gigitannya ?? 18, cam = kam(f, len, [0, 40, 1], [0, -10, 1.22]), o = iv(f, [a - 2, a + 1, len], [0, 1, 0.9]);
  return <Bahaya f={f} o={o}><Tembok cam={cam} w="hijau" blur={7} /><Layer cam={cam} depth={1}><G x={530} y={770} s={0.98} r={Math.sin(f * 0.14) * 4}><MukaKelabang nengok={0.8} f={f} taring={iv(f, [a, a + 5], [0.2, 1]) * (0.8 + Math.sin(f * 0.6) * 0.2)} bisa={iv(f, [a + 2, a + 6], [0, 1])} mangap={iv(f, [a, a + 5], [0, 1])} px={Math.sin(f * 0.1) * 0.5} py={0.1} /></G></Layer><Vignette k={1.3} /></Bahaya>;
};
/** 3: yang ini pelan, disalip siput, lalu melingkar dan kenalan. Di bawah pigura logo */
export const S3: React.FC<P> = ({ len = 125, k }) => {
  const f = useCurrentFrame(), a = k?.melingkar ?? 55, b = Math.max(a + 24, k?.kaki ?? 90), cam = kam(f, len, [-40, 20, 1.0], [30, 10, 1.16]);
  const u = iv(f, [a - 4, b - 6], [0, 1], Easing.inOut(Easing.quad)) - iv(f, [b, b + 14], [0, 0.32], Easing.out(Easing.back(1.5))), x = 450 + Math.min(f, a) * 0.9, d = { r: 56, pts: gulung(u, 820, 56, 0.8, Math.min(f, a) * 0.5) };
  return (
    <AbsoluteFill><Nyerong d={16} z={1.12}><Tembok cam={cam} w="krem" saklar={false} /><Layer cam={cam} depth={0.94}><G x={-326} y={62} s={0.98}><Pigura /></G></Layer>
      <Layer cam={cam} depth={1}><G x={x} y={840} r={-3 + u * 24}><g opacity={0.2} transform="translate(12 22)"><KakiSeribu polos f={f} {...d} kaki={1 - u * 0.9} /></g><KakiSeribu f={f} cepat={0.35} {...d} kaki={1 - u * 0.9} kepala={1.05 + iv(f, [b, b + 10], [0, 0.4])} muka={{ lid: Math.max(iv(f, [0, a, b - 8, b, b + 6], [0.42, 0.42, 1, 1, 0.1]), blink(f, [22, b + 24])), px: 0.6 * (1 - u), senyum: 0.6 + iv(f, [b, b + 8], [0, 0.6]) }} /></G>
        <path d="M-700 1246H1800V1272H-700Z" fill="#a56d45" {...S} strokeWidth={7} /><G x={-120 + f * 21} y={1244} s={0.95}><Siput f={f} /></G></Layer></Nyerong><Vignette /></AbsoluteFill>
  );
};
/** setengah badan nyerong dengan satu lengan menengadah, dipakai adegan 4, 5A, dan 6 */
export const Separo: React.FC<{ f: number; muka: React.ComponentProps<typeof Kepala>; siku: Pt; tuju: Pt; putar: number; atas: React.ReactNode; gemetar?: number }> = ({ f, muka, siku, tuju, putar, atas, gemetar }) => (
  <><G x={370} y={520} s={0.9}><g transform="translate(0 390) scale(1 1.35)"><Bust cloth={KAOS.c} /></g><G x={16} y={0} r={3}><Kepala nengok={0.85} f={f} {...muka} /></G></G>
    <LenganTadah depan bahu={[70, 1150]} siku={siku} tuju={tuju} putar={putar} r={56} kain={0.44} gemetar={gemetar} atas={atas} /></>
);
/** 4 dan 5A: telapaknya menengadah, mukanya nyerong ngeliatin */
const Pegang: React.FC<{ f: number; cam: Cam; u: number; naik?: number; muka: React.ComponentProps<typeof Kepala>; ks: MukaKS; gemetar?: number }> = ({ f, cam, u, naik = 1, muka, ks, gemetar = 0 }) => (
  <><RuangTamu f={f} cam={cam} blur={8} /><Layer cam={cam} depth={1}><Separo f={f} muka={muka} siku={[150, 1560 + (1 - naik) * 350]} tuju={[392 - (1 - naik) * 60, 1190 + (1 - naik) * 900]} putar={38 - (1 - naik) * 40} gemetar={gemetar}
    atas={<g transform={`translate(${128 + gemetar * 3} ${-40 - u * 48}) rotate(${-u * 62}) scale(.482)`}><KakiSeribu f={f} r={42} cepat={0.35} kaki={1 - u * 0.9} kepala={1.15} pts={gulung(0.1 + u * 0.9, 560, 42, 0.6, f)} muka={{ ...ks, tegak: u * 62 }} /></g>} /></Layer></>
);
const cam45 = (f: number, len: number): Cam => ({ x: 0, y: 14, z: 1.02 + Math.min(1, f / len) * 0.07 });
/** 4: lega, lalu diambil pakai tangan */
export const S4: React.FC<P> = ({ len = 80, k }) => { const f = useCurrentFrame(), a = k?.ambil ?? 40, h = iv(f, [0, 12, a - 8, a], [0, 1, 1, 0.3]), y = iv(f, [a - 10, a + 8], [0, 1], Easing.out(Easing.cubic)); return (
  <AbsoluteFill><Pegang f={f} cam={cam45(f, len)} naik={y} u={0} muka={{ lid: Math.max(0.25 + h * 0.75 * (1 - y), blink(f, [a + 20])), px: 0.6, py: y * 0.9, lega: 1 }} ks={{ lid: 0.3, py: -0.6, senyum: 0.8 }} />
    <Layer cam={cam45(f, len)} depth={1}>{[0, 1, 2].map((i) => { const u = iv(f, [5 + i * 5, 26 + i * 5], [0, 1], Easing.linear); return u > 0 && u < 1 ? <path key={i} transform={`translate(${600 + u * 190} ${720 + i * 16 - u * 24}) scale(${0.5 + u})`} d="M-40 10C-52 -14 -20 -30 -4 -18C10 -36 44 -20 36 2C34 18 -30 22 -40 10Z" fill="#fffdf4" opacity={0.75 * (1 - u)} /> : null; })}</Layer><Vignette /></AbsoluteFill>
); };
/** 5A: sambungan langsung dari adegan 4 (kamera sama), layar jadi merah */
export const S5A: React.FC<P> = ({ len = 26 }) => { const f = useCurrentFrame(), c = cam45(1, 1); return <Bahaya f={f} o={iv(f, [0, 3, len], [0, 1, 0.9])}><Pegang f={f} cam={{ ...c, z: c.z + f * 0.002 }} u={iv(f, [0, 9], [0, 1])} gemetar={Math.sin(f * 2.4) * 0.8} muka={{ panic: iv(f, [0, 5], [0.1, 1]), px: 0.7, py: 0.9 }} ks={{ lid: 0, panik: 1 }} /><Vignette k={1.2} /></Bahaya>; };
/** 5B: kaki seribu di telapak jadi transparan, kantong cairannya netes, kulitnya perih */
export const S5B: React.FC<P> = ({ len = 90, k }) => {
  const f = useCurrentFrame(), a = k?.kulit ?? 45, cam = kam(f, len, [20, 60, 1], [-10, 10, 1.12]), sc = iv(f, [2, 18], [-260, 260], Easing.linear), d = 0.5 + Math.sin(f * 0.4) * 0.5, u = iv(f, [16, a + 12], [0, 1]), z = iv(f, [a, a + 8], [0, 1]), t = gulung(1, 640, 42), q = rata(t, 46);
  const KS = <KakiSeribu f={f} r={42} kaki={0.1} kepala={1.1} pts={t} muka={{ lid: 0, panik: 1 }} />;
  return (
    <AbsoluteFill><Dapur f={f} cam={cam} blur={7} /><Layer cam={cam} depth={1}>
      <LenganTadah bahu={[-620, 1660]} siku={[-260, 1430]} tuju={[205, 1130]} putar={26} r={74} kain={0.02} gemetar={z * Math.sin(f * 1.5) * 0.7}
        noda={<g><ellipse cx={106} cy={4} rx={26 + u * 44} ry={12 + u * 26} fill="#b3402c" opacity={u * (0.6 + d * 0.3 * z)} /><ellipse cx={108} cy={-8} rx={16 + u * 36} ry={7 + u * 12} fill="#5b2716" opacity={u * 0.75} />{range(6).map((i) => <circle key={i} cx={60 + i * 19} cy={14 + (i % 3) * 7} r={5.500 * z} fill="#e08a6a" stroke="#8a2f1f" strokeWidth={2} />)}</g>}
        atas={<g transform="translate(122 -74) rotate(6) scale(.364)"><Tembus batas={sc} organ={<>{q.slice(1, -1).map(([x, y], i) => { const g = 0.5 + Math.sin(f * 0.35 + i) * 0.5; return <g key={i}><circle cx={x} cy={y} r={19 + g * 8} fill="#ffb52c" opacity={0.35} /><circle cx={x} cy={y} r={14} fill="#f2a62a" stroke={INK} strokeWidth={5} /><circle cx={x - 4} cy={y - 5} r={4} fill="#fff" /></g>; })}</>}>{KS}</Tembus>
          {range(7).map((i) => { const v = ((f - 16 + i * 5) % 30) / 30, r = (i / 7) * Math.PI * 2 + 0.2; return f > 16 ? <path key={i} transform={`translate(${Math.cos(r) * (160 + v * 40)} ${Math.sin(r) * (160 + v * 40) + v * v * 90}) scale(${1 - v * 0.3})`} d="M0 -24C16 -4 18 18 0 22C-18 18 -16 -4 0 -24Z" fill="#f2a62a" stroke={INK} strokeWidth={6} opacity={1 - v * v} /> : null; })}</g>} />
      {f > 24 && range(3).map((i) => { const v = ((f - 24 + i * 13) % 39) / 39; return <path key={i} transform={`translate(${440 + i * 130} ${1262 - i * 26 + v * v * 520})`} d="M0 -26C16 -4 18 18 0 22C-18 18 -16 -4 0 -26Z" fill="#d98a2a" stroke={INK} strokeWidth={6} opacity={v > 0.95 ? 0 : 1} />; })}
      {z > 0.02 && range(5).map((i) => <G key={i} x={545} y={930} r={-90 + (i - 2) * 26} s={z * (1 + d * 0.06)}><path d="M250 -14Q290 -34 330 0T410 0" stroke="#d8452e" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.85} /></G>)}</Layer><Vignette k={1.1} /></AbsoluteFill>
  );
};
const Kertas: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g {...S}><path d="M-190 -20L-150 -84H150L190 -20Q0 14 -190 -20Z" fill="#fffdf4" /><path d="M-120 -40H110M-110 -60H60" stroke="#b9c3cf" strokeWidth={5} />{children}</g>;
/** 6: diangkat pakai kertas, lalu dibuang ke semak. Orangnya di balik pagar tanaman, menghadap kiri */
export const Pagar: React.FC<{ y: number; c: string; l: string; d: number }> = ({ y, c, l, d }) => { const n = range(16), h = (i: number) => 58 + ((i * 37 + d * 19) % 34); return <g><path d={`M-320 2300V${y}${n.map((i) => `q55 ${-h(i)} 110 0`).join('')}V2300Z`} fill={c} {...S} />{range(46).map((i) => { const x = -290 + ((i * 211 + d * 70) % 1680), yy = y + 40 + ((i * 97) % 560); return <path key={i} d={`M${x} ${yy}q16 -30 34 0M${x + 22} ${yy + 4}q16 -26 32 2`} stroke={l} strokeWidth={9} fill="none" strokeLinecap="round" />; })}</g>; };
export const S6: React.FC<P> = ({ len = 90, k }) => {
  const f = useCurrentFrame(), b = k?.buang ?? 50, ay = iv(f, [b - 9, b - 3, b + 4], [0, -0.35, 1], Easing.inOut(Easing.quad)), nn = Math.sin(f * 0.2) * 5, cam = kam(f, len, [-30, 20, 1.0], [30, 10, 1.1]), u = iv(f, [b + 2, b + 20], [0, 1], Easing.linear), x0 = 391, y0 = 938 + nn * 0.78 - ay * 96, x = x0 - u * 190, y = y0 - Math.sin(u * Math.PI) * 330 + u * (1214 - y0), jt = iv(f, [b + 20, b + 23, b + 27], [0, 1, 0]);
  return (
    <AbsoluteFill><Yard f={f} cam={cam} blur={3} house={false} /><Layer cam={cam} depth={1}>
      <g transform="translate(1000 230) scale(-.78 .78)"><Separo f={f} muka={{ px: 0.7, py: 0.6 - Math.max(0, ay) * 0.5, lid: Math.max(0.3, blink(f, [18])) }} siku={[150, 1560 - ay * 50]} tuju={[392, 1190 + nn - ay * 110]} putar={52 - ay * 16}
        atas={<><path d="M30 -16L74 -62H286L262 -18Q150 -2 30 -16Z" fill="#fffdf4" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" /><path d="M86 -44H240M76 -31H200" stroke="#b9c3cf" strokeWidth={3} /></>} /></g>
      <Pagar y={1290} c="#4b7a34" l="#6f9a45" d={1} />
      {u >= 1 && range(5).map((i) => { const v = Math.min(1, (f - b - 20) / 14), a = -2.6 + i * 0.52; return v < 1 ? <path key={i} transform={`translate(${200 + Math.cos(a) * v * 210} ${1270 + Math.sin(a) * v * 190 + v * v * 90}) rotate(${i * 50 + f * 12})`} d="M-20 0Q0 -20 20 0Q0 20 -20 0Z" fill="#86b052" stroke={INK} strokeWidth={6} /> : null; })}
      <G x={x} y={y - jt * 14} r={-u * 360}><KakiSeribu f={f} r={30} kaki={0.1} kepala={1.2} pts={gulung(1, 440, 30)} muka={{ panik: u > 0 ? 1 : 0, lid: u > 0 ? 0 : 0.55 }} /></G>
      <Pagar y={1346 + jt * 10} c="#5c8a3b" l="#86b052" d={4} /></Layer><Vignette /></AbsoluteFill>
  );
};
/** 7A: besoknya di teras, tiga ekor jalan ke arah pintu */
export const S7A: React.FC<P> = ({ len = 40 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-20, 250, 1.3], [60, 250, 1.4]);
  return (
    <AbsoluteFill><Nyerong d={-14} z={1.1}><Teras f={f} cam={cam} blur={3} /><Layer cam={cam} depth={1}><path d="M560 1118H1090L1190 1230H500Z" fill="#7d6a4a" {...S} /><path d="M590 1140H1076M566 1168H1104M536 1198H1144" stroke="#5d4d34" strokeWidth={7} fill="none" />
      {[[250, 1186, 20, 0, 330], [60, 1262, 26, 9, 360], [450, 1326, 33, 5, 450]].map(([x, y, r, d, L], i) => <G key={i} x={x + f * (3 + i * 0.4)} y={y} r={-7}><g opacity={0.3} transform="translate(8 16)"><KakiSeribu polos f={f + d * 3} r={r} pts={gulung(0, L, r, 0.8, f * 0.5 + d)} /></g><KakiSeribu f={f + d * 3} r={r} pts={gulung(0, L, r, 0.8, f * 0.5 + d)} muka={{ lid: Math.max(0.35, blink(f, [16 + d])), px: 0.7, senyum: 0.9 }} /></G>)}</Layer></Nyerong><Warnai c="#ffe2b0" o={0.35} /><Vignette /></AbsoluteFill>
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
/** 8: dibiarin, malah nemplok di badan. Orangnya duduk di belakang meja, dua lengannya di atas meja */
export const S8: React.FC<P> = ({ len = 62 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-20, 40, 1.14], [20, 10, 1.0]), n = Math.sin(f * 0.1) * 5, m = Math.sin(f * 0.12) * 6;
  const KSR = (p: Pt[], r: number, d: number, lid: number) => <><g opacity={0.28} transform="translate(5 12)"><KakiSeribu polos f={f + d} r={r} kepala={1.2} pts={rata(p, 90)} /></g><KakiSeribu f={f + d} r={r} kepala={1.2} pts={rata(p, 90)} muka={{ lid, senyum: 1, px: 0.3 }} /></>;
  return (
    <AbsoluteFill><RuangTamu f={f} cam={cam} blur={6} /><Layer cam={cam} depth={1}>
      <G x={500} y={560 + n * 0.4} s={0.82}><G x={0} y={390}><Bust cloth={KAOS.c} /></G><G x={8} y={0} r={3}><Kepala f={f} nengok={0.6} lid={Math.max(0.5, blink(f, [20, 44]))} px={0.2} py={0.1} /></G></G>
      <G x={640} y={905 + m}><g {...S}><path d="M66 -34q56 0 44 42q-10 26 -44 20" fill="none" strokeWidth={30} /><path d="M66 -34q56 0 44 42q-10 26 -44 20" fill="none" stroke="#f3ead2" strokeWidth={11} /><path d="M-70 -72V52Q0 76 70 52V-72Z" fill="#f3ead2" /><path d="M34 -66V58Q56 56 70 52V-72Z" fill="#d6c8a4" stroke="none" /><path d="M-70 -72V52Q0 76 70 52V-72Z" fill="none" /><ellipse cy={-72} rx={70} ry={15} fill="#5a3420" /></g></G>
      <Belakang tb={11} a={lengan([1010, 1900], { siku: [905, 1500], tuju: [762, 1012 + m], tgn: 'genggam', putar: 6 }, KAOS, 1, { r: 52, panjang: 0.3, R: 120 })} />
      <g {...S}><path d="M-300 1262H1400V1420H-300Z" fill="#c98f52" /><path d="M-300 1420H1400V2300H-300Z" fill="#8a5a30" /><path d="M-300 1300H380M560 1330H1400M-300 1372H1400" stroke="#a9713c" strokeWidth={6} fill="none" /></g>
      <g strokeLinejoin="round" strokeLinecap="round"><Depan tb={11} a={lengan([176, 1050], { siku: [96, 1310], tuju: [380, 1326], tgn: 'tapak', cermin: true, putar: 4 }, KAOS, -1, { r: 50, panjang: 0.42, mulai: 0.12, R: 120 })} /></g>
      {KSR(lengkung([[318, 420], [350, 325 + n * 0.4], [450, 268 + n * 0.4], [560, 262 + n * 0.4], [650, 250 + n]]), 22, 0, 0.5)}{KSR(lengkung([[92, 1130], [150, 1010], [250, 938], [352, 880 + n]]), 21, 5, 0.45)}
      <G x={712} y={1326} r={-2}>{KSR(gulung(0, 250, 20, 0.8, f * 0.4), 20, 9, 0.4)}</G></Layer><Vignette /></AbsoluteFill>
  );
};
/** 9: ada yang ngintip dari gelap, lalu nerkam */
export const S9: React.FC<P> = ({ len = 80, k }) => {
  const f = useCurrentFrame(), a = k?.kelabang ?? 34, cam = kam(f, len, [0, 40, 1.02], [0, 0, 1.2], Easing.linear), u = iv(f, [a - 3, a + 8], [0, 1], Easing.out(Easing.back(1.4))), g = Math.sin(f * 1.9) * (f > a ? 6 : 2);
  return (
    <Bahaya f={f} o={iv(f, [a - 1, a + 2, len], [0, 1, 0.85])}><Dapur f={f} cam={cam} blur={7} /><Warnai c="#4a55a0" o={0.75} />
      <Layer cam={cam} depth={0.96}><path d="M-500 -500H1600V980Q540 900 -500 980Z" fill="#06060f" opacity={0.82 * (1 - u)} /><G x={540} y={700 - u * 150} s={0.72 + u * 0.5}><g opacity={u}><MukaKelabang nengok={-0.6} f={f} taring={u * (0.7 + Math.sin(f * 0.5) * 0.3)} mangap={u} py={1} /></g>{u < 0.5 && [-1, 1].map((s) => <g key={s} opacity={f > 6 ? 1 : 0}><path d={`M${s * 50} -46L${s * 178} -96Q${s * 190} 10 ${s * 112} 20Q${s * 50} 20 ${s * 50} -46Z`} fill="#ffd24a" /><ellipse cx={s * 112} cy={-26} rx={11} ry={32} fill="#1a0f0a" /></g>)}</G></Layer>
      <Layer cam={cam} depth={1.05}><Shadow x={500} y={1225} rx={330} ry={26} /><G x={500 + g} y={1140}><KakiSeribu f={f} r={50} kepala={1.25} cepat={0.2} pts={gulung(0, 560, 50, 0.7)} muka={{ panik: iv(f, [10, a], [0, 1]), lid: 0, px: iv(f, [12, 20], [0, -0.7]), py: iv(f, [12, 20], [0, -0.9]) }} /></G></Layer><Vignette k={1.3} /></Bahaya>
  );
};
/** 10: prasmanan buat kelabang, di warung */
export const S10: React.FC<P> = ({ len = 120, k }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-80, 10, 1.04], [60, 20, 1.14]), a = k?.seribu ?? 40, b = k?.makanan ?? 60, m = f > b ? 0.5 + Math.sin(f * 0.4) * 0.5 : 0.1;
  const kk = (s: number, x: number, y: number, r: number, alat: React.ReactNode) => <g key={s}><path d={`M${527 + s * 60} 1010Q${540 + s * 380} ${1000 + s * 0} ${x} ${y}`} stroke={INK} strokeWidth={56} fill="none" strokeLinecap="round" /><path d={`M${527 + s * 60} 1010Q${540 + s * 380} 1000 ${x} ${y}`} stroke="#f0a12c" strokeWidth={34} fill="none" strokeLinecap="round" /><G x={x} y={y} r={r}>{alat}<path d="M-30 -8Q-30 -26 0 -26Q32 -26 32 -4Q32 20 2 22Q-30 22 -30 -8Z" fill="#f0a12c" {...S} /><path d="M-14 -8Q4 -2 26 -8" fill="none" {...S} strokeWidth={5} /></G></g>;
  return (
    <AbsoluteFill><Warung f={f} cam={cam} blur={5} /><Layer cam={cam} depth={0.8}><G x={690} y={20} s={0.95}><PapanGantung f={f} /></G></Layer>
      <Layer cam={cam} depth={1}>
        <g transform="translate(-76 38)">{kk(-1, 238, 850 + Math.sin(f * 0.5) * 18, -10, <g {...S}><path d="M0 20V-120" strokeWidth={30} /><path d="M0 20V-120" stroke="#d5dde0" strokeWidth={14} /><path d="M-34 -200V-150Q-34 -110 0 -110Q34 -110 34 -150V-200M0 -200V-120" fill="none" strokeWidth={24} /><path d="M-34 -200V-150Q-34 -110 0 -110Q34 -110 34 -150V-200M0 -200V-120" fill="none" stroke="#d5dde0" /></g>)}{kk(1, 828, 900 - Math.sin(f * 0.5) * 18, 10, <g {...S}><path d="M0 20V-60" strokeWidth={30} /><path d="M0 20V-60" stroke="#d5dde0" strokeWidth={14} /><path d="M-18 -60V-190Q30 -170 22 -60Z" fill="#d5dde0" /></g>)}</g>
        <G x={451} y={800} s={0.78} r={Math.sin(f * 0.2) * 3}><g transform="translate(0 170)" {...S}>{range(4).map((i) => <path key={i} d={`M${-150 + i * 6} ${i * 110}Q0 ${-26 + i * 110} ${150 - i * 6} ${i * 110}V${120 + i * 110}Q0 ${150 + i * 110} ${-150 + i * 6} ${120 + i * 110}Z`} fill={i % 2 ? '#8f2a1c' : '#a83523'} />)}<path d="M-120 20Q0 -20 120 20L60 210Q0 240 -60 210Z" fill="#fffdf4" /><path d="M-90 60H90M-76 110H76M-64 160H64" stroke="#d8462f" strokeWidth={9} /></g><MukaKelabang badan={false} nengok={0.6} f={f} taring={0.35 + m * 0.3} mangap={0.4 + m * 0.6} lid={0.35} py={0.9} px={0.1} /></G>
        <g {...S}><path d="M-400 1210H1500V1300H-400Z" fill="#c98f52" /><path d="M-400 1300H1500V2500H-400Z" fill="#8a5a30" /></g>
        {[[215, 0.9], [520, 1], [825, 0.9]].map(([x, s], i) => { const p = i === 0 ? 1 : pop(f, a - 22 + i * 12); return <G key={x} x={x} y={1206} s={s}><g {...S}><path d="M-150 -14Q0 40 150 -14Q0 -36 -150 -14Z" fill="#fffdf4" /></g><G x={0} y={-86 - (1 - p) * 300} s={Math.min(1, p)}><KakiSeribu f={f} r={26} kaki={0.1} kepala={1.25} pts={gulung(1, 400, 26)} muka={{ panik: 0.9, lid: 0, px: Math.sin(f * 0.3 + i) }} /></G></G>; })}</Layer><Vignette /></AbsoluteFill>
  );
};
/** 11A: celah pintu ditutup karet */
export const S11A: React.FC<P> = ({ len = 55, k }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-40, 20, 1.02], [40, 0, 1.12]), p = k?.pintu ?? 43, u = iv(f, [4, p + 4], [0.12, 1]), x = 1500 - u * 1900, hx = Math.max(360, x + 200);
  return (
    <AbsoluteFill><Celah cam={cam} malam tutup={u} dalam={<>{[230, 640].map((q, i) => <g key={q}>{[-1, 1].map((s) => <g key={s}><path d={`M${q + s * 14} 728Q${q + s * 44} 706 ${q + s * 74} 716Q${q + s * 72} 756 ${q + s * 44} 758Q${q + s * 16} 756 ${q + s * 14} 728Z`} fill="#e8b93c" /><ellipse cx={q + s * 44 + Math.min(14, Math.max(-14, (x - q) * 0.05))} cy={734} rx={5} ry={18} fill="#120a06" /></g>)}</g>)}</>} />
      <Layer cam={cam} depth={1}>{[230, 640].map((q, i) => x > q + 130 && <g key={q}>{[INK, '#b9732c'].map((c, j) => <path key={c} d={`M${q - 30} 780Q${q - 90} ${830 + Math.sin(f * 0.4 + i) * 12} ${q - 120} ${860 + Math.sin(f * 0.4 + i) * 20}M${q + 30} 780Q${q + 90} ${830 + Math.cos(f * 0.4 + i) * 12} ${q + 120} ${860 + Math.cos(f * 0.4 + i) * 20}`} stroke={c} strokeWidth={j ? 10 : 22} fill="none" strokeLinecap="round" />)}</g>)}
        <Belakang tb={11} a={lengan([1300, 1760], { siku: [hx + 420, 1230], tuju: [hx + 60, 905], tgn: 'tapak', putar: 8 }, KAOS, 1, { r: 62, panjang: 0.36, s: 3.300 })} /></Layer><Vignette /></AbsoluteFill>
  );
};
/** 11B: pojok kamar mandi dilap sampai kering */
export const S11B: React.FC<P> = ({ len = 60, k }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [40, 40, 1.12], [-30, 10, 1.0]), kering = iv(f, [8, len - 14], [0, 1], Easing.linear), hx = 470 + Math.sin(f * 0.26) * 170, hy = 1170 + Math.cos(f * 0.13) * 22;
  return (
    <AbsoluteFill><PojokLembap f={f} cam={cam} kering={kering} /><Layer cam={cam} depth={1}><g transform={`translate(470 1170) scale(${1 - kering * 0.85})`} opacity={1 - kering * 0.6}><path d="M-330 0C-340 -60 -210 -50 -150 -84C-60 -120 60 -70 160 -80C280 -86 360 -30 320 30C290 84 160 66 80 92C-20 118 -120 70 -200 80C-290 84 -330 50 -330 0Z" fill="#6f9fae" {...S} /><path d="M-230 -10Q-150 -50 -70 -44M120 30Q180 30 220 6" stroke="#cfe6ea" strokeWidth={11} fill="none" strokeLinecap="round" /></g>
      <path transform={`translate(${hx - 30} ${hy + 20}) scale(1.35)`} d="M-140 -34Q-60 -66 10 -46T140 -30Q156 30 116 58Q40 40 -30 62T-134 44Q-160 6 -140 -34Z" fill="#c9a64a" {...S} /><path transform={`translate(${hx - 30} ${hy + 20}) scale(1.35)`} d="M-100 10Q-40 -10 20 14T110 20M-90 34Q-40 20 0 36" stroke="#8f7430" strokeWidth={6} fill="none" />
      <Belakang tb={11} a={lengan([1330, 1900], { siku: [hx + 520, hy + 370], tuju: [hx + 130, hy + 100], tgn: 'tapak', putar: -6 }, KAOS, 1, { r: 62, panjang: 0.36, s: 3.300 })} /></Layer><Vignette /></AbsoluteFill>
  );
};
/** 12A: malamnya ada bayangan lagi di atas kepala */
export const S12A: React.FC<P> = ({ len = 70, k }) => {
  const f = useCurrentFrame(), a = k?.ada ?? 14, cam = kam(f, len, [0, -60, 1.18], [0, 30, 1.02]), h = iv(f, [a - 2, a + 4], [0, 1]);
  return (
    <AbsoluteFill><Tembok cam={cam} w="krem" blur={3} saklar={false} /><Warnai c="#3a4a8c" o={0.9} />
      <Layer cam={cam} depth={0.95}><path d="M560 -300L-60 760H820L1100 -300Z" fill="#a9c1f2" opacity={0.24} /><G x={-240 + f * 13} y={350} r={-5}><g opacity={0.92}><KakiSeribu polos f={f} r={50} kaki={2.3} renggang={2} cepat={0.45} pts={gulung(0, 700, 52, 0.9, f * 0.8)} /></g></G></Layer>
      <Layer cam={cam} depth={1.05}><path d="M150 880Q540 780 930 880Q1010 1100 950 1330Q540 1420 130 1330Q70 1100 150 880Z" fill="#e8ecf6" {...S} strokeWidth={11} /><G x={540} y={1010} s={0.98}><Kepala nengok={iv(f, [0, a, a + 5, len], [-0.5, -0.5, -0.8, 0.9])} f={f} lid={(1 - h) * 0.95} panic={h * 0.6} px={iv(f, [a, len], [-1, 1], Easing.linear)} py={-1} /></G><Selimut y={1290} /></Layer><Warnai c="#8f9fe0" o={0.4} /><Vignette k={1.2} /></AbsoluteFill>
  );
};
/** 12B: balik ke bayangan di tembok, stopwatch-nya keluar lagi. Berakhir persis di frame pertama film */
export const S12B: React.FC<P> = ({ len = 60, k }) => { const f = useCurrentFrame(), a = Math.min(k?.nebak ?? 34, len - 14), s = f >= a + 10 ? 1 : pop(f, a); return <TembokMalam t={f - len + 1} jam={<G x={540} y={300} s={s}><Stopwatch n={3} sisa={1} /></G>} />; };

