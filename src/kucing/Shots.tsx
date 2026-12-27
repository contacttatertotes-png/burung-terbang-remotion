import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { blink, INK, iv, Puff } from '../ular/lib';
import { Dapur, Hutan, Klinik, Lab, RuangTamu, Warung } from '../ular/Loc';
import { Bust } from '../ular/Man';
import { Shadow } from '../ular/ShotsA';
import { Kalender, PapanGantung, Pigura } from '../ular/Watermark';
import { Cam, Layer, Vignette, Yard } from '../ular/Yard';
import { Beo, KepalaMonyet, Monyet } from './Hewan';
import { ABU, buka, KucingDuduk, KucingJalan } from './Kucing';
import { JAS, KAOS, Kepala, Orang } from './Orang';
import { Balon, Biru, Bunyi, Genteng, Kamar, KasurAtas, Otak, PapanTulis, Pojok, Profil, Teks, Teras } from './Tempat';
import { Bola, Buku, Hantu, Toples } from './Benda';
import { Kabel, OtakDepan, Paru, PitaSuara, Tembus } from './Tembus';
import { Belakang, KULIT, lengan, range, Tubuh } from './tubuh';

/** semua adegan menerima `len` (lama adegan) dan waktu kata `k` dari film */
export type P = { len?: number; k?: Record<string, number> };
type Tiga = [number, number, number];
/** kamera: geser x,y (piksel) dan zoom, jalan terus sepanjang adegan */
export const kam = (f: number, len: number, a: Tiga, b: Tiga, e: (t: number) => number = Easing.out(Easing.quad)): Cam => { const t = interpolate(f, [0, len], [0, 1], { extrapolateLeft: 'clamp', easing: e }); return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, z: a[2] + (b[2] - a[2]) * t }; };
/** efek bahaya: seluruh layar jadi merah, berdenyut. o = 0..1 */
export const Bahaya: React.FC<{ f: number; o?: number; children: React.ReactNode }> = ({ f, o = 1, children }) => (
  <AbsoluteFill style={{ transform: o > 0.05 ? `translate(${Math.sin(f * 2.3) * 7 * o}px, ${Math.cos(f * 2.9) * 6 * o}px) scale(1.02)` : undefined }}>
    <AbsoluteFill style={{ filter: o > 0.01 ? `grayscale(${o}) contrast(${1 + 0.25 * o})` : undefined }}>{children}</AbsoluteFill>
    <AbsoluteFill style={{ background: '#ff2a14', mixBlendMode: 'multiply', opacity: o * (0.93 + Math.sin(f * 0.7) * 0.07) }} />
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 38%, rgba(255,90,50,.28), rgba(70,0,0,.55) 78%)', opacity: o }} />
  </AbsoluteFill>
);
export const Merahkan: React.FC<{ f: number; o: number }> = ({ f, o }) => <><AbsoluteFill style={{ background: '#8a0d08', mixBlendMode: 'color', opacity: o }} /><AbsoluteFill style={{ background: '#d8200f', mixBlendMode: 'multiply', opacity: o * (0.85 + Math.sin(f * 0.6) * 0.12) }} /></>;
export const pop = (f: number, at: number) => iv(f, [at, at + 6, at + 10], [0, 1.12, 1], Easing.out(Easing.quad));
export const G: React.FC<{ x: number; y: number; s?: number; r?: number; fx?: boolean; children: React.ReactNode }> = ({ x, y, s = 1, r = 0, fx, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${fx ? -s : s} ${s})`}>{children}</g>;
export const Miring: React.FC<{ r: number; children: React.ReactNode }> = ({ r, children }) => <AbsoluteFill style={{ transform: `rotate(${r}deg) scale(1.22)` }}>{children}</AbsoluteFill>;
export const Warnai: React.FC<{ c: string; o?: number }> = ({ c, o = 0.5 }) => <AbsoluteFill style={{ background: c, mixBlendMode: 'multiply', opacity: o }} />;
export const MALAM = <Warnai c="linear-gradient(#8f9fe0,#7c83c4)" o={0.6} />;
const Tanya: React.FC<{ x: number; y: number; s: number; r: number; k: number }> = ({ x, y, s, r, k }) => <G x={x} y={y} s={k} r={r}><Teks x={0} y={0} s={s} c="#ffd24a" garis={22}>?</Teks></G>;
export const Selimut: React.FC<{ y: number }> = ({ y }) => <g strokeLinejoin="round"><path d={`M-200 ${y + 60}Q200 ${y - 50} 540 ${y}T1300 ${y + 40}V2400H-200Z`} fill="#5b4b8c" stroke={INK} strokeWidth={11} /><path d={`M-200 ${y + 60}Q200 ${y - 50} 540 ${y}T1300 ${y + 40}V${y + 150}Q900 ${y + 60} 540 ${y + 110}T-200 ${y + 170}Z`} fill="#8373b8" stroke={INK} strokeWidth={7} /><path d={`M160 ${y + 210}Q200 ${y + 400} 130 ${y + 640}M820 ${y + 180}Q780 ${y + 420} 880 ${y + 660}`} stroke="#43366d" strokeWidth={12} fill="none" /></g>;

/** Muka kucing jam dua malam. t=0 adalah frame pertama film DAN frame setelah film habis, jadi videonya nyambung.
 *  Semua gerak di sini nol di t=0. */
const MukaMalam: React.FC<{ t: number; ngeong?: number; lid?: number; px?: number; py?: number; pupil?: number; bayangan?: React.ReactNode }> = ({ t, ...m }) => {
  const cam: Cam = { x: t * -0.5, y: t * 0.25, z: 1.1 + t * 0.0022 };
  return (
    <AbsoluteFill>
      <Kamar f={t} cam={{ ...cam, x: cam.x - 60, y: cam.y - 120 }} blur={6} />
      <Layer cam={cam} depth={1}><Shadow x={540} y={1790} rx={520} ry={60} /><G x={540} y={1790} s={2.05}><KucingDuduk f={t} telinga={0} {...m} pupil={m.pupil ?? 0.8} /></G></Layer>
      {MALAM}<Vignette k={1.2} />
    </AbsoluteFill>
  );
};
/** 1A: pembuka, sambungan dari 13C */
export const S1A: React.FC<P> = ({ k }) => {
  const f = useCurrentFrame(), a = k?.kucing ?? 26;
  return <MukaMalam t={f} ngeong={buka(f, [4, 20], [a, a + 16])} lid={blink(f, [22])} />;
};
/** 1B: dari atas kasur, kucing nongkrong di dada */
export const S1B: React.FC<P> = ({ len = 45 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-40, -190, 1.02], [40, -130, 1.16]), m = 0.5 + Math.sin(f * 0.5) * 0.5;
  // lengan satu badan dengan kaos; di atas selimut digambar ulang supaya tidak ketutup
  const tgn = ([-1, 1] as const).map((z) => lengan([540 + z * 176, 772], { siku: [540 + z * 330, 940], tuju: [540 + z * 250, 1130], tgn: 'buka', putar: z * -20 }, KAOS, z, { r: 44, panjang: 0.4 }));
  return (
    <AbsoluteFill><Miring r={-5 + f * 0.05}>
      <KasurAtas cam={cam} selimut={<>
        <clipPath id="atasSelimut"><path d="M130 896Q540 826 950 896H1300V2100H-200V896Z" /></clipPath><g clipPath="url(#atasSelimut)" opacity={0.999}><Tubuh inti={[]} belakang={tgn} /></g>
        <ellipse cx={540} cy={1250} rx={158} ry={40} fill="#1b1530" opacity={0.45} /><G x={540} y={1262} s={0.8}><KucingDuduk belakang f={f} miring={Math.sin(f * 0.1) * 3} /></G>
      </>}>
        <Tubuh depan={tgn} inti={[{ d: 'M470 560H610V760H470Z', c: KULIT.c }, { d: 'M470 660C400 690 320 700 290 760V1080H790V760C760 700 680 690 610 660Z', c: KAOS.c }]}><path d="M462 664Q540 730 618 664" stroke={INK} strokeWidth={17} fill="none" /><path d="M462 664Q540 730 618 664" stroke={KAOS.l} strokeWidth={8} fill="none" /></Tubuh>
        <G x={540} y={420} s={0.72}><Kepala lid={0.45 + blink(f, [20]) * 0.5} marah={0.7} px={0} py={0.5 + 0.4 * m} f={f} /></G>
      </KasurAtas></Miring>{MALAM}<Vignette k={1.1} />
    </AbsoluteFill>
  );
};
/** 1C: dari balik kepala kucing */
export const S1C: React.FC<P> = ({ len = 40 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [70, 30, 1.06], [-60, 0, 1.18]), g = Math.sin(f * 0.25) * 12;
  return (
    <AbsoluteFill>
      <Kamar f={f} cam={cam} blur={5} />
      <Layer cam={cam} depth={1}>
        <G x={610} y={1560} s={1.14}><Orang f={f} kaki={null} miring={6} muka={{ lid: 0.35, px: -0.5, py: 0.7, marah: 0.25 }} tangan={[{ siku: [-220, -480], tuju: [-236, -630 + g], tgn: 'buka', putar: -14 }, { siku: [220, -480], tuju: [236, -630 - g], tgn: 'buka', putar: 14 }]} /></G>
        <Selimut y={1070} />
      </Layer>
      <Layer cam={cam} depth={1.5} blur={3}><G x={210} y={2060} s={1.7}><KucingDuduk belakang f={f} miring={Math.sin(f * 0.1) * 4} /></G></Layer>
      {MALAM}<Vignette k={1.1} />
    </AbsoluteFill>
  );
};
/** 1D: muka datar, jawabannya cuma meong */
export const S1D: React.FC<P> = ({ len = 40, k }) => {
  const f = useCurrentFrame(), a = k?.meong ?? 22, cam = kam(f, len, [0, 40, 1], [0, -10, 1.22], Easing.linear);
  return (
    <AbsoluteFill><Miring r={5}><Kamar f={f} cam={{ ...cam, x: 160 }} blur={9} /><Layer cam={cam} depth={1}><G x={540} y={2010} s={2.55}><KucingDuduk f={f} lid={Math.max(0.42, blink(f, [8]))} pupil={0.2} ngeong={buka(f, [a, a + 15]) * 0.55} /></G></Layer></Miring>{MALAM}<Vignette k={1.2} /></AbsoluteFill>
  );
};
/** 2A: kesel */
export const S2A: React.FC<P> = ({ len = 28 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [0, 30, 1], [0, -20, 1.3], Easing.in(Easing.quad)), t = f > 8 ? Math.sin(f * 2.2) * 0.12 : 0;
  return (
    <AbsoluteFill><Kamar f={f} cam={{ x: -150, y: 0, z: 1.3 }} blur={10} /><Warnai c="#ff7a5c" o={0.55} />
      <Layer cam={cam} depth={1}><G x={540} y={790} s={1.5}><G x={0} y={390}><Bust cloth={KAOS.c} /></G><G x={0} y={0} r={-3}><Kepala lid={0.4 + t} marah={1.2} px={0} py={0.2} f={f} /></G>
        <g transform={`translate(150 -238) scale(${pop(f, 8)})`} stroke="#d8321f" strokeWidth={17} fill="none" strokeLinecap="round"><path d="M-34 -10Q-8 -8 -10 -34M10 -34Q8 -8 34 -10M34 10Q8 8 10 34M-10 34Q-8 8 -34 10" /></g></G></Layer><Vignette k={1.2} />
    </AbsoluteFill>
  );
};
/** 2B: les ngomong di ruang tamu */
export const S2B: React.FC<P> = ({ len = 58 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-90, 30, 1], [70, 0, 1.12]), n = Math.min(4, Math.floor(f / 9)), tx = 92 + n * 109;
  return (
    <AbsoluteFill><RuangTamu f={f} cam={cam} blur={2} /><Layer cam={cam} depth={0.7}><G x={150} y={-20} s={0.88}><Pigura /></G></Layer>
      <Layer cam={cam} depth={1}>
        <G x={60} y={120} s={0.92}><PapanTulis n={n} /></G>
        <Shadow x={840} y={1300} rx={190} ry={26} /><G x={840} y={1290} s={0.84}><Orang f={f} miring={-7} muka={{ px: -0.8, py: 0.5, lid: 0.2, panic: f % 9 < 5 ? 0.22 : 0.12 }} tangan={[{ siku: [-250, -500], tuju: [-330, -640 + Math.sin(f * 0.7) * 8], tgn: 'genggam', putar: 34 }, { siku: [226, -470], tuju: [134, -404], tgn: 'kepal', putar: -20 }]} alat={null} /></G>
        <path d={`M566 742L${60 + tx * 0.92} 556`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M566 742L${60 + tx * 0.92} 556`} stroke="#d9b36c" strokeWidth={9} strokeLinecap="round" />
        <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M150 1160V1310M390 1160V1310" strokeWidth={36} /><path d="M150 1160V1310M390 1160V1310" stroke="#8a5a30" strokeWidth={18} /><rect x={110} y={1130} width={320} height={44} rx={10} fill="#a87442" /></g>
        <G x={270} y={1134} s={0.62}><KucingDuduk f={f} px={0.4} py={-0.5} pupil={0.3} lid={Math.max(0.3, blink(f, [30]))} /></G>
      </Layer><Layer cam={cam} depth={1.35} blur={3}><Buku x={210} y={1690} /><Bola x={850} y={1720} /></Layer><Vignette />
    </AbsoluteFill>
  );
};
/** 3A: jangan */
export const S3A: React.FC<P> = ({ len = 32 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-60, 20, 1], [20, 0, 1.1]);
  const g = lengan([1240, 1500], { siku: [1080, 1230], tuju: [880, 985], tgn: 'tunjuk', putar: -8 }, KAOS, 1, { r: 58, panjang: 0.36, s: 2.7 }), o = iv(f, [0, 2, 20, 26], [0.2, 1, 1, 0]);
  return (
    <Bahaya f={f} o={o}><Miring r={-7}><RuangTamu f={f} cam={cam} blur={8} /><Layer cam={cam} depth={1}><G x={400} y={1800} s={1.75}><KucingDuduk f={f} miring={-6} px={0.7} py={0.1} pupil={0.25} lid={Math.max(0.3, blink(f, [34]))} /></G><Belakang a={g} tb={12} /></Layer></Miring><Vignette /></Bahaya>
  );
};
/** 3B: sampai pagi */
export const S3B: React.FC<P> = ({ len = 60 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [90, 0, 1.18], [-50, 20, 1.02]), p = iv(f, [0, len * 0.7], [0, 1], Easing.linear);
  return (
    <AbsoluteFill><RuangTamu f={f} cam={cam} blur={3} />
      <Layer cam={cam} depth={0.62}><circle cx={190} cy={560 - p * 170} r={62} fill="#ffd24a" stroke={INK} strokeWidth={8} opacity={p} /></Layer>
      <AbsoluteFill style={{ background: 'linear-gradient(#5a68b8,#474a94)', mixBlendMode: 'multiply', opacity: 0.85 * (1 - p) }} /><AbsoluteFill style={{ background: 'radial-gradient(circle at 18% 24%, #ffe28a 0%, rgba(255,190,90,0) 60%)', opacity: 0.6 * p }} />
      <Layer cam={cam} depth={1}>
        <G x={690} y={1560} s={1.12}><Orang f={f * 0.6} kaki={null} miring={20} nunduk={56} muka={{ lid: 1, px: 0, py: 0 }} tangan={[{ siku: [-230, -400], tuju: [-40, -330], tgn: 'buka', putar: 6 }, { siku: [230, -390], tuju: [60, -318], tgn: 'buka', putar: -6 }]} /></G>
        <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d="M-300 1200H1500V1290H-300Z" fill="#b77b43" /><path d="M-300 1290H1500V2300H-300Z" fill="#85542b" /><path d="M60 1420H1040M60 1600H1040" stroke="#6b411f" /></g>
        <G x={250} y={1212} s={0.98}><KucingDuduk f={f} px={0} py={0} pupil={0.3} lid={Math.max(0.12, blink(f, [20, 48]))} /></G>
        <g stroke={INK} strokeWidth={8}><path d="M470 1212V1130H580V1212Q525 1226 470 1212Z" fill="#f3ead2" /><path d="M580 1146q46 0 36 34q-8 22 -36 18" fill="none" strokeWidth={20} /><path d="M580 1146q46 0 36 34q-8 22 -36 18" fill="none" stroke="#f3ead2" strokeWidth={7} /></g>
        {[0, 1, 2].map((i) => { const u = ((f / 40 + i / 3) % 1); return <G key={i} x={820 + u * 110} y={560 - u * 230} s={0.5 + u * 0.7}><Teks x={0} y={0} s={86} c="#fff" garis={18}>z</Teks></G>; })}
      </Layer><Layer cam={cam} depth={1.35} blur={3}><Buku x={850} y={1730} /></Layer><Vignette />
    </AbsoluteFill>
  );
};
/** 4: pipi ditarik, dicek mulutnya */
export const S4: React.FC<P> = ({ len = 60 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [40, 60, 1], [-30, -10, 1.24]), t = 0.55 + Math.sin(f * 0.3) * 0.2 + iv(f, [0, 10], [-0.5, 0]);
  return (
    <AbsoluteFill><Dapur f={f} cam={cam} blur={8} /><Layer cam={cam} depth={1}><G x={540} y={1730} s={1.95}><KucingDuduk f={f} tarik={Math.max(0.05, t)} px={Math.sin(f * 0.16) * 0.7} py={0} pupil={0.12} lid={0.2} telinga={1} /></G>
      {([-1, 1] as const).map((z) => <Belakang key={z} tb={11} a={lengan([540 + z * 760, 1360], { siku: [540 + z * 640, 1090], tuju: [540 + z * (428 + t * 24), 950], tgn: 'genggam', putar: 0 }, KAOS, z, { r: 58, panjang: 0.42, s: 2.9 })} />)}</Layer><Vignette />
    </AbsoluteFill>
  );
};
/** 5A: lab x-ray */
export const S5A: React.FC<P> = ({ len = 50 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-110, 0, 1.02], [90, 10, 1.12]), sc = 420 + ((f * 9) % 340);
  return (
    <AbsoluteFill><Klinik f={f} cam={cam} blur={4} /><Layer cam={cam} depth={0.7}><G x={-10} y={40} s={0.78}><Kalender /></G></Layer>
      <Layer cam={cam} depth={1}>
        <Shadow x={270} y={1300} rx={190} ry={26} /><G x={270} y={1290} s={0.84}><Orang jas f={f} celana={{ c: '#3e4a5e', d: '#2b3444', l: '#56657e' }} miring={5} muka={{ kacamata: true, px: 0.8, py: 0.2, lid: 0.2 }} tangan={[{ siku: [-216, -430], tuju: [-96, -420], tgn: 'kepal', putar: 10 }, { siku: [216, -470], tuju: [300, -590 + Math.sin(f * 0.5) * 6], tgn: 'tunjuk', putar: 26 }]} /></G>
        <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M700 1090H900V1310H700Z" fill="#6d7a82" /><rect x={630} y={1050} width={340} height={52} rx={14} fill="#a9b6bc" /></g>
        <G x={800} y={1056} s={0.86}><Monyet f={f} px={-0.7} py={-0.1} alis={0.6} lid={blink(f, [24])} genggam tgn={[[[-170, -190], [-90, -110]], [[170, -190], [90, -110]]]} /></G>
        {/* layar x-ray di depan kepala monyet */}
        <g strokeLinejoin="round"><path d="M800 60V420" stroke={INK} strokeWidth={42} /><path d="M800 60V420" stroke="#a9b6bc" strokeWidth={24} /><rect x={580} y={410} width={440} height={470} rx={24} fill="none" stroke={INK} strokeWidth={46} /><rect x={580} y={410} width={440} height={470} rx={24} fill="#0d3566" fillOpacity={0.88} stroke="#d5dde0" strokeWidth={28} />
          <clipPath id="layar"><rect x={594} y={424} width={412} height={442} /></clipPath><g clipPath="url(#layar)"><G x={790} y={640} s={0.6}><Profil jenis="monyet" f={f} otak={false} /></G></g><rect x={596} y={sc} width={408} height={16} fill="#bfeaff" opacity={0.8} /></g>
      </Layer><Layer cam={cam} depth={1.35} blur={3}><Toples x={170} y={1800} c="#4b7ea3" /><Toples x={480} y={1850} c="#d9727a" /></Layer><Vignette />
    </AbsoluteFill>
  );
};
/** 5B: isi mulut dan tenggorokan */
export const S5B: React.FC<P> = ({ len = 45 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-120, 90, 1.05], [90, -20, 1.34]);
  return <AbsoluteFill><Biru f={f} cam={cam} /><Layer cam={cam} depth={1}><G x={520} y={690} s={1.3}><Profil jenis="monyet" f={f} otak={false} mangap={0.5 + Math.sin(f * 0.45) * 0.5} sorot={0.5 + Math.sin(f * 0.3) * 0.5} /></G></Layer><Vignette k={1.2} /></AbsoluteFill>;
};
/** 5C: ilmuwan kaget */
export const S5C: React.FC<P> = ({ len = 45 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [0, 40, 1.24], [0, 0, 1]), p = iv(f, [2, 9], [0, 0.85]);
  return (
    <AbsoluteFill><Lab f={f} cam={{ x: 0, y: 0, z: 1.2 }} blur={8} /><Layer cam={cam} depth={1}><G x={540} y={720} s={1.36}><G x={0} y={390}><Bust cloth={JAS.c}><path d="M-124 46Q0 120 124 46L40 380L0 460L-40 380Z" fill="#4b7ea3" stroke={INK} strokeWidth={9} /><path d="M-124 46L-210 200L-110 220L0 460M124 46L210 200L110 220L0 460" fill={JAS.c} stroke={INK} strokeWidth={9} /></Bust></G>
      <Kepala kacamata panic={p} px={0} py={0} f={f} /><g opacity={0.5}>{[-86, 86].map((x) => <G key={x} x={x - 6} y={-34} s={0.16}><path d="M-60 -250C-206 -240 -262 -150 -250 -46C-244 20 -222 70 -228 130H88C150 240 244 234 268 194C290 88 262 46 160 -56C100 -206 14 -240 -60 -250Z" fill="#6fc0ff" /></G>)}</g></G></Layer><Warnai c="#9fd4ff" o={0.35} /><Vignette k={1.2} />
    </AbsoluteFill>
  );
};
/** 6A: monyet angkat tangan */
export const S6A: React.FC<P> = ({ len = 32 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [50, 40, 1], [-40, 10, 1.1]), u = iv(f, [0, 8], [0, 1]);
  return (
    <AbsoluteFill><Lab f={f} cam={cam} blur={7} /><Layer cam={cam} depth={1}><G x={540} y={1330} s={1.24}><Monyet f={f} miring={Math.sin(f * 0.15) * 6 + 6} alis={1} px={0.3} lid={blink(f, [14])} tgn={[[[-260, -190], [-290, -330 - u * 30]], [[260, -190], [290, -330 - u * 30]]]} /></G>
      <Tanya x={190} y={420} s={210} r={-14 + Math.sin(f * 0.2) * 5} k={pop(f, 4)} /><Tanya x={850} y={400} s={230} r={12 - Math.sin(f * 0.2) * 5} k={pop(f, 9)} /></Layer><Vignette />
    </AbsoluteFill>
  );
};
/** 6B: otaknya */
export const S6B: React.FC<P> = ({ len = 26 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [0, 160, 1], [0, 20, 1.42], Easing.out(Easing.cubic)), k = pop(f, 2);
  return (
    <AbsoluteFill style={{ background: '#140a2c' }}><Layer cam={cam} depth={0.3}>{range(18).map((i) => <path key={i} transform={`rotate(${i * 20 + f * 0.5} 540 640)`} d="M540 640L460 -900H620Z" fill="#3b1c5c" opacity={0.7} />)}</Layer>
      <Layer cam={cam} depth={1}><G x={540} y={1010} s={1.75}><KepalaMonyet py={-1} alis={1} /></G><G x={540} y={600} s={1.35 * k}><Otak glow={1} /></G></Layer><Vignette k={1.3} />
    </AbsoluteFill>
  );
};
/** isi badan karakter kita */
const Isi: React.FC<{ f: number; tumbuh: number; getar: number }> = ({ f, tumbuh, getar }) => (
  <><G x={0} y={700}><Paru f={f} /></G>
    <Kabel f={f} tumbuh={tumbuh} dari={-60} ke={372} /><G x={0} y={-150} s={1.02}><OtakDepan f={f} /></G><G x={0} y={412} s={1.05}><PitaSuara f={f} getar={getar} /></G></>
);
/** 7A: karakter kita jadi transparan, isinya kelihatan */
export const S7A: React.FC<P> = ({ len = 48, k }) => {
  const f = useCurrentFrame(), a = k?.jalur ?? 20, cam = kam(f, len, [0, -210, 1.2], [0, 60, 1.12], Easing.inOut(Easing.quad)), sc = iv(f, [1, 17], [-440, 1000], Easing.linear);
  return (
    <AbsoluteFill><Kamar f={f} cam={{ ...cam, x: 120 }} blur={8} /><Warnai c="#3b4a86" o={0.6} />
      <Layer cam={cam} depth={1}><G x={540} y={640} s={1.32}>
        <Tembus batas={sc} organ={<Isi f={f} tumbuh={iv(f, [a, a + 12], [0, 1])} getar={f > a + 12 ? 1 : 0} />}><G x={0} y={390}><Bust cloth={KAOS.c} /></G><Kepala lid={blink(f, [22])} px={0} py={f > a ? 0.8 : -0.9} panic={0.05} /></Tembus>
        {sc < 960 && <g><rect x={-600} y={sc - 34} width={1200} height={68} fill="#8fe6ff" opacity={0.25} /><rect x={-600} y={sc - 6} width={1200} height={12} fill="#dff8ff" /></g>}
      </G></Layer><Vignette k={1.2} />
    </AbsoluteFill>
  );
};
/** 7B: leher dari dekat, sinyal sampai di pita suara lalu jadi suara */
export const S7B: React.FC<P> = ({ len = 45 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-130, -170, 1.02], [60, 20, 1.2]), m = 0.45 + Math.sin(f * 0.55) * 0.35;
  return (
    <AbsoluteFill><Miring r={-7}><Kamar f={f} cam={{ ...cam, x: 260 }} blur={10} /><Warnai c="#2c3a74" o={0.7} />
      <Layer cam={cam} depth={1}><G x={540} y={40} s={2.35}><Tembus batas={2000} organ={<Isi f={f} tumbuh={1} getar={1} />}><G x={0} y={390}><Bust cloth={KAOS.c} /></G><Kepala py={0.9} panic={m} /></Tembus></G>
        <Bunyi x={790} y={1010} f={f} s={1.5} /><Bunyi x={290} y={1010} r={180} f={f} s={1.5} /></Layer></Miring><Vignette k={1.2} />
    </AbsoluteFill>
  );
};
/** 8A: monyet dibikin transparan juga, kabelnya putus */
export const S8A: React.FC<P> = ({ len = 55 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-70, -90, 1.04], [40, 10, 1.24]), sc = iv(f, [0, 13], [-760, 60], Easing.linear);
  return (
    <AbsoluteFill><Hutan f={f} cam={cam} blur={8} /><Merahkan o={iv(f, [6, 14], [0, 1])} f={f} />
      <Layer cam={cam} depth={1}><G x={540} y={1330} s={1.42}>
        <Tembus warna="merah" batas={sc} organ={<>
          <G x={0} y={-100} s={0.42}><Paru f={f} /></G>
          <G x={0} y={-214} s={0.62}><PitaSuara f={f} /></G><Kabel f={f} putus dari={-500} ke={-250} /><G x={0} y={-540} s={0.62}><OtakDepan f={f} /></G>
        </>}><Monyet f={f} px={0} py={0.5} alis={0.8} lid={blink(f, [26])} tgn={[[[-190, -190], [-150, -60]], [[190, -190], [150, -60]]]} /></Tembus>
        {sc < 50 && <g><rect x={-460} y={sc - 28} width={920} height={56} fill="#8fe6ff" opacity={0.25} /><rect x={-460} y={sc - 5} width={920} height={10} fill="#dff8ff" /></g>}
      </G></Layer><Vignette k={1.2} />
    </AbsoluteFill>
  );
};
/** 8B: teriak tapi bukan kata */
export const S8B: React.FC<P> = ({ len = 58 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-110, 20, 1.03], [80, 0, 1.14]), m = Math.max(0.1, 0.55 + Math.sin(f * 0.6) * 0.45), a = Math.sin(f * 0.5) * 12;
  return (
    <AbsoluteFill><Hutan f={f} cam={cam} blur={4} /><Layer cam={cam} depth={1}>
      <path d="M-200 1220C200 1180 700 1250 1300 1170V1250C700 1330 200 1260 -200 1300Z" fill="#7a4f2b" stroke={INK} strokeWidth={11} /><path d="M-100 1244C260 1212 700 1284 1200 1212" stroke="#a87442" strokeWidth={11} fill="none" />
      <G x={450} y={1200} s={1.08}><Monyet f={f} mulut={m} alis={0.7} px={0.6} py={-0.2} miring={8 + a * 0.3} tgn={[[[-250, -330], [-250, -520 + a]], [[210, -180], [130, -40]]]} /></G>
      <Balon x={790} y={360} w={440} h={330} ekor={[580, 610]} k={pop(f, 5)}><path d={`M630 ${380 + a}C660 280 700 470 730 340S790 460 810 330S870 450 890 350S930 420 950 380M680 300C740 420 780 270 850 400S900 300 920 320`} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Balon>
    </Layer><Layer cam={cam} depth={1.4} blur={6}>{[[40, 130, 160], [1050, 1000, 200], [0, 1560, 230], [420, 1800, 210], [900, 1700, 240]].map(([x, y, r], i) => <Puff key={i} c={[[x, y, r], [x + 120, y + 60, r * 0.8]]} base="#1f4a2b" light="#2c6238" />)}</Layer><Vignette />
    </AbsoluteFill>
  );
};
/** 9: kok beo bisa */
export const S9: React.FC<P> = ({ len = 45, k }) => {
  const f = useCurrentFrame(), a = k?.bisa ?? 20, cam = kam(f, len, [-100, 40, 1.03], [80, 0, 1.2]);
  return (
    <AbsoluteFill><Yard f={f} cam={cam} blur={6} /><Layer cam={cam} depth={0.9}><G x={640} y={10} s={0.95}><PapanGantung f={f} /></G></Layer>
      <Layer cam={cam} depth={1}><path d="M-300 1206H1400" stroke={INK} strokeWidth={58} /><path d="M-300 1206H1400" stroke="#a87442" strokeWidth={40} /><path d="M-300 1196H1400" stroke="#c99a62" strokeWidth={9} />
        <G x={400} y={1184} s={1.42}><Beo f={f} miring={-8 + Math.sin(f * 0.17) * 8} paruh={buka(f, [a, a + 9], [a + 10, a + 20])} lid={blink(f, [12])} /></G>
        <Balon x={820} y={890} w={380} h={230} ekor={[730, 690]} k={pop(f, a)}><Teks x={820} y={922} s={98} c={INK}>halo</Teks></Balon></Layer><Layer cam={cam} depth={1.45} blur={5}>{[[60, 1780, 230], [420, 1880, 190], [960, 1760, 250]].map(([x, y, r], i) => <Puff key={i} c={[[x, y, r], [x + 150, y + 50, r * 0.8]]} base="#41692f" light="#6f9a45" />)}</Layer><Vignette />
    </AbsoluteFill>
  );
};
/** 10A: bagian khusus di otak beo */
export const S10A: React.FC<P> = ({ len = 55 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-120, 60, 1.02], [40, -40, 1.3]), g = 0.5 + Math.sin(f * 0.3) * 0.5;
  return (
    <AbsoluteFill><Biru f={f} cam={cam} /><Layer cam={cam} depth={1}><G x={400} y={740} s={2.7}><g stroke="#dff3ff" strokeLinejoin="round" strokeLinecap="round" strokeWidth={5}>
      <path d="M-104 170C-130 60 -112 -100 0 -106C60 -104 92 -74 96 -36C140 -40 184 -14 204 32C176 24 150 24 130 26L172 34C150 62 116 62 78 54C60 90 56 130 70 180Z" fill="#7fc3f0" fillOpacity={0.28} /><path d="M96 -36Q80 0 90 24L130 26M90 24L78 54" fill="none" />
      <circle cx={52} cy={-30} r={17} fill="#0b2347" /><circle cx={52} cy={-30} r={7} fill="#dff3ff" stroke="none" /></g>
      <g stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-72 40C-104 20 -98 -40 -66 -66C-34 -92 14 -86 24 -56C32 -28 10 6 -18 16C-26 40 -44 54 -72 40Z" fill="#f29bb4" /><path d="M-72 -20q18 -14 34 0t34 -6M-60 16q12 -10 26 -2" fill="none" stroke="#a84c6b" strokeWidth={4.500} />
        <circle cx={-22} cy={-42} r={24 + g * 12} fill="#ffd24a" stroke="none" opacity={0.35} /><ellipse cx={-22} cy={-42} rx={21} ry={16} fill="#ffd24a" /></g>
      <path d="M-22 -60C-24 -120 -10 -138 6 -146" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={`${iv(f, [8, 18], [0, 110])} 400`} /><path d="M-22 -60C-24 -120 -10 -138 6 -146" stroke="#ffd24a" strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={`${iv(f, [8, 18], [0, 110])} 400`} /></G>
      <G x={440} y={320} s={pop(f, 16)}><rect x={-190} y={-62} width={380} height={104} rx={18} fill="#fff4cf" stroke={INK} strokeWidth={10} /><Teks x={0} y={12} s={58} c={INK}>buat niru</Teks></G></Layer><Vignette k={1.2} />
    </AbsoluteFill>
  );
};
/** 10B: niru radio */
export const S10B: React.FC<P> = ({ len = 36 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [90, 0, 1.12], [-80, 0, 1.04]), gel = (x: number, c: string, d: number) => <G x={x} y={0}>{range(6).map((i) => { const h = 34 + Math.abs(Math.sin((f - d) * 0.35 + i * 1.3)) * 120; return <g key={i} strokeLinecap="round"><path d={`M${i * 34} ${-h / 2}v${h}`} stroke={INK} strokeWidth={29} /><path d={`M${i * 34} ${-h / 2}v${h}`} stroke={c} strokeWidth={15} /></g>; })}</G>;
  return (
    <AbsoluteFill><Warung f={f} cam={cam} blur={6} /><Layer cam={cam} depth={1}><g stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d="M-300 1200H1500V1290H-300Z" fill="#c98f52" /><path d="M-300 1290H1500V2300H-300Z" fill="#8a5a30" />
      <path d="M130 900L60 640" strokeWidth={20} /><path d="M130 900L60 640" stroke="#d5dde0" strokeWidth={8} /><rect x={50} y={890} width={400} height={310} rx={26} fill="#c9452f" /><circle cx={180} cy={1050} r={98} fill="#3a2a2a" /><circle cx={180} cy={1050} r={52 + Math.sin(f * 1.3) * 7} fill="#6b5a56" strokeWidth={8} /><rect x={304} y={940} width={114} height={66} rx={8} fill="#ffe9a8" strokeWidth={7} /><circle cx={336} cy={1090} r={26} fill="#f3ead2" strokeWidth={7} /><circle cx={396} cy={1090} r={26} fill="#f3ead2" strokeWidth={7} /></g>
      <G x={760} y={1196} s={1.12} fx><Beo f={f} miring={Math.sin(f * 0.35) * 7} paruh={0.5 + Math.sin(f * 0.7) * 0.5} /></G>
      <G x={110} y={690}>{gel(0, '#ff9b6a', 0)}</G><G x={420} y={370}>{gel(0, '#ff9b6a', 6)}</G></Layer><Layer cam={cam} depth={1.3} blur={2}><Toples x={150} y={1800} c="#e8b53a" /><Toples x={440} y={1840} c="#4f9a6a" /><Toples x={900} y={1810} c="#d8462f" /></Layer><Vignette />
    </AbsoluteFill>
  );
};
/** 11A: nyerah di teras */
export const S11A: React.FC<P> = ({ len = 32 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-70, -70, 1.16], [50, 20, 1.04]), h = iv(f, [0, 12], [0, 1]);
  return (
    <AbsoluteFill><Teras f={f} cam={cam} blur={3} /><Layer cam={cam} depth={1}><Shadow x={540} y={1296} rx={380} ry={40} />
      <G x={540} y={1590} s={1.2}><Orang sila f={f} miring={-9} nunduk={-4 - h * 12} muka={{ lid: Math.max(0.45, blink(f, [18])), px: 0.6, py: 0.7 }} tangan={[{ siku: [-214, -462], tuju: [-196, -340], tgn: 'buka', putar: 6 }, { siku: [214, -462], tuju: [196, -340], tgn: 'buka', putar: -6 }]} /></G></Layer><Layer cam={cam} depth={1.4} blur={5}>{[[40, 1790, 230], [980, 1770, 240]].map(([x, y, r], i) => <Puff key={i} c={[[x, y, r], [x + 90, y + 60, r * 0.8]]} base="#41692f" light="#6f9a45" />)}</Layer><Vignette />
    </AbsoluteFill>
  );
};
/** 11B: dari balik kepala, kucing lewat */
export const S11B: React.FC<P> = ({ len = 45 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-60, 10, 1], [60, 0, 1.06], Easing.linear);
  return (
    <AbsoluteFill><Yard f={f} cam={cam} blur={2} /><Layer cam={cam} depth={1}><Shadow x={330 + f * 5} y={1205} rx={270} ry={24} /><G x={330 + f * 5} y={1200} s={0.92}><KucingJalan f={f} px={0.2} pupil={0.2} lid={Math.max(0.25, blink(f, [20]))} /></G></Layer>
      <Layer cam={cam} depth={1.35} blur={2}><G x={900} y={1560} s={1.15} r={-4 + f * 0.12}><g stroke={INK} strokeWidth={12} strokeLinejoin="round">
        <Tubuh inti={[{ d: 'M-100 150H100V420H-100Z', c: KULIT.c }, { d: 'M-112 360C-240 400 -420 440 -470 620V1200H470V620C420 440 240 400 112 360Q0 420 -112 360Z', c: KAOS.c }]}><path d="M-116 362Q0 424 116 362" stroke={INK} strokeWidth={24} fill="none" /><path d="M-116 362Q0 424 116 362" stroke={KAOS.l} strokeWidth={12} fill="none" /></Tubuh>
        {[-1, 1].map((s) => <path key={s} d={`M${s * 186} -60C${s * 250} -92 ${s * 268} -10 ${s * 240} 40C${s * 226} 74 ${s * 200} 74 ${s * 186} 60Z`} fill={KULIT.c} />)}
        <path d="M-190 60C-222 -120 -200 -300 -60 -336L-40 -372L-8 -340L30 -378L52 -334C200 -300 222 -120 190 60C178 160 120 230 0 236C-120 230 -178 160 -190 60Z" fill="#2b2420" /><path d="M-110 -240C-60 -290 20 -296 70 -270M-140 -60C-130 20 -110 90 -80 140M120 -80C126 0 110 80 84 136" stroke="#5a4c42" fill="none" strokeLinecap="round" /></g></G></Layer>
      <Vignette />
    </AbsoluteFill>
  );
};
/** 12A: dua kucing diam-diaman di genteng */
export const S12A: React.FC<P> = ({ len = 70 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-30, 40, 1.06], [30, 0, 0.98]), l = Math.sin(f * 0.09);
  return (
    <AbsoluteFill><Genteng f={f} cam={cam} /><Layer cam={cam} depth={1}>
      <G x={300} y={1262} s={0.9}><KucingDuduk f={f} px={0.95} py={0.1} miring={5} pupil={0.4} lid={Math.max(0.3, blink(f, [18, 52]))} angkat={0} /></G>
      <G x={790} y={1262} s={0.9} fx><KucingDuduk w={ABU} f={f + 20} px={0.95} py={0.1 + l * 0.2} miring={5} pupil={0.4} lid={Math.max(0.36, blink(f, [30]))} /></G></Layer>
      <Warnai c="linear-gradient(#b7a4ee,#e3a8b8)" o={0.35} /><Vignette />
    </AbsoluteFill>
  );
};
/** 12B: kucing dongak dan ngeong ke kamu di dapur */
export const S12B: React.FC<P> = ({ len = 52, k }) => {
  const f = useCurrentFrame(), a = k?.manusia ?? 30, cam = kam(f, len, [0, 40, 1], [10, 10, 1.05]), m = buka(f, [2, 18], [a, a + 18]);
  return (
    <AbsoluteFill><Miring r={3}><Dapur f={f} cam={cam} blur={5} />
      <Layer cam={cam} depth={0.9}><Shadow x={765} y={1236} rx={180} ry={24} /><G x={765} y={1226} s={0.92}><Orang f={f} miring={-12} nunduk={-12} muka={{ px: -0.9, py: 0.8, lid: 0.15, panic: 0.12 }} tangan={[{ siku: [-206, -440], tuju: [-112, -452], tgn: 'genggam', putar: 24 }, { siku: [212, -452], tuju: [150, -350], tgn: 'kepal', putar: -14 }]} alat={<g stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M-170 -500H-26L-48 -424H-148Z" fill="#c9452f" /><path d="M-170 -500Q-98 -548 -26 -500Z" fill="#b98a4e" /></g>} /></G></Layer>
      <Layer cam={cam} depth={1.06}><Shadow x={345} y={1300} rx={240} ry={34} /><G x={345} y={1290} s={1}><KucingDuduk f={f} miring={9 + Math.sin(f * 0.12) * 2} px={0.75} py={-0.9} pupil={0.85} ngeong={m} lid={blink(f, [24])} /></G><Bunyi x={530} y={720} r={-24} f={f} s={0.6} /></Layer></Miring><Vignette /></AbsoluteFill>
  );
};
/** 13A: ngeong ke pojok */
export const S13A: React.FC<P> = ({ len = 34 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [-90, 70, 1.02], [30, 0, 1.16]);
  return (
    <AbsoluteFill><Pojok f={f} cam={cam} /><Layer cam={cam} depth={1}><Shadow x={540} y={1300} rx={300} ry={34} /><G x={540} y={1296} s={1.1}><KucingDuduk belakang f={f} ekor={14} miring={Math.sin(f * 0.6) * 1.5} /></G><Bunyi x={540} y={500} r={-90} f={f} s={0.95} c="#d5dcff" /></Layer><Warnai c="linear-gradient(#a9b6ee,#9a9fd8)" o={0.5} /><Vignette k={1.1} /></AbsoluteFill>
  );
};
/** 13B: pojoknya kosong, lalu hantunya nongol bareng kilat merah */
export const S13B: React.FC<P> = ({ len = 45 }) => {
  const f = useCurrentFrame(), cam = kam(f, len, [0, 160, 1.1], [0, -40, 1.5], Easing.in(Easing.quad)), a = Math.round(len * 0.42), o = iv(f, [a, a + 5], [0, 1]), m = iv(f, [a, a + 2, a + 12, len], [0, 1, 0.75, 0.6]);
  return <Bahaya f={f} o={m}><Miring r={-3}><Pojok f={f} cam={cam} gerak={Math.sin(f * 0.12)} /><Layer cam={cam} depth={1}><G x={540} y={1215 - iv(f, [a, a + 7], [-60, 0])} s={0.9}><g opacity={o}><Hantu f={f} kaget={iv(f, [a + 2, a + 8], [0, 1])} /></g></G></Layer></Miring><Vignette k={1.3} /></Bahaya>;
};
/** 13C: muka kucing dari arah pojok, ada yang kepantul di mata. Berakhir persis di frame pertama film. */
export const S13C: React.FC<P> = ({ len = 50 }) => {
  const f = useCurrentFrame(), t = f - len + 1, o = iv(f, [len * 0.2, len * 0.55, len - 9, len - 7], [0, 0.95, 0.95, 0]), z = iv(f, [len - 6, len - 1], [1, 0]);
  return <MukaMalam t={t} lid={blink(f, [len - 11])} pupil={0.8 + 0.2 * z} py={-0.35 * z} bayangan={<g opacity={o} transform="translate(2 6)"><g transform="translate(0 40) scale(.105)"><Hantu f={0} polos /></g></g>} />;
};
