import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame } from 'remotion';
import { blink, INK, iv, Pt, shake } from '../ular/lib';
import { Dapur, Klinik, RuangTamu } from '../ular/Loc';
import { Kalender, Logo, Pigura } from '../ular/Watermark';
import { Shadow } from '../ular/ShotsA';
import { Cam, Layer, Vignette, Yard } from '../ular/Yard';
import { JAS, KAOS, Kepala } from '../kucing/Orang';
import { Bahaya, G, Miring, P, pop, Warnai } from '../kucing/Shots';
import { Balon, Biru, Genteng, Teks, Teras } from '../kucing/Tempat';
import { Belakang, lengan, Lengan, range } from '../kucing/tubuh';
import { kam, Nyerong, Pagar } from '../kakiseribu/Shots';
import { Setengah } from '../tongseng/Orang';
import { ABU, Berantem, KepalaKucing, KucingDuduk, KucingJalan, KucingKaca, KucingTidur, MukaKucing, OREN } from './Kucing';
import { GelasKopi, Hati, Kromosom, Lambang, S } from './Tokoh';

const io = Easing.inOut(Easing.quad), lurus = Easing.linear, back = Easing.out(Easing.back(1.5));
const Tangan: React.FC<{ bahu: Pt; g: Lengan; r?: number; panjang?: number; s?: number }> = ({ bahu, g, r = 60, panjang = 0.3, s }) => <g strokeLinejoin="round" strokeLinecap="round"><Belakang tb={12} a={lengan(bahu, g, KAOS, 1, { r, panjang, s, R: 160 })} /></g>;
const Bokeh: React.FC<{ f: number; cam: Cam; a: string; b: string; c: string }> = ({ f, cam, a, b, c }) => <Layer cam={cam} depth={0.4}><defs><linearGradient id="bkh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.7" stopColor={b} /></linearGradient><radialGradient id="bkb"><stop offset="0.75" stopColor={c} stopOpacity={0.75} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><rect x={-500} y={-400} width={2100} height={2900} fill="url(#bkh)" />{range(16).map((i) => <circle key={i} cx={((i * 283) % 1300) - 100 + Math.sin(f * 0.02 + i) * 20} cy={((i * 197) % 1150) + 20} r={60 + ((i * 41) % 90)} fill="url(#bkb)" opacity={0.25 + (i % 3) * 0.14} />)}</Layer>;
const Bintang: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k > 0 ? <G x={x} y={y} s={s * k}>{range(9).map((i) => <path key={i} transform={`rotate(${i * 40 + 10})`} d="M0 -190L20 -290L-20 -290Z" fill="#ffd24a" {...S} strokeWidth={8} />)}</G> : null;
const Meja: React.FC<{ y?: number; c?: string; d?: string }> = ({ y = 1200, c = '#b9803f', d = '#8a5628' }) => <g {...S}><path d={`M-400 ${y}H1500V2600H-400Z`} fill={c} /><path d={`M-400 ${y + 170}H1500V2600H-400Z`} fill={d} /><path d={`M-300 ${y + 50}H200M420 ${y + 90}H1300M-300 ${y + 130}H700`} stroke={INK} opacity={0.18} strokeWidth={6} fill="none" /></g>;

/** meja yang ujung kanannya kelihatan, tempat gelas jatuh */
const MejaUjung: React.FC<{ c?: string; d?: string }> = ({ c = '#c98f52', d = '#8a5a30' }) => <g {...S}><path d="M760 1290H850V2400H760Z" fill={d} /><path d="M-400 1050H850L950 1240H-400Z" fill={c} /><path d="M-400 1240H950V1300H-400Z" fill={d} /><path d="M-300 1100H420M560 1150H860M-300 1196H640" stroke={INK} opacity={0.18} strokeWidth={6} fill="none" /></g>;
/** pecahan gelas dan cipratan kopi dari bawah */
const Pecah: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => t > 0 && t < 26 ? <g>{range(16).map((i) => { const a = -2.7 + (i / 15) * 2.2, v = 24 + ((i * 7) % 5) * 6, px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 1.25 * t * t; return i % 2 ? <path key={i} transform={`translate(${px} ${py}) rotate(${t * 20 + i * 50})`} d="M-24 18L4 -26L26 14Z" fill="#e4eff0" {...S} strokeWidth={7} /> : <circle key={i} cx={px} cy={py} r={10 + (i % 5) * 4} fill="#4a2413" stroke={INK} strokeWidth={5} />; })}</g> : null;

/** kucing mendorong gelas ke kanan. u 0..1 = seberapa jauh digeser, j = frame sejak gelas lewat bibir meja, raih 0..1 = kaki terulur */
const Dorong: React.FC<{ f: number; u: number; j: number; raih?: number; w?: MukaKucing['w']; muka?: MukaKucing; miring?: number; gelas?: boolean; dx?: number }> = ({ f, u, j, raih = 1, w = OREN, muka, miring = 0, gelas = true, dx = 0 }) => {
  const gx = 300 + u * 138, ke: Pt = [52 + (gx - 114 - 52) * raih, -26 + (-62 + 26) * raih], q = j > 0;
  return (
    <>{gelas && !q && <G x={gx} y={0}><GelasKopi f={f} uap /></G>}
      <KucingDuduk ekorKiri f={f} w={w} {...muka} miring={miring} kanan={raih > 0.02 ? { siku: [70 + 74 * raih, -140 - 26 * raih], ke, r: 90 - raih * 88 } : null} />
      {gelas && q && <G x={gx + 26 + dx + j * 4.5} y={-20 + 0.95 * j * j} r={14 + j * 7}><GelasKopi f={f} isi={1} /></G>}</>
  );
};
/** 1A dan ekor film 13B memakai adegan yang sama. t=0 = frame pertama film sekaligus frame setelah film habis. Semua gerak lewat t.
 *  naik 0..1 = lompatan ke meja */
const MejaKopi: React.FC<{ t: number; jatuh?: number; naik?: number; raih?: number }> = ({ t, jatuh = 9999, naik = 1, raih = 1 }) => {
  const j = t - jatuh, g = shake(t, jatuh + 20, 16), cam: Cam = { x: t * 0.3 + 62 + g.x, y: 20 - t * 0.1 + g.y, z: 1.03 + t * 0.0011 };
  const u = iv(t, [4, 14, 24, jatuh - 6, jatuh], [0, 0.34, 0.4, 0.84, 1], io), y = 1184 + (naik < 1 ? 760 * (1 - naik) - Math.sin(naik * Math.PI) * 330 : 0), dibelakang = naik < 0.62;
  const kucing = <><G x={400} y={dibelakang ? y : Math.min(y, 1184)} s={1.2} ><Dorong f={t} u={u} j={0} raih={raih} gelas={false} miring={iv(t, [0, 20], [0, -4], io)} muka={{ px: 0, py: 0.05, pupil: iv(t, [10, 40], [0.7, 0.35]), lid: Math.max(0.24, blink(t, [-52, 52])) }} /></G></>;
  const gel = <G x={400} y={1184} s={1.2}>{j > 0 ? <G x={464 + j * 4.5} y={-20 + 0.95 * j * j} r={14 + j * 7}><GelasKopi f={t + 600} /></G> : <G x={300 + u * 138} y={0}><GelasKopi f={t + 600} uap /></G>}</G>;
  return (
    <AbsoluteFill><Dapur f={t + 600} cam={cam} blur={4} />
      <Layer cam={cam} depth={1}>{dibelakang && <><clipPath id="blm"><rect x={-600} y={-900} width={2600} height={2060} /></clipPath><g clipPath="url(#blm)">{kucing}</g></>}<MejaUjung />{naik >= 1 && <><Shadow x={420} y={1192} rx={270} ry={26} /></>}<Shadow x={(400 + (300 + u * 138) * 1.2)} y={1188} rx={j > 0 ? 0 : 90} ry={14} />{j <= 0 && gel}{!dibelakang && kucing}{j > 0 && gel}<Pecah t={j - 20} x={1010} y={1560} /></Layer><Vignette /></AbsoluteFill>
  );
};
export const S1A: React.FC<P> = ({ len = 95, k }) => { const f = useCurrentFrame(); return <MejaKopi t={f} jatuh={(k?.gelas ?? 45) + 4} />; };
/** 1B: tatapan */
export const S1B: React.FC<P> = ({ len = 45, k }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-30, 0, 1.0], [20, 10, 1.2]);
  return <AbsoluteFill><Miring r={-6}><Bokeh f={f} cam={cam} a="#a8452a" b="#f0b565" c="#ffe2a0" /><Layer cam={cam} depth={1}><G x={540} y={1990} s={2.35}><KucingDuduk f={f} px={0} py={0.05} pupil={iv(f, [4, (k?.mata ?? 26) + 6], [0.95, 0.08])} lid={Math.max(iv(f, [6, 20], [0.05, 0.36]), blink(f, [2]))} /></G></Layer></Miring><Vignette k={1.3} /></AbsoluteFill>;
};
/** 2: diomelin */
const Omel: React.FC<{ x: number; y: number; k: number; f: number }> = ({ x, y, k, f }) => <Balon x={x} y={y} w={430} h={230} ekor={[x - 250, y + 190]} k={k}><g {...S} fill="none" strokeWidth={13}><path d={`M${x - 140} ${y + 22}l24 -44l24 44l24 -44l24 44l24 -44`} stroke="#d8321f" /><path d={`M${x + 34} ${y - 40}v52M${x + 34} ${y + 36}v2M${x + 78} ${y - 40}v52M${x + 78} ${y + 36}v2`} stroke="#d8321f" strokeWidth={20} /><path d={`M${x + 118} ${y - 24 + Math.sin(f) * 2}l34 44m0 -44l-34 44`} /></g></Balon>;
export const S2: React.FC<P> = ({ len = 90, k }) => {
  const f = useCurrentFrame(), a = k?.omelin ?? 38, cam = kam(f, len, [-20, 20, 1], [20, 10, 1.1]), o = iv(f, [a - 6, a + 4], [0, 1], back), c = o > 0.5 ? Math.abs(Math.sin((f - a) * 0.38)) : 0, g = o * Math.sin((f - a) * 0.5) * 16;
  return (
    <AbsoluteFill><Nyerong d={14}><RuangTamu f={f} cam={cam} blur={3} />
      <Layer cam={cam} depth={1}><Setengah utuh x={300} y={612} s={0.74} r={o * 4 + Math.sin(f * 0.2) * 1.5} muka={<Kepala f={f} nengok={0.62} marah={o} px={0.55} py={0.25} lid={Math.max(0.2 * o + (1 - o) * 0.35, blink(f, [20]))} panic={0.12 * o + c * 0.42} />}
        kiri={{ siku: [40, 1240], tuju: [160, 1262], tgn: 'tapak', cermin: true, putar: 10 }} kanan={{ siku: [540, 1190], tuju: [505 - (1 - o) * 6 + g * 0.4, 1010 + (1 - o) * 34 + g], tgn: 'tunjuk', putar: 12 + o * 30 }}><Meja y={1230} /></Setengah>
        <Shadow x={860} y={1262} rx={180} ry={20} /><G x={850} y={1260} s={0.78}><KucingDuduk f={f} px={-0.75} py={-0.25} pupil={0.45} miring={-4} lid={Math.max(0.42, blink(f, [30, a + 26]))} /></G>
        <Omel x={740} y={330} k={pop(f, a)} f={f} /></Layer></Nyerong><Vignette /></AbsoluteFill>
  );
};
/** 3A: jangan. Omelannya berubah jadi hati */
export const S3A: React.FC<P> = ({ len = 120, k }) => {
  const f = useCurrentFrame(), a = k?.soalnya ?? 26, b = k?.perhatian ?? 86, cam = kam(f, len, [20, 20, 1.0], [-10, 0, 1.12]), o = iv(f, [0, 2, a, a + 10], [0.3, 1, 1, 0]), pg = iv(f, [a + 2, a + 18], [0, 1], io), s = iv(f, [b - 20, b], [0, 1]);
  return (
    <Bahaya f={f} o={o}><Miring r={-5 + pg * 5}><Bokeh f={f} cam={cam} a="#c4557c" b="#f5b7a0" c="#ffe3d2" /><Layer cam={cam} depth={1}><G x={492} y={1640} s={1.46} r={s * Math.sin(f * 0.15) * 2}><KucingDuduk f={f} miring={-6 + s * 10} px={0.75 * (1 - s)} py={-0.1} pupil={0.35 + s * 0.6} lid={Math.max(0.3 + s * 0.45, blink(f, [a + 14]))} ekor={s * 30} /></G>
      {f > a && range(9).map((i) => { const t0 = a + 4 + i * 9, q = iv(f, [t0, t0 + 34], [0, 1], lurus), y0 = 260 + ((i * 173) % 620); if (q <= 0 || q >= 1) return null; const h = q > 0.42, x = 1180 - q * 620, y = y0 + (640 - y0) * q * 0.6 - (h ? (q - 0.42) * 260 : 0); return <G key={i} x={x} y={y} s={(h ? 1.1 + Math.sin(f * 0.4 + i) * 0.1 : 1) * Math.min(1, (1 - q) * 5)} r={Math.sin(i * 2) * 14}>{h ? <Hati /> : <Teks x={0} y={50} s={150} c="#d8321f" garis={22}>!</Teks>}</G>; })}
      {pg < 1 && <Tangan bahu={[1370 + pg * 500, 1500]} r={62} panjang={0.36} s={2.9} g={{ siku: [1170 + pg * 500, 1250], tuju: [1004 + pg * 500, 1010 + Math.sin(f * 0.7) * 14], tgn: 'tunjuk', putar: -14 }} />}</Layer></Miring><Vignette /></Bahaya>
  );
};
/** 3B: besoknya diulang */
export const S3B: React.FC<P> = ({ len = 60, k }) => {
  const f = useCurrentFrame(), a = (k?.besok ?? 4) + 6, j = f - (k?.lagi ?? 34), cam = kam(f, len, [-20, 0, 1.0], [20, 20, 1.08]), q = iv(f, [a, a + 20], [0, 1], Easing.in(Easing.quad)), H = ({ t }: { t: string }) => <g><rect x={64} y={392} width={302} height={200} rx={6} fill="#fffdf4" {...S} strokeWidth={8} /><Teks x={215} y={516} s={64} c="#c62f22">{t}</Teks></g>;
  return (
    <AbsoluteFill><Nyerong d={-13}><Layer cam={cam} depth={0.6}><rect x={-500} y={-400} width={2100} height={2900} fill="#e8c98e" />{range(16).map((i) => <path key={i} d={`M${-440 + i * 130} -400V1600`} stroke="#ddb877" strokeWidth={36} />)}</Layer>
      <Layer cam={cam} depth={0.8}><G x={50} y={-20} s={1.16}><Kalender /><H t="SELASA" />{q < 1 && <g transform={`translate(${q * 260} ${q * 700}) rotate(${q * 46} 215 392)`}><H t="SENIN" /></g>}</G></Layer>
      <Layer cam={cam} depth={1}><g transform="translate(-20 80)"><MejaUjung c="#a9703c" d="#74451f" /></g><Shadow x={556} y={1262} rx={170} ry={18} /><G x={556} y={1258} s={0.78}><Dorong f={f} u={iv(f, [0, Math.max(6, (k?.lagi ?? 34))], [0.1, 1], io)} j={Math.max(0, j)} dx={-20} muka={{ lid: Math.max(0.4, blink(f, [16])), pupil: 0.3 }} miring={4} /></G></Layer></Nyerong><Vignette /></AbsoluteFill>
  );
};
/** 4: foto tersangka */
export const S4: React.FC<P> = ({ len = 85, k }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [0, 40, 1.0], [0, 0, 1.12]), a = k?.terkenal ?? 40, kl = Math.max(iv(f, [a, a + 2, a + 9], [0, 1, 0]), 0), si = (Math.sin(f * 0.22) + 1) / 2;
  return (
    <AbsoluteFill><Layer cam={cam} depth={0.7}><rect x={-400} y={-400} width={1900} height={2900} fill="#c9d3cf" />{range(9).map((i) => <g key={i}><path d={`M-400 ${190 + i * 140}H1500`} stroke={i % 2 ? '#8fa09b' : '#5f726d'} strokeWidth={i % 2 ? 6 : 11} />{i % 2 === 0 && <><Teks x={70} y={176 + i * 140} s={54} c="#5f726d">{`${90 - i * 10}`}</Teks><Teks x={1010} y={176 + i * 140} s={54} c="#5f726d">{`${90 - i * 10}`}</Teks></>}</g>)}</Layer>
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 0% 10%, #e0402a, rgba(224,64,42,0) 55%)', opacity: 0.65 * si }} /><AbsoluteFill style={{ background: 'radial-gradient(circle at 100% 10%, #2f6fd0, rgba(47,111,208,0) 55%)', opacity: 0.65 * (1 - si) }} />
      <Layer cam={cam} depth={1}><path d="M-400 1330H1500V2500H-400Z" fill="#7d8b87" {...S} /><Shadow x={540} y={1336} rx={330} ry={30} /><G x={540} y={1330} s={1.44}><KucingDuduk ekorKiri f={f} miring={Math.sin(f * 0.05) * 4} px={Math.sin(f * 0.09) * 0.4} pupil={0.3} lid={Math.max(0.44, blink(f, [22, a + 20]))} kiri={{ siku: [-232, -196], ke: [-238, -104], r: 40 }} kanan={{ siku: [232, -196], ke: [238, -104], r: 140 }}
        pegang={<g><rect x={-236} y={-206} width={472} height={176} rx={14} fill="#23262b" {...S} /><rect x={-222} y={-192} width={444} height={148} rx={8} fill="none" stroke="#f4f1e6" strokeWidth={5} /><Logo x={-90} y={-118} w={112} color="#fff" /><Teks x={62} y={-126} s={50} c="#fff">OREN</Teks><Teks x={62} y={-72} s={38} c="#ffd24a">47 gelas</Teks></g>} /></G>
        <G x={870} y={330} s={pop(f, 10)} r={12}><Teks x={0} y={60} s={230} c="#ffd24a" garis={28}>?</Teks></G></Layer><AbsoluteFill style={{ background: '#fff', opacity: kl * 0.9 }} /><Vignette /></AbsoluteFill>
  );
};
/** 5: delapan dari sepuluh */
export const S5: React.FC<P> = ({ len = 125, k }) => {
  const f = useCurrentFrame(), a = k?.['8'] ?? k?.delapan ?? 40, b = k?.jantan ?? 100, cam = kam(f, len, [0, -40, 1.02], [0, 10, 1.08]), P2 = [3, 6];
  return (
    <AbsoluteFill><Yard f={f} cam={cam} blur={5} /><Layer cam={cam} depth={1}>
      {[0, 1].map((r) => <g key={r}><rect x={-300} y={820 + r * 400} width={1700} height={1500} fill={r ? '#b98a5c' : '#a57748'} {...S} /><path d={`M-300 ${862 + r * 400}H1400`} stroke="#7d5530" strokeWidth={8} />{range(9).map((i) => <path key={i} d={`M${-200 + i * 190 + r * 90} ${862 + r * 400}V${1220 + r * 400}`} stroke="#7d5530" strokeWidth={7} />)}
        {range(5).map((i) => { const n = r * 5 + i, bt = P2.includes(n), m = pop(f, 2 + n * 2.4), nl = pop(f, bt ? b + 6 : a + (n - P2.filter((q) => q < n).length) * 3), x = 144 + i * 198, dim = bt ? 0 : 0; return m > 0 && <g key={i} opacity={1 - dim}><Shadow x={x} y={822 + r * 400} rx={88} ry={10} /><G x={x} y={818 + r * 400} s={0.42 * m}><KucingDuduk f={f + n * 17} px={Math.sin(f * 0.05 + n) * 0.6} miring={Math.sin(f * 0.07 + n * 1.7) * 5} pupil={0.45} lid={Math.max(0.16 + (n % 3) * 0.12, blink(f + n * 11, [30, 90, 140]))}>{nl > 0 && <G x={0} y={-150} s={1.6 * nl}><Lambang betina={bt} /></G>}</KucingDuduk></G></g>; })}</g>)}
      <G x={540} y={300} s={pop(f, a)} r={-4}><Teks x={0} y={60} s={230} c="#ffd24a" garis={30}>8 / 10</Teks></G></Layer><Vignette /></AbsoluteFill>
  );
};
/** 6A: gen oren di kromosom X, badan kucing tembus pandang */
export const S6A: React.FC<P> = ({ len = 90, k }) => {
  const f = useCurrentFrame(), a = k?.oran ?? k?.oren ?? 30, b = k?.chromosome ?? k?.kromosom ?? 50, cam = kam(f, len, [0, 0, 1.0], [0, 70, 1.14]), n = iv(f, [a, a + 8], [0, 1]) * (0.85 + Math.sin(f * 0.3) * 0.15);
  return <AbsoluteFill><Biru f={f} cam={cam} /><Layer cam={cam} depth={1}><G x={540} y={1290} s={1.42}><KucingKaca><G x={0} y={-160} s={0.98} r={Math.sin(f * 0.08) * 4}><Kromosom nyala={n} /></G></KucingKaca></G>
    <G x={250} y={1010} s={pop(f, a)} r={-5}><rect x={-190} y={-66} width={300} height={120} rx={26} fill="#ff9a2a" {...S} /><Teks x={-40} y={18} s={58}>gen oren</Teks><path d="M112 -6L166 -14" stroke="#ffd58a" strokeWidth={15} strokeLinecap="round" /></G>
    <G x={880} y={1000} s={pop(f, b)} r={5}><rect x={-120} y={-96} width={230} height={190} rx={26} fill="#4b86c4" {...S} /><Teks x={-6} y={66} s={190}>X</Teks></G></Layer><Vignette k={1.2} /></AbsoluteFill>;
};
/** 6B: jantan satu, betina dua */
const Belang: React.FC = () => <g fill={OREN.c} stroke="#b9682a" strokeWidth={6}><path d="M-140 -150C-100 -190 -40 -176 -30 -130C-50 -104 -110 -100 -140 -150Z" /><path d="M128 60C160 40 190 60 180 100C160 130 120 120 128 60Z" /></g>;
export const S6B: React.FC<P> = ({ len = 120, k }) => {
  const f = useCurrentFrame(), a = k?.['1'] ?? 24, b = k?.betina ?? 48, c = k?.['2'] ?? 70, cam = kam(f, len, [-16, 0, 1.0], [16, 0, 1.05]), j = f >= a, d1 = f >= b + 8, d2 = f >= c, lp = (t: number) => 1 + iv(f, [t, t + 4, t + 12], [0, 0.12, 0]), r = iv(f, [b - 8, b + 6], [0, 1], io);
  const Sisi: React.FC<{ x: number; t: string; betina?: boolean }> = ({ x, t, betina }) => (
    <g><G x={x} y={250} s={1}><Teks x={0} y={0} s={86} garis={18}>{t}</Teks></G>
      <G x={x} y={590} s={0.8 * lp(betina ? c : a)} r={Math.sin(f * 0.08 + x) * 3}><KepalaKucing f={f} w={(betina ? d2 : j) ? OREN : ABU} pupil={0.6} py={0.4} lid={Math.max(0.12, blink(f, [30, 84]))} />{betina && d1 && !d2 && <Belang />}</G>
      <G x={x - 112} y={1010} s={0.94 * lp(betina ? b + 8 : a)} r={-4}><Kromosom nyala={(betina ? d1 : j) ? 1 : 0} /></G><G x={x + 112} y={betina ? 1010 : 1034} s={0.94 * (betina ? lp(c) : 1)} r={4}>{betina ? <Kromosom nyala={d2 ? 1 : 0} /> : <Kromosom y c="#a9b4c4" d="#74839a" />}</G>
      <G x={x} y={1224} s={pop(f, betina ? c + 4 : a + 4)}><path d="M-34 0L-8 28L44 -34" fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" /><path d="M-34 0L-8 28L44 -34" fill="none" stroke="#7bd05a" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></G></g>
  );
  return <AbsoluteFill><Biru f={f} cam={cam} /><Layer cam={cam} depth={1}><path d="M560 -300H1600V2400H520Z" fill="#a23a72" opacity={0.62} /><path d="M560 -300L520 2400" stroke="#fff" strokeWidth={14} /><Sisi x={272} t="JANTAN" /><g opacity={0.35 + 0.65 * r}><Sisi x={808} t="BETINA" betina /></g></Layer><Vignette /></AbsoluteFill>;
};
/** 7A: keluyuran di genteng, lalu ketemu lawan */
export const S7A: React.FC<P> = ({ len = 130, k }) => {
  const f = useCurrentFrame(), b = (k?.berantem ?? 112) - 13, m = iv(f, [b - 5, b], [0, 1]), cam = kam(f, len, [-60, 20, 1.0], [30, 30, 1.13]), x = iv(f, [0, b - 6], [40, 275], lurus), ax = iv(f, [b - 34, b - 6], [1440, 833], Easing.out(Easing.quad)), g = m * Math.sin(f * 2.2) * 5, jln = f < b - 6, br = f >= b + 9, bs = iv(f, [b + 9, b + 13], [0.6, 1], back);
  return (
    <Bahaya f={f} o={m * 0.96}><Genteng f={f} cam={cam} /><Layer cam={cam} depth={1}>
      {!br && <><G x={x + g + m * 6} y={1262} s={0.68} r={-m * 4}><KucingJalan f={jln ? f : b} diam={!jln} ekorNaik={1 + m * 0.4} px={0.7} py={0.05} pupil={0.6 - m * 0.45} lid={m ? 0.1 : 0.42} ngeong={m} telinga={m} miring={m * 5} /></G>
      <G x={ax - g - m * 6} y={1262} s={0.68} r={m * 4} fx><KucingJalan w={ABU} f={jln ? f + 9 : b} diam={!jln} ekorNaik={1 + m * 0.4} px={0.7} py={0.05} pupil={0.6 - m * 0.45} lid={m ? 0.1 : 0.34} ngeong={m} telinga={m} miring={m * 5} /></G>
      <Bintang x={554} y={940} k={m * (0.62 + Math.sin(f * 0.9) * 0.06)} s={0.8} /></>}
      {br && <G x={550 + Math.sin(f * 1.9) * 14} y={1064 + Math.cos(f * 2.3) * 8} s={1.02 * bs}><Berantem f={f} /></G>}</Layer>{!m && <Warnai c="linear-gradient(#b7a4ee,#e3a8b8)" o={0.3} />}<Vignette /></Bahaya>
  );
};
/** 7B: pipis sembarangan, disensor */
const Sepatu: React.FC = () => <g {...S}><path d="M-120 0V-96Q-70 -120 -30 -92Q10 -50 90 -44Q136 -36 130 0Z" fill="#3f6f9a" /><path d="M-128 0H138V24H-128Z" fill="#f4f1e6" /><path d="M-36 -86l26 -22M-6 -66l24 -24" stroke="#f4f1e6" strokeWidth={8} /></g>;
export const S7B: React.FC<P> = ({ len = 60, k }) => {
  const f = useCurrentFrame(), a = 5, cam = kam(f, len, [10, 20, 1.02], [60, 30, 1.1]), n = iv(f, [a, a + 40], [0.15, 1], lurus);
  return (
    <AbsoluteFill><Nyerong d={-15}><Teras f={f} cam={cam} blur={2} /><Layer cam={cam} depth={1}>
      <path d={`M${230 - 200 * n} 1262C${230 - 190 * n} 1232 ${230 + 180 * n} 1230 ${230 + 210 * n} 1262C${230 + 170 * n} 1300 ${230 - 160 * n} 1298 ${230 - 200 * n} 1262Z`} fill="#f2d24a" {...S} strokeWidth={8} /><G x={210} y={1240} s={0.9}><Sepatu /></G><G x={280} y={1274} s={0.9}><Sepatu /></G>
      <Shadow x={575} y={1256} rx={215} ry={20} /><G x={556} y={1252} s={0.8}><KucingJalan diam f={f} ekorNaik={1.1} px={-0.7} py={0.1} pupil={0.8} lid={Math.max(0.5 + Math.sin(f * 0.1) * 0.08, blink(f, [34]))} miring={-8 + Math.sin(f * 0.12) * 3} /></G>
      <g stroke="#24160f" strokeWidth={3}>{range(5).map((r) => range(6).map((i) => <rect key={`${r}${i}`} x={226 + i * 46} y={966 + r * 46} width={46} height={46} fill={['#f2d24a', '#e2913f', '#f7e7a6', '#c98f52', '#fbeccd'][(i * 3 + r * 7 + Math.floor(f / 5) * 2) % 5]} strokeOpacity={0.15} />))}</g><rect x={226} y={966} width={276} height={230} fill="none" {...S} /></Layer></Nyerong><Vignette /></AbsoluteFill>
  );
};
/** 8: dicat abu tetap nakal */
export const S8: React.FC<P> = ({ len = 75, k }) => {
  const f = useCurrentFrame(), a = k?.jadi ?? 4, e = a + 28, b = (k?.warnanya ?? 35) + 1, cam = kam(f, len, [30, 20, 1.02], [70, 20, 1.1]), x = iv(f, [a, e], [-160, 1260], io), j = Math.max(0, f - b);
  const K = (w: typeof OREN) => <G x={400} y={1180} s={1.16}><Dorong f={f} w={w} u={iv(f, [4, b], [0.1, 1], io)} j={j} muka={{ lid: Math.max(0.34, blink(f, [18])), pupil: 0.35, px: 0.1 }} miring={-3} /></G>;
  return (
    <AbsoluteFill><Layer cam={cam} depth={1}><defs><clipPath id="ct1"><rect x={x} y={-500} width={2600} height={3400} /></clipPath><clipPath id="ct2"><rect x={-1200} y={-500} width={1200 + x} height={3400} /></clipPath></defs>
      <rect x={-500} y={-500} width={2100} height={3000} fill="#f0a850" /><rect x={-500} y={-500} width={500 + x} height={3000} fill="#7f8c9c" />{range(9).map((i) => <circle key={i} cx={(i * 263) % 1200 - 40} cy={(i * 331) % 960 + 60} r={56 + (i % 3) * 26} fill="#fff" opacity={0.13} />)}
      <MejaUjung c="#d9b27a" d="#8f6536" /><Shadow x={420} y={1188} rx={250} ry={24} /><g clipPath="url(#ct1)">{K(OREN)}</g><g clipPath="url(#ct2)">{K(ABU)}</g>
      {x > -150 && x < 1250 && <G x={x} y={540}><g {...S}><path d="M0 -330V-420H190V-60H110V150" fill="none" strokeWidth={34} /><path d="M0 -330V-420H190V-60H110V150" fill="none" stroke="#d5dde0" strokeWidth={15} /><rect x={80} y={130} width={60} height={230} rx={24} fill="#c62f22" /><rect x={-56} y={-330} width={112} height={620} rx={40} fill="#97a3b2" /><path d="M-20 -290V250" stroke="#c2cbd6" strokeWidth={14} /></g></G>}
      <Pecah t={j - 18} x={990} y={1560} /></Layer><Vignette /></AbsoluteFill>
  );
};
/** 9A: dibawa ke klinik, dokternya nyatat */
export const S9A: React.FC<P> = ({ len = 60 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-10, 30, 0.97], [10, 30, 1.03]), t = iv(f, [0, 12], [-60, 0], Easing.out(Easing.quad)), h = Math.sin(f * 0.12) * 2;
  return (
    <AbsoluteFill><Nyerong d={10} z={1.06}><Klinik f={f} cam={cam} blur={2} /><Layer cam={cam} depth={0.6}><G x={540} y={250} s={0.86}><g {...S}><rect x={-200} y={-125} width={400} height={250} rx={16} fill="#fffdf4" /><rect x={-200} y={-125} width={400} height={78} rx={16} fill="#3f8f7a" /></g><Teks x={0} y={-66} s={56}>STERIL</Teks><G x={0} y={44} s={0.34}><KepalaKucing /></G></G></Layer>
      <Layer cam={cam} depth={1}>
        <Setengah x={872} y={600 - h} s={0.62} tebal={38} w={JAS} r={-3} muka={<Kepala f={f} kacamata nengok={-0.45} lega={0.8} px={-0.5} py={0.45} lid={Math.max(0.25, blink(f, [36]))} />} kanan={{ siku: [1024, 1140], tuju: [962, 1040 - h], tgn: 'genggam', putar: -6 }} pegang={<G x={884} y={980 - h} r={-7}><g {...S}><rect x={-92} y={-120} width={184} height={240} rx={12} fill="#a8703c" /><rect x={-74} y={-94} width={148} height={198} fill="#fffdf4" strokeWidth={6} /><rect x={-34} y={-136} width={68} height={34} rx={8} fill="#97a3b2" strokeWidth={8} /><path d="M-50 -56H50M-50 -20H36M-50 16H50" stroke="#8fa0a6" strokeWidth={9} /></g><g {...S}><path d="M20 52L108 -34" strokeWidth={26} /><path d="M20 52L108 -34" stroke="#2f6fa8" strokeWidth={11} /></g></G>} />
        <Setengah utuh x={222} y={580 + h} s={0.64} tebal={40} r={3} muka={<Kepala f={f} nengok={0.5} lega={0.7} px={0.5} py={0.5} lid={Math.max(0.3, blink(f, [22]))} />} kiri={{ siku: [52, 1190], tuju: [160, 1244], tgn: 'tapak', cermin: true, putar: 8 }} kanan={{ siku: [388, 1070 + t * 0.6], tuju: [494, 902 + t], tgn: 'genggam', putar: 46 }} pegang={<G x={566} y={1264 + t} s={0.86}>
          <g {...S}><path d="M-110 -380V-420Q-110 -446 -80 -446H60Q90 -446 90 -420V-380" fill="none" strokeWidth={42} /><path d="M-110 -380V-420Q-110 -446 -80 -446H60Q90 -446 90 -420V-380" fill="none" stroke="#e8553a" strokeWidth={22} /><path d="M-270 -330Q-270 -380 -220 -380H200Q250 -380 250 -330V-10Q250 10 230 10H-250Q-270 10 -270 -10Z" fill="#4f86b8" /><path d="M-270 -190H250" strokeWidth={8} /><rect x={-215} y={-330} width={410} height={300} rx={34} fill="#1c2430" /></g>
          <clipPath id="krj"><rect x={-210} y={-325} width={400} height={290} rx={30} /></clipPath><g clipPath="url(#krj)"><G x={-10} y={-150} s={0.74}><KepalaKucing f={f} pupil={0.95} px={-0.3} py={-0.4} lid={blink(f, [34])} telinga={0.6} /></G></g>
          <g {...S}>{[-130, -50, 30, 110].map((q) => <path key={q} d={`M${q} -328V-32`} strokeWidth={15} />)}{[-130, -50, 30, 110].map((q) => <path key={q} d={`M${q} -328V-32`} stroke="#d5dde0" strokeWidth={6} />)}<rect x={-215} y={-330} width={410} height={300} rx={34} fill="none" /></g></G>}><Meja y={1190} c="#c3ced2" d="#8d9ba1" /></Setengah></Layer></Nyerong><Vignette /></AbsoluteFill>
  );
};
/** 9B: peta keluyuran mengecil, tampak atas */
const Rumah: React.FC<{ x: number; y: number; c: string; d: string; s?: number }> = ({ x, y, c, d, s = 1 }) => <G x={x} y={y} s={s}><g {...S}><path d="M-84 -66H84V66H-84Z" fill={c} /><path d="M-84 0H84V66H-84Z" fill={d} /><path d="M-84 -66L-50 0L-84 66M84 -66L50 0L84 66M-84 0H84" fill="none" strokeWidth={7} /></g></G>;
export const S9B: React.FC<P> = ({ len = 75, k }) => {
  const f = useCurrentFrame(), a = k?.jauh ?? 36, cam = kam(f, len, [0, -30, 1.12], [0, -20, 1.22]), R = iv(f, [a, a + 20], [430, 224], Easing.inOut(Easing.back(1.2))), n = Math.round(R / 13), q = f * 0.05, C: Pt = [540, 740];
  const jln = (u: number): Pt => { const r = R * (0.93 + 0.07 * Math.sin(u * 5)); return [C[0] + Math.cos(u) * r, C[1] + Math.sin(u) * r]; }, [hx, hy] = jln(q);
  return (
    <AbsoluteFill><Miring r={-7}><Layer cam={cam} depth={1}><rect x={-600} y={-600} width={2300} height={3200} fill="#8fb85e" />{[-60, 330, 720, 1110, 1500, 1890].map((y) => <path key={y} d={`M-600 ${y}H1700`} stroke="#e9dcb4" strokeWidth={76} />)}{[-60, 340, 740, 1140].map((x) => <path key={x} d={`M${x} -600V2600`} stroke="#e9dcb4" strokeWidth={76} />)}
      {range(6).map((r) => range(4).map((i) => { const x = 140 + (i - 1) * 400, y = 135 + (r - 1) * 390; return i === 2 && r === 2 ? null : <g key={`${r}${i}`}>{[[-80, -76], [84, 80]].map(([dx, dy], m) => <Rumah key={m} x={x + dx * 0.9} y={y + dy} c={['#c9705a', '#6f8fb0', '#b98a4a', '#8a7fae'][(r + i + m) % 4]} d={['#a4503c', '#537393', '#976c33', '#6a6092'][(r + i + m) % 4]} s={0.72} />)}{[[84, -80], [-84, 84]].map(([dx, dy], m) => <circle key={m} cx={x + dx} cy={y + dy} r={42} fill="#5c8a3b" {...S} strokeWidth={7} />)}</g>; }))}
      <circle cx={C[0]} cy={C[1]} r={R} fill="#ff9a2a" opacity={0.26} /><circle cx={C[0]} cy={C[1]} r={R} fill="none" stroke={INK} strokeWidth={22} /><circle cx={C[0]} cy={C[1]} r={R} fill="none" stroke="#ffb347" strokeWidth={11} />
      <Rumah x={C[0]} y={C[1]} c="#f0683c" d="#c94a26" s={1.05} /><G x={C[0]} y={C[1] - 104} s={1}><Hati /></G>
      {range(n).map((i) => { const u = q - 0.32 - i * (5.4 / n), [x, y] = jln(u); return <G key={i} x={x} y={y} r={(u * 180) / Math.PI + 180} s={0.9}><g fill={INK} opacity={1 - i / n}><ellipse cy={6} rx={13} ry={11} />{[-13, 0, 13].map((d) => <circle key={d} cx={d} cy={-12 - (d ? 0 : 5)} r={6} />)}</g></G>; })}
      <G x={hx} y={hy} s={0.4} r={Math.sin(f * 0.3) * 6}><circle r={270} fill="#fffdf4" {...S} strokeWidth={20} /><KepalaKucing f={f} lid={0.3} pupil={0.5} /></G></Layer></Miring><Vignette /></AbsoluteFill>
  );
};
/** 10: dari lantai, gelas jatuh ke kamera, kucingnya bosan */
export const S10: React.FC<P> = ({ len = 110, k }) => {
  const f = useCurrentFrame(), a = (k?.jatuh ?? 44) - 6, b = k?.bosan ?? 84, cam = kam(f, len, [0, 40, 1.0], [-70, -60, 1.16]), u = iv(f, [a, a + 24], [0, 1], Easing.in(Easing.quad)), h = iv(f, [b - 2, b + 6, b + 24, b + 30], [0, 1, 1, 0]);
  const c = iv(f, [0, a], [0, 1], io);
  return (
    <AbsoluteFill><Layer cam={cam} depth={0.5}><rect x={-500} y={-500} width={2100} height={3000} fill="#79a7a0" /><path d="M-500 -500H1600V160L-500 60Z" fill="#dfe7d6" {...S} /><g {...S}><path d="M800 -400V130" /><path d="M690 210L740 120H860L910 210Z" fill="#e8b53a" /><ellipse cx={800} cy={212} rx={110} ry={26} fill="#fff6c8" /></g><circle cx={800} cy={230} r={230} fill="#fff6c8" opacity={0.24} /></Layer>
      <Layer cam={cam} depth={1}>
        <clipPath id="blk"><rect x={-600} y={-800} width={2400} height={1780} /></clipPath><g clipPath="url(#blk)"><G x={420} y={1292} s={1.26}><g><KucingDuduk f={f} px={0.6 * c * (1 - h)} py={0.55 * (1 - h)} pupil={0.3} miring={-5 + h * 7} ekor={-70} ngeong={h * 0.95} telinga={h * 0.7} lid={Math.max(0.46 + h * 0.5, blink(f, [16]))} /></g></G></g>
        <g {...S}><path d="M-400 1010H1010L900 1230H-400Z" fill="#7a4a26" /><path d="M-400 950H1010V1010H-400Z" fill="#c98f52" /><path d="M700 1100L790 1100L860 2400H640Z" fill="#8a5a30" /><path d="M-60 1100L30 1100L-20 2400H-240Z" fill="#8a5a30" /></g>
        {[290, 470].map((x) => <g key={x} {...S}><path d={`M${x - 56} 940C${x - 70} 1010 ${x - 40} 1030 ${x} 1030S${x + 70} 1010 ${x + 56} 940C${x + 40} 905 ${x - 40} 905 ${x - 56} 940Z`} fill="#fbeccd" /><path d={`M${x - 18} 1026v-24M${x + 18} 1026v-24`} strokeWidth={6} /></g>)}
        {u < 1 && <G x={860 + c * 70 - u * 330} y={950 + u * 900 - Math.sin(u * 3) * 60} s={1.1 + u * 2} r={c * 12 + u * 250}><GelasKopi f={f} />{u > 0.1 && range(5).map((i) => <circle key={i} cx={-60 + i * 34} cy={-230 - ((i * 37) % 60) - u * 80} r={12 + (i % 3) * 6} fill="#4a2413" stroke={INK} strokeWidth={5} />)}</G>}</Layer><Vignette k={1.2} /></AbsoluteFill>
  );
};
/** 11: diajak main sampai baterainya habis */
const Baterai: React.FC<{ i: number }> = ({ i }) => <g {...S}><rect x={-120} y={-58} width={240} height={116} rx={20} fill="#fffdf4" strokeWidth={13} /><rect x={122} y={-24} width={22} height={48} rx={6} fill={INK} />{range(4).map((n) => n < i && <rect key={n} x={-100 + n * 51} y={-38} width={44} height={76} rx={8} fill={i > 2 ? '#7bd05a' : i > 1 ? '#f2b93b' : '#d8321f'} stroke="none" />)}</g>;
export const S11: React.FC<P> = ({ len = 115, k }) => {
  const f = useCurrentFrame(), c = k?.habis ?? 96, d = Math.max(c - 4, 60), cam = kam(f, len, [10, 10, 1.0], [40, 20, 1.08]), w = f * 0.24, n = f < d - 34 ? 4 : f < d - 20 ? 3 : f < d - 8 ? 2 : f < d ? 1 : 0, tidur = f >= d, l = tidur ? 0 : Math.abs(Math.sin(w)) * 120, sx = Math.sin(w) * 60;
  const tip: Pt = [670 + sx * 0.5, 330 + Math.cos(w) * 30], bulu: Pt = [815 + sx + (tidur ? 60 : 0), 560 - l * 0.35 + (tidur ? 120 : 0)], t2 = iv(f, [d, d + 5, d + 10], [0.8, 1.08, 1]);
  return (
    <AbsoluteFill><Nyerong d={-11} z={1.1}><Yard f={f} cam={cam} blur={4} /><Layer cam={cam} depth={1}>
      <Setengah x={290} y={556} s={0.72} r={-3 + Math.sin(w) * 3} muka={<Kepala f={f} nengok={0.55} lega={1} px={0.6} py={0.2} lid={Math.max(0.2, blink(f, [30, 80]))} />} kanan={{ siku: [560, 1020], tuju: [500 + sx * 0.2, 800 + Math.cos(w) * 12], tgn: 'genggam', putar: 22 }}
        pegang={<g {...S} fill="none"><path d={`M${476 + sx * 0.2} 880L${tip[0]} ${tip[1]}`} strokeWidth={26} /><path d={`M${476 + sx * 0.2} 880L${tip[0]} ${tip[1]}`} stroke="#d9a35a" strokeWidth={11} /><path d={`M${tip[0]} ${tip[1]}Q${bulu[0] + 40} ${tip[1] + 20} ${bulu[0]} ${bulu[1]}`} strokeWidth={6} /></g>} />
      <Pagar y={1200} c="#5c8a3b" l="#86b052" d={4} /><path d="M-400 1290Q540 1262 1500 1290V2500H-400Z" fill="#c9a35e" {...S} />
      <G x={bulu[0]} y={bulu[1]} r={Math.sin(w * 1.3) * 26}><g {...S} strokeWidth={8}>{[-26, 0, 26].map((r, i) => <path key={r} transform={`rotate(${r})`} d="M0 0C-34 40 -30 104 0 136C30 104 34 40 0 0Z" fill={['#e8476a', '#f2b93b', '#3f9fd0'][i]} />)}<circle r={15} fill="#c62f22" /></g></G>
      <Shadow x={tidur ? 655 : 775} y={1312} rx={tidur ? 270 : 200 - l * 0.5} ry={24} />
      {tidur ? <G x={655} y={1296} s={0.74}><g transform={`scale(${2 - t2} ${t2})`}><KucingTidur f={f} /></g></G>
        : <G x={768 + sx * 0.25} y={1308 - l} s={0.71} r={Math.sin(w) * 5}><KucingDuduk ekorKiri berdiri f={f} pupil={1} py={-0.8} px={Math.sin(w) * 0.5} ngeong={0.25} kiri={{ siku: [-190, -330], ke: [-196 + sx * 0.4, -560 - l * 0.3], r: -76 }} kanan={{ siku: [196, -320], ke: [204 + sx * 0.4, -520 - l * 0.3], r: -96 }} /></G>}
      {tidur && range(3).map((i) => { const q = ((f - d) * 0.022 + i / 3) % 1; return <Teks key={i} x={620 + q * 130 + i * 14} y={1010 - q * 220} s={60 + q * 50} garis={14}>z</Teks>; })}
      <G x={850} y={330} s={0.95 * pop(f, 6)} r={5 + (n < 2 ? Math.sin(f) * 3 : 0)}><Baterai i={n} /></G></Layer></Nyerong><Vignette /></AbsoluteFill>
  );
};
/** 12: gelas aman */
export const S12: React.FC<P> = ({ len = 65, k }) => {
  const f = useCurrentFrame(), a = k?.aman ?? 40, cam = kam(f, len, [40, 30, 1.0], [70, 20, 1.14]), n = pop(f, a);
  return (
    <AbsoluteFill><Bokeh f={f} cam={cam} a="#5f9f8f" b="#f4d79a" c="#fff3c8" /><Layer cam={cam} depth={1}><Meja y={1070} c="#c98f52" d="#8a5a30" /><Shadow x={370} y={1190} rx={320} ry={30} /><G x={850} y={1180}>{range(12).map((i) => <path key={i} transform={`translate(0 -150) rotate(${i * 30 + f * 0.6})`} d="M-15 -230L15 -230L46 -420L-46 -420Z" fill="#fff6c8" opacity={0.42} />)}<Shadow x={0} y={4} rx={120} ry={16} /></G><G x={424} y={1186} s={0.82}><KucingTidur f={f} intip={iv(f, [a - 16, a - 10], [0, 0.62])} px={iv(f, [a - 10, a - 6], [0, 1])} kibas={Math.max(0, Math.sin(f * 0.22)) * 26} /></G><G x={850} y={1180}><G x={0} y={0} s={1.5}><GelasKopi f={f + 60} uap /></G></G>
      {range(2).map((i) => { const q = (f * 0.02 + i / 2) % 1; return <Teks key={i} x={270 + q * 110} y={860 - q * 200} s={64 + q * 50} garis={14}>z</Teks>; })}
      <G x={850} y={660} s={n} r={-6}><circle r={88} fill="#4fae52" {...S} strokeWidth={13} /><path d="M-42 2L-10 34L46 -34" fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /></G></Layer><Vignette /></AbsoluteFill>
  );
};
/** 13A: asyik main HP */
export const S13A: React.FC<P> = ({ len = 75, k }) => {
  const f = useCurrentFrame(), a = k?.asyik ?? 26, cam = kam(f, len, [-30, 20, 1.03], [30, 20, 1.12]), u = iv(f, [a + 8, a + 26], [0, 1], back), h = Math.sin(f * 0.13) * 3, jp = Math.sin(f * 0.6) * 3;
  return (
    <AbsoluteFill><Nyerong d={13}><RuangTamu f={f} cam={cam} blur={4} /><Layer cam={cam} depth={0.6}><G x={-60} y={130} s={0.95}><Pigura /></G></Layer><Warnai c="#7a7fc0" o={0.5} /><Layer cam={cam} depth={1}>
      <Setengah utuh x={390} y={536 + h} s={0.78} r={3} muka={<Kepala f={f} nengok={-0.1} lega={1} px={0} py={0.85} lid={Math.max(0.42, blink(f, [8]))} />} kiri={{ siku: [120, 1200], tuju: [262, 1090 + h], tgn: 'genggam', cermin: false, putar: -28 }} kanan={{ siku: [660, 1200], tuju: [518, 1090 + h + jp], tgn: 'genggam', cermin: true, putar: 28 }}
        pegang={<G x={390} y={1030 + h}><rect x={-96} y={-160} width={192} height={300} rx={28} fill="#23262b" {...S} /><circle cx={-52} cy={-116} r={17} fill="#4a5560" stroke={INK} strokeWidth={5} /><circle cx={-52} cy={-72} r={17} fill="#4a5560" stroke={INK} strokeWidth={5} /></G>} />
      <defs><radialGradient id="hpg"><stop offset="0" stopColor="#cfeaff" stopOpacity={0.4} /><stop offset="1" stopColor="#cfeaff" stopOpacity={0} /></radialGradient></defs><ellipse cx={390} cy={800} rx={330} ry={380} fill="url(#hpg)" />
      <G x={850} y={1330 - u * 40 + (1 - u) * 520} s={0.72}><KucingDuduk f={f} px={-0.3 + iv(f, [a + 28, a + 34], [0, 0.6])} py={0.1} pupil={0.95} lid={Math.max(0.22, blink(f, [a + 36]))} miring={-5} /></G><Meja y={1230} c="#9a6a3a" d="#6f4522" /></Layer></Nyerong><Vignette k={1.1} /></AbsoluteFill>
  );
};
/** 13B: naik meja lagi, berakhir tepat di frame pertama 1A */
export const S13B: React.FC<P> = ({ len = 60, k }) => { const f = useCurrentFrame(), a = Math.max(2, (k?.naik ?? 8) - 6); return <MejaKopi t={f - len + 1} naik={iv(f, [a, a + 18], [0, 1], lurus)} raih={iv(f, [len - 22, len - 5], [0, 1], io)} />; };
