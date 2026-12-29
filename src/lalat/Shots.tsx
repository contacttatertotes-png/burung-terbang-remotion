import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame } from 'remotion';
import { blink, INK, iv, Pt } from '../ular/lib';
import { Kalender, Logo } from '../ular/Watermark';
import { Cam, Layer, Vignette, Yard } from '../ular/Yard';
import { KAOS, Kepala } from '../kucing/Orang';
import { Bahaya, G, P, pop, Warnai } from '../kucing/Shots';
import { Biru, Teks } from '../kucing/Tempat';
import { Dapur, RuangTamu } from '../ular/Loc';
import { Belakang, lengan, Lengan, range } from '../kucing/tubuh';
import { kam, Nyerong } from '../kakiseribu/Shots';
import { Uap } from '../tongseng/Tokoh';
import { Setengah } from '../tongseng/Orang';
import { Keringat, KepalaLalat, Kipas, Kuman, Lalat, LalatDepan, MataLalat, NasiPadang, Tetes } from './Tokoh';

const S = { stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const KULIT = '#c98d5a', back = Easing.out(Easing.back(1.5)), io = Easing.inOut(Easing.quad), masuk = Easing.in(Easing.quad), lurus = Easing.linear;
const Tangan: React.FC<{ bahu: Pt; g: Lengan; r?: number; panjang?: number; s?: number }> = ({ bahu, g, r = 60, panjang = 0.3, s }) => <g strokeLinejoin="round" strokeLinecap="round"><Belakang tb={12} a={lengan(bahu, g, KAOS, 1, { r, panjang, s, R: 160 })} /></g>;

/* ---------- warung nasi padang ---------- */
const Lauk: React.FC<{ x: number; y: number; c: string; d: string }> = ({ x, y, c, d }) => <g transform={`translate(${x} ${y})`} {...S} strokeWidth={7}><path d="M-64 0H64Q54 30 0 30T-64 0Z" fill="#f4f1e6" /><path d="M-52 0Q-40 -30 -8 -28Q30 -36 52 0Z" fill={c} /><path d="M-26 -10q12 -8 24 -2M8 -14q12 -4 22 6" stroke={d} fill="none" /></g>;
const LAUK: [string, string][] = [['#7a3a1f', '#a65a34'], ['#c9702a', '#e8a050'], ['#3f7d36', '#6fae58'], ['#c62f22', '#e8644a'], ['#e0a83a', '#f3cf74'], ['#8c4a2a', '#b87a4a']];
export const Padang: React.FC<{ cam: Cam; blur?: number; papan?: boolean }> = ({ cam, blur = 5, papan }) => (
  <Layer cam={cam} depth={0.55} blur={blur}>
    <rect x={-500} y={-400} width={2100} height={2800} fill="#f0d59a" /><path d="M-500 1010H1600V2400H-500Z" fill="#a8342a" /><path d="M-500 1010H1600" {...S} /><path d="M-500 1040H1600" stroke="#f2b93b" strokeWidth={18} />
    <path d="M-500 130C-240 170 -120 40 -60 -110C0 60 160 120 270 118C400 116 500 40 540 -130C590 40 690 116 810 118C930 120 1080 60 1140 -110C1200 40 1320 170 1600 130V-500H-500Z" fill="#8f2a22" {...S} /><path d="M-500 160C-240 200 -120 70 -60 -60C0 90 160 150 270 148C400 146 500 70 540 -80C590 70 690 146 810 148C930 150 1080 90 1140 -60C1200 70 1320 200 1600 160" stroke="#f2b93b" strokeWidth={16} fill="none" />
    {range(13).map((i) => <path key={i} d={`M${-300 + i * 140} 190l34 40l-34 40l-34 -40Z`} fill={i % 2 ? '#c62f22' : '#f2b93b'} {...S} strokeWidth={6} />)}
    <g {...S}><rect x={-160} y={330} width={1400} height={680} fill="#d5e9e6" /><path d="M-160 330H1240" stroke="#7a4a28" strokeWidth={34} />{[540, 775, 1010].map((y, r) => <g key={y}>{range(8).map((i) => { const [c, d] = LAUK[(i * 2 + r) % 6]; return <g key={i}>{(i + r) % 3 === 0 && <Lauk x={-60 + i * 172} y={y - 96} c={LAUK[(i + 3) % 6][0]} d={LAUK[(i + 3) % 6][1]} />}<Lauk x={-60 + i * 172} y={y - 38} c={c} d={d} /></g>; })}<path d={`M-160 ${y}H1240`} strokeWidth={26} /><path d={`M-160 ${y}H1240`} stroke="#c08a55" strokeWidth={10} /></g>)}<path d="M-60 360L-140 640M300 360L200 700M1040 360L930 720" stroke="#fff" strokeWidth={22} opacity={0.5} /></g>
    {papan && <g transform="translate(915 420) scale(.84)" {...S}><path d="M-110 -200V-120M110 -200V-120" /><rect x={-165} y={-120} width={330} height={250} rx={20} fill="#6b2a1c" strokeWidth={12} /><rect x={-146} y={-101} width={292} height={212} rx={12} fill="none" stroke="#f2b93b" strokeWidth={6} /><Logo x={0} y={5} w={190} color="#fff3d6" /></g>}
  </Layer>
);
/** latar super close-up: warna lembut dengan bulatan cahaya */
const Bokeh: React.FC<{ f: number; cam: Cam; a: string; b: string; c: string }> = ({ f, cam, a, b, c }) => <Layer cam={cam} depth={0.4}><defs><linearGradient id="bkh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.7" stopColor={b} /></linearGradient><radialGradient id="bkb"><stop offset="0.75" stopColor={c} stopOpacity={0.75} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><rect x={-500} y={-400} width={2100} height={2900} fill="url(#bkh)" />{range(16).map((i) => <circle key={i} cx={((i * 283) % 1300) - 100 + Math.sin(f * 0.02 + i) * 20} cy={((i * 197) % 1150) + 20} r={60 + ((i * 41) % 90)} fill="url(#bkb)" opacity={0.25 + (i % 3) * 0.14} />)}</Layer>;
const Meja: React.FC<{ y?: number }> = ({ y = 1200 }) => <g {...S}><path d={`M-400 ${y}H1500V2600H-400Z`} fill="#b9803f" /><path d={`M-400 ${y + 250}H1500V2600H-400Z`} fill="#8a5628" /><path d={`M-400 ${y + 250}H1500`} /><path d={`M-300 ${y + 60}H200M420 ${y + 100}H1300M-300 ${y + 170}H700`} stroke="#96642c" strokeWidth={7} fill="none" /></g>;
const Gelas: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} {...S}><path d="M-52 -150H52L42 0Q0 14 -42 0Z" fill="#e8f3f3" /><path d="M-47 -96H47L41 -6Q0 8 -41 -6Z" fill="#c9702a" stroke="none" /><path d="M-52 -150H52L42 0Q0 14 -42 0Z" fill="none" /><path d="M-30 -120L-24 -30" stroke="#fff" strokeWidth={8} /></g>;

/** Makan nasi padang, lalat nempel di tangan kiri. t=0 = frame pertama film sekaligus frame setelah film habis; semua gerak lewat t.
 *  gelap 1 = lampu mati: lalatnya baru datang, cuma matanya yang nyala */
const Makan: React.FC<{ t: number; gelap?: number; datang?: number; intip?: number; lirik?: number }> = ({ t, gelap = 0, datang = 1, intip = 0, lirik = 0 }) => {
  const cam: Cam = { x: t * 0.25, y: 30 - t * 0.15, z: 1.05 + t * 0.001 }, h = Math.sin(t * 0.13), lihat = iv(t, [24, 34], [0, 1]);
  const pos: Pt = [890 + (262 + 40 - 890) * datang + Math.sin(datang * 3.14) * 60, 640 + (1120 - 640) * datang + Math.sin(datang * 6.28) * 90];
  return (
    <AbsoluteFill><Padang cam={cam} papan />
      <Layer cam={cam} depth={1}><Setengah utuh x={570} y={540 + h * 2} s={0.86} r={Math.sin(t * 0.09) * 1.5} muka={<><Kepala f={t} nengok={-0.15 * lihat + 0.35 * lirik} lid={lirik > 0.3 ? 0.05 : Math.max(0.3, blink(t, [14, 64]))} px={-0.05 - lihat * 0.6 + lirik * 0.95} py={0.5 + lihat * 0.3 - lirik * 0.5} panic={lirik * 0.2} /><Keringat f={t} o={0.95} /></>}
        kiri={{ siku: [80, 1290], tuju: [330, 1250], tgn: 'tapak', cermin: true, putar: 6 }} kanan={{ siku: [1000, 1270], tuju: [872, 1130 - Math.abs(Math.sin(t * 0.07)) * 26], tgn: 'genggam', putar: -26 }}>
        <Meja /><Gelas x={985} y={1215} /><g transform="translate(700 1200)"><NasiPadang /><g transform="translate(-20 -120)"><Uap f={t} n={2} lebar={90} o={0.6} /></g></g></Setengah>
        {gelap < 0.5 && <G x={262} y={1206} s={0.52}><Lalat f={t} gosok={iv(t, [30, 38], [0, 1])} lid={0.34} px={0.5} py={0.2} /></G>}</Layer>
      {gelap > 0 && <AbsoluteFill style={{ background: '#080b1c', opacity: gelap * 0.8 }} />}
      {gelap > 0.5 && intip > 0 && <Layer cam={cam} depth={1}><G x={pos[0]} y={pos[1]} s={(0.54 - datang * 0.28) * intip} r={Math.sin(t * 0.3) * 6}><ellipse rx={400} ry={260} fill="#ff3a1e" opacity={0.2} /><ellipse rx={310} ry={190} fill="#ff3a1e" opacity={0.22} /><path d="M-60 -110C-140 -60 -150 80 -70 150Q0 200 70 150C150 80 140 -60 60 -110Q0 -140 -60 -110Z" fill="#2b2f3d" {...S} />{[-1, 1].map((q) => <g key={q} transform={`translate(${q * 150} -30) rotate(${q * 8})`}><MataLalat rx={112} ry={136} lid={0.2} px={datang > 0.05 ? -0.5 : -0.6} py={datang > 0.05 ? 0.6 : 0} marah={0.5} sisi={q < 0 ? -1 : 1} besar={1.2} /></g>)}<path d="M-50 120Q0 160 50 120" {...S} fill="none" /></G></Layer>}
      <Vignette /></AbsoluteFill>
  );
};
export const S1: React.FC<P> = () => <Makan t={useCurrentFrame()} />;

const Bintang: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k > 0 ? <G x={x} y={y} s={s * k}>{range(9).map((i) => <path key={i} transform={`rotate(${i * 40 + 10})`} d="M0 -190L20 -290L-20 -290Z" fill="#ffd24a" {...S} strokeWidth={8} />)}</G> : null;
/** lengan yang ditepok, dekat banget */
const LenganBesar: React.FC<{ merah?: number }> = ({ merah = 0 }) => <><Tangan bahu={[-640, 1560]} r={104} panjang={0.42} g={{ siku: [-180, 1390], tuju: [610, 1220], tgn: 'tapak', cermin: true, putar: 6 }} />{merah > 0 && <ellipse cx={330} cy={1215} rx={150} ry={46} fill="#d8321f" opacity={merah * 0.5} transform="rotate(-12 330 1215)" />}</>;
/** 2: ditepok, lalatnya udah kabur duluan */
export const S2: React.FC<P> = ({ len = 85, k }) => {
  const f = useCurrentFrame(), a = (k?.tepok ?? 12) + 4, b = k?.eh ?? 24, cam = kam(f, len, [-20, 20, 1.02], [20, 0, 1.12]), u = iv(f, [a - 11, a - 6, a], [0, -0.12, 1], masuk), balik = iv(f, [b + 14, b + 30], [0, 1], io), v = iv(f, [a - 4, a + 12], [0, 1], Easing.out(Easing.cubic)), g = f >= a && f < a + 10 ? Math.sin(f * 2.4) * (a + 10 - f) * 1.6 : 0;
  const hx = 860 - u * 380 + balik * 330, hy = 420 + u * 690 - balik * 420, terbang = v > 0.02;
  return (
    <AbsoluteFill><Padang cam={cam} blur={12} /><Layer cam={cam} depth={1}><g transform={`translate(0 ${g})`}><LenganBesar merah={iv(f, [a + 2, a + 10], [0, 1])} />
      {!terbang && <G x={330} y={1236} s={1.05} r={-10}><Lalat f={f} lid={0.4} jongkok={iv(f, [a - 9, a - 5], [0, 1])} py={-0.5} /></G>}
      <Bintang x={hx - 90} y={hy + 40} k={iv(f, [a, a + 3, a + 9, a + 12], [0, 1.15, 1, 0])} s={1.15} />
      <Tangan bahu={[1700, -260]} r={92} panjang={0.3} g={{ siku: [1330, 60], tuju: [hx, hy], tgn: 'tapak', putar: -8 }} />
      {terbang && <G x={400 - v * 40 + Math.sin(f * 0.13) * 26} y={1130 - v * 440 + Math.cos(f * 0.17) * 18} s={0.98} r={-8 + (1 - v) * -26}><Lalat f={f} terbang={1} lid={iv(f, [b + 4, b + 12], [0.1, 0.46])} px={0.6} py={0.4} /></G>}
      {terbang && v < 1 && range(3).map((i) => <path key={i} d={`M${240 + i * 80} ${1080 - v * 380}V${1080 - v * 380 + 170 * (1 - v)}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />)}
    </g></Layer><Vignette /></AbsoluteFill>
  );
};
/** 3A: mata lalat dekat banget, yang kepantul di matanya tangan kamu */
export const S3A: React.FC<P> = ({ len = 45 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [0, 30, 1.0], [0, -10, 1.16]), l = iv(f, [8, 20], [0.62, 0.02]);
  return <AbsoluteFill><Bokeh f={f} cam={cam} a="#4f7f52" b="#cfd98a" c="#f4f3b0" /><Layer cam={cam} depth={1}><G x={-10} y={1330} s={1.8} r={40}><path d="M0 0C-120 -300 -420 -520 -640 -420C-700 -260 -300 -20 0 0Z" fill="#dcebf2" fillOpacity={0.55} {...S} /></G><G x={1090} y={1330} s={1.8} r={-40} fx><path d="M0 0C-120 -300 -420 -520 -640 -420C-700 -260 -300 -20 0 0Z" fill="#dcebf2" fillOpacity={0.55} {...S} /></G><path d="M60 2200C60 1300 300 1120 540 1120S1020 1300 1020 2200Z" fill="#66707e" {...S} strokeWidth={15} /><path d="M820 2200C860 1500 800 1240 700 1160C900 1220 1020 1400 1020 2200Z" fill="#474f5c" /><G x={540} y={830} s={1.72} r={Math.sin(f * 0.12) * 2}><KepalaLalat f={f} lid={Math.max(l, blink(f, [44]))} px={Math.sin(f * 0.16) * 0.5} py={-0.1} besar={1.05} /></G></Layer><Vignette k={1.2} /></AbsoluteFill>;
};
/** 3B: perbandingan: mata orang dapat 1 gambar, mata lalat 4 */
const Gbr: React.FC<{ x: number; y: number; u: number; k: number }> = ({ x, y, u, k }) => <G x={x} y={y} s={k}><rect x={-88} y={-112} width={176} height={224} rx={16} fill="#fffaf0" {...S} /><clipPath id={`gb${Math.round(x)}${Math.round(y)}`}><rect x={-82} y={-106} width={164} height={212} rx={12} /></clipPath><g clipPath={`url(#gb${Math.round(x)}${Math.round(y)})`}><rect x={-90} y={66} width={180} height={60} fill="#d8b070" /><path d="M-90 66H90" {...S} strokeWidth={6} /><g transform={`translate(26 ${-100 + u * 96}) rotate(200) scale(1.15)`}><path d="M-13 90V14C-13 2 -20 -8 -21 -22L-24 -46C-25 -57 -14 -59 -11 -51C-12 -68 1 -71 2 -59C2 -74 15 -74 15 -60C17 -68 27 -65 26 -54L23 -28C28 -34 33 -42 39 -39C46 -35 40 -25 34 -17C27 -8 15 -2 13 14V90Z" fill={KULIT} {...S} strokeWidth={7} /></g></g></G>;
export const S3B: React.FC<P> = ({ len = 95, k }) => {
  const f = useCurrentFrame(), a = 5, b = k?.kali ?? 20, c = k?.mata ?? 44, cam = kam(f, len, [0, 20, 1.0], [0, 0, 1.06]), z = pop(f, c - 2);
  return (
    <AbsoluteFill><Biru f={f} cam={cam} /><Layer cam={cam} depth={1}>
      <G x={540} y={470} s={1}><rect x={-480} y={-240} width={960} height={440} rx={40} fill="#0e2f5c" fillOpacity={0.55} stroke="#8fd8f5" strokeWidth={6} /><G x={-350} y={-66} s={0.44}><KepalaLalat f={f} lid={0.05} px={0.4} /></G><Teks x={-350} y={150} s={62} c="#ffd24a" garis={14}>LALAT</Teks>{range(4).map((i) => <Gbr key={i} x={-140 + i * 172} y={-20} u={i / 3} k={0.92 * pop(f, i === 0 ? a - 4 : a + (b - a) * (i / 3))} />)}</G>
      <G x={540} y={1000} s={1}><rect x={-480} y={-240} width={960} height={440} rx={40} fill="#0e2f5c" fillOpacity={0.55} stroke="#8fd8f5" strokeWidth={6} /><G x={-350} y={-50} s={0.4}><Kepala f={f} lid={0.45} px={0.5} /></G><Teks x={-350} y={180} s={62} c="#fffaf0" garis={14}>KAMU</Teks><Gbr x={-140} y={-20} u={0} k={0.92 * pop(f, a - 4)} />{range(3).map((i) => <rect key={i} x={-140 + (i + 1) * 172 - 76} y={-120} width={152} height={200} rx={16} fill="none" stroke="#8fd8f5" strokeWidth={6} strokeDasharray="18 16" opacity={0.55} />)}{z > 0 && <G x={204} y={-14} s={z}><Teks x={0} y={40} s={110} c="#8fd8f5" garis={14}>zzz</Teks></G>}</G>
      <G x={900} y={742} s={pop(f, b)} r={-8 + Math.sin(f * 0.2) * 3}><circle r={118} fill="#d8321f" {...S} strokeWidth={13} /><Teks x={0} y={50} s={140} c="#fff" garis={18}>4x</Teks></G></Layer><Vignette k={0.8} /></AbsoluteFill>
  );
};
/** 4: versi lalat, tangannya turun pelan banget */
export const S4: React.FC<P> = ({ len = 95, k }) => {
  const f = useCurrentFrame(), b = k?.slow ?? 60, cam = kam(f, len, [0, 10, 1.0], [0, 20, 1.09]), u = iv(f, [0, len], [0, 1], lurus), y = (q: number) => 30 + q * 300, e = iv(f, [b - 20, b - 6], [0, 1]);
  return (
    <AbsoluteFill><Padang cam={cam} blur={14} /><Warnai c="#7fa6d8" o={0.72} /><Layer cam={cam} depth={1}>
      {[0.3, 0.2, 0.1].map((d, i) => <g key={d} opacity={0.14 + i * 0.09}><Tangan bahu={[1080, -1100]} r={120} panjang={0.1} g={{ siku: [860, -560], tuju: [610, y(u - d) - 60], tgn: 'tapak', putar: -4 }} /></g>)}
      <Tangan bahu={[1080, -1100]} r={120} panjang={0.1} g={{ siku: [860, -560], tuju: [610, y(u) - 60], tgn: 'tapak', putar: -4 }} />
      <path d="M-300 1290Q540 1190 1400 1290V2500H-300Z" fill={KULIT} {...S} strokeWidth={13} /><path d="M-200 1400Q540 1310 1300 1400" stroke="#a96d3f" strokeWidth={10} fill="none" opacity={0.6} />{range(9).map((i) => <path key={i} d={`M${40 + i * 128} ${1330 + ((i * 67) % 90)}q10 -40 34 -56`} {...S} strokeWidth={6} fill="none" opacity={0.55} />)}
      <G x={500} y={1262} s={0.86}><LalatDepan f={f} lid={0.2 + e * 0.3} px={0.1 - e * 0.1} py={-0.9 + e * 1.0} miring={Math.sin(f * 0.07) * 3} lengan={[[-190, -210], [196, -300 + Math.sin(f * 0.12) * 14]]} alat={[null, <g key="g" transform="translate(6 -8)" {...S} strokeWidth={8}><path d="M-34 -96H34L26 0Q0 8 -26 0Z" fill="#e8f3f3" /><path d="M-31 -60H31L26 -4Q0 4 -26 -4Z" fill="#f29a2e" stroke="none" /><path d="M-34 -96H34L26 0Q0 8 -26 0ZM6 -60L30 -140L54 -150" fill="none" /></g>]} /></G></Layer>
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}><defs><pattern id="sr" width={104} height={180} patternUnits="userSpaceOnUse"><path d="M0 30L52 0L104 30V90L52 120L0 90ZM52 120V180" fill="none" stroke="#7a1c18" strokeWidth={9} /></pattern><radialGradient id="srm"><stop offset="0.62" stopColor="#000" /><stop offset="1" stopColor="#fff" /></radialGradient><mask id="srk"><rect width={1080} height={1920} fill="url(#srm)" /></mask></defs><rect width={1080} height={1920} fill="url(#sr)" opacity={0.6} mask="url(#srk)" /></svg><Vignette k={1.1} /></AbsoluteFill>
  );
};
/** 5: tangan makin dekat, kakinya ancang-ancang (layar merah), lalu loncat ke arah sebaliknya. Satu adegan nyambung */
export const S5: React.FC<P> = ({ len = 135, k }) => {
  const f = useCurrentFrame(), a = k?.['ancang-ancang'] ?? 57, L = k?.lompat ?? 86, h = L + 9, cam = kam(f, len, [40, 20, 1.0], [-20, 0, 1.08]);
  const j = iv(f, [a - 10, a + 2], [0, 1], back), u = iv(f, [0, L], [0, 1], masuk), t = iv(f, [L, h], [0, 1], masuk), o = iv(f, [a - 10, a - 6, L - 2, L + 5], [0, 1, 0.92, 0]), v = iv(f, [L, L + 16], [0, 1], Easing.out(Easing.cubic)), q = iv(f, [L, L + 20], [0, 1], lurus);
  const g = f >= h && f < h + 9 ? Math.sin(f * 2.4) * (h + 9 - f) * 1.8 : 0, d = iv(f, [L + 14, L + 24], [0, 1]), x = 530 - v * 150 + Math.sin(f * 0.15) * 14 * d, y = 1220 - v * 470 + Math.cos(f * 0.2) * 14 * d;
  return (
    <Bahaya f={f} o={o}><Bokeh f={f} cam={cam} a="#5f8f86" b="#d9b98a" c="#f7e6b8" /><Layer cam={cam} depth={1}><g transform={`translate(0 ${g})`}>
      <path d="M-300 1240Q540 1180 1400 1240V2500H-300Z" fill={KULIT} {...S} strokeWidth={13} /><ellipse cx={600 + t * 180} cy={1236} rx={300 + u * 160 - t * 200} ry={34} fill="#5a2a12" opacity={0.25 + u * 0.3} />
      {f >= L && range(8).map((i) => { const w = i / 7.5; return w < q && <circle key={i} cx={560 - w * 150} cy={1130 - Math.sin(w * 1.5) * 330} r={13} fill="#ffd24a" {...S} strokeWidth={6} />; })}
      <Bintang x={760} y={1130} k={iv(f, [h, h + 3, h + 9, h + 12], [0, 1.1, 1, 0])} s={1.2} />
      <Tangan bahu={[1800, -420 + t * 320]} r={116} panjang={0.1} g={{ siku: [1420, -60 + t * 480], tuju: [1050 - u * 100 - t * 70, 230 + u * 290 + t * 540], tgn: 'tapak', putar: -14 + t * 4 }} />
      <G x={x} y={y + (j > 0.5 && f < L ? Math.sin(f * 2.3) * 3 : 0)} s={1.4 - v * 0.42} r={-Math.sin(v * 3.14) * 22 - v * 8}><Lalat f={f} jongkok={f < L ? j : 0} terbang={f < L ? 0 : 1} lid={iv(f, [L + 16, L + 24], [0.05, 0.45])} marah={j * 0.7 * (1 - v)} px={0.5} py={-0.7 + d * 1.2} belalai={0.2} /></G>
      {j > 0.4 && f < L && [[210, 1180, -30], [790, 1190, 24]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`} opacity={0.6 + Math.sin(f * 0.9) * 0.4}><path d="M0 0V-64M-34 6L-56 -44M34 6L56 -44" {...S} strokeWidth={22} /><path d="M0 0V-64M-34 6L-56 -44M34 6L56 -44" stroke="#ffd24a" strokeWidth={11} strokeLinecap="round" /></g>)}</g></Layer><Vignette k={1.1} /></Bahaya>
  );
};
/** 6A: diusir */
export const S6A: React.FC<P> = ({ len = 60, k }) => {
  const f = useCurrentFrame(), a = k?.usir ?? 34, cam = kam(f, len, [30, 20, 1.0], [-20, 10, 1.09]), o = iv(f, [a - 10, a - 2], [0, 1]), w = Math.sin((f - a) * 0.55) * 16 * o, v = iv(f, [a + 2, a + 18], [0, 1], masuk);
  return (
    <AbsoluteFill><Nyerong d={12} z={1.1}><Yard f={f} cam={cam} blur={6} /></Nyerong><Layer cam={cam} depth={1}>
      <Setengah utuh x={400} y={560} s={0.86} r={2} muka={<><Kepala f={f} nengok={0.5} lid={Math.max(0.36, blink(f, [16]))} px={0.7} py={0.3 - v * 0.8} /><Keringat f={f} o={0.8} /></>} kanan={{ siku: [800, 1230], tuju: [830 + w * 2.4, 960], tgn: 'buka', putar: w }}><Meja /><g transform="translate(330 1200)"><NasiPadang /></g></Setengah>
      <G x={900 + Math.sin(f * 0.2) * 24 + v * 420} y={690 + Math.cos(f * 0.26) * 26 - v * 460} s={0.55} r={-v * 24} fx={v < 0.05}><Lalat f={f} terbang={1} lid={0.3} px={0.5} /></G>
      {o > 0.5 && [-1, 1].map((s) => <path key={s} d={`M${850 + s * 130} 760q${s * 26} 50 0 104`} {...S} stroke="#fffaf0" strokeWidth={12} fill="none" opacity={0.8} />)}</Layer><Vignette /></AbsoluteFill>
  );
};
const Jam: React.FC<{ x: number; y: number; u: number }> = ({ x, y, u }) => <g transform={`translate(${x} ${y})`} {...S}><circle r={118} fill="#fffaf0" strokeWidth={14} /><path d={`M0 0V-104A104 104 0 ${u > 0.5 ? 1 : 0} 1 ${Math.sin(u * 6.283) * 104} ${-Math.cos(u * 6.283) * 104}Z`} fill="#f2a72e" stroke="none" opacity={u > 0.01 ? 0.75 : 0} />{range(12).map((i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -88V-100" strokeWidth={7} />)}<path d="M0 0L34 -34" /><path d="M0 0V-84" stroke="#d8321f" strokeWidth={8} transform={`rotate(${u * 360})`} /><circle r={11} fill={INK} /></g>;
/** 6B: semenit lewat, dia balik, nongkrong di hidung */
export const S6B: React.FC<P> = ({ len = 60, k }) => {
  const f = useCurrentFrame(), a = k?.balik ?? 38, cam = kam(f, len, [-20, 0, 1.06], [20, -20, 1.2]), u = iv(f, [2, (k?.semenit ?? 20) + 8], [0, 1], lurus), v = iv(f, [a - 14, a + 8], [0, 1], io), d = v >= 1, m = iv(f, [a + 2, a + 10], [0, 1]);
  return (
    <AbsoluteFill><Yard f={f + 90} cam={cam} blur={8} /><Layer cam={cam} depth={0.8}><Jam x={850} y={330} u={Math.min(1, u)} /></Layer><Layer cam={cam} depth={1}>
      <Setengah utuh x={500} y={690} s={1.06} r={m * -2} muka={<><Kepala f={f} lid={d ? 0.42 : Math.max(0.3, blink(f, [10]))} px={0.5 * (1 - m)} py={0.2 + m * 0.6} /><Keringat f={f} o={0.8} /></>}><Meja y={1330} /></Setengah>
      <G x={1200 - v * 690 + Math.sin(v * 9) * 60 * (1 - v)} y={300 + v * 494 + (d ? 0 : Math.sin(f * 0.4) * 16)} s={0.34} fx><Lalat f={f} terbang={d ? 0 : 1} gosok={d ? 1 : 0} lid={d ? 0.42 : 0.2} px={0.4} /></G></Layer><Vignette /></AbsoluteFill>
  );
};
/** 7: bukan dendam (dicoret), ternyata laper */
export const S7: React.FC<P> = ({ len = 95, k }) => {
  const f = useCurrentFrame(), a = k?.dendam ?? 34, b = k?.nyari ?? 60, m = f >= b - 6, x = iv(f, [a + 2, a + 10], [0, 1]), sq = iv(f, [b - 8, b - 6, b + 2], [1, 0.2, 1], back), cam = kam(f, len, [0, 20, 1.0], [0, 0, 1.12]);
  return (
    <AbsoluteFill><Dapur f={f} cam={cam} blur={9} /><Warnai c={m ? '#ffe2a8' : '#d88a78'} o={m ? 0.3 : 0.75} /><Layer cam={cam} depth={1}><Meja y={1240} />
      <G x={540} y={1290} s={1.14}><g transform={`scale(${2 - sq} ${sq})`}><LalatDepan f={f} lid={m ? 0.05 : 0.22} marah={m ? 0 : 1} py={m ? 0.7 : 0} px={m ? Math.sin(f * 0.2) * 0.4 : 0} belalai={m ? 0.5 + Math.sin(f * 0.4) * 0.2 : 0.1} senyum={m ? 1 : 0} kaget={m ? 0.6 : 0} miring={m ? Math.sin(f * 0.25) * 4 : 0}
        topi={m ? undefined : <><path d="M-168 -116Q0 -196 168 -116L160 -72Q0 -150 -160 -72Z" fill="#c62f22" {...S} strokeWidth={9} /><path d="M160 -100l74 -30l-16 44l34 26l-88 -4Z" fill="#a3241a" {...S} strokeWidth={8} /></>}
        badan={m ? <path d="M-84 -330Q0 -290 84 -330L96 -170Q0 -110 -96 -170Z" fill="#fffaf0" {...S} strokeWidth={8} /> : undefined}
        lengan={m ? [[-262, -290 + Math.sin(f * 0.5) * 12], [262, -290 - Math.sin(f * 0.5) * 12]] : [[-196, -290], [196, -290]]}
        alat={m ? [<path key="g" d="M0 40V-60M-26 -130V-84Q-26 -60 0 -60T26 -84V-130M0 -130V-60" {...S} strokeWidth={13} stroke="#8b979d" fill="none" />, <path key="p" d="M0 40V-40M-12 -40V-150Q22 -130 18 -40Z" {...S} strokeWidth={9} fill="#dfe5e8" />] : [<circle key="a" r={30} fill="#474f5c" />, <circle key="b" r={30} fill="#474f5c" />]} /></g></G>
      {!m && x > 0 && [INK, '#e0301e'].map((c, j) => <path key={c} d={`M250 520L${250 + 580 * Math.min(1, x * 2)} ${520 + 560 * Math.min(1, x * 2)}${x > 0.5 ? `M830 520L${830 - 580 * (x * 2 - 1)} ${520 + 560 * (x * 2 - 1)}` : ''}`} stroke={c} strokeWidth={j ? 44 : 70} strokeLinecap="round" fill="none" />)}</Layer><Vignette k={1.1} /></AbsoluteFill>
  );
};
/** kulit dari dekat, keringatnya isi garam dan protein */
const Kulit: React.FC<{ y?: number }> = ({ y = 1190 }) => <g><path d={`M-300 ${y + 40}Q540 ${y - 40} 1400 ${y + 40}V2600H-300Z`} fill={KULIT} {...S} strokeWidth={14} /><path d={`M-300 ${y + 260}Q540 ${y + 180} 1400 ${y + 260}V2600H-300Z`} fill="#b57846" /><path d={`M-300 ${y + 470}Q540 ${y + 390} 1400 ${y + 470}V2600H-300Z`} fill="#a3653a" />{range(8).map((i) => <path key={i} d={`M${20 + i * 150} ${y + 20 - Math.sin((i / 7) * 3.14) * 34}C${10 + i * 150} ${y - 90} ${40 + i * 150} ${y - 170} ${90 + i * 150} ${y - 210 - (i % 3) * 30}`} {...S} strokeWidth={9} fill="none" opacity={0.75} />)}{range(12).map((i) => <ellipse key={i} cx={(i * 211) % 1080} cy={y + 90 + ((i * 97) % 200)} rx={15} ry={6} fill="#8f5630" opacity={0.6} />)}</g>;
const Buih: React.FC<{ x: number; y: number; s: number; children?: React.ReactNode }> = ({ x, y, s, children }) => <G x={x} y={y} s={s}><path d="M0 -330C90 -190 190 -90 190 30A190 170 0 0 1 -190 30C-190 -90 -90 -190 0 -330Z" fill="#9adcf5" fillOpacity={0.9} {...S} strokeWidth={13} />{children}<path d="M-138 30Q-138 -50 -84 -126M-120 88q10 26 34 42" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" /></G>;
/** 8: isi keringat, lalu dua tetes jadi satu dan lalatnya nyicipin pakai kaki; rasanya jalan dari kaki ke kepala */
export const S8: React.FC<P> = ({ len = 124, k }) => {
  const f = useCurrentFrame(), gr = k?.garam ?? 26, pr = k?.['protein-nya'] ?? 42, m0 = (k?.dan ?? 71) - 6, b = k?.kaki ?? 104, a = Math.max(m0 + 18, k?.nyicipinnya ?? 81), cam = kam(f, len, [-20, 20, 1.0], [20, 0, 1.08]), n = iv(f, [0, 12], [0.3, 1], back), p = pop(f, gr - 3), q = pop(f, pr - 3);
  const m = iv(f, [m0, m0 + 14], [0, 1], io), c = iv(f, [a - 2, a + 8], [0, 1], io), r = iv(f, [b - 12, b], [0, 1]), jl: Pt[] = [[786, 1173], [666, 1105], [575, 1071], [604, 1001], [661, 952]], sk = (1.16 - m * 0.5) * n, by = 1010 + m * 126;
  return (
    <AbsoluteFill><Bokeh f={f} cam={cam} a="#e8875f" b="#f6d2a0" c="#fff0c8" /><Layer cam={cam} depth={1}><Kulit y={1194} />
      {m < 1 && <Buih x={300 + m * 560} y={by + Math.sin(f * 0.1) * 6 * (1 - m)} s={sk}>{range(7).map((i) => <g key={i} transform={`translate(${[-70, 10, 78, -30, 52, -88, 0][i]} ${[70, 96, 60, 10, -14, 0, -84][i] + Math.sin(f * 0.12 + i) * 9}) rotate(${i * 25 + f * 0.6}) scale(${p})`} {...S} strokeWidth={7}><rect x={-25} y={-25} width={50} height={50} rx={5} fill="#fff" /><path d="M-25 -5H5V25" fill="none" strokeWidth={4} opacity={0.5} /></g>)}</Buih>}
      <Buih x={780 + m * 80} y={by + Math.cos(f * 0.1) * 6 * (1 - m)} s={sk}>{range(5).map((i) => <g key={i} transform={`translate(${[-66, 60, 0, -50, 46][i]} ${[78, 70, 10, -30, -56][i] + Math.cos(f * 0.12 + i) * 9}) rotate(${i * 50 + Math.sin(f * 0.1) * 14}) scale(${q})`} {...S} strokeWidth={7}><path d="M-34 0C-34 -26 -6 -26 0 -8S34 10 34 -14" fill="none" strokeWidth={26} /><path d="M-34 0C-34 -26 -6 -26 0 -8S34 10 34 -14" fill="none" stroke="#e8627a" strokeWidth={13} /></g>)}{m >= 1 && range(7).map((i) => <g key={i} transform={`translate(${[-70, 10, 78, -30, 52, -88, 0][i]} ${[70, 96, 60, 10, -14, 0, -84][i] + Math.sin(f * 0.12 + i) * 9}) rotate(${i * 25 + f * 0.6}) scale(.62)`} {...S} strokeWidth={7}><rect x={-25} y={-25} width={50} height={50} rx={5} fill="#fff" /><path d="M-25 -5H5V25" fill="none" strokeWidth={4} opacity={0.5} /></g>)}</Buih>
      {m < 1 && <g opacity={1 - m}><G x={300} y={520} s={p} r={-4}><rect x={-170} y={-70} width={340} height={130} rx={26} fill="#fffaf0" {...S} /><Teks x={0} y={28} s={92} c="#3f8a78">garam</Teks></G><G x={780} y={520} s={q} r={4}><rect x={-190} y={-70} width={380} height={130} rx={26} fill="#fffaf0" {...S} /><Teks x={0} y={28} s={92} c="#d83f5c">protein</Teks></G></g>}
      {m > 0 && <G x={-420 + iv(f, [m0 + 2, m0 + 16], [0, 1], Easing.out(Easing.cubic)) * 920} y={1196 - Math.abs(Math.sin((f - m0) * 0.7)) * 14 * (1 - c) * (f < m0 + 16 ? 1 : 0)} s={1.3}><Lalat f={f} cicip={c} lid={0.15} pejam={r > 0.8 ? 1 : 0} px={0.6} py={0.7} belalai={0.1} /></G>}
      {c > 0.9 && range(3).map((i) => { const v = ((f * 0.045 + i / 3) % 1) * 3.999, n = Math.floor(v), q = v - n, p = jl[n], z = jl[n + 1]; return <circle key={i} cx={p[0] + (z[0] - p[0]) * q} cy={p[1] + (z[1] - p[1]) * q} r={20 + Math.sin(f * 0.5) * 4} fill="#ffd24a" {...S} strokeWidth={7} />; })}
      {r > 0.5 && range(3).map((i) => { const u = ((f - b) * 0.028 + i / 3 + 1) % 1; return <path key={i} transform={`translate(${670 + (i - 1) * 90 + Math.sin(f * 0.1 + i) * 14} ${700 - u * 260}) scale(${0.8 + u * 0.6})`} opacity={Math.sin(u * 3.14)} d="M0 34C-60 -6 -44 -52 -14 -46Q-2 -42 0 -28Q2 -42 14 -46C44 -52 60 -6 0 34Z" fill="#e0483a" {...S} />; })}</Layer><Vignette /></AbsoluteFill>
  );
};
const TongSampah: React.FC = () => <g {...S}>{([[-150, -470, '#2f6b34'], [30, -500, '#3a3f48'], [150, -460, '#c9a23f'], [-40, -450, '#6d3520']] as const).map(([x, y, c], i) => <path key={i} d={`M${x - 120} ${y + 90}C${x - 130} ${y - 20} ${x - 50} ${y - 50} ${x} ${y - 40}C${x + 70} ${y - 50} ${x + 130} ${y} ${x + 110} ${y + 90}Z`} fill={c} />)}<path d="M-190 -490l-60 -40q-34 10 -30 40l70 30Z" fill="#f2cf3a" /><path d="M170 -520q30 -70 70 -50q-6 60 -40 80Z" fill="#fffaf0" /><path d="M-270 -400H270L222 200H-222Z" fill="#5f7d86" strokeWidth={13} /><path d="M170 -400H270L222 200H140Z" fill="#43606a" stroke="none" /><path d="M-160 -330L-132 140M-54 -330L-46 140M54 -330L46 140M160 -330L132 140" strokeWidth={14} opacity={0.6} /><rect x={-296} y={-424} width={592} height={52} rx={22} fill="#7d9ba4" strokeWidth={12} /></g>;
/** 9: kakinya habis nginjek sampah, dilihat dari kaca pembesar. Layar merah */
export const S9: React.FC<P> = ({ len = 95, k }) => {
  const f = useCurrentFrame(), a = k?.kaki ?? 26, b = k?.sampah ?? 72, cam = kam(f, len, [40, 20, 1.0], [-20, 10, 1.12]), z = iv(f, [a - 4, a + 8], [0, 1], back), o = iv(f, [b - 5, b - 1, len], [0, 1, 0.85]);
  return (
    <AbsoluteFill><Bahaya f={f} o={o}><Nyerong d={-12} z={1.12}><Yard f={f} cam={cam} blur={5} /></Nyerong><Warnai c="#c9b27a" o={0.45} /><Layer cam={cam} depth={1}><ellipse cx={420} cy={1660} rx={330} ry={36} fill={INK} opacity={0.25} /><G x={420} y={1450} s={1.12}><TongSampah /></G>
      <G x={390} y={880 + Math.abs(Math.sin(f * 0.5)) * -4} s={0.92}><Lalat f={f} kotor gosok={f < a ? 1 : 0} lid={0.4} px={0.3} py={0.4} /></G>
      {[[120, 700], [660, 640], [230, 470]].map(([x, y], i) => <G key={x} x={x + Math.sin(f * 0.16 + i * 2) * 40} y={y + Math.cos(f * 0.2 + i) * 30} s={0.2} fx={i === 1}><Lalat f={f + i * 7} terbang={1} /></G>)}{range(3).map((i) => <path key={i} d={`M${230 + i * 190} ${830 - ((f * 1.6 + i * 40) % 120)}q26 -30 0 -60t0 -60`} stroke="#8fae3a" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.55} />)}</Layer><Vignette k={1.15} /></Bahaya>
      <Layer cam={cam} depth={1}>{z > 0 && <><path d="M470 872L700 990" stroke="#fffaf0" strokeWidth={9} strokeDasharray="20 16" opacity={z} /><circle cx={468} cy={870} r={36 * z} fill="none" stroke="#fffaf0" strokeWidth={9} /><G x={800} y={1050} s={z}><path d="M150 160L270 300" {...S} strokeWidth={64} /><path d="M150 160L270 300" stroke="#7a4a28" strokeWidth={42} strokeLinecap="round" /><clipPath id="kc9"><circle r={212} /></clipPath><circle r={212} fill="#eef3da" {...S} strokeWidth={44} /><circle r={212} fill="none" stroke="#dfe5e8" strokeWidth={22} />
        <g clipPath="url(#kc9)"><path d="M-40 -260L10 60" {...S} strokeWidth={120} /><path d="M-40 -260L10 60" stroke="#7d8f2c" strokeWidth={96} strokeLinecap="round" /><path d="M-70 90Q10 20 90 90Q100 130 10 134T-70 90Z" fill="#7d8f2c" {...S} strokeWidth={12} />{range(6).map((i) => <path key={i} d={`M${-50 + i * 6} ${-170 + i * 40}l-44 16M${10 + i * 6} ${-180 + i * 40}l46 8`} {...S} strokeWidth={8} />)}
          {([[-130, -40, 0.9], [110, -70, 1.0], [-110, 110, 1.05], [120, 100, 0.85], [0, 0, 0.7]] as const).map(([x, y, s], i) => <G key={i} x={x} y={y} s={s * pop(f, a + 6 + i * 6)}><Kuman f={f} d={i * 2} c={['#8fbf3a', '#c9702a', '#a15fb0', '#8fbf3a', '#d8623f'][i]} /></G>)}</g><path d="M-150 -90Q-110 -160 -40 -178" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.8} /></G></>}</Layer></AbsoluteFill>
  );
};
const Bidik: React.FC<{ x: number; y: number; c: string; k: number; f: number }> = ({ x, y, c, k, f }) => k > 0 ? <G x={x} y={y} s={k} r={f * 0.8}>{[INK, c].map((w, i) => <g key={w} fill="none" stroke={w} strokeWidth={i ? 18 : 34} strokeLinecap="round"><circle r={190} /><path d="M0 -240V-140M0 240V140M-240 0H-140M240 0H140" /></g>)}</G> : null;
/** 10: jangan bidik lalatnya, bidik arah kaburnya */
export const S10: React.FC<P> = ({ len = 110, k }) => {
  const f = useCurrentFrame(), a = k?.lalatnya ?? 26, b = a + 15, h = k?.kaburnya ?? 75, cam = kam(f, len, [30, 20, 1.0], [-20, 0, 1.08]), x = iv(f, [a, a + 8], [0, 1]), hil = iv(f, [b - 5, b], [1, 0]), p = iv(f, [b, b + 14], [0, 1]), t = iv(f, [h - 10, h - 5, h], [0, -0.12, 1], masuk), v = iv(f, [h - 7, h], [0, 1], lurus), kena = f >= h, g = kena && f < h + 10 ? Math.sin(f * 2.4) * (h + 10 - f) * 1.8 : 0, lepas = iv(f, [h + 4, h + 12], [0, 1], io);
  const L: Pt = [760, 1190], T: Pt = [330, 1010], j = iv(f, [h - 16, h - 8], [0, 1]);
  return (
    <AbsoluteFill><Nyerong d={-10} z={1.1}><RuangTamu f={f} cam={cam} blur={7} /></Nyerong><Layer cam={cam} depth={1}><g transform={`translate(0 ${g})`}><Meja y={1140} />
      {p > 0 && <>{range(6).map((i) => { const q = (i + 0.6) / 6.4; return q < p && !kena && <circle key={i} cx={L[0] - 70 + (T[0] - L[0] + 70) * q} cy={L[1] - 120 + (T[1] - L[1] + 120) * q - Math.sin(q * 3.14) * 150} r={14} fill="#ffd24a" {...S} strokeWidth={6} />; })}</>}
      {!kena && <G x={L[0] - v * 330} y={L[1] - Math.sin(v * 1.9) * 260} s={0.92} r={-v * 14}><Lalat f={f} jongkok={v > 0 ? 0 : j} terbang={v > 0 ? 1 : 0} lid={0.3} px={0.6} py={-0.3} /></G>}
      <Bidik x={L[0]} y={L[1] - 130} c="#e0301e" k={Math.min(hil, pop(f, 8))} f={0} />{x > 0 && hil > 0 && <g opacity={hil}>{[INK, '#e0301e'].map((c, i) => <path key={c} d={`M${L[0] - 130} ${L[1] - 260}l${260 * x} ${260 * x}M${L[0] + 130} ${L[1] - 260}l${-260 * x} ${260 * x}`} stroke={c} strokeWidth={i ? 30 : 50} strokeLinecap="round" />)}</g>}
      {!kena && <Bidik x={T[0]} y={T[1]} c="#3fae5a" k={pop(f, b)} f={f} />}
      {kena && <G x={T[0] + 10} y={1236} s={0.92}><Lalat f={f} jongkok={0.9} lid={0.3} teler={1} px={Math.sin(f * 0.5) * 0.9} py={Math.cos(f * 0.5) * 0.9} belalai={0.1} />{range(3).map((i) => { const q = f * 0.16 + i * 2.1; return <path key={i} transform={`translate(${124 + Math.cos(q) * 110} ${-270 + Math.sin(q) * 26}) scale(.8)`} d="M0 -34L10 -10L36 -8L16 8L23 33L0 19L-23 33L-16 8L-36 -8L-10 -10Z" fill="#ffd24a" {...S} strokeWidth={7} />; })}</G>}
      <Bintang x={T[0] + 30} y={T[1] + 40} k={iv(f, [h, h + 3, h + 8, h + 11], [0, 1.1, 1, 0])} s={1.2} />
      {t > -0.2 && f > h - 12 && <Tangan bahu={[1500, -700]} r={96} panjang={0.1} g={{ siku: [1000, -260], tuju: [720 - t * 260 + lepas * 420, 120 + t * 690 - lepas * 760], tgn: 'tapak', putar: -8 }} />}</g></Layer><Vignette /></AbsoluteFill>
  );
};
/** 11A: nyalain kipas */
export const S11A: React.FC<P> = ({ len = 60, k }) => {
  const f = useCurrentFrame(), a = (k?.nyalakan ?? k?.nyalain ?? 40) + 2, cam = kam(f, len, [-20, 20, 1.0], [20, 10, 1.1]), t = iv(f, [a - 14, a - 4, a + 3, a + 14], [0, 1, 1, 0.3], io), q = Math.max(0, f - a), putar = q < 20 ? q * q * 0.9 : 360 + (q - 20) * 36, c = iv(f, [a, a + 18], [0, 1]);
  return (
    <AbsoluteFill><Nyerong d={-11} z={1.1}><Padang cam={cam} blur={7} /></Nyerong><Layer cam={cam} depth={1}>
      <Setengah utuh x={290} y={560} s={0.86} r={2} muka={<><Kepala f={f} nengok={0.55} lega={c} lid={Math.max(0.34, blink(f, [12]))} px={0.7} py={0.6 - c * 0.5} /><Keringat f={f} o={0.9 * (1 - c)} /></>} kanan={{ siku: [370, 1340], tuju: [500 + t * 138, 1290 - t * 38], tgn: 'tunjuk', putar: 4 - t * 2, cermin: true }}><Meja y={1230} /><G x={850} y={1270} s={1.08}><Kipas a={putar} cepat={c} r={Math.sin(f * 0.05) * 2} nyala={f > a} /></G></Setengah>
      {c > 0.3 && range(4).map((i) => { const u = ((f * 0.05 + i * 0.27) % 1); return <path key={i} d={`M${620 - u * 340} ${640 + i * 90}q-50 -26 -100 0t-100 0`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={Math.sin(u * 3.14) * 0.8} />; })}</Layer><Vignette /></AbsoluteFill>
  );
};
/** 11B: lalatnya ngotot terbang lawan angin, kalah */
export const S11B: React.FC<P> = ({ len = 75, k }) => {
  const f = useCurrentFrame(), a = k?.lawan ?? 46, cam = kam(f, len, [-30, 10, 1.0], [20, 0, 1.1]), v = iv(f, [a, a + 24], [0, 1], masuk), g = Math.sin(f * 1.7) * 7;
  return (
    <AbsoluteFill><Bokeh f={f * 3} cam={{ ...cam, x: cam.x - f * 0.8 }} a="#5fa9c9" b="#cfeaf0" c="#ffffff" /><Layer cam={cam} depth={1}><Meja y={1240} /><G x={1010} y={1300} s={1.3}><Kipas a={f * 36} cepat={1} nyala r={-4} /></G>
      {range(11).map((i) => { const u = (f * 0.052 + i * 0.193) % 1, y = 420 + ((i * 173) % 760); return <path key={i} d={`M${860 - u * 1150} ${y}h${180 + (i % 3) * 70}${i % 3 === 0 ? 'q50 0 50 -30t-34 -28' : ''}`} transform={i % 3 === 0 ? `translate(${2 * (860 - u * 1150) + 200} 0) scale(-1 1)` : undefined} stroke="#fff" strokeWidth={i % 2 ? 10 : 15} strokeLinecap="round" fill="none" opacity={0.85 * Math.sin(u * 3.14)} />; })}
      <G x={400 + Math.sin(f * 0.12) * 34 + g - v * 1000} y={940 + Math.cos(f * 0.21) * 22 - v * 330} s={1.24} r={-14 + g * 0.5 - v * 300}><Lalat f={f} terbang={1} lid={0.1} marah={0.8} pejam={f % 26 < 13 || v > 0 ? 1 : 0} px={0.8} belalai={0.6} /></G>
      {v === 0 && range(3).map((i) => { const u = (f * 0.06 + i / 3) % 1; return <Tetes key={i} x={540 - u * 300} y={610 - Math.sin(u * 3.14) * 60 + i * 20} s={0.9} o={1 - u} />; })}</Layer><Vignette /></AbsoluteFill>
  );
};
/** 12 dan 13A: makan tenang di depan kipas; di 13A lampunya mati */
const Tenang: React.FC<{ f: number; cam: Cam; a: number; cepat: number; mati?: number; lega: number }> = ({ f, cam, a, cepat, mati = 0, lega }) => (
  <><Nyerong d={10} z={1.1}><Padang cam={cam} blur={5} /></Nyerong><Layer cam={cam} depth={0.8}><G x={190} y={250} s={0.6}><Kalender /></G></Layer><Layer cam={cam} depth={1}>
    <Setengah utuh x={630} y={560} s={0.86} r={mati ? 0 : Math.sin(f * 0.1) * 2} muka={<Kepala f={f} nengok={-0.35 * mati} lega={lega} lid={mati ? 0.05 : Math.max(0.46, blink(f, [22, 60]))} panic={mati * 0.16} px={-0.7 * mati} py={0.4 - mati * 0.5} />} kanan={{ siku: [985, 1270], tuju: [880, 1120 - (mati ? 0 : Math.abs(Math.sin(f * 0.09)) * 60)], tgn: 'genggam', putar: -26 }}><Meja /><g transform="translate(700 1205)"><NasiPadang />{!mati && <g transform="translate(-20 -120)"><Uap f={f} n={2} lebar={90} o={0.6} /></g>}</g></Setengah>
    <G x={205} y={1290} s={0.96}><Kipas a={a} cepat={cepat} r={4} nyala={!mati} /></G>
    {cepat > 0.4 && !mati && range(3).map((i) => { const u = (f * 0.045 + i / 3) % 1; return <path key={i} d={`M${430 + u * 240} ${700 + i * 110}q40 -22 80 0t80 0`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={Math.sin(u * 3.14) * 0.75} />; })}</Layer></>
);
export const S12: React.FC<P> = ({ len = 85 }) => { const f = useCurrentFrame(); return <AbsoluteFill><Tenang f={f} cam={kam(f, len, [-20, 20, 1.0], [20, 10, 1.09])} a={f * 36} cepat={1} lega={1} /><Vignette /></AbsoluteFill>; };
/** 13A: mati lampu, kipasnya pelan lalu berhenti */
export const S13A: React.FC<P> = ({ len = 90, k }) => {
  const f = useCurrentFrame(), a = k?.mati ?? 24, b = k?.berhenti ?? 66, m = f >= a ? 1 : 0, w = Math.max(1, b + 6 - a), q = Math.min(1, Math.max(0, (f - a) / w)), putar = f < a ? f * 36 : a * 36 + w * 18 * (1 - (1 - q) ** 2), kedip = f >= a && f < a + 6 ? (f % 4 < 2 ? 0.5 : 1) : m;
  return <AbsoluteFill><Tenang f={m ? a : f} cam={kam(f, len, [-40, 10, 1.05], [-90, 0, 1.18])} a={putar} cepat={f < a ? 1 : 1 - q} mati={m} lega={1 - m} /><AbsoluteFill style={{ background: '#0a1030', opacity: kedip * 0.62 }} /><Vignette k={1 + m * 0.3} /></AbsoluteFill>;
};
/** 13B: gelap, keringetan, ada mata merah mendekat. Lampu nyala lagi persis di frame pertama film */
export const S13B: React.FC<P> = ({ len = 66, k }) => {
  const f = useCurrentFrame(), s = len - 17, a = Math.min(k?.terus ?? 32, s - 14), g = f < s ? 1 : f < s + 2 ? 0.2 : f < s + 4 ? 1 : f < s + 5 ? 0.3 : 0;
  return <Makan t={f - len + 1} gelap={g} intip={iv(f, [6, 14], [0, 1], back)} lirik={iv(f, [14, 19, s - 3, s], [0, 1, 1, 0])} datang={iv(f, [a, s - 1], [0, 1], io)} />;
};
