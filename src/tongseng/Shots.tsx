import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame } from 'remotion';
import { blink, INK, iv, Pt } from '../ular/lib';
import { Dapur, RuangTamu, Sawah, Warung } from '../ular/Loc';
import { Shadow } from '../ular/ShotsA';
import { SnakeHead } from '../ular/Snake';
import { Logo, PapanGantung } from '../ular/Watermark';
import { Cam, Layer, Vignette, Yard } from '../ular/Yard';
import { KepalaKucing } from '../kucing/Kucing';
import { KAOS, Kepala } from '../kucing/Orang';
import { Bahaya, G, MALAM, P, pop, Warnai } from '../kucing/Shots';
import { Tembus } from '../kucing/Tembus';
import { Biru, Bunyi, Teks, Teras } from '../kucing/Tempat';
import { Belakang, Depan, lengan, Lengan, lengkung, range, tabung, Warna } from '../kucing/tubuh';
import { kam, Nyerong, Pagar } from '../kakiseribu/Shots';
import { LenganTadah } from '../kakiseribu/Tangan';
import { Kantong, Setengah } from './Orang';
import { AnjingDuduk, BAJU, KepalaAnjing, KepalaTeman, Mangkuk, Panci, Tikus, Uap, Virus } from './Tokoh';

const S = { stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const BIRU: Warna = { c: '#4a6592', d: '#33476b', l: '#6d88b5' };
const Tangan: React.FC<{ bahu: Pt; g: Lengan; w?: Warna; sisi?: 1 | -1; r?: number; lepas?: boolean; panjang?: number; s?: number }> = ({ bahu, g, w = KAOS, sisi = 1, r = 50, lepas, panjang = 0.42, s }) => { const a = lengan(bahu, g, w, sisi, { r, panjang, s, mulai: 0.12, R: 120 }); return <g strokeLinejoin="round" strokeLinecap="round">{lepas ? <Belakang tb={11} a={a} /> : <Depan tb={11} a={a} />}</g>; };
const Meja: React.FC<{ y?: number; c?: string; d?: string }> = ({ y = 1262, c = '#c98f52', d = '#8a5a30' }) => <g {...S}><path d={`M-400 ${y}H1500V${y + 150}H-400Z`} fill={c} /><path d={`M-400 ${y + 150}H1500V2500H-400Z`} fill={d} /><path d={`M-300 ${y + 46}H380M560 ${y + 74}H1400M-300 ${y + 112}H1400`} stroke={INK} opacity={0.18} strokeWidth={6} fill="none" /></g>;
/** pagar kayu pendek di depan teras */
const PagarKayu = <g {...S}>{range(13).map((i) => <path key={i} d={`M${-260 + i * 122} 2300V1486L${-206 + i * 122} 1440L${-152 + i * 122} 1486V2300Z`} fill={i % 2 ? '#d9b27a' : '#cfa466'} />)}<path d="M-300 1560H1400V1622H-300Z" fill="#a8743f" /><path d="M-300 1578H1400" stroke="#c99a62" strokeWidth={8} /></g>;
const Sendok: React.FC = () => <g {...S}><path d="M0 40V-120" strokeWidth={28} /><path d="M0 40V-120" stroke="#d5dde0" strokeWidth={12} /><path d="M0 -218C40 -218 48 -160 36 -132C26 -110 -26 -110 -36 -132C-48 -160 -40 -218 0 -218Z" fill="#d5dde0" /></g>;
const Tanya: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#ffd24a' }) => <G x={x} y={y} s={s} r={r}><Teks x={0} y={60} s={190} c={c} garis={26}>?</Teks></G>;
const Pisau: React.FC = () => <g {...S}><path d="M-34 0H34V-130H-34Z" fill="#6b3f22" /><circle cy={-40} r={7} fill="#e8c257" strokeWidth={4} /><circle cy={-92} r={7} fill="#e8c257" strokeWidth={4} /><path d="M-40 -130H44V-430Q30 -450 -10 -450H-150V-180Q-150 -150 -110 -150H-40Z" fill="#cfd8db" /><path d="M-150 -450H-112V-152Q-150 -152 -150 -180Z" fill="#f3f7f8" stroke="none" /><circle cx={4} cy={-400} r={14} fill="#7e8b91" strokeWidth={6} /></g>;
const Daging: React.FC = () => <g {...S}><path d="M-170 20C-190 -50 -110 -96 -20 -90C70 -100 170 -70 178 0C180 56 90 76 0 72C-90 78 -156 66 -170 20Z" fill="#b5524a" /><path d="M-150 8C-160 -40 -90 -72 -18 -68C60 -76 146 -54 152 -6" fill="none" stroke="#f3d9c6" strokeWidth={14} /><path d="M-90 10Q-40 -22 10 4T110 6M-60 40Q0 18 60 38" fill="none" stroke="#e0a094" strokeWidth={9} /></g>;
const Talenan: React.FC = () => <g {...S}><path d="M-390 -40Q-396 -78 -350 -80H350Q396 -78 390 -40L420 60Q424 100 380 100H-380Q-424 100 -420 60Z" fill="#d9a866" /><path d="M-420 60Q-424 100 -380 100H380Q424 100 420 60V96Q424 134 380 134H-380Q-424 134 -420 96Z" fill="#a87442" /><path d="M-330 -40H120M-300 10H300M-160 54H340" stroke="#b9834a" strokeWidth={7} fill="none" /></g>;

/** Temen di depan pintu bawa panci. t=0 = frame pertama film sekaligus frame setelah film habis; semua gerak lewat t */
const Nawarin: React.FC<{ t: number }> = ({ t }) => {
  const cam: Cam = { x: t * 0.35, y: 30 - t * 0.15, z: 1.05 + t * 0.0011 }, b = iv(t, [8, 14, 18], [0, 0.34, 0.24]) + (t > 18 ? Math.max(0, Math.sin((t - 18) * 0.55)) * 0.07 : 0), n = Math.sin(t * 0.12) * 5;
  return (
    <AbsoluteFill><Teras f={t} cam={{ ...cam, x: cam.x + 60 }} blur={6} />
      <Layer cam={cam} depth={1}><Setengah x={540} y={530 + n * 0.5} s={0.86} w={BAJU} r={Math.sin(t * 0.1) * 2.5} muka={<KepalaTeman f={t} lega={1} lid={Math.max(0.12, blink(t, [26, 70]))} px={0.05} py={-0.05} />} kiri={{ siku: [170, 1330], tuju: [250, 1210 + n], tgn: 'genggam', cermin: true, putar: 12 }} kanan={{ siku: [910, 1330], tuju: [830, 1210 + n], tgn: 'genggam', cermin: false, putar: -12 }}>
        <G x={540} y={1160 + n} s={0.88}><Panci f={t} buka={b} />{b > 0.05 && <g transform="translate(-20 -118)" opacity={Math.min(1, b * 4)}><Uap f={t} n={4} lebar={100} o={0.85} /></g>}</G>
        </Setengah>{PagarKayu}</Layer><Vignette /></AbsoluteFill>
  );
};
export const S1: React.FC<P> = () => <Nawarin t={useCurrentFrame()} />;

/** 2A: sendok udah di depan mulut, distop (layar merah). Merahnya reda, dari mangkuk nongol virus */
export const S2A: React.FC<P> = ({ len = 71, k }) => {
  const f = useCurrentFrame(), b = k?.anjing ?? 48, cam = kam(f, len, [0, 20, 1.02], [0, 0, 1.13]), u = iv(f, [0, 7], [0, 1]), o = iv(f, [4, 7, b - 12, b - 3], [0, 1, 0.92, 0]), t = iv(f, [b - 12, b], [0, 1], Easing.inOut(Easing.quad)), v = iv(f, [b - 4, b + 8], [0, 1], Easing.out(Easing.back(1.8))), g = f > 7 ? Math.sin(f * 1.9) * 5 * (1 - t) : 0;
  const x = 800 + g - u * 40 + t * 60, y = 1010 - u * 70 + t * 110;
  return (
    <Bahaya f={f} o={o}><RuangTamu f={f} cam={cam} blur={7} /><Layer cam={cam} depth={1}><Setengah utuh x={500 + t * 30} y={560} s={0.88} r={t * 4} muka={<Kepala f={f} nengok={0.35 - t * 0.75} panic={iv(f, [4, 9, b - 8, b + 4], [0.12, 0.95, 0.95, 0.3])} px={0.4 - t * 0.9} py={0.5 + t * 0.5} />} kanan={{ siku: [950, 1290 + t * 40], tuju: [x + 46 - t * 12, y + 80], tgn: 'genggam', putar: 6 }}>
      {f > b - 4 && <G x={350} y={1200 - v * 220} s={0.95} r={Math.sin(f * 0.16) * 7}><Virus f={f} /></G>}<G x={360} y={1150} s={1.05}><Mangkuk f={f} /></G><g transform={`translate(${x} ${y}) rotate(${-32 + t * 26})`}><Sendok /><path d="M-32 -150q30 -34 62 -4q0 24 -30 24q-32 -2 -32 -20Z" fill="#7b4320" {...S} strokeWidth={7} /></g>
      <Meja y={1300} /></Setengah></Layer><Vignette k={1.2} /></Bahaya>
  );
};
/** 2B: anjing kampung yang tadinya ramah, matanya merah dan mulutnya berbusa, virusnya nyebar */
export const S2B: React.FC<P> = ({ len = 100, k }) => {
  const f = useCurrentFrame(), a = (k?.rabies ?? 22) - 7, cam = kam(f, len, [-50, 30, 1.0], [40, -10, 1.16]), g = iv(f, [a - 4, a + 12], [0, 1]);
  const V: [number, number, number, number][] = [[190, 500, 0.72, 0], [900, 470, 0.8, 7], [150, 900, 0.8, 13], [930, 900, 0.7, 19], [330, 250, 0.6, 25], [780, 230, 0.62, 31]];
  return (
    <AbsoluteFill><Nyerong d={-12} z={1.1}><Yard f={f} cam={cam} blur={4} /></Nyerong><Warnai c="#a86a78" o={g * 0.55} />
      <Layer cam={cam} depth={1}><Shadow x={540} y={1296} rx={290} ry={34} /><G x={530} y={1290} s={1.12}><AnjingDuduk f={f} nengok={0.35 * (1 - g) - 0.15 * g} gila={g} mangap={0.18 + g * 0.5} lidah={0.5 * (1 - g)} px={0.2 * (1 - g)} kibas={1 - g} miring={Math.sin(f * (0.12 + g * 0.5)) * (3 + g)} lid={blink(f, [14])} /></G>
        {V.map(([x, y, s, d], i) => { const p = pop(f, a + 4 + d * 0.8), q = 1 - p, w = f - a - d; return p > 0 && <G key={i} x={530 + (x - 530) * Math.min(1, p) + Math.sin(f * 0.06 + d) * 14} y={760 + (y - 760) * Math.min(1, p) + Math.cos(f * 0.07 + d) * 14 + q * 0} s={s * Math.min(1.1, p)} r={Math.sin(w * 0.05) * 14}><Virus f={f} d={d} /></G>; })}</Layer><Vignette k={1.15} /></AbsoluteFill>
  );
};
const Kompor: React.FC<{ f: number }> = ({ f }) => <g {...S}><path d="M-400 1290H1500V1400H-400Z" fill="#aeb8bc" /><path d="M-400 1400H1500V2500H-400Z" fill="#7e8b91" /><path d="M-400 1330H1500" stroke="#e3eaec" strokeWidth={10} />{range(9).map((i) => <path key={i} d={`M${510 + i * 42} 1290q-16 -16 0 ${-38 + Math.sin(f * 1.1 + i * 2) * 7}q18 16 0 38Z`} fill={i % 2 ? '#4aa3e0' : '#78c6f2'} strokeWidth={5} />)}<path d="M450 1246H910M500 1246V1290M860 1246V1290" strokeWidth={18} /></g>;
/** 3A: pede banget, ngaduk panci */
export const S3A: React.FC<P> = ({ len = 55 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [40, 20, 1.0], [-30, 0, 1.1]), w = f * 0.3, dx = Math.cos(w) * 34, dy = Math.sin(w) * 8;
  return (
    <AbsoluteFill><Nyerong d={14} z={1.12}><Dapur f={f} cam={cam} blur={6} /></Nyerong><Layer cam={cam} depth={1}><Setengah x={360} y={560} s={0.86} r={3} muka={<Kepala f={f} nengok={0.6} lega={1} lid={Math.max(0.42, blink(f, [30]))} px={0.4} py={0.5} />} kanan={{ siku: [905, 1130], tuju: [818 + dx, 870 + dy], tgn: 'genggam', putar: 4 }}>
      <g transform={`translate(${770 + dx} ${840 + dy}) rotate(${8 + dx * 0.12})`} {...S}><path d="M0 -70V190" strokeWidth={34} /><path d="M0 -70V190" stroke="#c99a62" strokeWidth={16} /></g>
      </Setengah><G x={680} y={1094} s={0.98}><Panci f={f} tutup={false} /></G><g transform="translate(560 960)"><Uap f={f} n={2} lebar={90} /></g><Kompor f={f} /></Layer><Vignette /></AbsoluteFill>
  );
};
const LETAK: [number, number, number, number][] = [[270, 560, 1.15, 0], [760, 470, 1.25, 9], [530, 860, 1.5, 17], [230, 1100, 1.05, 5], [860, 1010, 1.2, 23], [520, 300, 0.85, 29]];
/** 3B dan 4: di dalam kuah mendidih. m(i) = 0 hidup, 1 mati */
const Kuah: React.FC<{ f: number; cam: Cam; panas: number; mati: (i: number) => number; naik?: number }> = ({ f, cam, panas, mati, naik = 0 }) => (
  <AbsoluteFill style={{ background: '#a7531f' }}><svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}><defs><linearGradient id="kuh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e39a45" /><stop offset="0.5" stopColor="#c06a28" /><stop offset="1" stopColor="#7d2c10" /></linearGradient><radialGradient id="kub" cx="0.5" cy="1" r="0.8"><stop offset="0" stopColor="#ff7a2a" /><stop offset="1" stopColor="#ff7a2a" stopOpacity={0} /></radialGradient></defs><rect width={1080} height={1920} fill="url(#kuh)" /><rect width={1080} height={1920} fill="url(#kub)" opacity={panas * (0.75 + Math.sin(f * 0.3) * 0.15)} /></svg>
    <Layer cam={cam} depth={0.7}>{range(7).map((i) => <G key={i} x={(i * 263 + 60) % 1100} y={300 + ((i * 377) % 1200) + Math.sin(f * 0.06 + i) * 24} r={i * 50 + f * 0.6} s={0.7 + (i % 3) * 0.2}><path d={i % 3 === 0 ? 'M-70 0Q-40 -60 30 -46T76 20Q20 60 -40 44T-70 0Z' : i % 3 === 1 ? 'M-60 0Q0 -40 60 0Q0 40 -60 0Z' : 'M-34 -34H34V34H-34Z'} fill={['#8f4a20', '#6f9a45', '#f0dca8'][i % 3]} stroke="#5d2410" strokeWidth={9} strokeLinejoin="round" opacity={0.75} /></G>)}</Layer>
    <Layer cam={cam} depth={0.9}>{range(26).map((i) => { const v = ((f * (0.012 + panas * 0.016) + i * 0.137) % 1), r = 14 + ((i * 29) % 34); return <g key={i} opacity={0.75 * Math.min(1, (1 - v) * 5)} transform={`translate(${((i * 197) % 1160) - 40 + Math.sin(f * 0.12 + i) * 16} ${1950 - v * 2100})`}><circle r={r} fill="#ffd9a0" fillOpacity={0.35} stroke="#fff1d6" strokeWidth={7} /><path d={`M${-r * 0.5} ${-r * 0.2}q2 ${-r * 0.4} ${r * 0.4} ${-r * 0.4}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}</Layer>
    <Layer cam={cam} depth={1}>{LETAK.map(([x, y, s, d], i) => { const m = mati(i), gt = (1 - m) * panas; return <G key={i} x={x + Math.sin(f * 0.09 + d) * 22 + Math.sin(f * 1.7 + d) * 5 * gt} y={y + Math.cos(f * 0.08 + d) * 20 - naik * 70 * m} s={s} r={Math.sin(f * 0.07 + d) * 12 + m * (i % 2 ? 24 : -20)}><Virus f={f} d={d} mati={m} panik={panas > 0.4 ? 1 : 0} />{m > 0.6 && <ellipse cy={-150 - Math.sin(f * 0.1 + d) * 5} rx={46} ry={13} fill="none" stroke={INK} strokeWidth={20} />}{m > 0.6 && <ellipse cy={-150 - Math.sin(f * 0.1 + d) * 5} rx={46} ry={13} fill="none" stroke="#ffe07a" strokeWidth={9} />}</G>; })}</Layer><Vignette k={1.1} /></AbsoluteFill>
);
export const S3B: React.FC<P> = ({ len = 60, k }) => { const f = useCurrentFrame(), a = k?.mendidih ?? 14; return <Kuah f={f} cam={{ x: 0, y: 0, z: 1.0 + 0.06 * Math.min(1, f / len) }} panas={iv(f, [a - 6, a + 12], [0.15, 1])} mati={() => 0} />; };
/** 4: nyambung dari 3B, virusnya mati satu-satu */
export const S4: React.FC<P> = ({ len = 80, k }) => { const f = useCurrentFrame(), a = k?.matang ?? 26, b = k?.mati ?? 60; return <Kuah f={f + 60} cam={{ x: 0, y: 0, z: 1.06 + 0.07 * Math.min(1, f / len) }} panas={1} naik={iv(f, [a, len], [0, 1])} mati={(i) => iv(f, [a + ((b - a) / 6) * i, a + ((b - a) / 6) * i + 5], [0, 1])} />; };
/** 5A: di warung, curiga sama isi mangkuknya */
export const S5A: React.FC<P> = ({ len = 60, k }) => {
  const f = useCurrentFrame(), a = k?.ternyata ?? 8, b = k?.bahaya ?? 45, cam = kam(f, len, [-50, 20, 1.0], [20, 10, 1.08]), q = iv(f, [a - 4, a + 8], [0, 1]), p = pop(f, a + 2), w = pop(f, b);
  return (
    <AbsoluteFill><Warung f={f} cam={cam} blur={5} /><Layer cam={cam} depth={0.8}><G x={690} y={0} s={0.95}><PapanGantung f={f} /></G></Layer>
      <Layer cam={cam} depth={1}><Setengah utuh x={370} y={570} s={0.86} r={-3 + q * 6} muka={<Kepala f={f} nengok={0.55} lid={Math.max(0.34 - q * 0.14, blink(f, [a - 2, b - 8]))} px={0.3 + q * 0.5} py={0.8 - q * 0.8} />} kiri={{ siku: [70, 1310], tuju: [250, 1345], tgn: 'tapak', cermin: true, putar: 4 }}>
        <Meja y={1290} /><G x={730} y={1130} s={1.1}><Mangkuk f={f} /><g transform="translate(-10 -50)"><Uap f={f} n={2} /></g></G>
        {p > 0 && <g transform={`translate(600 800) scale(${p}) translate(-600 -800)`}><circle cx={600} cy={815} r={15} fill="#fffdf4" {...S} /><circle cx={640} cy={780} r={24} fill="#fffdf4" {...S} /><path d="M640 690C620 600 690 560 740 575C770 510 880 505 905 565C990 550 1040 630 1000 690C1030 770 960 830 895 805C860 860 760 860 735 810C680 820 630 770 640 690Z" fill="#fffdf4" {...S} strokeWidth={12} /><G x={790} y={740} s={0.62}><Mangkuk f={f} /></G><g transform="translate(800 690) rotate(24) scale(.62)"><Sendok /></g>
          {w > 0 && <G x={905} y={620} s={w} r={8 + Math.sin(f * 0.5) * 4}><path d="M0 -82L84 62H-84Z" fill="#ffd24a" {...S} strokeWidth={13} /><path d="M0 -34V16" {...S} strokeWidth={17} /><circle cy={42} r={9} fill={INK} /></G>}</g>}</Setengah></Layer><Vignette /></AbsoluteFill>
  );
};
/** 5B: mangkuknya dicoret, minggir, lalu pisau turun di kata "motong". Layar merah, virusnya loncat dari talenan */
export const S5B: React.FC<P> = ({ len = 71, k }) => {
  const f = useCurrentFrame(), a = k?.motong ?? 45, m = k?.makan ?? 14, cam = kam(f, len, [0, 30, 1.02], [0, 20, 1.14]), e = iv(f, [a - 22, a - 9], [0, 1], Easing.inOut(Easing.quad)), geser = (1 - e) * 950, u = iv(f, [a - 7, a - 2, a + 1], [0, -0.2, 1], Easing.in(Easing.quad)), ox = 850 - u * 40 + geser, oy = 760 + u * 270, pr = -52 - u * 36, cx = ox + Math.sin((pr * Math.PI) / 180) * 62, cy = oy - Math.cos((pr * Math.PI) / 180) * 62, o = iv(f, [a, a + 2, len], [0, 1, 0.9]), g = f > a && f < a + 10 ? Math.sin(f * 2.6) * 8 * (1 - (f - a) / 10) : 0, c = iv(f, [m, m + 7], [0, 1]);
  return (
    <Bahaya f={f} o={o}><Nyerong d={-14} z={1.14}><Dapur f={f} cam={cam} blur={7} /><Layer cam={cam} depth={1}><g transform={`translate(0 ${g})`}><Meja y={1180} /><G x={520} y={1190} s={1.12}><Talenan /></G><G x={380 + geser} y={1120} s={1.05}><Daging /></G>
      {e < 1 && <G x={500 - e * 1000} y={1010} s={1.25}><g transform="translate(0 -60)"><Uap f={f} n={3} lebar={90} /></g><Mangkuk f={f} />{c > 0 && [INK, '#e0301e'].map((w, j) => <path key={w} d={`M-150 -110L${-150 + 300 * Math.min(1, c * 2)} ${-110 + 240 * Math.min(1, c * 2)}${c > 0.5 ? `M150 -110L${150 - 300 * (c * 2 - 1)} ${-110 + 240 * (c * 2 - 1)}` : ''}`} stroke={w} strokeWidth={j ? 26 : 46} strokeLinecap="round" fill="none" />)}</G>}
      {u >= 0.95 && range(5).map((i) => { const v = Math.min(1, (f - a) / 20), q = -2.75 + i * 0.52; return <G key={i} x={420 + Math.cos(q) * v * 430} y={1060 + Math.sin(q) * v * 560 + v * v * 90} s={0.35 + v * 0.55} r={(i - 2) * 20}><Virus f={f} d={i * 5} /></G>; })}
      <g transform={`translate(${ox} ${oy}) rotate(${pr})`}><Pisau /></g><Tangan lepas bahu={[1560 + geser, 1420]} r={62} panjang={0.4} g={{ siku: [cx + 420, cy + 300], tuju: [cx + 94, cy + 66], tgn: 'genggam' }} /></g></Layer></Nyerong><Vignette k={1.25} /></Bahaya>
  );
};
const Caping = <><path d="M-330 -120C-240 -220 -90 -360 0 -430C90 -360 240 -220 330 -120Q0 -30 -330 -120Z" fill="#e3c98a" stroke={INK} strokeWidth={13} strokeLinejoin="round" /><path d="M0 -430C130 -340 270 -210 330 -120Q220 -88 90 -78Q110 -260 0 -430Z" fill="#b99a58" /><path d="M-250 -190Q0 -110 250 -190M-160 -276Q0 -220 160 -276M-76 -360Q0 -334 76 -360M0 -430L-150 -84M0 -430L130 -82" stroke="#8f7336" strokeWidth={6} fill="none" /></>;
const Petani: React.FC<React.ComponentProps<typeof Kepala>> = (m) => <Kepala hat={Caping} {...m} />;
/** 6A: orang di Vietnam yang diduga kena rabies */
export const S6A: React.FC<P> = ({ len = 80, k }) => {
  const f = useCurrentFrame(), a = k?.diduga ?? 36, cam = kam(f, len, [50, 30, 1.0], [-30, 0, 1.12]), g = iv(f, [a, a + 10], [0, 1]), t = Math.sin(f * 1.3) * 3 * g;
  return (
    <AbsoluteFill><Nyerong d={12} z={1.1}><Sawah f={f} cam={cam} blur={3} /></Nyerong><Warnai c="#d8b8a8" o={g * 0.45} />
      <Layer cam={cam} depth={0.95}><G x={810} y={800} r={3} s={0.8}><path d="M0 40V700" {...S} strokeWidth={44} /><path d="M0 40V700" stroke="#a87442" strokeWidth={24} /><path d="M-220 -90H190L250 -20L190 50H-220Z" fill="#c99a62" {...S} /><path d="M-190 -60H170M-190 24H170" stroke="#a87442" strokeWidth={6} /><Teks x={-6} y={12} s={90} c="#fffdf4" garis={16}>Vietnam</Teks></G></Layer>
      <Layer cam={cam} depth={1}><Setengah x={400 + t} y={600} s={0.88} w={BIRU} r={g * -4} muka={<Petani f={f} nengok={0.45 - g * 0.3} panic={g * 0.42} lid={g < 0.3 ? 0.4 : 0} px={0.5 - g * 0.5} py={g * 0.5} />} />
        {g > 0.02 && <G x={700} y={360} s={0.95 * pop(f, a + 2)} r={8 + Math.sin(f * 0.1) * 5}><Virus f={f} /></G>}<Tanya x={880} y={480} s={0.8 * pop(f, a + 8)} r={14} /><Pagar y={1500} c="#5f9a3c" l="#86bf58" d={2} /></Layer><Vignette /></AbsoluteFill>
  );
};
/** 6B: kilas balik di lapaknya. habis motong, dia lihat tangannya, gak ada bekas gigitan */
export const S6B: React.FC<P> = ({ len = 89, k }) => {
  const f = useCurrentFrame(), a = k?.motong ?? 10, p = k?.padahal ?? 40, b = k?.digigit ?? 69, cam = kam(f, len, [-30, 20, 1.0], [30, 0, 1.1]), c = iv(f, [p, p + 12], [0, 1], Easing.inOut(Easing.quad)), u = f < p ? Math.max(0, Math.sin((f - a) * 0.42)) * iv(f, [p - 6, p - 1], [1, 0]) : 0, ox = 690, oy = 1092 - u * 84, pr = -88 + u * 16, cx = ox + Math.sin((pr * Math.PI) / 180) * 48, cy = oy - Math.cos((pr * Math.PI) / 180) * 48, n = Math.sin(f * 0.12) * 6 * c;
  return (
    <AbsoluteFill><Warung f={f} cam={cam} blur={6} /><Layer cam={cam} depth={1}><Setengah utuh pegang={<g transform={`translate(${ox} ${oy}) rotate(${pr}) scale(.78)`}><Pisau /></g>} x={440} y={540} s={0.84} w={BIRU} r={3} muka={<Petani f={f} nengok={0.4 + c * 0.25} lid={c > 0.5 ? blink(f, [b - 6]) : 0.45 * (1 - c)} panic={c * 0.12} px={0.4 + c * 0.4} py={1 - c * 0.6} />} kiri={{ siku: [90, 1230], tuju: [212, 1196], tgn: 'tapak', cermin: true, putar: 14 }} kanan={{ s: c > 0.1 ? 2.3 : undefined, siku: [880, 1262 - c * 20], tuju: [cx + 72 + c * 130, cy + 56 - c * 215 + n], tgn: c > 0.1 ? 'buka' : 'genggam', putar: c * 14 }}>
      <Meja y={1250} c="#a8b2a6" d="#76817a" /><G x={400} y={1230} s={0.86}><Talenan /></G><G x={330} y={1180} s={0.8}><Daging /></G>
      </Setengah>
      <Tanya x={810} y={470} s={0.9 * pop(f, b)} r={10 + Math.sin(f * 0.15) * 6} /></Layer><Warnai c="#e6c79a" o={0.45} /><Vignette k={1.2} /></AbsoluteFill>
  );
};
/** 7: luka kecil di telapak, virusnya masuk satu-satu lalu jalan di dalam lengan */
export const S7: React.FC<P> = ({ len = 95, k }) => {
  const f = useCurrentFrame(), a = k?.masuk ?? 30, b = k?.luka ?? 52, cam = kam(f, len, [30, 60, 1.0], [-10, 20, 1.14]), d = 0.5 + Math.sin(f * 0.4) * 0.5, o = iv(f, [b - 1, b + 3, len], [0, 1, 0.82]);
  const arah: Pt[] = lengkung([[280, 1140], [210, 1180], [110, 1240], [10, 1306], [-90, 1372]]);
  return (
    <AbsoluteFill><Bahaya f={f} o={o}><Dapur f={f} cam={cam} blur={8} /><Layer cam={cam} depth={1}>
      <LenganTadah bahu={[-520, 1640]} siku={[-150, 1410]} tuju={[300, 1130]} putar={26} r={64} kain={0.02} gemetar={o * Math.sin(f * 1.5) * 0.5}
        atas={<g transform="translate(-78 2) scale(.68)"><path d="M62 0C80 -22 126 -22 146 0C126 16 80 16 62 0Z" fill="#d8786a" /><path d="M72 0C88 -10 120 -10 136 0C120 9 88 9 72 0Z" fill="#8f1f1a" stroke={INK} strokeWidth={4} /></g>} />
      </Layer><Vignette k={1.15} /></Bahaya>
    <AbsoluteFill style={{ transform: o > 0.05 ? `translate(${Math.sin(f * 2.3) * 7 * o}px, ${Math.cos(f * 2.9) * 6 * o}px) scale(1.02)` : undefined }}><Layer cam={cam} depth={1}>
      {f > b && range(4).map((i) => { const v = ((f - b) * 0.018 + i * 0.25) % 1, p = arah[Math.round(v * (arah.length - 1))]; return <g key={i} opacity={Math.min(1, (f - b) / 8) * Math.sin(Math.min(1, v * 1.2) * Math.PI)}><circle cx={p[0]} cy={p[1]} r={40 + d * 8} fill="#ffd24a" opacity={0.45} /><G x={p[0]} y={p[1]} s={0.46} r={-125}><Virus f={f} d={i * 3} /></G></g>; })}
      {o > 0 && <g opacity={o} transform="translate(300 1130) rotate(-5.9) scale(2.37)"><g transform="translate(-78 2) scale(.68)"><ellipse cx={104} rx={58 + d * 10} ry={26 + d * 6} fill="#ffd24a" opacity={0.5} /><path d="M66 0C84 -14 124 -14 142 0C124 13 84 13 66 0Z" fill="#ff4a36" stroke={INK} strokeWidth={5} /></g></g>}
      {range(6).map((i) => { const t0 = a - 22 + i * 14, u = iv(f, [t0, t0 + 24], [0, 1], Easing.inOut(Easing.quad)), sx = [180, 420, 660, 880, 300, 760][i], sy = [420, 330, 350, 500, 560, 620][i], lx = 280, ly = 1134; const h = Math.sin(u * Math.PI) * -60; return u < 1 ? <G key={i} x={sx + (lx - sx) * u + Math.sin(f * 0.08 + i) * 12 * (1 - u)} y={sy + (ly - sy) * u + h + Math.cos(f * 0.09 + i) * 12 * (1 - u)} s={1.0 - u * 0.8} r={Math.sin(f * 0.1 + i) * 10 + u * 160}><Virus f={f} d={i * 4} /></G> : null; })}</Layer></AbsoluteFill></AbsoluteFill>
  );
};
/** 8: beli yang udah dibungkus */
export const S8: React.FC<P> = ({ len = 75, k }) => {
  const f = useCurrentFrame(), a = k?.beli ?? 28, cam = kam(f, len, [-30, 20, 1.0], [30, 10, 1.1]), y = iv(f, [a - 10, a + 6], [0, 1], Easing.out(Easing.cubic)), n = Math.sin(f * 0.15) * 5, hx = 800, hy = 770 + (1 - y) * 760 + n;
  return (
    <AbsoluteFill><Nyerong d={-12} z={1.1}><Warung f={f} cam={cam} blur={6} /></Nyerong><Layer cam={cam} depth={1}>
      <Setengah x={370} y={560} s={0.86} muka={<Kepala f={f} nengok={0.55} lega={1} lid={Math.max(0.36, blink(f, [18, a + 24]))} px={0.5} py={0.5 - y * 0.2} />} kanan={{ siku: [890, 1165 + (1 - y) * 345], tuju: [hx + 22, hy + 100], tgn: 'genggam', putar: 6 }} />
      <G x={hx + 12} y={hy + 62} r={Math.sin(f * 0.13) * 4}><Kantong><G x={-34} y={330} s={0.6} r={-8}><Daging /></G><G x={46} y={270} s={0.56} r={12}><Daging /></G><G x={0} y={372} s={0.55} r={3}><Daging /></G></Kantong></G>
      <Meja y={1330} /></Layer><Vignette /></AbsoluteFill>
  );
};
/** 9A: malam di halaman, anjingnya nyamber tikus */
export const S9A: React.FC<P> = ({ len = 80, k }) => {
  const f = useCurrentFrame(), a = k?.makan ?? 44, cam = kam(f, len, [0, 40, 1.0], [0, 0, 1.15]), u = iv(f, [a - 26, a + 2], [0, 1], Easing.out(Easing.cubic)), h = iv(f, [a - 6, a + 4], [0, 1]), g = Math.sin(f * 1.7) * 5 * h;
  return (
    <AbsoluteFill><Yard f={f} cam={cam} blur={5} mood="day" /><Warnai c="#3a4a8c" o={0.82} /><Layer cam={cam} depth={0.97}>
      <G x={540} y={1330 - u * 610 + 526 * (0.95 + u * 0.5)} s={0.95 + u * 0.5}><AnjingDuduk f={f} nengok={-0.25} galak={iv(u, [0.35, 0.9], [0, 1])} mangap={0.12 + h * 0.95} py={1} px={-0.1} lid={0.12} kibas={0} miring={Math.sin(f * 0.1) * 3} /></G></Layer>
      <Layer cam={cam} depth={1.05}><path d="M-300 2300V1300Q100 1236 540 1262T1400 1290V2300Z" fill="#34512c" {...S} />{range(18).map((i) => <path key={i} d={`M${-60 + i * 74} ${1296 + (i % 3) * 30}q8 -46 20 -60q0 34 12 60`} fill="#4b7a34" {...S} strokeWidth={6} />)}
        <G x={560 + g} y={1170} s={0.98}><Tikus f={f} panik={h} px={-0.2} py={h ? -1 : 0.4} /></G></Layer><Warnai c="#8f9fe0" o={0.3} /><Vignette k={1.3} /></AbsoluteFill>
  );
};
const Cacing: React.FC<{ x: number; y: number; f: number; r?: number; s?: number }> = ({ x, y, f, r = 0, s = 1 }) => { const t = lengkung(range(6).map((i): Pt => [-75 + i * 30, Math.sin(f * 0.28 + i * 1.25) * 17])); return <G x={x} y={y} r={r} s={s}><path d={tabung(t, () => 21)} fill={INK} /><path d={tabung(t, () => 13)} fill="#f3a7a0" />{range(5).map((i) => { const p = t[6 + i * 8]; return <path key={i} d={`M${p[0]} ${p[1] - 9}v18`} stroke="#c56a6a" strokeWidth={4} />; })}<circle cx={t[t.length - 1][0] + 2} cy={t[t.length - 1][1] - 3} r={4.500} fill={INK} /></G>; };
/** 9B: badannya jadi transparan, isinya cacing dan racun yang makin numpuk */
export const S9B: React.FC<P> = ({ len = 95, k }) => {
  const f = useCurrentFrame(), a = k?.cacing ?? 14, r = k?.racun ?? 30, b = k?.numpuk ?? 64, cam = kam(f, len, [0, 40, 1.0], [0, 0, 1.12]), sc = iv(f, [0, 20], [-900, 80], Easing.linear);
  const jatuh = (t0: number, y: number) => y - (1 - iv(f, [t0, t0 + 10], [0, 1], Easing.in(Easing.quad))) * 330;
  const C: [number, number, number, number][] = [[-50, -60, 10, a], [60, -84, -14, a + 8], [-30, -130, 24, b - 12], [56, -160, -20, b], [-40, -208, 8, b + 8]], R: [number, number, number, number][] = [[-100, -110, 34, r], [104, -40, 30, r + 6], [10, -100, 26, r + 12], [-96, -180, 28, b - 6], [108, -150, 32, b + 4], [10, -190, 28, b + 12]];
  return (
    <AbsoluteFill><Biru f={f} cam={cam} /><Layer cam={cam} depth={1}><G x={530} y={1290} s={1.28}><Tembus batas={sc} organ={<>
      <path d="M-26 -400C-34 -330 -110 -300 -134 -220C-160 -120 -150 -30 -90 -14Q0 6 90 -14C150 -30 160 -120 134 -220C110 -300 34 -330 26 -400Z" fill="#7a2f3d" stroke="#ffb3a0" strokeWidth={8} opacity={0.72} />
      {R.map(([x, y, q, t0], i) => f >= t0 && <g key={i} transform={`translate(${x + Math.sin(f * 0.1 + i) * 4} ${jatuh(t0, y)})`}><circle r={q + 9 + Math.sin(f * 0.25 + i) * 3} fill="#a6ff4a" opacity={0.3} /><path d={`M${-q} 2C${-q} ${-q * 0.6} ${-q * 0.3} ${-q * 0.8} 0 ${-q * 1.5}C${q * 0.3} ${-q * 0.8} ${q} ${-q * 0.6} ${q} 2C${q} ${q} ${-q} ${q} ${-q} 2Z`} fill="#8fd23a" {...S} strokeWidth={7} /><path d={`M${-q * 0.4} -4l${q * 0.3} ${q * 0.3}m0 ${-q * 0.3}l${-q * 0.3} ${q * 0.3}M${q * 0.15} -4l${q * 0.3} ${q * 0.3}m0 ${-q * 0.3}l${-q * 0.3} ${q * 0.3}`} {...S} strokeWidth={4} /></g>)}
      {C.map(([x, y, rr, t0], i) => f >= t0 && <Cacing key={i} x={x} y={jatuh(t0, y)} r={rr} f={f + i * 7} />)}</>}><AnjingDuduk f={f} mangap={0.1} sedih={iv(f, [r, b], [0, 1])} lid={0.25} kibas={0.2} /></Tembus></G></Layer><Vignette /></AbsoluteFill>
  );
};
/** 10: papan menu, semua hewan bertaring dicoret */
export const S10: React.FC<P> = ({ len = 85, k }) => {
  const f = useCurrentFrame(), a = [k?.nggak ?? 48, (k?.disarankan ?? 54) + 5, k?.dimakan ?? 64], cam = kam(f, len, [-40, 40, 1.0], [30, 10, 1.1]);
  const kartu: [number, number, React.ReactNode][] = [[300, 640, <g key="a" transform="translate(0 12) scale(.56)"><KepalaAnjing f={f} senyum={1} mangap={f > a[0] ? 0.2 : 0} lidah={f > a[0] ? 0.4 : 0} sedih={f > a[0] ? 0 : 0.7} px={0.2} lid={blink(f, [20, 60])} /></g>], [780, 640, <g key="b" transform="translate(0 26) scale(.5)"><KepalaKucing f={f} pupil={0.8} ngeong={f > a[1] ? 0.4 : 0} px={-0.2} lid={blink(f, [30, 70])} /></g>], [540, 1040, <g key="c" transform="translate(-70 34) scale(.56)"><SnakeHead cut={false} open={f > a[2] ? 0.25 : 0.5} pupil={0.8} tongue={f % 24 < 10 ? 1 : 0} /></g>]];
  return (
    <AbsoluteFill><Warung f={f} cam={cam} blur={8} /><Layer cam={cam} depth={1}><g {...S}><path d="M120 -100V210M960 -100V210" strokeWidth={30} /><path d="M120 -100V210M960 -100V210" stroke="#b9a27a" strokeWidth={13} /><rect x={30} y={190} width={1020} height={1090} rx={36} fill="#5a3418" strokeWidth={13} /><rect x={62} y={222} width={956} height={1026} rx={22} fill="#24453a" strokeWidth={8} /></g>
      <Logo x={210} y={335} w={170} color="#fffdf4" /><Teks x={600} y={390} s={150} c="#ffe07a" garis={14}>MENU</Teks>
      {kartu.map(([x, y, h], i) => { const u = iv(f, [a[i] - 2, a[i] + 4], [0, 1]); return <G key={i} x={x} y={y} r={(i - 1) * 2}><rect x={-205} y={-165} width={410} height={330} rx={26} fill={['#f0dca8', '#bcd9d6', '#e9c7b0'][i]} {...S} />{h}{u > 0 && [INK, '#e0301e'].map((c, j) => <path key={c} d={`M-170 -130L${-170 + 340 * Math.min(1, u * 2)} ${-130 + 260 * Math.min(1, u * 2)}${u > 0.5 ? `M170 -130L${170 - 340 * (u * 2 - 1)} ${-130 + 260 * (u * 2 - 1)}` : ''}`} stroke={c} strokeWidth={j ? 24 : 42} strokeLinecap="round" fill="none" opacity={j ? 1 : 0.95} />)}</G>; })}</Layer><Vignette /></AbsoluteFill>
  );
};
const Sandaran = <><path d="M-400 1440Q540 1380 1500 1440V2500H-400Z" fill="#7a3f33" {...S} /><path d="M-300 1500Q540 1444 1400 1500M-300 1540Q540 1484 1400 1540" stroke="#a65c49" strokeWidth={12} fill="none" /></>;
const Hati: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 34C-60 -6 -44 -52 -14 -46Q-2 -42 0 -28Q2 -42 14 -46C44 -52 60 -6 0 34Z" fill="#e0483a" {...S} opacity={o} />;
/** sofa, bareng anjing. nengok ke pintu waktu ada yang ngetok */
const Sofa: React.FC<{ f: number; cam: Cam; q: number; kaget?: number }> = ({ f, cam, q, kaget = 0 }) => (
  <><RuangTamu f={f} cam={cam} blur={5} /><Layer cam={cam} depth={1}>
    <Setengah x={350} y={560} s={0.84} r={-2 + q * 4} muka={<Kepala f={f} nengok={0.3 + q * 0.6} lega={1 - kaget} lid={kaget > 0.3 ? 0 : Math.max(0.35, blink(f, [18]))} panic={kaget * 0.24} px={0.2 + q * 0.6} py={0.3 - q * 0.3} />} />
    <Shadow x={740} y={1345} rx={250} ry={26} /><G x={740} y={1330} s={1.0}><AnjingDuduk f={f} nengok={-0.5 + q * 1.1} px={-0.4 + q} mangap={0.22 * (1 - kaget)} lidah={0.55 * (1 - kaget)} lid={blink(f, [28])} miring={(1 - q) * (-7 + Math.sin(f * 0.2) * 3)} kibas={1 - kaget} /></G>
    {Sandaran}</Layer></>
);
/** 11: nolak, pancinya mundur, lalu anjingnya nongol */
export const S11: React.FC<P> = ({ len = 70, k }) => {
  const f = useCurrentFrame(), a = k?.tolak ?? 15, b = k?.sekarang ?? 38, cam = kam(f, len, [-30, 20, 1.0], [20, 0, 1.1]), u = iv(f, [a - 7, a + 1, b - 13, b - 3], [0, 1, 1, 0], Easing.inOut(Easing.quad)), p = iv(f, [0, 8, a, a + 14], [200, 0, 0, 620]), g = Math.sin((f - a) * 0.5) * 9 * iv(f, [a, a + 4, b], [0, 1, 0]), d = iv(f, [b - 3, b + 8], [1, 0], Easing.out(Easing.back(1.3)));
  return (
    <AbsoluteFill><RuangTamu f={f} cam={cam} blur={6} /><Layer cam={cam} depth={1}><Setengah x={360 + g * 0.6} y={550} s={0.86} r={g * 0.5} muka={<Kepala f={f} nengok={0.45} lega={iv(f, [b, b + 6], [0, 1])} lid={Math.max(0.5 - iv(f, [b, b + 6], [0, 0.14]), blink(f, [b - 4]))} px={0.6} py={0.1 + iv(f, [b, b + 6], [0, 0.4])} />} kanan={{ siku: [594 + u * 210, 1340 - u * 60], tuju: [584 + u * 166, 1630 - u * 640], tgn: u > 0.05 ? 'buka' : 'tapak', cermin: true, putar: u * 12, s: 2.3 }}>
      <G x={950 + p} y={1130} s={0.86}><Panci f={f} buka={0.1} /></G><Tangan lepas bahu={[1500 + p, 1560]} w={BAJU} r={54} g={{ siku: [1300 + p, 1380], tuju: [1200 + p, 1216], tgn: 'genggam', putar: 6 }} /></Setengah>
      {d < 1 && <G x={760} y={1390 + d * 1100} s={1.02}><AnjingDuduk f={f} nengok={-0.5} px={-0.4} mangap={0.22} lidah={0.55} lid={blink(f, [b + 20])} miring={-7 + Math.sin(f * 0.2) * 3} /></G>}
      {f > b + 6 && range(3).map((i) => { const v = ((f - b - 6 + i * 16) % 48) / 48; return <Hati key={i} x={590 + (i - 1) * 60 + Math.sin(v * 6 + i) * 18} y={440 - v * 200} s={0.6 + v * 0.7} o={Math.sin(v * Math.PI)} />; })}{Sandaran}</Layer><Vignette /></AbsoluteFill>
  );
};
/** 12A: tok tok, dua-duanya nengok */
export const S12A: React.FC<P> = ({ len = 40 }) => {
  const f = useCurrentFrame(), q = iv(f, [5, 13], [0, 1]), t = [2, 8, 20, 26].some((a) => f >= a && f < a + 3) ? 1 : 0;
  return <AbsoluteFill><Nyerong d={10} z={1.08}><Sofa f={f} cam={{ x: 24, y: -10, z: 1.12 + (f / len) * 0.05 }} q={q} kaget={q} /></Nyerong><Warnai c="#ffdca8" o={0.4} /><svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}><G x={1090 - t * 8} y={330} r={180}><Bunyi x={0} y={0} f={f * 1.6} s={1.7} /></G></svg><Vignette /></AbsoluteFill>;
};
/** 12B: ngintip dari lubang pintu, lalu lubangnya membuka penuh. Berakhir persis di frame pertama film */
export const S12B: React.FC<P> = ({ len = 70, k }) => {
  const f = useCurrentFrame(), a = Math.min(k?.terus ?? 40, len - 22), u = iv(f, [a - 4, len - 6], [0, 1], Easing.in(Easing.cubic)), r = 350 + u * 1000 + Math.sin(f * 0.1) * 5 * (1 - u), T = f - len + 1, sc = 0.7 + 0.3 * iv(u, [0, 0.17], [0, 1], Easing.inOut(Easing.quad));
  return (
    <AbsoluteFill><AbsoluteFill style={sc < 1 ? { transformOrigin: '540px 790px', transform: `scale(${sc})` } : undefined}><Nawarin t={T} /></AbsoluteFill>{u < 1 && <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}><defs><radialGradient id="lb" gradientUnits="userSpaceOnUse" cx={540} cy={790} r={r}><stop offset="0.7" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6 * (1 - u)} /></radialGradient></defs>
      <circle cx={540} cy={790} r={r} fill="url(#lb)" /><path fillRule="evenodd" d={`M-200 -200H1280V2120H-200ZM${540 - r} 790a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`} fill="#2f5a60" /><g opacity={Math.max(0, 1 - u * 14)}>{[-40, 180, 900, 1100].map((x) => <path key={x} d={`M${x} -20V1940`} stroke="#23464b" strokeWidth={14} />)}</g><circle cx={540} cy={790} r={r + 26} fill="none" stroke={INK} strokeWidth={76} /><circle cx={540} cy={790} r={r + 26} fill="none" stroke="#c9a64a" strokeWidth={48} /><path d={`M${540 - r * 0.72} ${790 - r * 0.8}A${r + 26} ${r + 26} 0 0 1 540 ${790 - r - 26}`} stroke="#f3dc93" strokeWidth={15} fill="none" strokeLinecap="round" /></svg>}</AbsoluteFill>
  );
};
export { MALAM };
