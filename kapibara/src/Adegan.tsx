/** Episode kapibara dan buaya. SA = "kamu" (kaos oranye), SB = temennya di perahu (peci, kemeja tosca). */
import React from 'react';
import { Sequence, useCurrentFrame } from 'remotion';
import { Papan, range, rnd } from './kit';
import { Frame } from './Scenes';
import { Baju, Lengan, Lgn, Orang } from './orang';
import { BawahAir, Gelembung, Kam, kata, naik, Panah, pop, S, SA, SB, useT } from './alat';
import { ABU, BETINA, Buaya, BuayaAtas, BuayaDepan, Bunga, Hati, HJ, Ikan, Kapi, KapiAtas, KapiDepan, ROTI, Telur, TUA } from './hewan';
import { Dayung, Haluan, PerahuAtas, PerahuDalam, PerahuSamping, Rawa, SungaiAtas, TengahSungai, TepiSungai } from './sungai';
import { Pakis } from './hutan';
import { Lapang } from './tempat';
import { Merah, Panik, santai } from './bahaya';
import { FILM_FRAMES, PANEL_START } from './filmData';

const X: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${Math.max(0.001, s)})`} strokeLinecap="round"><path d="M-74-74L74 74M74-74L-74 74" stroke="#6b160f" strokeWidth={78} /><path d="M-74-74L74 74M74-74L-74 74" stroke="#d8322a" strokeWidth={60} /></g>;
const PapanInfo: React.FC<{ y: number; h: number; children: React.ReactNode }> = ({ y, h, children }) => (
  <g>
    <ellipse cx={540} cy={1300} rx={440} ry={36} fill="url(#bay)" />
    {[200, 820].map((x) => <g key={x}><rect x={x} y={y - 46} width={62} height={1346 - y} rx={6} fill="#6e4526" /><rect x={x + 38} y={y - 46} width={24} height={1346 - y} fill="#553319" /></g>)}
    <rect x={76} y={y} width={928} height={h} rx={10} fill="#b98a52" stroke="#5e3d1e" strokeWidth={5} />
    {range(5).map((i) => <g key={i}><path d={`M78 ${y + ((i + 1) * h) / 6}H1002`} stroke="#7f5a30" strokeWidth={5} /><path d={`M${120 + i * 90} ${y + (i + 0.45) * (h / 6)}q180-16 ${360 + i * 20} 4`} stroke="#9c7140" strokeWidth={4} fill="none" /></g>)}
    {children}
  </g>
);
/** tangan megang dayung di samping badan */
const dayungKanan: Lgn = { siku: [146, -468], tuju: [184, -560], tgn: 'genggam', atas: true, putar: -20 };
const Kupu: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => { const t = useT(), k = 0.35 + 0.65 * Math.abs(S(t * 9)); return <g transform={`translate(${x} ${y}) scale(${s})`}>{[-1, 1].map((z) => <g key={z} transform={`scale(${z * k} 1)`}><path d="M2 0C20-44 66-48 62-14C60 6 26 8 2 4Z" fill="#f49a3c" stroke="#5b2c10" strokeWidth={4} /><path d="M2 4C24 8 48 20 38 40C26 54 8 30 2 10Z" fill="#f6c14e" stroke="#5b2c10" strokeWidth={4} /></g>)}<path d="M0-16V26" stroke="#2b1a10" strokeWidth={8} strokeLinecap="round" /><path d="M0-16Q-8-34-16-36M0-16Q8-34 16-36" stroke="#2b1a10" strokeWidth={3} fill="none" /></g>; };
/** orang dari atas, menghadap ke atas layar */
const OrangAtas: React.FC<{ b: Baju; x: number; y: number; s: number; dayung?: number }> = ({ b, x, y, s, dayung }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {dayung !== undefined && <g transform={`translate(20 -104) rotate(${70 + dayung * 14})`}><path d="M0-130V170" stroke="#c48f57" strokeWidth={15} strokeLinecap="round" /><path d="M-24 160H24L30 260Q0 290-30 260Z" fill="#a06a3c" stroke="#4c2d16" strokeWidth={3} transform="translate(0 0)" /></g>}
    {([-1, 1] as const).map((z) => <Lengan key={z} b={b} bahu={[z * 70, 0]} sisi={z} g={{ siku: [z * 132, -46], tuju: [z * (dayung === undefined ? 118 : 62), -120], tgn: dayung === undefined ? 'buka' : 'kepal' }} />)}
    <ellipse rx={104} ry={50} fill={b.baju[0]} /><path d="M20-49A104 50 0 0 1 20 49Q60 0 20-49Z" fill={b.baju[2]} opacity={0.6} />
    {b.peci ? <><ellipse cy={-6} rx={58} ry={54} fill={b.l.hair} /><ellipse cy={-8} rx={50} ry={44} fill="#22262e" /><path d="M-40-8Q0-26 40-8" stroke="#454c58" strokeWidth={5} fill="none" /></> : <><circle cy={-10} r={56} fill={b.l.hair} /><path d="M-36-30Q0-62 38-32M-30-2Q0-30 34-2M-20 24Q4 2 28 22" stroke={b.l.hairL} strokeWidth={6} fill="none" strokeLinecap="round" /></>}
  </g>
);

/* ---------- LOOP: satu gambar dari baris 13 nyambung ke baris 1 ---------- */
/** panjang adegan terakhir. Adegan pertama lanjut tepat dari frame sesudahnya, jadi gambar, kamera, air, dan awan nggak lompat waktu video muter ulang */
const AKHIR = FILM_FRAMES - PANEL_START[PANEL_START.length - 1];
const Belokan: React.FC = () => {
  const tau = (useCurrentFrame() - AKHIR) / 24, u = 1 / (1 + Math.exp(-(tau + 0.72) * 5)), sisa = Math.exp(-1.25 * (tau + 1.6));
  const g = 300 * sisa, z = 1.17 + 0.05 * tau, ay = S(tau * 2.2);
  return (
    <Frame>
      <g transform={`translate(${300 + tau * 8} ${880 + ay * 5}) rotate(${ay * 0.5}) scale(${z}) translate(-300 -880)`}>
        <TepiSungai k="lp" h={640} air={1100} geser={g * 0.5} pinggir={false}>
          <g transform={`translate(${g} 0)`}><Buaya k="lb" x={842} y={1062} s={0.84} flip kedip={0.4} /><Kapi k="lk" x={228} y={1084} s={0.86} duduk mata={[0.5, 0]} kunyah={S(tau * 9)} /></g>
        </TepiSungai>
        {/* rumpun di tikungan, kelewatan perahu ke kiri */}
        <g transform={`translate(${-1500 * u} 0)`}>{range(7).map((i) => <g key={i}><rect x={-120 + i * 190} y={-200} width={64} height={1400} fill={i % 2 ? '#4a3827' : '#5f4934'} /><Pakis k={`lq${i}`} x={-80 + i * 190} y={600 + (i % 3) * 120} s={1.25} n={9} c={['#1f4a2b', '#2f6b3c', '#4b8f43']} /></g>)}{range(8).map((i) => <Pakis key={i} k={`lr${i}`} x={-100 + i * 170} y={1190 + (i % 2) * 40} s={1.5} n={10} c={['#245430', '#34743f', '#5a9c4a']} />)}</g>
      </g>
      <Haluan r={ay * 1.1 + 5 * sisa * 0.8} dy={ay * 8} />
    </Frame>
  );
};
export const Tikungan: React.FC = () => <Belokan />;
export const LiatKapibara: React.FC = () => <Sequence from={-AKHIR} layout="none"><Belokan /></Sequence>;

/** perahu dan penumpangnya naik turun kena ombak, sambil jalan pelan */
const Ombak: React.FC<{ x: number; y: number; v?: number; children: React.ReactNode }> = ({ x, y, v = 26, children }) => { const t = useT(); return <g transform={`translate(${v * t} ${S(t * 3.2) * 14}) rotate(${S(t * 2.7 + 1) * 1.7} ${x} ${y})`}>{children}</g>; };
/* ---------- 1 ---------- */
export const SebelahBuaya: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.08} fx={560} fy={960} dx={-34}>
      <TepiSungai k="sb" h={560} air={1290} rimbun pinggir={false}>
        <Buaya k="sbb" x={330} y={1130} s={1.28} kedip={0.4 + 0.5 * naik(t, 0.7, 0.1) * (1 - naik(t, 0.85, 0.1))} />
        <Kapi k="sbk" x={420} y={1262} s={1.25} duduk mata={[0.6, 0.1]} kunyah={S(t * 9)} angguk={S(t * 2.5) * 3} />
      </TepiSungai>
    </Kam></Frame>
  );
};
/* ---------- 2 ---------- */
export const AtasPerahu: React.FC = () => {
  const t = useT(), a = S(t * 2.6);
  return (
    <Frame><Kam laju={0.05} fy={900} dx={38}>
      <TengahSungai k="ap" gaya="bukit" h={560} geser={-t * 26}>
        <g transform="translate(760 664)"><Kapi k="apk" x={-70} y={0} s={0.24} duduk /><Buaya k="apb" x={80} y={4} s={0.26} /></g>
        <g transform={`translate(${t * 34} ${a * 8}) rotate(${a * 1.4} 480 1200)`}>
          <PerahuDalam x={470} y={1178} s={1.08} />
          <Orang b={SB} x={270} y={1370} s={0.8} kaki={null} bayang={false} mulut="senyum" hadap={0.6} mata={[0.8, 0]} alat={<Dayung x={184} y={-566} r={8 + a * 5} />} tangan={[santai(-1), dayungKanan]} />
          <Orang b={SA} x={620} y={1370} s={0.8} kaki={null} bayang={false} mulut="ngap" hadap={0.8} mata={[0.9, -0.2]} tangan={[santai(-1), { siku: [150, -480], tuju: [214, -556], tgn: 'tunjuk', atas: true }]} />
          <PerahuSamping x={470} y={1178} s={1.08} logo />
        </g>
      </TengahSungai>
    </Kam></Frame>
  );
};
export const MauTeriak: React.FC = () => {
  const t = useT(), g = naik(t, 0.15, 0.35), n = S(t * 22) * 1.5 * g, m = t > kata('2B', 'teriak', 0.6);
  return (
    <Frame><Kam laju={0.09} fy={820} dx={-20} goyang={0}>
      <TengahSungai k="mt" gaya="kelapa" h={620} geser={-60}>
        <Kapi k="mtk" x={940} y={722} s={0.4} duduk flip />
        <Ombak x={540} y={1300} v={18}>
        <PerahuDalam x={900} y={1416} s={2} />
        <Orang b={SA} x={520} y={1850 - g * 10} s={1.62} kaki={null} bayang={false} mulut={m ? 'teriak' : 'kembung'} hadap={0.35} mata={[0.8, 0]} miring={n - 2} tangan={([-1, 1] as const).map((q) => ({ siku: [q * (118 + 32 * g), -424 - 52 * g], tuju: [q * (112 - 26 * g), -330 - 226 * g], tgn: 'buka', atas: true, putar: q * -4 })) as [Lgn, Lgn]} />
        <PerahuSamping x={900} y={1416} s={2} />
        </Ombak>
        {m && <path d="M712 640L790 600M728 720H820M712 800L790 842" stroke="#fff3c4" strokeWidth={14} strokeLinecap="round" opacity={0.6 + 0.4 * S(t * 30)} />}
      </TengahSungai>
    </Kam></Frame>
  );
};
/* ---------- 3 ---------- */
export const JanganDulu: React.FC = () => {
  const t = useT(), g = naik(t, 0.02, 0.18), w = S(t * 14) * 5 * g;
  return (
    <Frame><Kam laju={0.12} fx={600} fy={760} dx={16}>
      <TengahSungai k="jd" gaya="bambu" h={680} geser={80}>
        <Ombak x={540} y={1300} v={-20}>
        <PerahuDalam x={860} y={1454} s={2.1} />
        <Orang b={SB} x={470} y={1960} s={1.8} kaki={null} bayang={false} mulut="meringis" hadap={0.2} mata={[0.4, 0]} miring={w * 0.5} tangan={[santai(-1), { siku: [150, -478], tuju: [150 + w, -478 - 100 * g + 8], tgn: 'buka', atas: true }]} />
        <PerahuSamping x={860} y={1454} s={2.1} />
        </Ombak>
      </TengahSungai>
      <X x={830} y={560} s={pop(t, 0.12) * 0.8} />
    </Kam></Frame>
  );
};
export const GakNiat: React.FC = () => {
  const t = useT(), m = naik(t, 0.1, 0.6) * (1 - naik(t, 1.15, 0.5));
  return (
    <Frame><Kam laju={0.06} fy={900} dx={24} dy={-10}>
      <TepiSungai k="gn" h={600} air={1300} pinggir={false}>
        <BuayaDepan k="gnb" x={540} y={1200} s={1.42} mangap={m * 0.75} kedip={0.55 + m * 0.45} miring={S(t * 1.6) * 3} />
      </TepiSungai>
      <Kupu x={540 + S(t * 2.3) * 170} y={650 + S(t * 3.1) * 60} s={1.15} />
      <g fill="#fdfbea" stroke="#54613a" strokeWidth={5} fontFamily="Sub" fontWeight={900} paintOrder="stroke">{[0, 1, 2].map((i) => { const u = (t * 0.7 + i / 3) % 1; return <text key={i} x={800 + u * 90} y={760 - u * 240} fontSize={56 + u * 50} opacity={S(u * 3.14)}>z</text>; })}</g>
    </Kam></Frame>
  );
};
/* ---------- 4 ---------- */
export const LimaPuluh: React.FC = () => {
  const t = useT(), u = naik(t, kata('4A', 'lima', 1.9) - 1.1, 1.2), a = -120 + 200 * u + S(t * 14) * 5 * (1 - naik(t, 1.2, 0.6)) * u;
  return (
    <Frame><Kam laju={0.05} fy={900} dx={-26}>
      <TepiSungai k="lh" gaya="bukit" h={640} air={1420} m="pagi" pinggir={false}>
        <ellipse cx={540} cy={1256} rx={400} ry={36} fill="url(#bay)" />
        <path d="M760 1200V600H820V1200Z" fill="#8c979b" /><path d="M796 1200V600H820V1200Z" fill="#6b767a" />
        <path d="M170 1176H850V1214H170Z" fill="#c9503a" /><path d="M170 1200H850V1214H170Z" fill="#8f3322" /><path d="M210 1214H810L840 1256H180Z" fill="#7d898d" />
        <circle cx={790} cy={520} r={176} fill="#c9503a" /><circle cx={790} cy={520} r={152} fill="#fdf8e8" stroke="#8f3322" strokeWidth={5} />
        {range(7).map((i) => { const q = ((-120 + i * 40 - 90) * Math.PI) / 180, c = Math.cos(q), s = Math.sin(q); return <g key={i}><path d={`M${790 + c * 140} ${520 + s * 140}L${790 + c * 118} ${520 + s * 118}`} stroke="#3a2a22" strokeWidth={7} /><text x={790 + c * 92} y={520 + s * 92 + 13} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={36} fill={i === 5 ? '#c5301f' : '#3a2a22'}>{i * 10}</text></g>; })}
        <text x={790} y={620} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={40} fill="#3a2a22">kg</text><g transform={`translate(790 520) rotate(${a})`}><path d="M-8 20L0-120L8 20Z" fill="#d8322a" /><circle r={16} fill="#3a2a22" /></g>
        <Kapi k="lhk" fase={u > 0.98 ? undefined : t * 7} x={400 + 40 * u} y={1180 + (1 - u) * -6} s={1.32} mata={[0.6, -0.8]} angguk={-6 * u + S(t * 5) * 4} kunyah={S(t * 9)} />
      </TepiSungai>
    </Kam></Frame>
  );
};
export const GigiTajam: React.FC = () => {
  const t = useT(), g = naik(t, kata('4B', 'gigi', 0.25) - 0.1, 0.3), k = naik(t, 1.0, 0.6);
  return (
    <Frame><Kam laju={0.09} fy={940} dy={-14}>
      <TepiSungai k="gt" gaya="bambu" h={760} air={1700} m="pagi" pinggir={false}>
        <KapiDepan x={540} y={840 + S(t * 6.5) * 12} s={2.25} gigi={g} miring={S(t * 5) * 5} mata={[S(t * 2) * 0.6, 0]} />
      </TepiSungai>
      <g transform={`translate(${470 + k * 150} 1130) scale(${S(k * 3.14) * 2.4})`}><path d="M0-40L8-8L40 0L8 8L0 40L-8 8L-40 0L-8-8Z" fill="#fff" /></g>
    </Kam></Frame>
  );
};
/* ---------- 5 ---------- */
export const MakanIkan: React.FC = () => {
  const t = useT(), g = kata('5A', 'ikan', 1.2), u = naik(t, g - 0.35, 0.4), h = naik(t, g + 0.02, 0.06);
  return (
    <Frame><Kam laju={0.06} fx={600} fy={860} dx={-34}>
      <rect width={1080} height={400} fill="#bfe3ee" /><BawahAir y={250} id="mi" />
      {range(6).map((i) => <path key={i} d={`M${i * 220 - 40} 1960Q${i * 220 + S(t * 2 + i) * 40} 1700 ${i * 220 - 20 + S(t * 2 + i) * 60} ${1480 + (i % 3) * 60}`} stroke="#2c6b4a" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.8} />)}
      {range(7).map((i) => <Ikan key={i} x={860 + (i % 3) * 120 + naik(t, g - 0.1, 0.8) * 420 + S(t * 3 + i) * 14} y={560 + i * 105} s={0.62 + (i % 3) * 0.14} c={i % 2 ? ['#d9a45a', '#a66f2c'] : undefined} />)}
      <Buaya k="mib" x={300 + u * 130} y={960 + S(t * 3) * 12} s={1.12} bayang={false} renang fase={t * 7} mangap={h ? 0.42 - 0.12 * Math.abs(S((t - g) * 9)) : 0.3 + u * 0.75} r={-3} ekor={S(t * 7) * 12} isi={h > 0 && <Ikan x={372} y={-74} s={0.74} r={S(t * 26) * 7} />} />
      {!h && <Ikan x={850} y={858} s={1.05} />}
      <Gelembung k="mig" n={16} x={[560, 900]} y={[300, 900]} />
    </Kam></Frame>
  );
};
export const LebihGampang: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.07} fy={900} dx={20}>
      <TengahSungai k="lg" gaya="kelapa" h={600}>
        <BuayaDepan k="lgb" air x={530 + S(t * 6) * 22} y={1200 + S(t * 4) * 12} s={1.5} mangap={0.5 - Math.abs(S(t * 7)) * 0.05} kedip={0.4} lirik={0.9} miring={-3 + S(t * 9) * 5} gigit={<g transform="scale(2.9 1.7)"><Ikan x={0} y={0} s={1} r={S(t * 14) * 2} /></g>} />
      </TengahSungai>
    </Kam></Frame>
  );
};
/* ---------- 6 ---------- */
export const KamuPikir: React.FC = () => {
  const t = useT(), k = t > 0.75 && t < 0.86;
  return (
    <Frame><Kam laju={0.08} fy={800} dx={-22}>
      <TengahSungai k="kpk" gaya="bukit" h={700} geser={40}>
        <Ombak x={540} y={1300} v={26}>
        <PerahuDalam x={70} y={1421} s={2} />
        <Orang b={SA} x={440} y={1880} s={1.66} kaki={null} bayang={false} mulut={t > 0.7 ? 'senyum' : 'datar'} hadap={0.4} mata={k ? [0, 0] : [0.7, -0.4]} miring={5} tangan={[santai(-1), { siku: [134, -462], tuju: [56, -540], tgn: 'kepal', atas: true }]} />
        <PerahuSamping x={70} y={1421} s={2} />
        </Ombak>
        {[[660, 640, 20], [720, 570, 32]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r * pop(t, 0.25 + i * 0.12)} fill="#fffdf4" />)}
        <g transform={`translate(800 400) scale(${pop(t, 0.5)})`}><path d="M-150 60C-200 40-190-40-130-50C-120-120-20-130 10-90C60-130 150-100 146-40C200-20 190 60 130 66C100 110-110 110-150 60Z" fill="#fffdf4" /><Kapi k="kpb" x={-60} y={52} s={0.34} duduk bayang={false} /><Buaya k="kpc" x={66} y={54} s={0.2} flip bayang={false} /></g>
      </TengahSungai>
    </Kam></Frame>
  );
};
export const Temenan: React.FC = () => {
  const t = useT(), a = Math.abs(S(t * 5));
  return (
    <Frame><Kam laju={0.05} fy={880} dx={30}>
      <defs><linearGradient id="mimpi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7a9c0" /><stop offset=".5" stopColor="#fbd8c9" /><stop offset="1" stopColor="#fdf1cf" /></linearGradient></defs>
      <rect width={1080} height={1920} fill="url(#mimpi)" />
      {[620, 560, 500, 440, 380].map((r, i) => <path key={r} d={`M${540 - r} 1100A${r} ${r} 0 0 1 ${540 + r} 1100`} stroke={['#ee7f7a', '#f5b45f', '#f6dd6e', '#8fcf8a', '#7fb6df'][i]} strokeWidth={60} fill="none" opacity={0.75} />)}
      <path d="M-200 1130Q200 1040 540 1100T1300 1090V2000H-200Z" fill="#a8d673" />{range(12).map((i) => <Bunga key={i} x={60 + i * 122 - t * 90} y={1270 + (i % 3) * 210} s={1.5} c={i % 2 ? '#fff3f6' : '#ee5f86'} />)}
      <g transform={`translate(${-20 + t * 40} ${-a * 12})`}>
        <Buaya k="tmb" x={520} y={1250 + a * 12} s={1.05} kedip={0.8} ekor={S(t * 8) * 8} fase={t * 7} />
        <Kapi k="tmk" x={505} y={1120} s={0.6} duduk nunggang bayang={false} kedip={0.9} angguk={S(t * 10) * 5} />
      </g>
      {range(7).map((i) => { const u = (t * 0.55 + i / 7) % 1; return <Hati key={i} x={150 + i * 130 + S(t * 3 + i) * 20} y={820 - u * 440} s={0.6 + (i % 3) * 0.25} o={S(u * 3.14)} />; })}
    </Kam></Frame>
  );
};
/* ---------- 7 ---------- */
export const Enggak: React.FC = () => <Frame><Panik b={SA} mulai={kata('7A', 'enggak', 0.45) - 0.04} lihat={[-0.6, 0.2]} latar={<TengahSungai k="eg" gaya="bambu" h={760} />} /></Frame>;
const Bayi: React.FC<{ x: number; y: number; t: number; s?: number; kaget?: boolean }> = ({ x, y, t, s = 0.36, kaget }) => <g>{[0, 1, 2].map((i) => <Kapi key={i} k={`by${i}`} anak x={x - i * 200 * (s / 0.36)} y={y + (i % 2) * 12 - Math.abs(S(t * 9 + i)) * 8} s={s * (1 - i * 0.05)} fase={kaget ? undefined : t * 9 + i} kaget={kaget} kedip={0.2} />)}</g>;
export const AnakKapibara: React.FC = () => {
  const t = useT(), g = kata('7B', 'tetap', 0.95), u = naik(t, g - 0.25, 0.5), v = naik(t, g + 0.1, 1.1), j = Math.min(t, g);
  return (
    <Frame><Kam laju={0.1} fy={980} dy={-18}>
      <TepiSungai k="ak" h={540} air={960} gaya="alang" pinggir={false}>
        <Kapi k="aki" x={690 + j * 70} y={890} s={0.72} fase={t > g ? undefined : t * 7} kaget={t > g} kedip={0.3} />
        <Bayi x={440 + j * 70} y={924} t={j} s={0.38} kaget={t > g} />
      </TepiSungai>
      {u > 0 && <><clipPath id="akc"><rect x={-300} y={-300} width={1700} height={1564} /></clipPath><g clipPath="url(#akc)"><BuayaDepan k="bdb" air x={520} y={1640 - u * 390 - v * 10} s={0.82 + v * 0.2} kedip={0.22} /></g></>}
      <Merah t0={g} sisa={0.3} puncak={0.55} />
    </Kam></Frame>
  );
};
/* ---------- 8 ---------- */
export const DatangBetina: React.FC = () => {
  const t = useT(), u = naik(t, 0, 1.4), k = t > 1 && t < 1.12;
  return (
    <Frame><Kam laju={0.055} fy={960} dx={22}>
      <TepiSungai k="db" gaya="kelapa" h={620} air={1300} m="sore" pinggir={false}>
        <Buaya k="dbj" x={190} y={960} s={0.58} />
        <Buaya k="dbb" x={1130 - u * 420} y={1250} s={0.96} w={BETINA} flip bunga fase={t * 7} kedip={k ? 1 : 0.25} />
        {[0, 1, 2].map((i) => { const q = (t * 0.7 + i / 3) % 1; return <Hati key={i} x={470 + i * 50} y={900 - q * 260} s={0.7} o={S(q * 3.14)} />; })}
      </TepiSungai>
    </Kam></Frame>
  );
};
/** janur kuning melengkung */
const Janur: React.FC<{ x: number; flip?: boolean }> = ({ x, flip }) => { const t = useT(), g = S(t * 2) * 8; return <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`} fill="none" strokeLinecap="round"><path d={`M0 1240C-10 800 10 480 ${120 + g} 420Q220 400 ${230 + g} 560`} stroke="#8f9c3a" strokeWidth={16} />{range(13).map((i) => { const u = i / 12, a = 40 + u * 190, b = 470 - S(u * 3.14) * 60 + u * u * 90; return <path key={i} d={`M${a} ${b}q${-10 + g} 60 ${g * 0.6} ${120 + (i % 3) * 26}`} stroke={i % 2 ? '#f0d74a' : '#d9b92c'} strokeWidth={11} />; })}</g>; };
const Meja: React.FC<{ y: number }> = ({ y }) => <g><path d={`M40 ${y}H1040V${y + 720}H40Z`} fill="#c8322f" /><path d={`M40 ${y}H1040V${y + 40}H40Z`} fill="#e9c14c" />{range(11).map((i) => <path key={i} d={`M${40 + i * 91} ${y + 38}h91q-10 62-45 70q-36-8-46-70Z`} fill={i % 2 ? '#e9c14c' : '#2f8a57'} />)}{range(8).map((i) => <path key={i} d={`M${110 + i * 124} ${y + 120}q14 300 0 600`} stroke="#96211f" strokeWidth={9} fill="none" opacity={0.6} />)}</g>;
const Kawinan: React.FC<{ k: string; children?: React.ReactNode }> = ({ k, children }) => <Lapang k={k} h={760} isi="panggung" m="pagi"><path d="M-300-300H1400V250Q1230 330 1060 250Q890 340 720 250Q540 340 360 250Q190 340 20 250Q-140 330-300 250Z" fill="#e9c14c" /><path d="M-300-300H1400V190Q1230 270 1060 190Q890 280 720 190Q540 280 360 190Q190 280 20 190Q-140 270-300 190Z" fill="#2f8a57" /><Janur x={70} /><Janur x={1010} flip />{children}</Lapang>;
const Nampan: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={4} rx={560} ry={52} fill="#a57b28" /><ellipse cy={-8} rx={560} ry={50} fill="#f2d277" /><ellipse cy={-10} rx={510} ry={38} fill="#fff6dc" /></g>;
/** pengantin Betawi: hiasan digambar di atas Orang (satuan orang, pusat kepala 0,-660) */
const EMAS = '#f2c84b', TUAEMAS = '#a8761c';
const Teratai: React.FC = () => <g>{range(7).map((i) => { const a = -78 + i * 26; return <path key={i} transform={`translate(0 -586) rotate(${a})`} d="M-17 20Q-22 62 0 84Q22 62 17 20Z" fill={EMAS} stroke={TUAEMAS} strokeWidth={3} />; })}{range(7).map((i) => <circle key={i} transform={`translate(0 -586) rotate(${-78 + i * 26})`} cy={56} r={6} fill="#d8322a" />)}<path d="M-46-578Q0-548 46-578" stroke={EMAS} strokeWidth={14} fill="none" strokeLinecap="round" /></g>;
const HiasPria: React.FC = () => <g><Teratai /><path d="M-10-500V-330M10-500V-330" stroke={EMAS} strokeWidth={6} /><g transform="translate(0 -660)"><path d="M-66-38C-80-104-40-138 4-138C52-138 82-100 66-38Q0-66-66-38Z" fill="#f8f1dc" stroke="#b9a878" strokeWidth={3} /><path d="M-66-46Q0-100 66-62M-68-68Q-4-126 62-92M-58-96Q0-138 44-118" stroke="#cdbd8c" strokeWidth={6} fill="none" /><path d="M-68-36Q0-66 68-36L66-54Q0-84-66-54Z" fill={EMAS} stroke={TUAEMAS} strokeWidth={2} /><path d="M0-62L14-84L0-108L-14-84Z" fill="#d8322a" stroke={EMAS} strokeWidth={5} /></g></g>;
const MERAH: Baju['baju'] = ['#c22a30', '#dd4a48', '#8f1a22', '#5e1015'];
const PRIA: Baju = { ...SA, baju: MERAH, celana: ['#a8222a', '#7d161d', '#5e1015'], panjang: true };
const LW = { skin: '#e0ac82', skinL: '#edc3a0', skinD: '#c58d66', tepi: '#8a5637', hair: '#1d1416', hairL: '#463436' };
const WANITA: Baju = { ...SA, l: LW, baju: MERAH, panjang: true };
/** Pengantin wanita, digambar sendiri: muka halus, bulu mata, bibir merah, siger, kerudung, kebaya berpinggang, buket. Satuan sama dengan Orang. */
const PengantinWanita: React.FC<{ x: number; y: number; s: number; miring?: number; kedip?: boolean }> = ({ x, y, s, miring = 0, kedip }) => {
  const t = useT(), e = S(t * 4);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* kerudung di belakang badan */}
      <path d={`M-52-742C-104-700-112-610-124-500C-134-410-${150 + e * 4}-300-${158 + e * 5}-210H${158 - e * 5}C${150 - e * 4}-300 134-410 124-500C112-610 104-700 52-742Q0-780-52-742Z`} fill="#e2606a" /><path d="M-78-690C-96-560-120-400-128-216M78-690C96-560 120-400 128-216M-104-600C-116-480-140-340-146-214M104-600C116-480 140-340 146-214" stroke="#b8323f" strokeWidth={4} fill="none" opacity={0.6} /><path d={`M-${158 + e * 5}-222H${158 - e * 5}`} stroke={EMAS} strokeWidth={14} />
      {/* leher dan kebaya */}
      <path d="M-19-612V-548Q0-530 19-548V-612Z" fill={LW.skinD} />
      <path d="M-24-562Q0-546 24-562C44-556 58-546 63-530C70-498 66-470 54-444C46-424 44-410 47-394C56-360 74-320 82-268L84-200H-84L-82-268C-74-320-56-360-47-394C-44-410-46-424-54-444C-66-470-70-498-63-530C-58-546-44-556-24-562Z" fill={MERAH[0]} stroke={MERAH[3]} strokeWidth={1.4} strokeOpacity={0.5} />
      <path d="M24-562C44-556 58-546 63-530C70-498 66-470 54-444C46-424 44-410 47-394C56-360 74-320 82-268L84-200H38C40-300 22-360 20-400C24-450 34-500 24-562Z" fill={MERAH[2]} opacity={0.55} />
      <path d="M-49-402Q0-384 49-402L52-376Q0-358-52-376Z" fill={EMAS} stroke={TUAEMAS} strokeWidth={2} />
      {range(9).map((i) => <circle key={i} cx={-56 + (i % 5) * 28} cy={-326 + Math.floor(i / 5) * 44 + (i % 2) * 14} r={6} fill={EMAS} opacity={0.9} />)}
      <g transform="translate(0 6) scale(.88 1)"><Teratai /></g>
      {([-1, 1] as const).map((z) => <Lengan key={z} b={WANITA} bahu={[z * 50, -522]} g={{ siku: [z * 92, -436], tuju: [z * 22, -396 + z * 5], tgn: 'genggam' }} sisi={z} />)}
      {/* buket */}
      <path d="M-9-404L-20-330H20L9-404Z" fill="#4b8f43" /><path d="M-13-372H13V-358H-13Z" fill="#fff3d2" />{[[-34, -428], [34, -430], [0, -462], [-20, -450], [22, -452], [0, -424]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b + 8}) scale(${0.85 + S(t * 3 + i) * 0.03})`}><circle r={21} fill={i % 2 ? '#fff6ea' : '#f58fa6'} stroke={i % 2 ? '#d9b9a0' : '#c2506c'} strokeWidth={2} /><path d="M-9 2Q-8-10 3-9Q12-6 8 4Q2 11-4 5Q-5-2 2-2" fill="none" stroke={i % 2 ? '#d9a98c' : '#c2506c'} strokeWidth={3} strokeLinecap="round" /></g>)}
      {/* kepala */}
      <g transform={`translate(0 -652) scale(.88) rotate(${miring} 0 60)`}>
        <path d="M-58 34C-74-40-60-104 0-108C60-104 74-40 58 34Q0 60-58 34Z" fill={LW.hair} />
        <path d="M-46-40C-49-10-47 12-41 30C-34 52-18 74 0 80C18 74 34 52 41 30C47 12 49-10 46-40C38-74-38-74-46-40Z" fill={LW.skin} stroke={LW.tepi} strokeWidth={1.2} strokeOpacity={0.45} /><path d="M46-40C49-10 47 12 41 30C34 52 18 74 0 80C16 60 28 40 27 12L30-50Z" fill={LW.skinD} opacity={0.4} />
        <path d="M-49-16C-52-58-28-76 0-78C28-76 52-58 49-16C42-40 26-52 0-56C-26-52-42-40-49-16Z" fill={LW.hair} />
        <ellipse cx={-28} cy={28} rx={12} ry={8} fill="#e8566c" opacity={0.42} /><ellipse cx={28} cy={28} rx={12} ry={8} fill="#e8566c" opacity={0.42} />
        {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 20 - 2} 0) scale(${z} 1)`}>
          <path d="M-13-25Q2-36 17-24" stroke={LW.hair} strokeWidth={3} fill="none" strokeLinecap="round" /><path d="M-14-5Q0-24 18-9L15-14Q2-26-14-5Z" fill="#d98a5a" opacity={0.7} />
          {kedip ? <path d="M-13 2Q2 11 16 0" stroke="#170c0a" strokeWidth={4} fill="none" strokeLinecap="round" /> : <><path d="M-13 3Q-4-13 6-12Q14-9 16 0Q8 11-1 11Q-9 9-13 3Z" fill="#fffaf0" /><circle cx={z * -4 + 1} cy={-0.5} r={8.6} fill="#5a3218" /><circle cx={z * -4 + 1} cy={-0.5} r={4.8} fill="#170c07" /><circle cx={z * -7 + 1} cy={-4} r={2.4} fill="#fff" /><path d="M-13 3Q-4-14 6-12.500Q14-10 16 0" stroke="#170c0a" strokeWidth={4} fill="none" strokeLinecap="round" /></>}
          <path d={kedip ? 'M10 5L17 11M15 2L24 6M4 7L8 14' : 'M8-12L14-20M13-8L22-15M16-2L26-6'} stroke="#170c0a" strokeWidth={3} strokeLinecap="round" />
        </g>)}
        <path d="M-1 12Q-6 25-2 27Q3 29 7 26" stroke={LW.skinD} strokeWidth={2.600} fill="none" strokeLinecap="round" />
        <path d="M-16 45Q-8 38-1 41Q6 38 15 45Q8 60 0 60Q-9 60-16 45Z" fill="#cf2438" stroke="#8c1524" strokeWidth={1.400} /><path d="M-12 46Q0 50 12 46Q0 54-12 46Z" fill="#fffaf0" />
        {/* siger dan kembang goyang */}
        {range(9).map((i) => <g key={i} transform={`translate(0 -52) rotate(${-64 + i * 16 + S(t * 5 + i) * 2})`}><path d="M0-40V-96" stroke={TUAEMAS} strokeWidth={4} /><circle cy={-102} r={11} fill={i % 2 ? '#e8415f' : EMAS} stroke={TUAEMAS} strokeWidth={2} /></g>)}
        <path d="M-58-40C-54-84-34-100 0-116C34-100 54-84 58-40Q0-78-58-40Z" fill={EMAS} stroke={TUAEMAS} strokeWidth={3} />{range(5).map((i) => <circle key={i} cx={-36 + i * 18} cy={-72 - (2 - Math.abs(i - 2)) * 7} r={6} fill="#d8322a" />)}
        {[-1, 1].map((z) => <g key={z}><path d={`M${z * 58}-36q${z * 10 + e * 3} 60 ${z * 4} 118`} stroke="#fff6ea" strokeWidth={9} strokeDasharray="1 11" strokeLinecap="round" fill="none" /><circle cx={z * 62} cy={88} r={8} fill="#e8415f" /><path d={`M${z * 46} 26v14`} stroke={TUAEMAS} strokeWidth={3} /><circle cx={z * 46} cy={46} r={7} fill={EMAS} stroke={TUAEMAS} strokeWidth={2} /></g>)}
      </g>
    </g>
  );
};
export const RotiBuaya: React.FC = () => {
  const t = useT(), n = S(t * 9) * 2;
  return (
    <Frame><Kam laju={0.09} fy={960} dx={18}>
      <Kawinan k="ls">
        <Orang b={SA} x={540 + S(t * 4) * 16} y={1960 - naik(t, 0.1, 0.5) * 34} s={1.62} mulut="ngap" mata={[S(t * 4) * 0.7, 0.9]} miring={n * 2.4} tangan={[santai(-1), santai(1)]} />
        <Meja y={1180} /><Nampan x={540} y={1190} s={1.05} />
        <Buaya k="lsa" x={100} y={1176} s={0.9} w={ROTI} bayang={false} gigi={false} /><Buaya k="lsb" x={990} y={1176} s={0.9} flip w={ROTI} bayang={false} gigi={false} />
        <path d="M200 1000q-20-40 0-76t0-76M880 1000q20-40 0-76t0-76" stroke="#fffdf0" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6 + 0.2 * S(t * 5)} />
      </Kawinan>
    </Kam></Frame>
  );
};
export const NikahanBetawi: React.FC = () => {
  const t = useT(), p = pop(t, kata('8C', 'setia', 1.4) - 0.1);
  return (
    <Frame><Kam laju={0.06} fy={900} dx={-24}>
      <Kawinan k="nb">
        <Papan x={540} y={390} s={1.1} r={S(t * 2.2) * 2} />
        <Orang b={PRIA} x={365 + S(t * 4) * 12} y={1440 + S(t * 8) * 5} r={S(t * 4) * 2} s={1.06} mulut="senyum" hadap={0.3} mata={[0.7, 0]} miring={2 + S(t * 4) * 4} tangan={[{ siku: [-116, -424], tuju: [-106, -326], tgn: 'kepal' }, { siku: [116, -424], tuju: [106, -326], tgn: 'kepal' }]}><HiasPria /><path d="M-16-622Q-6-630 3-625Q12-630 22-623Q12-618 3-620Q-7-617-16-622Z" fill="#2c1c17" /></Orang>
        <PengantinWanita x={715 + S(t * 4) * 12} y={1420 - S(t * 8) * 5} s={0.98} miring={-4 + S(t * 4) * 4} kedip={t > 1.1 && t < 1.25} />
        <Meja y={1190} /><Nampan x={540} y={1190} s={0.82} />
        <Buaya k="nba" x={320} y={1180} s={0.46} w={ROTI} bayang={false} gigi={false} /><Buaya k="nbb" x={770} y={1184} s={0.46} flip w={ROTI} bayang={false} gigi={false} />
        <Hati x={540} y={880 + S(t * 4) * 8} s={(1.7 + S(t * 8) * 0.12) * p} />
        {range(26).map((i) => { const v = rnd(`klv${i}`, 170, 290), Y = ((rnd(`kly${i}`, 0, 1300) + t * v) % 1300) + 180; return <path key={i} transform={`translate(${rnd(`klx${i}`, 0, 1080) + S(t * 3 + i) * 34} ${Y}) rotate(${t * 120 + i * 40})`} d="M-15 0Q0-17 17 0Q0 13-15 0Z" fill={['#f58fa6', '#fff3e4', '#f2c84b'][i % 3]} />; })}
      </Kawinan>
    </Kam></Frame>
  );
};
/* ---------- 9 ---------- */
export const DiAmerika: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.08} fy={820} dx={-40}>
      <Rawa k="da" h={760}>
        <g transform="translate(0 150)">
        <g transform={`rotate(${S(t * 2) * 1.2} 540 300)`}><path d="M330 470V330M750 470V330" stroke="#4d3018" strokeWidth={10} /><rect x={260} y={236} width={560} height={112} rx={12} fill="#2c6b4f" stroke="#f5efd8" strokeWidth={8} /><text x={540} y={312} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={62} fill="#fffbe9">LOUISIANA, AS</text></g>
        </g>
        <clipPath id="daA"><path d="M-400 0H1500V984Q1280 980 800 984T300 985T-400 985Z" /></clipPath><g clipPath="url(#daA)"><Buaya k="dab" x={140 + t * 80} y={1010} s={0.6} w={BETINA} bunga bayang={false} renang fase={t * 5} kedip={0.3} /></g>{range(3).map((i) => <path key={i} d={`M${-60 + t * 80 + i * 150 + S(t * 3 + i) * 10} ${986 + (i % 2) * 14}q70-10 150 0`} stroke="#d4ebf2" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />)}
        <BuayaDepan k="dac" air x={850 - t * 30} y={1200 + S(t * 3) * 10} s={0.95} w={TUA} kedip={0.3} lirik={-0.6} />
      </Rawa>
    </Kam></Frame>
  );
};
export const TujuhDariSepuluh: React.FC = () => {
  const t = useT(), g = kata('9B', 'tujuh', 0.4) - 0.1;
  return (
    <Frame><Kam laju={0.05} fy={860} dx={24}>
      <Rawa k="td" h={820}>
        <g transform="translate(540 1260) scale(.9) translate(-540 -1260)"><PapanInfo y={460} h={760}>
          {range(10).map((i) => { const on = i < 7, p = pop(t, g + i * 0.09), a = 310 + (i % 2) * 450, b = 584 + Math.floor(i / 2) * 142; return <g key={i}><Buaya k={`td${i}`} x={a} y={b} s={0.31} w={ABU} bayang={false} ekor={S(t * 7 + i) * 16} gigi={false} />{on && <g transform={`translate(${a} ${b}) scale(${p}) translate(${-a} ${-b})`}><Buaya k={`td${i}`} x={a} y={b} s={0.31} w={BETINA} bunga bayang={false} ekor={S(t * 7 + i) * 16} gigi={false} /><Hati x={a + 130} y={b - 84 + S(t * 6 + i) * 7} s={0.54 + S(t * 8 + i) * 0.07} /></g>}</g>; })}
        </PapanInfo></g>
      </Rawa>
    </Kam></Frame>
  );
};
export const BalikLagi: React.FC = () => {
  const t = useT(), u = naik(t, 0.1, 1.2), h = pop(t, 1.15);
  return (
    <Frame><Kam laju={0.07} fx={560} fy={960} dx={-18}>
      <Rawa k="bl" h={720}>
        <clipPath id="blA"><path d="M-400 0H1500V1190Q1280 1186 800 1190T300 1192T-400 1190Z" /></clipPath><g clipPath="url(#blA)">
        <Buaya k="blj" x={1090 - u * 105} y={1230 + S(t * 4) * 8} s={0.92} w={TUA} flip bayang={false} kedip={0.3} />
        <Buaya k="blb" x={-160 + u * 220} y={1244 + S(t * 4 + 1) * 8} s={0.86} w={BETINA} bunga bayang={false} renang fase={t * 6} kedip={0.3 + h * 0.4} />
        </g>{range(16).map((i) => <path key={i} d={`M${rnd(`blx${i}`, -40, 1000) + S(t * 2 + i) * 16} ${1214 + i * 42}q60-14 ${120 + i * 6} 0`} stroke="#d4ebf2" strokeWidth={5 + i * 0.4} fill="none" opacity={0.5} strokeLinecap="round" />)}
        <Hati x={490} y={860 + S(t * 5) * 12} s={(2.1 + S(t * 8) * 0.14) * h} />
      </Rawa>
    </Kam></Frame>
  );
};
/* ---------- 10 ---------- */
export const BedaBapak: React.FC = () => {
  const t = useT(), g = kata('10A', 'satu', 0.7) - 0.1, W = ['#f6efdc', '#cfe3c0', '#f3d3b2'];
  return (
    <Frame><Kam laju={0.06} fy={960} dy={-16} dx={-16}>
      <TepiSungai k="bb" gaya="bukit" h={620} air={1700} m="pagi" pinggir={false}>
        {[TUA, HJ, ABU].map((w, i) => <g key={i} transform={`translate(${245 + i * 300} 860) rotate(${S(t * 3.4 + i) * 5}) scale(${0.86 * pop(t, g + i * 0.14)})`}><circle r={150} fill="#fff6dc" stroke="#7a4c28" strokeWidth={12} /><clipPath id={`bapak${i}`}><circle r={150} /></clipPath><g clipPath={`url(#bapak${i})`}><BuayaDepan k={`bb${i}`} x={0} y={112} s={0.6} w={w} kedip={0.3} lirik={1 - i} /></g><circle r={156} fill="none" stroke="#7a4c28" strokeWidth={14} /><circle cx={104} cy={-104} r={46} fill={W[i]} stroke="#7a4c28" strokeWidth={6} /><text x={104} y={-86} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={52} fill="#5a3219">{i + 1}</text></g>)}
        <ellipse cx={540} cy={1296} rx={470} ry={50} fill="url(#bay)" /><path d="M90 1300C160 1170 330 1110 540 1110C750 1110 920 1170 990 1300Q540 1360 90 1300Z" fill="#6b4c2a" />
        {range(120).map((i) => { const a = rnd(`sr${i}`, 0, 3.14), q = rnd(`sq${i}`, 0.72, 1); return <path key={i} d={`M${540 + Math.cos(a) * 440 * q} ${1300 - S(a) * 176 * q}q${rnd(`sa${i}`, -50, 50)}-22 ${rnd(`sb${i}`, -90, 90)} ${rnd(`sc${i}`, -12, 20)}`} stroke={['#a5803f', '#7f9a3f', '#4f3619', '#c7a45a'][i % 4]} strokeWidth={9} fill="none" strokeLinecap="round" />; })}
        <ellipse cx={540} cy={1190} rx={300} ry={62} fill="#4a321a" />
        {[[330, 1176, -14, 0], [430, 1150, 6, 1], [540, 1142, -4, 2], [650, 1150, 8, 0], [750, 1176, 16, 1], [385, 1206, -8, 2], [492, 1206, 4, 0], [600, 1206, -5, 1], [702, 1210, 10, 2]].map(([a, b, r, j], i) => <Telur key={i} x={a} y={b - Math.abs(S(t * 6 + i * 1.3)) * 13} s={1.0} r={r + S(t * 7 + i * 2) * 9} c={W[j]}><text y={16} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={44} fill="#5a3219">{j + 1}</text></Telur>)}
        {range(30).map((i) => <path key={i} d={`M${250 + i * 20} ${1262 + (i % 3) * 8}q${rnd(`sd${i}`, -40, 40)}-24 ${rnd(`se${i}`, -70, 70)} -4`} stroke={['#a5803f', '#7f9a3f', '#c7a45a'][i % 3]} strokeWidth={9} fill="none" strokeLinecap="round" />)}
      </TepiSungai>
    </Kam></Frame>
  );
};
export const GontaGanti: React.FC = () => {
  const t = useT(), g = kata('10B', 'gonta-ganti', 1.3), u = naik(t, g - 0.1, 0.3), l = -0.95 + 1.9 * u;
  return (
    <Frame><Kam laju={0.065} fy={960} dx={20}>
      <TepiSungai k="gg" h={600} air={1330} m="sore" pinggir={false} rimbun={false}>
        {[90, 330, 760, 1010].map((x, i) => <g key={i} transform={`translate(${x} ${700 + (i % 2) * 20})`}><path d="M0-40V-360" stroke="#6b5038" strokeWidth={34} />{range(6).map((j) => <path key={j} d={`M0-70Q${-90 + j * 36} -60 ${-120 + j * 48} 30`} stroke="#6b5038" strokeWidth={13} fill="none" />)}<Pakis k={`gp${i}`} x={0} y={-330} s={0.9} n={10} /></g>)}
        <g transform={`translate(${10 - u * 90 + S(t * 3) * 10} 0)`}><Buaya k="gga" x={60} y={930} s={0.6} w={BETINA} bunga kedip={u ? 0.6 : 0.2} /></g>
        <g transform={`translate(${60 - u * 90 + S(t * 3.4) * 10} 0)`}><Buaya k="ggb" x={1000} y={930} s={0.6} flip w={BETINA} bunga kedip={0.2} /></g>
        <BuayaDepan k="ggj" x={540} y={1262} s={1.12} w={TUA} lirik={l} miring={l * 9} kedip={0.3} mangap={0.12} />
        <Hati x={270} y={710 + S(t * 5) * 8} s={1.5 * pop(t, 0.2)} patah={u > 0.5} r={u * 14} o={1 - u * 0.25} /><Hati x={800} y={700 + S(t * 6) * 8} s={1.7 * pop(t, g)} />
      </TepiSungai>
    </Kam></Frame>
  );
};
/* ---------- 11 ---------- */
export const MukaKalem: React.FC = () => {
  const t = useT(), b = naik(t, kata('11A', 'kalemnya', 1.0) + 0.05, 0.2);
  return (
    <Frame><Kam laju={0.11} fy={900} dx={-14}>
      <TengahSungai k="mk" gaya="alang" h={520}>
        <BuayaDepan k="mkb" air x={540 + S(t * 1.8) * 16} y={1240 + S(t * 3) * 14} s={2.0} kedip={0.75 - b * 0.6} lirik={0} />
      </TengahSungai>
    </Kam></Frame>
  );
};
export const Jauhin: React.FC = () => {
  const t = useT(), y = 860 + t * 95;
  return (
    <Frame><Kam laju={0.045} fx={500} fy={860} dy={20}>
      <SungaiAtas k="jh">
        <BuayaAtas x={860 - t * 14} y={640} s={0.72} r={-62 + S(t * 3) * 5} /><KapiAtas x={830} y={900} s={0.62} r={-80 + S(t * 3.4) * 7} />
        {range(5).map((i) => <path key={i} d={`M${360 - 24 - i * 18} ${y - 260 - i * 74}Q360 ${y - 300 - i * 74} ${384 + i * 18} ${y - 260 - i * 74}`} stroke="#e4f5f7" strokeWidth={9} fill="none" opacity={0.75 - i * 0.13} strokeLinecap="round" />)}
        <PerahuAtas x={360} y={y} s={0.92} r={180 + S(t * 2) * 3}><g><OrangAtas b={SA} x={0} y={-60} s={0.72} dayung={S(t * 5)} /><OrangAtas b={SB} x={0} y={170} s={0.72} /></g></PerahuAtas>
        <Panah x={600} y={1130} r={90} s={pop(t, 0.35) * 0.9} />
      </SungaiAtas>
    </Kam></Frame>
  );
};
/* ---------- 12 ---------- */
export const KamuAman: React.FC = () => {
  const t = useT(), u = S(t * 5) * 10;
  return (
    <Frame><Kam laju={-0.05} z={1.12} fy={860} dx={22}>
      <TengahSungai k="ka" gaya="kelapa" h={640} geser={t * 30}>
        <g transform={`translate(${t * 14 - 10} ${S(t * 3.2) * 13}) rotate(${S(t * 2.7) * 1.8} 560 1280)`}>
          <PerahuDalam x={560} y={1284} s={1.5} />
          <Orang b={SB} x={740} y={1610} s={1.1} kaki={null} bayang={false} mulut="senyum" hadap={-0.4} mata={[-0.7, 0]} alat={<Dayung x={184} y={-566} r={6 + S(t * 3) * 4} />} tangan={[santai(-1), dayungKanan]} />
          <Orang b={SA} x={345} y={1620} s={1.12} r={-4} kaki={null} bayang={false} mulut="senyum" mata={[0.2, -0.2]} miring={-6 + S(t * 3) * 2} tangan={[{ siku: [-150, -582], tuju: [-66, -636], tgn: 'buka' }, { siku: [150, -582], tuju: [66, -636], tgn: 'buka' }]} />
          <PerahuSamping x={560} y={1284} s={1.5} />
        </g>
      </TengahSungai>
    </Kam></Frame>
  );
};
/* ---------- 13 ---------- */
export const BaruBelok: React.FC = () => {
  const t = useT(), a = S(t * 3);
  return (
    <Frame><Kam laju={0.09} fy={900} dx={-40}>
      <TengahSungai k="bk" h={600} geser={-t * 60}>
        {/* daratan yang menjorok: di baliknya tikungan */}
        <path d="M640 742Q800 700 1400 690V1090Q1010 1040 860 900Q760 800 640 742Z" fill="#7fb044" /><path d="M640 742Q760 800 860 900Q1010 1040 1400 1090" stroke="#6b4c2c" strokeWidth={24} fill="none" />{range(5).map((i) => <Pakis key={i} k={`bkp${i}`} x={790 + i * 80} y={800 + i * 50} s={0.6 + i * 0.12} n={9} />)}
        <g transform={`translate(${-40 + t * 90} ${a * 8}) rotate(${-1 + a * 1.2} 420 1240)`}>
          <PerahuDalam x={420} y={1240} s={1.12} />
          <Orang b={SB} x={215} y={1452} s={0.86} kaki={null} bayang={false} mulut="senyum" hadap={0.6} mata={[0.8, 0]} alat={<Dayung x={184} y={-566} r={6 + a * 7} />} tangan={[santai(-1), dayungKanan]} />
          <Orang b={SA} x={590} y={1452} s={0.86} kaki={null} bayang={false} mulut="senyum" hadap={0.8} mata={[0.9, 0]} miring={3 + a} tangan={[santai(-1), santai(1)]} />
          <PerahuSamping x={420} y={1240} s={1.12} logo />
        </g>
        {/* semak depan, perahu mau masuk ke baliknya */}
        <g transform={`translate(${-t * 70} 0)`}>{range(6).map((i) => <Pakis key={i} k={`bkq${i}`} x={960 + (i % 3) * 120} y={1180 + i * 70} s={1.35} n={10} c={['#245430', '#34743f', '#5a9c4a']} />)}</g>
      </TengahSungai>
    </Kam></Frame>
  );
};
