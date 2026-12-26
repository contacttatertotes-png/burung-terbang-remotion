/** Episode kasuari. SA = "kamu" (kaos oranye), SB = temennya (kemeja tosca) yang doyan ngasih makan. */
import React from 'react';
import { Papan, range, rnd } from './kit';
import { Frame, ORANYE } from './Scenes';
import { ayunDepan, Lari, Lengan, Lgn, Orang } from './orang';
import { Baju } from './orang';
import { SA, SB, useT, kata, jepit, naik, pop, Kam, Potong, S, Panah } from './alat';
import { Belati, Cakar, Kasuari, KasuariAtas, KasuariDepan, KakiMakro, Ompreng, Pisang, Susu } from './kasuari';
import { AirTerjun, Kabut, Lapang, Pantai, PantaiAtas, Tiang } from './tempat';
import { Batang, DaunLebar, Hutan, HutanSamping, Pakis } from './hutan';

const Teriak: React.FC<{ d: string; o?: number }> = ({ d, o = 1 }) => <path d={d} stroke="#fff3c4" strokeWidth={13} strokeLinecap="round" fill="none" opacity={o} />;
const Debu: React.FC<{ x: number; y: number; t: number; arah?: number; s?: number }> = ({ x, y, t, arah = -1, s = 1 }) => <g>{range(6).map((i) => { const u = (t * 2.2 + i / 6) % 1; return <circle key={i} cx={x + arah * (50 + u * 170 * s)} cy={y - u * 50 * s} r={(18 + u * 34) * s} fill="url(#debu)" opacity={1 - u} />; })}</g>;
const X: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${Math.max(0.001, s)})`} strokeLinecap="round"><path d="M-74-74L74 74M74-74L-74 74" stroke="#6b160f" strokeWidth={78} /><path d="M-74-74L74 74M74-74L-74 74" stroke="#d8322a" strokeWidth={60} /></g>;
const PapanInfo: React.FC<{ y: number; h: number; children: React.ReactNode }> = ({ y, h, children }) => (
  <g>
    <ellipse cx={540} cy={1300} rx={440} ry={36} fill="url(#bay)" />
    {[200, 820].map((x) => <g key={x}><rect x={x} y={y - 46} width={62} height={1346 - y} rx={6} fill="#6e4526" /><rect x={x + 38} y={y - 46} width={24} height={1346 - y} fill="#553319" /></g>)}
    <rect x={76} y={y} width={928} height={h} rx={10} fill="#b98a52" stroke="#5e3d1e" strokeWidth={5} />
    {range(5).map((i) => <g key={i}><path d={`M78 ${y + ((i + 1) * h) / 6}H1002`} stroke="#7f5a30" strokeWidth={5} /><path d={`M${120 + i * 90} ${y + (i + 0.45) * (h / 6)}q180-16 ${360 + i * 20} 4`} stroke="#9c7140" strokeWidth={4} fill="none" /></g>)}
    {[[104, y + 26], [976, y + 26], [104, y + h - 26], [976, y + h - 26]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={11} fill="#4d5257" /><circle cx={a - 3} cy={b - 3} r={4} fill="#aab0b4" /></g>)}
    {children}
  </g>
);
const turun: [Lgn, Lgn] = [{ tuju: [-92, -338], tgn: 'buka', putar: 0 }, { tuju: [92, -338], tgn: 'buka' }];
const DaunTerbang: React.FC<{ k: string; n: number; vx?: number }> = ({ k, n, vx = -420 }) => { const t = useT(); return <g>{range(n).map((i) => { const x = ((rnd(`${k}x${i}`, 0, 1400) + vx * t * rnd(`${k}v${i}`, 0.7, 1.3)) % 1400 + 1400) % 1400 - 160; return <path key={i} transform={`translate(${x} ${rnd(`${k}y${i}`, 380, 1240) + S(t * 5 + i) * 26}) rotate(${rnd(`${k}r${i}`, 0, 360) + t * 220})`} d="M-24 0Q0-18 28 0Q0 16-24 0Z" fill={['#8fae3f', '#b5662c', '#5d8a40'][i % 3]} />; })}</g>; };
/** ayunan tangan orang jalan santai */
const ayunJalan = (f: number): [Lgn, Lgn] => ([-1, 1] as const).map((z) => ({ tuju: [z * (96 + S(f) * z * 8), -340 - Math.abs(S(f)) * 16 - S(f) * z * 12], tgn: 'kepal' }) as Lgn) as [Lgn, Lgn];
/** orang dari atas, menghadap ke atas layar */
const OrangAtas: React.FC<{ b: Baju; x: number; y: number; s: number; g: number; r?: number }> = ({ b, x, y, s, g, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={16} cy={26} rx={120} ry={86} fill="url(#bay)" />
    {[-1, 1].map((z) => { const v = g * z; return <g key={z}><ellipse cx={z * 34} cy={v * 46} rx={22} ry={44} fill={b.celana[z > 0 ? 1 : 0]} /></g>; })}
    {([-1, 1] as const).map((z) => <Lengan key={z} b={b} bahu={[z * 70, 0]} sisi={z} g={{ siku: [z * 136, -40], tuju: [z * 122, -128 + g * z * 8], tgn: 'buka' }} />)}
    <ellipse rx={104} ry={50} fill={b.baju[0]} /><path d="M20-49A104 50 0 0 1 20 49Q60 0 20-49Z" fill={b.baju[2]} opacity={0.6} />
    <circle cy={-10} r={56} fill={b.l.hair} /><path d="M-36-30Q0-62 38-32M-30-2Q0-30 34-2M-20 24Q4 2 28 22" stroke={b.l.hairL} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
const Burung: React.FC<{ x: number; y: number; s: number; f: number; c: string }> = ({ x, y, s, f, c }) => { const k = S(f) * 34; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-6-4Q-40 ${-30 - k}-86 ${-k}Q-44 ${-8 - k * 0.4}-10 10Z`} fill={c} stroke="#2a3436" strokeWidth={2} /><path d={`M6-4Q36 ${-34 - k} 80 ${-6 - k}Q44 ${-4 - k * 0.4} 10 10Z`} fill={c} stroke="#2a3436" strokeWidth={2} /><path d="M-46 14Q-20-12 22-8Q38-6 44 2L58 6L42 10Q10 24-46 14Z" fill={c} stroke="#2a3436" strokeWidth={2} /><circle cx={34} cy={0} r={3.4} fill="#111" /></g>; };

/* ---------- keadaan bahaya (resep 2dsatu: merah nyala lalu mereda, kilat putih, zoom keluar cepat, goyang) ---------- */
/** lapisan merah. t0 = saat kena, sisa = pekat yang tertinggal, kilat = putih sekejap */
const Merah: React.FC<{ t0?: number; sisa?: number; puncak?: number; kilat?: boolean; reda?: number }> = ({ t0 = 0, sisa = 0.34, puncak = 0.72, kilat, reda = 0.6 }) => {
  const d = useT() - t0; if (d < -0.02) return null;
  return <g><rect x={-300} y={-300} width={1700} height={2600} fill="#e01a10" opacity={sisa + (puncak - sisa) * (1 - jepit(d / reda)) + S(d * 16) * 0.05} style={{ mixBlendMode: 'multiply' }} />{kilat && d < 0.07 && <rect x={-300} y={-300} width={1700} height={2600} fill="#fff4dc" opacity={d < 0.03 ? 0.7 : 0.3} />}</g>;
};
/** muka orang panik memenuhi layar. latar di belakang diburamkan, depan digambar di atas orang */
const Panik: React.FC<{ b: Baju; x?: number; lihat?: [number, number]; hadap?: number; latar: React.ReactNode; depan?: React.ReactNode; sisa?: number }> = ({ b, x = 540, lihat = [0, 0], hadap = 0, latar, depan, sisa = 0.4 }) => {
  const t = useT(), f = t * 24, k = 1 - (1 - jepit(f / 7)) ** 3, z = 1.36 - 0.28 * k + t * 0.05, w = S(f * 0.95), s = 4.5;
  return (
    <g>
      <g style={{ filter: f < 3 ? `blur(${9 - f * 3}px)` : undefined }} transform={`translate(${540 + S(f * 1.9) * 7} ${760 + Math.cos(f * 2.3) * 6}) rotate(4) scale(${z}) translate(-540 -760)`}>
        <g style={{ filter: 'blur(7px)' }}>{latar}</g>
        <Orang b={b} x={x + w * 12} y={3690} s={s} bayang={false} panik={f} miring={w * 6} mulut="teriak" hadap={hadap} mata={lihat} tangan={[{ siku: [-124, -408], tuju: [-88 + w * 2, -548 + S(f * 1.3) * 3], tgn: 'buka', atas: true, putar: 10 }, { siku: [124, -408], tuju: [88 + w * 2, -548 - S(f * 1.3) * 3], tgn: 'buka', atas: true, putar: -10 }]} />
        {depan}
        {range(8).map((i) => { const u = ((t * 1.7 + i * 0.29) % 1), a = (i % 2 ? -0.2 : 3.34) + (i % 3) * (i % 2 ? -0.32 : 0.32), q = 270 + u * 260; return <path key={i} transform={`translate(${x + Math.cos(a) * q} ${600 + S(a) * q * 0.9 + u * u * 190}) rotate(${(a * 180) / 3.14 + 90}) scale(${1.5 * (1 - u * 0.5)})`} d="M0-24Q14 0 0 10Q-14 0 0-24Z" fill="#bfe6f2" stroke="#3f7f98" strokeWidth={3} opacity={1 - u * u} />; })}
      </g>
      <Merah sisa={sisa} kilat />
    </g>
  );
};

/* ---------- 1 ---------- */
export const JalanSendiri: React.FC = () => {
  const t = useT(), f = t * 6.2;
  return (
    <Frame><Kam laju={0.07} fy={880} dx={16}>
      <Hutan k="js" h={720}>
        <Orang b={SA} x={540 + S(f) * 6} y={1130 + t * 46} s={0.74 + t * 0.05} langkah={f} tenang mulut="senyum" mata={[S(t * 1.6) * 0.8, -0.2]} tangan={ayunJalan(f)} />
        {/* yang ngintip dari semak */}
        <g opacity={naik(t, 0.8, 0.4)}>{[0, 46].map((a) => <g key={a} transform={`translate(${838 + a} 968)`}><circle r={15} fill="#f0a23a" stroke="#14100c" strokeWidth={4} /><circle cx={-5} r={7} fill="#100b08" /></g>)}</g>
        <Pakis k="jsx" x={860} y={1110} s={0.86} n={13} goyang={2.4} />
      </Hutan>
    </Kam></Frame>
  );
};
const TibaTibaA: React.FC = () => {
  const t = useT(), g = kata('1B', 'ada', 0.45), u = naik(t, g - 0.3, 0.25), k = jepit((t - g + 0.15) * 5);
  return (
    <Frame><Kam laju={0.09} fx={600} fy={820} dx={-26} goyang={8}>
      <Hutan k="tt" h={700} bingkai={false}>
        <clipPath id="semak"><rect x={-300} y={-300} width={1700} height={1510} /></clipPath><g clipPath="url(#semak)"><KasuariDepan x={744} y={2030 - u * 790} s={1.06} kp={[S(t * 5) * 14 - 20 * u, -640]} mangap={u * (0.7 + S(t * 16) * 0.25)} galak={u} lirik={[-0.7, 0.2]} miring={-5 * u} bayang={false} /></g>
        <Pakis k="ttc" x={760} y={1250} s={1.1} n={9} goyang={3 + 5 * (1 - u)} /><Pakis k="tta" x={640} y={1290} s={1.15} n={9} goyang={4} /><Pakis k="ttb" x={900} y={1310} s={1.25} n={9} goyang={4} />
        <DaunTerbang k="ttd" n={9} vx={-300} />
        <Orang b={SA} x={286} y={2140} s={1.74} bayang={false} r={-3 * k} mulut={k > 0.3 ? 'teriak' : 'senyum'} hadap={0.9 * k} mata={[0.95 * k, 0]} tangan={k < 0.3 ? [{ tuju: [-98, -336], tgn: 'kepal' }, { tuju: [98, -336], tgn: 'kepal' }] : [{ siku: [-130, -424], tuju: [-104, -522 - k * 10], tgn: 'buka', atas: true }, { siku: [132, -428], tuju: [112, -526 - S(t * 14) * 8 * k], tgn: 'buka', atas: true }]} />
      </Hutan>
    </Kam></Frame>
  );
};
const TibaTibaB: React.FC = () => { const t = useT(); return <Frame><Panik b={SA} x={440} hadap={0.7} lihat={[0.8, -0.1]} latar={<Hutan k="tt" h={700} bingkai={false}><KasuariDepan x={860} y={1700} s={1.75} kp={[S(t * 9) * 16, -600]} sk={1.1} mangap={0.8 + S(t * 18) * 0.2} galak={1} lirik={[-0.8, 0.1]} miring={-6} bayang={false} /></Hutan>} /></Frame>; };
export const TibaTiba: React.FC = () => <Potong f={15} a={<TibaTibaA />} b={<TibaTibaB />} />;
export const Ngejar: React.FC = () => {
  const t = useT(), u = naik(t, 0.05, 1.3);
  return (
    <Frame><Kam laju={0.06} fx={560} fy={900} dx={-22} goyang={5}>
      <HutanSamping k="nj" y={990} g={200 + t * 1080}>
        <Debu x={170 + u * 60} y={1264} t={t} />
        <Kasuari x={262 + u * 90} y={1266} s={0.84} fase={t * 12} sosor={0.35 + u * 0.4} mangap={0.5 + S(t * 15) * 0.3} galak={1} />
        <Debu x={760} y={1266} t={t + 0.2} s={0.7} />
        <Lari b={SA} x={842} y={1270} s={0.86} fase={t * 11.5} condong={13} panik={t * 24} mulut="teriak" mata={[-0.9, 0]} />
        <DaunTerbang k="njd" n={8} vx={-900} />
      </HutanSamping>
      <Merah sisa={0.3} puncak={0.5} />
    </Kam></Frame>
  );
};
/* ---------- 2 ---------- */
export const Namanya: React.FC = () => {
  const t = useT(), k = Math.floor(t * 24) % 40 > 36;
  return (
    <Frame><Kam laju={0.08} fy={800} dy={14}>
      <Hutan k="nm" h={820} m="pagi" jalan={false}>
        <AirTerjun x={250} y={890} />
        <KasuariDepan x={540} y={2070} s={2.05} kp={[S(t * 3) * 18, -640]} sk={1.05} miring={S(t * 3) * 9} lirik={[S(t * 2.2) * 0.8, 0]} kedip={k} bayang={false} />
      </Hutan>
    </Kam></Frame>
  );
};
export const Raksasa: React.FC = () => {
  const t = useT(), u = naik(t, 0.25, 0.5), h = 700 * u;
  return (
    <Frame><Kam laju={0.05} fy={900} dx={26}>
      <Lapang k="rk" h={860} isi="honai" jalan="datar" m="pagi">
        <Orang b={SA} x={196} y={1250} s={0.9} mulut="ngap" hadap={0.8} mata={[0.9, -0.3]} r={S(t * 4) * 0.8} tangan={[{ tuju: [-94, -340], tgn: 'buka' }, { siku: [124, -424], tuju: [108, -516], tgn: 'buka', atas: true }]} />
        <Kasuari x={570} y={1256} s={0.92} flip angguk={S(t * 4) * 10} lirik={[0.4, 0.2]} kedip={t > 1 && t < 1.12} />
        <g transform="translate(-62 0)" opacity={u} stroke="#fad146" strokeWidth={11} strokeLinecap="round" fill="none"><path d={`M936 1250V${1250 - h}M900 1250H972M900 ${1250 - h}H972`} stroke="#6b4d10" strokeWidth={19} /><path d={`M936 1250V${1250 - h}M900 1250H972M900 ${1250 - h}H972`} /></g>
        <g transform={`translate(830 460) scale(${pop(t, 0.6)})`}><rect x={-126} y={-46} width={252} height={88} rx={14} fill="#7d5130" stroke="#4a2d16" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={56} fill="#fbeecb">1,7 m</text></g>
      </Lapang>
    </Kam></Frame>
  );
};
export const NggakTerbang: React.FC = () => {
  const t = useT(), h = Math.abs(S(t * 6.5)), kp = S(t * 26);
  return (
    <Frame><Kam laju={0.055} fy={860} dx={-24} dy={12}>
      <HutanSamping k="nt" y={980} g={900}>
        {range(4).map((i) => <Burung key={i} x={-40 + i * 190 + t * 190} y={330 + (i % 2) * 96 + S(t * 3 + i) * 14} s={1.15} f={t * 15 + i} c={['#e2573f', '#f2c23c', '#4aa3d6', '#59b86a'][i]} />)}
        <g transform={`translate(0 ${-h * 46})`}><Kasuari x={500} y={1262} s={0.96} bayang={false} kepak={kp} langkah={0.35} fase={t * 13} angguk={-8} lirik={[0.2, -0.9]} mangap={0.25} r={-3} /></g>
        <ellipse cx={500} cy={1266} rx={170 - h * 40} ry={20} fill="url(#bay)" />
        <Teriak o={0.5 + 0.5 * kp} d="M330 760L284 726M310 830L252 822M336 900L290 924" />
      </HutanSamping>
    </Kam></Frame>
  );
};
/* ---------- 3 ---------- */
export const JanganRemehin: React.FC = () => {
  const t = useT(), g = naik(t, kata('3A', 'remehin', 0.5) - 0.05, 0.25);
  return (
    <Frame><Kam laju={0.1} fx={560} fy={800} dx={-16}>
      <Hutan k="jr" h={900} jalan={false} m="sore" bingkai={false}>
        <Kasuari x={-60} y={3080} s={3.4} bayang={false} galak={g} lirik={[0.2 + g * 0.5, 0.3 * g]} angguk={S(t * 4) * 3 + g * 8} mangap={g * 0.25} />
      </Hutan>
    </Kam></Frame>
  );
};
export const Ngebut: React.FC = () => {
  const t = useT(), u = jepit(t / 2.2), s = 0.42 + 0.78 * u * u + 0.1 * u;
  return (
    <Frame><Kam laju={0.09} fy={820} dx={18} goyang={7}>
      <Hutan k="nb" h={640}>
        <Debu x={540 - s * 90} y={800 + 440 * u} t={t} arah={-0.9} s={s} /><Debu x={540 + s * 90} y={800 + 440 * u} t={t + 0.2} arah={0.9} s={s} />
        <KasuariDepan x={540 + S(t * 6) * 16} y={800 + 450 * u} s={s} kp={[S(t * 12) * 12, -560]} sk={1.1} fase={t * 14} galak={1} mangap={0.5 + S(t * 13) * 0.3} miring={S(t * 12) * 4} />
        <DaunTerbang k="nbd" n={10} vx={-260} />
      </Hutan>
      <Pakis k="nbx" x={30 - t * 60} y={1360} s={1.3} n={8} goyang={5} /><Pakis k="nby" x={1060 + t * 60} y={1350} s={1.3} n={8} goyang={5} />
    </Kam></Frame>
  );
};
/* ---------- 4 ---------- */
const Lintasan: React.FC<{ h: number; g?: number }> = ({ h, g = 0 }) => (
  <g>
    <path d={`M430 ${h}H650L1420 1960H-340Z`} fill="#b8492f" />{range(12).map((i) => { const u = ((i + g) % 12) / 12, y = h + u * u * (1920 - h); return <path key={i} d={`M${430 - u * u * 760} ${y}H${650 + u * u * 760}`} stroke="#9f3b25" strokeWidth={2 + u * 14} />; })}
    {[-1, 0, 1].map((z) => <path key={z} d={`M${540 + z * 108 - 3} ${h}L${540 + z * 850 - 12} 1960H${540 + z * 850 + 12}L${540 + z * 108 + 3} ${h}Z`} fill="#fbf1dc" />)}
  </g>
);
export const AduLari: React.FC = () => {
  const t = useT(), j = S(t * 5);
  return (
    <Frame><Kam laju={0.07} fy={900} dx={-22} dy={-10}>
      <Hutan k="al" h={700} jalan={false} bingkai={false}>
        <Lintasan h={712} />
        <path d="M-60 1286H1140V1316H-60Z" fill="#fbf1dc" />
        <Papan x={540} y={300} s={1.12} r={1.5 + S(t * 2.6) * 3} />
        <Orang b={SA} x={300} y={1268} s={0.9} mulut="datar" hadap={0.5} mata={[0.9, 0]} langkah={t * 7} tenang tangan={ayunDepan(t * 7)} />
        <KasuariDepan x={764} y={1262} s={0.95} kp={[j * 12 - 20, -640]} galak={0.8} lirik={[-0.9, 0.1]} fase={t * 7} langkah={0.45} miring={j * 4} />
      </Hutan>
    </Kam></Frame>
  );
};
export const Kalah: React.FC = () => {
  const t = useT(), x = 1130 - t * 640;
  return (
    <Frame><Kam laju={0.06} fx={600} fy={900} dx={-20}>
      <HutanSamping k="kl" y={990} g={100 + t * 940}>
        <g transform={`translate(${x} 0)`}><rect x={-9} y={560} width={18} height={640} fill="#e9e3d2" stroke="#5a5343" strokeWidth={3} />{range(4).flatMap((r) => range(6).map((c) => <rect key={`${r}${c}`} x={c * 34} y={560 + r * 34 + S(t * 9 + c) * 6} width={35} height={35} fill={(r + c) % 2 ? '#1c1c22' : '#fbf6ea'} />))}</g>
        <Lari b={SA} x={214} y={1240} s={0.8} fase={t * 9} condong={6} mulut="meringis" mata={[0.9, 0.2]} />
        <Debu x={150} y={1238} t={t} s={0.6} />
        <Debu x={620} y={1272} t={t + 0.1} />
        <Kasuari x={690} y={1274} s={0.92} fase={t * 13} sosor={0.42} galak={0.6} mangap={0.35 + S(t * 13) * 0.2} />
        <DaunTerbang k="kld" n={7} vx={-800} />
      </HutanSamping>
    </Kam></Frame>
  );
};
/* ---------- 5 ---------- */
export const Senjata: React.FC = () => {
  const t = useT(), f = t * 5.4;
  return (
    <Frame><Kam laju={0.08} fy={1100} dy={-26}>
      <Hutan k="sj" h={760}>
        <Orang b={SA} x={540} y={1010} s={0.4} mulut="ngap" mata={[0, -0.8]} tangan={[{ siku: [-130, -424], tuju: [-88, -520], tgn: 'buka', atas: true }, { siku: [130, -424], tuju: [88, -520], tgn: 'buka', atas: true }]} />
        <g transform="translate(540 1105) scale(3.05 2.45)"><KasuariDepan x={0} y={0} s={1} fase={f} langkah={0.3} /></g>
      </Hutan>
    </Kam></Frame>
  );
};
export const JariDalam: React.FC = () => {
  const t = useT(), g = kata('5B', 'dalam', 1.2), a = pop(t, Math.min(g - 0.35, 0.95)), n = naik(t, g - 0.35, 0.25);
  return (
    <Frame><Kam laju={0.07} fx={420} fy={1050} dx={24}>
      <Hutan k="jd" h={680} vx={760} bingkai={false}>
        <KakiMakro x={590} y={1110} s={0.98} nyala={n * (0.65 + 0.35 * S(t * 11))} />
        <Panah x={196} y={800 + S(t * 9) * 14} r={62} s={a * 1.3} />
      </Hutan>
    </Kam></Frame>
  );
};
/* ---------- 6 ---------- */
export const CakarPanjang: React.FC = () => {
  const t = useT(), u = pop(t, 0.12), k = pop(t, kata('6A', 'panjang', 0.95)), j = S(t * 9) * 3;
  return (
    <Frame><Kam laju={0.07} fx={600} fy={960} dx={-18}>
      <HutanSamping k="ck" y={980} g={3300} m="sore">
        <Kasuari x={336} y={1262} s={0.9} flip angguk={S(t * 3) * 8} lirik={[0.2, 0.3]} />
        <g opacity={jepit(u)}><path d="M286 1254L560 1000L700 1120Z" fill="#fff2b8" opacity={0.55} /><ellipse cx={284} cy={1252} rx={62} ry={30} fill="none" stroke="#6b4d10" strokeWidth={14} /><ellipse cx={284} cy={1252} rx={62} ry={30} fill="none" stroke="#fad146" strokeWidth={8} /></g>
        <g transform={`translate(736 ${868 + j}) scale(${u * 0.94})`}>
          <path d="M176 176L268 268" stroke="#3b2413" strokeWidth={62} strokeLinecap="round" /><path d="M180 180L268 268" stroke="#8c5f3a" strokeWidth={44} strokeLinecap="round" />
          <clipPath id="lensa"><circle r={236} /></clipPath><circle r={236} fill="#a9bf6a" /><g clipPath="url(#lensa)"><path d="M-260 70H260V260H-260Z" fill="#c39a63" /><KakiMakro x={214} y={92} s={0.8} kilap={k * (0.75 + 0.25 * S(t * 12))} /><path d="M-190-130Q-120-215-10-222" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.6} /></g>
          <circle r={240} fill="none" stroke="#3b2413" strokeWidth={34} /><circle r={240} fill="none" stroke="#c79a3a" strokeWidth={20} />
        </g>
      </HutanSamping>
    </Kam></Frame>
  );
};
export const MiripBelati: React.FC = () => {
  const t = useT(), g = kata('6B', 'belati', 1.4), u = pop(t, Math.min(g - 0.3, 0.6));
  return (
    <Frame><Kam laju={0.06} fy={780} dx={20}>
      <Hutan k="mb" h={860} bingkai={false}>
        <PapanInfo y={330} h={800}>
          <g transform={`rotate(${S(t * 4) * 2} 540 520)`}><g transform="translate(300 520) scale(1.75)"><path d="M-104-34Q-60-44 6-34V36Q-60 46-104 34Z" fill="#929886" stroke="#383c34" strokeWidth={3} /><path d="M-78-37V38M-50-39V40M-22-38V38" stroke="#6c7264" strokeWidth={7} /><Cakar L={272} w={68} /></g></g>
          <g transform={`translate(540 725) scale(${u})`}><path d="M-60-22H60M-60 22H60" stroke="#fbeecb" strokeWidth={20} strokeLinecap="round" /></g>
          <g transform={`rotate(${S(t * 4 + 1) * 2} 540 920)`}><Belati x={400} y={920} s={u * 1.5} /></g>
        </PapanInfo>
      </Hutan>
    </Kam></Frame>
  );
};
/* ---------- 7 ---------- */
export const Nendang: React.FC = () => {
  const t = useT(), g = kata('7A', 'nendang', 0.95), a = naik(t, g - 0.4, 0.3), u = naik(t, g - 0.06, 0.12), d = Math.max(0, t - g), b = naik(t, g + 0.3, 0.35), k = u * (1 - b);
  return (
    <Frame><Kam laju={0.08} fx={600} fy={900} dx={-20} goyang={d > 0 ? 18 * Math.exp(-d * 6) : 0}>
      <HutanSamping k="nd" y={980} g={2050}>
        <g transform={`rotate(${2.5 * Math.exp(-d * 4) * S(d * 40)} 850 1240)`}><Batang k="ndb" x={850} y={1240} w={170} />
          {d > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${772 + i * 44} ${800 + i * 12}Q${800 + i * 40} ${880 + i * 8} ${786 + i * 46} ${960 + i * 6}Q${822 + i * 40} ${880 + i * 8} ${772 + i * 44} ${800 + i * 12}Z`} fill="#f0d9a8" stroke="#3a2818" strokeWidth={5} />)}</g>
        <Kasuari x={400 + a * 70 - b * 26} y={1262 - (a - b * a) * 40} s={0.98} r={-9 * (a - b * a)} tendang={k} galak={1} mangap={0.3 + k * 0.6} sosor={0.1} angguk={S(t * 6) * 6} bayang={false} />
        <ellipse cx={450} cy={1268} rx={180} ry={22} fill="url(#bay)" />
        {d > 0 && range(14).map((i) => { const w = rnd(`nda${i}`, 2, 4.6), v = rnd(`ndv${i}`, 300, 720); return <path key={i} transform={`translate(${780 + Math.cos(w) * v * d} ${880 + S(w) * v * d * 0.8 + 900 * d * d}) rotate(${i * 50 + d * 500})`} d="M-22-7L20-10L26 6L-18 9Z" fill={i % 2 ? '#c39a63' : '#7d6349'} />; })}
        {d > 0 && d < 0.35 && <Teriak o={1 - d * 2.6} d="M700 790L640 730M680 880H600M704 970L646 1020" />}
      </HutanSamping>
      <Merah t0={g} sisa={0.06} puncak={0.7} reda={0.55} kilat />
    </Kam></Frame>
  );
};
const ParahA: React.FC = () => {
  const t = useT(), g = kata('7B', 'parah', 0.75), k = naik(t, g - 0.1, 0.2);
  return (
    <Frame><Kam laju={0.085} fx={520} fy={760} dx={22}>
      <Hutan k="pr" h={760} jalan={false} bingkai={false}>
        <Batang k="prb" x={300} y={1330} w={390} />
        {[0, 1, 2].map((i) => <g key={i}><path d={`M${190 + i * 96} ${540 + i * 26}Q${248 + i * 92} ${790 + i * 10} ${206 + i * 100} ${1040 + i * 20}Q${300 + i * 88} ${790 + i * 10} ${190 + i * 96} ${540 + i * 26}Z`} fill="#f3dfb2" stroke="#33221a" strokeWidth={9} /><path d={`M${208 + i * 96} ${620 + i * 26}Q${262 + i * 92} ${790 + i * 10} ${222 + i * 100} ${960 + i * 20}`} stroke="#c99a5a" strokeWidth={9} fill="none" /></g>)}
        <Orang b={SA} x={752} y={2050} s={1.6} bayang={false} r={k * 3} mulut={k > 0.5 ? 'meringis' : 'ngap'} hadap={-0.8} mata={[-0.95, 0.1]} tangan={[{ siku: [-128, -428], tuju: [-74, -512 + S(t * 26) * 4 * k], tgn: 'buka', atas: true, putar: 14 }, { siku: [128, -428], tuju: [74, -512 - S(t * 26) * 4 * k], tgn: 'buka', atas: true, putar: -14 }]} />
      </Hutan>
    </Kam></Frame>
  );
};
const Cakaran: React.FC = () => <g>{[0, 1, 2].map((i) => <path key={i} d={`M${790 + i * 84} ${330 + i * 26}Q${848 + i * 82} ${640 + i * 10} ${806 + i * 88} ${960 + i * 20}Q${900 + i * 78} ${640 + i * 10} ${790 + i * 84} ${330 + i * 26}Z`} fill="#f3dfb2" stroke="#33221a" strokeWidth={9} />)}</g>;
const ParahB: React.FC = () => <Frame><Panik b={SA} x={470} hadap={0.5} lihat={[0.6, 0]} sisa={0.44} latar={<Hutan k="pr" h={760} jalan={false} bingkai={false}><Batang k="prb" x={880} y={1430} w={430} /><Cakaran /></Hutan>} /></Frame>;
export const Parah: React.FC = () => <Potong f={19} a={<ParahA />} b={<ParahB />} />;
/* ---------- 8 ---------- */
export const DoyanNyerang: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.09} fx={560} fy={760} dx={-18}>
      <Hutan k="dy" h={840} m="pagi" bingkai={false}>
        <Kabut y={880} />
        <g transform={`translate(${860 - t * 26} 1010)`}><Kasuari x={0} y={0} s={0.42} flip fase={t * 5} langkah={0.45} /></g>
        <Orang b={SA} x={420} y={2380} s={2.3} bayang={false} r={-2 + S(t * 3) * 1.4} mulut={S(t * 8) > 0 ? 'ngap' : 'datar'} hadap={0.4} mata={[0.7, -0.5]} tangan={[{ tuju: [-96, -340], tgn: 'buka' }, { siku: [136, -436], tuju: [122, -540 + S(t * 5) * 6], tgn: 'tunjuk', atas: true, tegak: true }]} />
        <text x={842} y={560} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={300} fill="#fad146" stroke="#6b4d10" strokeWidth={16} paintOrder="stroke" transform={`rotate(${8 + S(t * 4) * 6} 842 480) translate(842 480) scale(${pop(t, 0.7)}) translate(-842 -480)`}>?</text>
      </Hutan>
    </Kam></Frame>
  );
};
export const Pemalu: React.FC = () => {
  const t = useT(), g = kata('8B', 'pemalu', 0.8), u = naik(t, 0.1, 0.4) - 0.55 * naik(t, g + 0.1, 0.35);
  return (
    <Frame><Kam laju={0.06} fx={600} fy={860} dx={20}>
      <HutanSamping k="pm" y={980} g={500} m="pagi">
        <Kabut y={900} />
        <Kasuari x={484 + u * 86} y={1250} s={1.02} lirik={[0.9 - naik(t, g, 0.2) * 1.6, 0.3]} angguk={S(t * 3) * 6 + 24 * naik(t, g, 0.3)} kedip={t % 1.1 > 0.98} />
        <Batang k="pmb" x={440} y={1292} w={420} />
        <Pakis k="pma" x={170} y={1330} s={1} n={9} /><Pakis k="pmc" x={800} y={1336} s={0.92} n={9} />
      </HutanSamping>
    </Kam></Frame>
  );
};
/* ---------- 9 ---------- */
export const JadiGalak: React.FC = () => {
  const t = useT(), g = kata('9A', 'galak', 1.3), u = naik(t, g - 0.12, 0.2), z = u > 0.5;
  return (
    <Frame><Kam laju={0.09} fy={800} dx={-20} goyang={0}>
      <Hutan k="jg" h={860} m="pagi" jalan={false} />
      {z && <g><rect x={-200} y={-200} width={1500} height={2400} fill="#7a2f22" />{range(18).map((i) => <path key={i} d="M0 0L-110-1700H110Z" transform={`translate(540 840) rotate(${i * 20 + t * 14})`} fill={i % 2 ? '#c4533a' : '#e07b3c'} />)}</g>}
      <g transform={`translate(${z ? S(t * 60) * 7 : 0} 0)`}><KasuariDepan x={540} y={2220 + u * 60} s={2.25 + u * 0.25} kp={[S(t * 3) * 14 * (1 - u), -640]} sk={1.05 + u * 0.1} galak={u} mangap={u * 0.95} miring={(1 - u) * S(t * 3) * 8} kedip={!z && t % 0.9 > 0.78} bayang={false} /></g>
    </Kam></Frame>
  );
};
export const DikasihMakan: React.FC = () => {
  const t = useT(), T = 0.95, w = (t % T) / T, n = Math.floor(t / T), a = S(jepit(w * 2.2) * 3.14);
  const px = 378 + 170 * w, py = 680 - S(w * 3.14) * 150 + w * 36;
  return (
    <Frame><Kam laju={0.055} fy={880} dx={-24}>
      <Lapang k="dk" h={860} isi="panggung" jalan="datar" m="sore">
        <Tiang x={800} y={300} kaki={1130} />
        <Kasuari x={770} y={1262} s={0.84} flip mangap={w > 0.7 ? 1 : 0.25} angguk={-10 + S(t * 6) * 10} lirik={[0.8, -0.5]} />
        <Orang b={SB} x={172} y={1256} s={0.94} mulut="senyum" hadap={0.8} mata={[0.9, -0.1]} r={a * 2} tangan={[{ siku: [-122, -424], tuju: [-74, -400], tgn: 'genggam', atas: true }, { siku: [148 + a * 6, -480 - a * 50], tuju: [186 + a * 34, -560 - a * 50], tgn: 'buka' }]}><Pisang x={-66} y={-428} s={0.62} r={-20} /></Orang>
        {w < 0.94 && <Pisang x={px} y={py} s={0.72} r={w * 420} />}
        {range(3 + n).map((i) => <Pisang key={i} x={[450, 560, 370, 500, 420][i % 5]} y={[1276, 1296, 1300, 1310, 1262][i % 5]} s={0.6} r={i * 70} />)}
      </Lapang>
    </Kam></Frame>
  );
};
/* ---------- 10 ---------- */
const Meja: React.FC<{ y: number; children?: React.ReactNode }> = ({ y, children }) => (
  <g><path d={`M170 ${y + 46}h40v240h-40ZM870 ${y + 46}h40v240h-40Z`} fill="#5b3b20" /><path d={`M120 ${y - 56}H960L1010 ${y + 20}H70Z`} fill="#b07c48" /><path d={`M${108} ${y - 36}H${972}M94 ${y - 12}H986`} stroke="#8d5f33" strokeWidth={5} /><path d={`M70 ${y + 20}H1010V${y + 56}H70Z`} fill="#80552d" />{children}</g>
);
export const Berani: React.FC = () => {
  const t = useT(), u = naik(t, 0, 1.0), d = naik(t, 0.75, 0.35);
  return (
    <Frame><Kam laju={0.08} fy={860} dx={18} dy={-10}>
      <Lapang k="br" h={760} isi="panggung" jalan="depan" m="sore">
        <Orang b={SB} x={222} y={1190} s={0.86} mulut="ngap" hadap={0.8} mata={[0.95, 0]} r={-5 * u} tangan={[{ siku: [-130, -424], tuju: [-92, -520], tgn: 'buka', atas: true }, { siku: [130, -424], tuju: [92, -520 - S(t * 12) * 8], tgn: 'buka', atas: true }]} />
        <KasuariDepan x={660} y={1030 + u * 170} s={0.72 + u * 0.38} fase={t < 1.1 ? t * 9 : undefined} langkah={0.7} kp={[S(t * 5) * 16, -640 + d * 90]} galak={0.7} lirik={[0, 0.7 * d]} mangap={d * (0.4 + S(t * 14) * 0.3)} />
        <Meja y={1150}><Pisang x={330} y={1116} s={0.9} /><Pisang x={420} y={1130} s={0.9} r={14} /><g transform="translate(600 1140)"><ellipse rx={86} ry={26} fill="#eef2f3" stroke="#8d9aa0" strokeWidth={4} /><path d="M-56-6Q-40-60 0-60T56-6Q0 10-56-6Z" fill="#fffef8" stroke="#d5d0c0" strokeWidth={2} /></g><Pisang x={790} y={1124} s={0.9} r={-12} /></Meja>
      </Lapang>
    </Kam></Frame>
  );
};
const NagihA: React.FC = () => {
  const t = useT(), k = S(t * 8);
  return (
    <Frame><Kam laju={0.08} fx={600} fy={820} dx={-24}>
      <Lapang k="ng" h={900} isi="panggung" m="sore">
        <Orang b={SB} x={768} y={2050} s={1.5} bayang={false} r={5 + k * 0.8} mulut="meringis" hadap={-0.8} mata={[-0.95, 0.2]} tangan={[{ siku: [-134, -420], tuju: [-150, -520 + k * 6], tgn: 'buka', atas: true }, { siku: [134, -420], tuju: [128, -520 - k * 6], tgn: 'buka', atas: true }]} />
        <Kasuari x={-60} y={1960} s={1.62} bayang={false} sosor={0.5 + k * 0.05} mangap={0.45 + 0.45 * S(t * 13)} galak={0.9} lirik={[0.7, -0.2]} />
        <Teriak o={0.6 + 0.4 * S(t * 13)} d="M516 840L556 800M526 1080L566 1116" />
      </Lapang>
    </Kam></Frame>
  );
};
const NagihB: React.FC = () => { const t = useT(), k = S(t * 9); return <Frame><Panik b={SB} x={700} hadap={-0.7} lihat={[-0.85, 0]} latar={<Lapang k="ng" h={900} isi="panggung" m="sore" />} depan={<Kasuari x={-360} y={2360} s={2.55} bayang={false} sosor={0.42 + k * 0.07} mangap={0.6 + 0.4 * S(t * 15)} galak={1} lirik={[0.8, -0.1]} />} /></Frame>; };
export const Nagih: React.FC = () => <Potong f={20} a={<NagihA />} b={<NagihB />} />;
/* ---------- 11 ---------- */
export const JanganLempar: React.FC = () => {
  const t = useT(), g = kata('11A', 'lempar', 0.95), k = pop(t, g), a = S(t * 6) * 10;
  return (
    <Frame><Kam laju={0.08} fy={840} dx={20}>
      <Hutan k="jl" h={700}>
        <KasuariDepan x={470} y={1130} s={0.82} kp={[S(t * 5) * 14 + 16, -640]} lirik={[0.8, 0.5]} miring={6 + S(t * 5) * 5} />
      </Hutan>
      {/* tangan "kamu" sendiri */}
      <g transform={`translate(890 1560) rotate(${a * 0.25 - 4})`}><g transform="scale(2.5)"><path d="M-34 260L-24 40Q0 22 26 40L44 260Z" fill={ORANYE[0]} /><path d="M8 260L10 32L26 40L44 260Z" fill={ORANYE[2]} opacity={0.7} /></g>
        <g transform="scale(2.5) translate(0 208)"><Lengan b={SA} bahu={[0, 0]} sisi={1} g={{ siku: [4, -106], tuju: [-26, -200], tgn: 'genggam', atas: true, cermin: false }} /></g><Pisang x={-78} y={-60} s={1.7} r={-24} /></g>
      <X x={800} y={1000} s={k * 1.55} />
    </Kam></Frame>
  );
};
export const NiatBaik: React.FC = () => {
  const t = useT(), u = naik(t, 0.35, 0.6), y = -470 + u * 96;
  return (
    <Frame><Kam laju={0.07} fx={500} fy={820} dx={-18}>
      <Lapang k="nk" h={820} isi="panggung" jalan="depan" m="pagi">
        <KasuariDepan x={860} y={1070} s={0.5} kp={[S(t * 4) * 12 - 14, -640]} lirik={[-0.9, 0.2]} miring={-7} />
        <Orang b={SB} x={420} y={1790} s={1.62} bayang={false} r={S(t * 3) * 1.2} mulut="senyum" hadap={0.2} mata={[0.3, 0.6 * u]} tangan={[{ siku: [-128, -424], tuju: [-62, -368], tgn: 'genggam', atas: true, putar: 6 }, { siku: [134, -430 + u * 14], tuju: [70, y - 14], tgn: 'genggam', atas: true, putar: -10 }]}
          alat={<g><Pisang x={52} y={y - 20} s={0.86} r={-64} /><path d="M-66-398H76L88-236Q6-220-78-236Z" fill="#c8a56b" stroke="#6d5125" strokeWidth={3} strokeLinejoin="round" /><path d="M30-398H76L88-236Q60-228 34-226Z" fill="#a08048" opacity={0.7} /><path d="M-66-398H76V-382H-68Z" fill="#8a6a38" /><path d="M-40-398C-44-452 48-452 44-398" stroke="#6d5125" strokeWidth={9} fill="none" /></g>} />
      </Lapang>
    </Kam></Frame>
  );
};
/* ---------- 12 ---------- */
export const MundurPelan: React.FC = () => {
  const t = useT(), f = t * 4.4;
  return (
    <Frame><Kam laju={0.045} fx={200} fy={900} dx={-12}>
      <Pantai k="md" h={820}>
        <Orang b={SA} x={318 - t * 34} y={1250} s={0.92} langkah={f} tenang mulut="datar" hadap={0.8} mata={[0.95, 0]} tangan={[{ siku: [-138, -458], tuju: [-208, -394 + S(f) * 6], tgn: 'buka' }, { siku: [138, -458], tuju: [208, -396 - S(f) * 6], tgn: 'buka' }]} />
        <Kasuari x={770} y={1256} s={0.83} flip angguk={S(t * 3) * 8} lirik={[0.6, 0.1]} kedip={t % 1.2 > 1.08} />
        <g opacity={naik(t, 0.35, 0.3)}><path d={`M290 1284H${180 - t * 10}`} stroke="#6b4d10" strokeWidth={22} strokeDasharray="34 24" /><path d={`M290 1284H${180 - t * 10}`} stroke="#fad146" strokeWidth={13} strokeDasharray="34 24" /><path d={`M${188 - t * 10} 1252L${128 - t * 10} 1284L${188 - t * 10} 1312Z`} fill="#fad146" stroke="#6b4d10" strokeWidth={5} strokeLinejoin="round" /></g>
      </Pantai>
    </Kam></Frame>
  );
};
export const JagaJarak: React.FC = () => {
  const t = useT(), u = naik(t, 0.05, 1.3), y = 900 + u * 190, g = naik(t, 0.35, 0.3);
  return (
    <Frame><Kam z={1.04} laju={0.05} fy={800} dy={-14}>
      <PantaiAtas k="jk">
        <KasuariAtas x={540} y={330} s={1.02} leher={S(t * 4) * 12} />
        <g opacity={g} fill="none" strokeLinecap="round"><path d={`M540 610V${y - 190}M484 610H596M484 ${y - 190}H596`} stroke="#6b4d10" strokeWidth={24} /><path d={`M540 610V${y - 190}M484 610H596M484 ${y - 190}H596`} stroke="#fad146" strokeWidth={14} /></g>
        <OrangAtas b={SA} x={540} y={y} s={1.05} g={S(t * 5)} />
      </PantaiAtas>
    </Kam></Frame>
  );
};
/* ---------- 13 ---------- */
export const DikasihMBG: React.FC = () => {
  const t = useT(), u = naik(t, 0.3, 0.6), q = naik(t, kata('13A', 'mbg', 1.3) - 0.3, 0.35);
  return (
    <Frame><Kam laju={0.075} fy={880} dx={-20}>
      <Lapang k="mg" h={880} isi="sekolah" jalan="datar">
        <Kasuari x={775} y={1262} s={0.86} flip sosor={0.15 + q * 0.12} angguk={q * 60 + S(t * 6) * 8} lirik={[0.7, 0.7]} mangap={q * 0.3} />
        <Orang b={SA} x={218} y={1256} s={0.95} mulut="senyum" hadap={0.7} mata={[0.9, -0.1]} r={1 + S(t * 3)} tangan={[{ siku: [-134, -430], tuju: [-108 + u * 16, -386], tgn: 'genggam', atas: true }, { siku: [138, -430], tuju: [140 + u * 16, -392], tgn: 'genggam', atas: true }]}
          alat={<g><Ompreng x={16 + u * 16} y={-428} s={0.64} r={-1} /></g>} />
      </Lapang>
    </Kam></Frame>
  );
};
export const TetepGalak: React.FC = () => {
  const t = useT(), g = kata('13B', 'galak', 1.2), k = S(t * 5), z = naik(t, g - 0.1, 0.2) * (1 - 0.6 * naik(t, g + 0.45, 0.2));
  return (
    <Frame><Kam laju={-0.05} fy={840} dx={14}>
      <Lapang k="tg" h={820} isi="sekolah">
        <g transform="translate(168 1040)"><Orang b={SA} x={0} y={0} s={0.5} mulut="meringis" hadap={0.7} mata={[0.95, 0]} tangan={[{ tuju: [-92, -338], tgn: 'buka' }, { siku: [126, -424], tuju: [84, -516], tgn: 'buka', atas: true }]} /></g><Batang k="tgb" x={104} y={1080} w={130} />
        <Tiang x={850} y={270} kaki={1130} s={1.02} />
        <KasuariDepan x={560} y={1420} s={1.36} bayang={false} kp={[k * 10, -640 + Math.max(0, S(t * 9)) * 8]} lirik={[0, 0.7 - z * 0.7]} galak={z} miring={k * 7}>
          <path d="M-70-500Q0-470 70-500L88-400Q50-330 0-300Q-50-330-88-400Z" fill="#fbf7ec" stroke="#a89f88" strokeWidth={3} /><path d="M-60-478Q0-448 60-478" stroke="#d23b2f" strokeWidth={9} fill="none" /><path d="M-70-420Q0-380 72-420" stroke="#d9d0ba" strokeWidth={4} fill="none" />
        </KasuariDepan>
        <Meja y={1176}><Ompreng x={520} y={1128} s={1.12} /><Susu x={824} y={1168} s={1.02} /></Meja>
      </Lapang>
    </Kam></Frame>
  );
};
export const _pakai = { DaunLebar, turun };
