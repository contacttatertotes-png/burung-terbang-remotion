/** Episode kelinci. SA = "kamu" (kaos oranye), SB = temennya (peci, kemeja tosca). */
import React from 'react';
import { Sequence, useCurrentFrame } from 'remotion';
import { Papan, range, rnd } from './kit';
import { Frame } from './Scenes';
import { Lengan, Lgn, Orang, Tangan } from './orang';
import { Kam, kata, naik, pop, S, SA, SB, useT } from './alat';
import { Elang, Ikat, Jerami, Kandang, Kelinci, KelinciDepan, KL, Mangkuk, Wortel } from './kelinci';
import { Kalender, Meja } from './rumah';
import { Belakang, Beranda, Bingkai, DapurHijau, Gang, Kincir, Ladang, Lumbung, PasarMalam, Peternakan, Rumah, Savana, TokoHewan } from './latar';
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
/** lengan close-up. genggaman di x y, lengan memanjang ke arah r (0 = dari bawah). isi = benda yang digenggam, titik pegang di 0,0 */
const LenganDekat: React.FC<{ x: number; y: number; r: number; s?: number; tgn?: Tangan; isi?: React.ReactNode }> = ({ x, y, r, s = 3.4, tgn = 'genggam', isi }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{isi}<g transform="translate(0 18)"><Lengan b={SA} bahu={[50, 300]} sisi={1} g={{ siku: [18, 170], tuju: [0, 0], tgn }} /></g></g>;
/** roda gigi. rusak = warna kusam */
const Gigi: React.FC<{ x: number; y: number; R: number; n: number; a: number; c: [string, string] }> = ({ x, y, R, n, a, c }) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{range(n).map((i) => <path key={i} d={`M${-R * 0.15} ${-R * 0.9}L${-R * 0.1} ${-R * 1.2}H${R * 0.1}L${R * 0.15} ${-R * 0.9}Z`} fill={c[0]} stroke={c[1]} strokeWidth={5} strokeLinejoin="round" transform={`rotate(${(i * 360) / n})`} />)}<circle r={R} fill={c[0]} stroke={c[1]} strokeWidth={5} /><circle r={R * 0.94} fill={c[0]} /><path d={`M0 ${-R * 0.94}A${R * 0.94} ${R * 0.94} 0 0 1 0 ${R * 0.94}Z`} fill={c[1]} opacity={0.22} />{range(4).map((i) => <circle key={i} cx={Math.cos(i * 1.571) * R * 0.56} cy={S(i * 1.571) * R * 0.56} r={R * 0.19} fill={c[1]} opacity={0.7} />)}<circle r={R * 0.2} fill="#f4e8cd" stroke={c[1]} strokeWidth={5} /></g>;
const Tetes: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <path transform={`translate(${x} ${y}) scale(${Math.max(0.001, s)})`} d="M0-24Q15 2 0 13Q-15 2 0-24Z" fill="#a9d6e8" stroke="#eafaff" strokeWidth={2} />;

/** kupu-kupu terbang muter di sekitar x y */
const Kupu: React.FC<{ x: number; y: number; s?: number; f?: number; c?: [string, string]; R?: number }> = ({ x, y, s = 1, f = 0, c = ['#f6c945', '#e08a2c'], R = 90 }) => { const t = useT(), w = 0.25 + 0.75 * Math.abs(S(t * 15 + f)); return <g transform={`translate(${x + S(t * 2.1 + f) * R} ${y + S(t * 3.3 + f * 2) * R * 0.5}) rotate(${S(t * 2.1 + f + 1.57) * 22}) scale(${s})`}>{[-1, 1].map((z) => <g key={z} transform={`scale(${z * w} 1)`}><path d="M2-4C20-60 78-62 74-22C72 4 26 8 2 2Z" fill={c[0]} stroke="#5a3a10" strokeWidth={4} /><path d="M2 2C30 4 58 18 48 42C36 60 10 34 2 8Z" fill={c[1]} stroke="#5a3a10" strokeWidth={4} /><circle cx={52} cy={-28} r={8} fill="#fff6d8" /></g>)}<path d="M0-22V28" stroke="#3b2616" strokeWidth={9} strokeLinecap="round" /><path d="M0-20Q-8-40-18-46M0-20Q8-40 18-46" stroke="#3b2616" strokeWidth={3.500} fill="none" strokeLinecap="round" /></g>; };
/* ---------- LOOP: satu gambar dari baris 12 nyambung ke baris 1 ---------- */
const AKHIR = FILM_FRAMES - PANEL_START[PANEL_START.length - 1];
const Halaman: React.FC = () => {
  const tau = (useCurrentFrame() - AKHIR) / 24, hit = Math.max(0.5, kata('1A', 'mati', 1.7)) - 0.12, q = naik(tau, hit - 0.55, 0.65), d = tau - hit, on = tau > hit - 0.2;
  const oleng = naik(tau, 0.2, 0.5) * (1 - q), z = 1.06 + 0.043 * (tau + 2), g = d > 0 ? Math.exp(-d * 8) * 10 : 0;
  const tunjuk = 1 - naik(tau, hit - 0.35, 0.3);
  return (
    <Frame>
      <g transform={`translate(${540 + S(tau * 70) * g} ${900 + S(tau * 57) * g}) scale(${z}) translate(-540 -900)`}>
        <Belakang h={780} k="hl" m="pagi">
          <Kandang x={262} y={1070} s={0.86} buka />
          <Orang b={SA} x={815} y={1140} s={1.06} mulut={on ? 'ngap' : 'datar'} hadap={-0.35} mata={[-0.7 * (1 - tunjuk * 0.7), 0.3 + 0.6 * (1 - tunjuk)]} miring={-3 + S(tau * 4) * 3.5 - (1 - tunjuk) * 4}
            tangan={[tunjuk > 0.5 ? { siku: [-134, -450], tuju: [-140, -346 + S(tau * 7) * 16], tgn: 'tunjuk', atas: true } : { siku: [-122, -430], tuju: [-84, -520], tgn: 'buka', atas: true }, santai(1, S(tau * 4) * 0.4)]} />
          <Mangkuk x={890} y={1296} s={0.6} />
          <Kelinci k="hlk" x={400 + S(tau * 8) * 7 * oleng} y={1290} s={1.14} lemas={q} r={S(tau * 8) * 2.5 * oleng} kedip={0.16 + oleng * 0.4 + (q > 0.6 ? 0.55 : 0)} kuping={0.1 + oleng * 0.35} angguk={oleng * 12} />
        </Belakang>
        {d > 0 && d < 0.5 && range(7).map((i) => <circle key={i} cx={470 + (i - 3) * (80 + d * 130)} cy={1288 - (i % 3) * 14 - d * 40} r={20 + d * 50} fill="#efe6c4" opacity={0.6 * (1 - d * 2)} />)}
        <Merah t0={hit + AKHIR / 24} sisa={0.2} puncak={0.5} />
      </g>
    </Frame>
  );
};
export const KamuTahu: React.FC = () => <Halaman />;
export const CepatMati: React.FC = () => <Sequence from={-AKHIR} layout="none"><Halaman /></Sequence>;

/* ---------- 1 ---------- */
export const TelatMakan: React.FC = () => {
  const t = useT(), a = Math.min(1, t / Math.max(1, kata('1B', 'hari', 2.4))) * 360, rad = (Math.min(a, 359.9) * Math.PI) / 180;
  return (
    <Frame><Kam laju={0.06} fy={860} dx={-22}>
      <Rumah k="tm" h={960} warna={['#dfe6ea', '#8fa9bd']}><Bingkai x={120} y={470} s={0.9} r={-3} /><Bingkai x={965} y={400} s={0.9} r={2} />
        <g transform="translate(540 560)"><circle cx={8} cy={12} r={262} fill="#000" opacity={0.16} /><circle r={256} fill="#7b4a26" /><circle r={222} fill="#fff8e6" /><path d={`M0 0V-206A206 206 0 ${a > 180 ? 1 : 0} 1 ${S(rad) * 206} ${-Math.cos(rad) * 206}Z`} fill="#e86a4a" opacity={0.55} />
          {range(12).map((i) => <path key={i} d={i % 3 ? 'M0-206V-182' : 'M0-206V-164'} stroke="#5a3a20" strokeWidth={i % 3 ? 9 : 15} transform={`rotate(${i * 30})`} strokeLinecap="round" />)}
          <path d="M0 30V-190" stroke="#2b1a10" strokeWidth={13} strokeLinecap="round" transform={`rotate(${a * 12})`} /><path d="M0 24V-128" stroke="#2b1a10" strokeWidth={22} strokeLinecap="round" transform={`rotate(${a})`} /><circle r={20} fill="#c9382c" /></g>
        <Mangkuk x={790 + Math.max(0, S(t * 7)) * 34} y={1290} s={1.15} /><Kelinci k="tmk" x={360 + S(t * 7) * 26} y={1300} s={1.12} angguk={14 + S(t * 3) * 4} mata={[0.7, 0.7]} kuping={0.16 + naik(t, 0.8, 1) * 0.3} kedip={0.14 + naik(t, 1, 1) * 0.18} />
      </Rumah>
    </Kam></Frame>
  );
};
/* ---------- 2 ---------- */
export const NgiraGampang: React.FC = () => {
  const t = useT(), w = S(t * 6);
  return (
    <Frame><Kam laju={0.06} fy={880} dx={24}>
      <TokoHewan k="ng" h={820}>
        <Papan x={545} y={150} s={1.12} r={S(t * 2.4) * 2.5} />
        <Orang b={SA} x={345} y={1216} s={1.14} mulut="senyum" hadap={0.3} mata={[0.5, 0]} miring={3 + w * 5} tangan={[{ siku: [-134, -440], tuju: [-72, -396], tgn: 'kepal', atas: true }, { siku: [124, -440], tuju: [134, -530 + w * 26], tgn: 'jempol', atas: true }]} />
        <Orang b={SB} x={770} y={1190} s={1.08} mulut={t > 1 ? 'senyum' : 'datar'} hadap={-0.4} mata={[-0.7, 0.2]} miring={-3 - w * 4} tangan={[santai(-1, w * 0.7), santai(1, -w * 0.7)]} />
        <Kelinci k="ngk" x={585 + S(t * 3) * 14} y={1310} s={0.72} kuping={0.05} angguk={S(t * 8) * 11} kunyah={Math.max(0, S(t * 20))} />
      </TokoHewan>
    </Kam></Frame>
  );
};
export const KasihWortel: React.FC = () => {
  const t = useT(), u = naik(t, 0.02, 0.4), p = kata('2B', 'sama', 1.1), jt = Math.max(0, t - p);
  return (
    <Frame><Kam laju={0.09} fx={520} fy={980} dx={-20}>
      <DapurHijau k="kw" h={760} kulkas={false}>
        <KelinciDepan k="kwk" x={350} y={880} s={0.98} mata={[0.7, 0.2]} kunyah={Math.max(0, S(t * 19))} miring={5 + S(t * 6) * 6} kuping={0.12 + 0.12 * S(t * 9)} />
        <Mangkuk x={800} y={1290} s={1.2} isi={Math.min(1, 0.05 + jt * 1.6)} />
        {t > p && range(16).map((i) => { const v = (jt * 2.4 + i / 16) % 1; return <ellipse key={i} cx={800 + rnd(`pl${i}`, -46, 46)} cy={820 + v * v * 380} rx={15} ry={10} fill={['#9a7a3c', '#b08f4c'][i % 2]} stroke="#4d3b18" strokeWidth={2.500} />; })}
        {t > p && <g transform={`translate(${800 + S(t * 26) * 7} 716) rotate(180)`}><path d="M-84 0H84L64-150Q0-190-64-150Z" fill="#c9553f" /><path d="M20 0H84L64-150Q40-172 10-178Z" fill="#8f3427" /><path d="M-60-40H56V-96H-56Z" fill="#fff3df" /></g>}
        {t > p ? <LenganDekat x={806 + S(t * 26) * 7} y={762} r={-118} s={3} /> : <LenganDekat x={720 - u * 90} y={930 + S(t * 9) * 8} r={-70} s={3} isi={<g transform="rotate(150)"><Wortel x={0} y={52} s={0.46} r={0} /></g>} />}
      </DapurHijau>
    </Kam></Frame>
  );
};
/* ---------- 3 ---------- */
const Mesin: React.FC<{ t: number; macet?: number; s?: number }> = ({ t, macet = 0, s = 1 }) => { const c: [string, string][] = macet > 0.5 ? [['#a08a80', '#5b4a44'], ['#93817a', '#4f403b']] : [['#e9a83a', '#8a5a14'], ['#5fa39a', '#24564f']]; return <g transform={`scale(${s})`}><Gigi x={-46} y={-26} R={40} n={9} a={t * 120} c={c[0]} /><Gigi x={34} y={16} R={32} n={7} a={-t * 154 + 14} c={c[1]} /><Gigi x={-30} y={56} R={24} n={6} a={-t * 200 + 10} c={c[0]} /></g>; };
export const TapiFaktanya: React.FC = () => {
  const t = useT(), g = kata('3A', 'perut', 1) - 0.1, a = pop(t, g);
  return (
    <Frame><Kam laju={0.1} fx={460} fy={1080} dx={-10}>
      <Peternakan h={820} k="tf"><Kelinci k="tfk" x={470} y={1290} s={1.62} kedip={0.12} angguk={S(t * 6) * 8} kunyah={Math.max(0, S(t * 18))}>{a > 0.02 ? <g transform={`scale(${a})`}><Mesin t={t} s={1.12} /></g> : null}</Kelinci></Peternakan>
    </Kam></Frame>
  );
};
/** pabrik perut: rumput masuk dari kiri, lewat roda gigi, keluar jadi butiran di kanan. mc 0-1 = macet */
const Pabrik: React.FC<{ t: number; mc: number; jalan: number }> = ({ t, mc, jalan }) => {
  const c1: [string, string] = mc > 0.5 ? ['#a08a80', '#5b4a44'] : ['#e9a83a', '#8a5a14'], c2: [string, string] = mc > 0.5 ? ['#93817a', '#4f403b'] : ['#5fa39a', '#24564f'];
  return (
    <g>
      <rect x={-300} y={-300} width={1700} height={2600} fill={'#d98f80'} />{range(14).map((i) => <path key={i} d={`M-300 ${-140 + i * 150}Q${120 + S(t * 2 + i) * 30} ${-220 + i * 150} 540 ${-140 + i * 150}T1400 ${-150 + i * 150}`} stroke="#c67869" strokeWidth={26} fill="none" opacity={0.7} />)}
      {/* pipa masuk kiri atas, pipa keluar kanan */}
      <path d="M-100 420H190Q300 420 300 530V600" stroke="#8c3f38" strokeWidth={190} fill="none" /><path d="M-100 420H190Q300 420 300 530V600" stroke="#f0b3a2" strokeWidth={158} fill="none" /><path d="M780 1130H1200" stroke="#8c3f38" strokeWidth={190} fill="none" /><path d="M760 1130H1200" stroke="#f0b3a2" strokeWidth={158} fill="none" />
      <path d="M170 600H880Q930 600 930 650V1180Q930 1230 880 1230H170Q120 1230 120 1180V650Q120 600 170 600Z" fill="#7a3a34" /><path d="M180 626H870Q904 626 904 660V1170Q904 1204 870 1204H180Q146 1204 146 1170V660Q146 626 180 626Z" fill="#f7d5bf" />
      <rect x={225} y={596} width={150} height={40} fill="#f0b3a2" /><rect x={890} y={1052} width={50} height={156} fill="#f0b3a2" />
      <Gigi x={390} y={850} R={138} n={11} a={jalan * 95} c={c1} /><Gigi x={655} y={800} R={104} n={9} a={-jalan * 116 + 12} c={c2} /><Gigi x={590} y={1045} R={92} n={8} a={jalan * 130 + 20} c={c1} /><Gigi x={790} y={985} R={72} n={7} a={-jalan * 160 + 8} c={c2} />
    </g>
  );
};
export const KayakMesin: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.05} fy={900} dx={26}><Pabrik t={t} mc={0} jalan={t} />
      {range(5).map((i) => { const u = (t * 0.75 + i / 5) % 1, x = u < 0.6 ? -60 + (u / 0.6) * 350 : 298, y = u < 0.6 ? 420 : 420 + ((u - 0.6) / 0.4) * 290; return <g key={i} opacity={u > 0.92 ? (1 - u) / 0.08 : 1}><Ikat x={x} y={y + 20} s={0.62} r={80 + S(i * 4) * 30} /></g>; })}
      {range(5).map((i) => { const u = (t * 0.75 + i / 5) % 1; return <g key={i} transform={`translate(${880 + u * 340} ${1140 + S(u * 20) * 6})`}><circle r={34} fill="#6b5230" stroke="#3b2c18" strokeWidth={5} /><circle cx={-10} cy={-10} r={9} fill="#927347" /></g>; })}
      {range(3).map((i) => { const u = (t * 1.3 + i / 3) % 1; return <circle key={i} cx={840 + S(u * 7 + i) * 20} cy={590 - u * 230} r={26 + u * 44} fill="#fff" opacity={0.55 * (1 - u)} />; })}
    </Kam></Frame>
  );
};
/* ---------- 4 ---------- */
export const BukanWortel: React.FC = () => {
  const t = useT(), g = kata('4A', 'bukan', 1) + 0.05;
  return (
    <Frame><Kam laju={0.06} fy={820} dx={-24}>
      <Ladang h={860} k="bw">
        <PapanInfo y={330} h={640}><g transform={`rotate(${S(t * 7) * 9} 540 650)`}><Wortel x={540} y={690} s={2.1} r={52} /></g></PapanInfo>
        <Kupu x={150} y={1130} s={1.1} /><Kupu x={930} y={1090} s={0.95} f={2} c={['#f4f0e4', '#c9d6e6']} />
        <Kelinci k="bwk" x={560} y={1284} s={0.74} mata={[0.4, -0.8]} angguk={-14 + S(t * 7) * 9} kunyah={Math.max(0, S(t * 18))} />
      </Ladang>
      <X x={540} y={660} s={pop(t, g) * 1.25} />
    </Kam></Frame>
  );
};
export const RumputKering: React.FC = () => {
  const t = useT(), k = Math.max(0, S(t * 19));
  return (
    <Frame><Kam laju={0.09} fx={540} fy={900} dx={18}>
      <Lumbung h={860} k="rk">
        <Jerami k="rkb" x={540} y={1130} w={620} h={420} n={260} />
        {range(18).map((i) => { const u = (t * 0.55 + i / 18) % 1; return <path key={i} transform={`translate(${(i * 197) % 1080 + S(u * 9 + i) * 40} ${60 + u * 1250}) rotate(${u * 420 + i * 40})`} d="M-46 0Q0-10 46 0" stroke={['#f0e0a0', '#d9bf62', '#b7c26c'][i % 3]} strokeWidth={9} fill="none" strokeLinecap="round" />; })}
        <KelinciDepan k="rkk" x={540} y={860} s={1.22} kunyah={k} mata={[S(t * 2) * 0.4, 0.2]} miring={S(t * 5) * 5} depan={<g>{range(7).map((i) => <path key={i} d={`M${-6 + i * 3} ${74 + k * 4}Q${50 + i * 7} ${70 + i * 5 + S(t * 19 + i) * 5} ${104 + i * 9} ${40 + i * 17 + S(t * 19 + i) * 11}`} stroke={['#e6d084', '#cdb25a', '#a9bb62', '#f0e0a0'][i % 4]} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>} />
        <Jerami k="rkf" x={170} y={1400} w={330} h={190} n={130} /><Jerami k="rkg" x={930} y={1410} w={330} h={210} n={130} />
      </Lumbung>
    </Kam></Frame>
  );
};
export const SepanjangHari: React.FC = () => {
  const t = useT(), v = naik(t, 0, 1.9), gl = naik(t, 0.75, 0.6), a = v * 3.6 - 0.2;
  return (
    <Frame><Kam laju={0.05} fy={880} dx={-24}>
      <defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb9e2" /><stop offset="1" stopColor="#fbe6b4" /></linearGradient></defs>
      <rect x={-300} y={-300} width={1700} height={1300} fill="url(#sh)" /><rect x={-300} y={-300} width={1700} height={1300} fill="#14264a" opacity={gl * 0.92} />{range(40).map((i) => <circle key={i} cx={rnd(`sx${i}`, 0, 1080)} cy={rnd(`sy${i}`, 160, 820)} r={rnd(`sz${i}`, 2, 5)} fill="#fff" opacity={gl} />)}
      <g transform={`translate(540 980) rotate(${a * 60 - 60})`}><g transform="translate(0 -560)"><circle r={130} fill="#ffe89a" opacity={0.35} /><circle r={92} fill="#ffd34a" /></g><g transform="rotate(130) translate(0 -560)"><circle r={78} fill="#fdf3cf" /><circle cx={-18} cy={-14} r={15} fill="#e3d6a8" /><circle cx={22} cy={18} r={10} fill="#e3d6a8" /></g></g>
      <Kincir x={800} y={960} s={0.95} /><path d="M-300 960Q200 900 540 950T1400 930V2300H-300Z" fill="#a9b84c" /><path d="M-300 1060Q300 1010 700 1060T1400 1040V2300H-300Z" fill="#93a53c" />{range(60).map((i) => <path key={i} d={`M${rnd(`gx${i}`, -40, 1120)} ${rnd(`gy${i}`, 1090, 1800)}q4-26 ${S(t * 3 + i) * 7}-44`} stroke={i % 2 ? '#4f8338' : '#a3c964'} strokeWidth={7} fill="none" strokeLinecap="round" />)}
      <Jerami k="shj" x={820} y={1286} w={210} h={190} n={150} /><Kelinci k="shk" x={420} y={1290} s={1.24} angguk={12 + S(t * 9) * 4} kunyah={Math.max(0, S(t * 20))} mata={[0.6, 0.5]} />
      <rect x={-300} y={900} width={1700} height={1500} fill="#22386a" opacity={gl * 0.45} style={{ mixBlendMode: 'multiply' }} />
    </Kam></Frame>
  );
};
/* ---------- 5 ---------- */
export const KebanyakanWortel: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.08} fy={900} dx={20}>
      <DapurHijau k="ky" h={800} m="pagi">
        <KelinciDepan k="kyk" x={540} y={960} s={0.9} mata={[S(t * 6) * 0.6, -0.5]} kunyah={Math.max(0, S(t * 22))} miring={S(t * 5) * 4} />
        {range(20).map((i) => { const w = i * 0.085, u = Math.min(1, Math.max(0, (t - w) / 0.34)), q = Math.floor(i / 7), tx = 130 + (i % 7) * 137 + (q % 2) * 60 + (q === 1 ? 0 : 0), ty = 1290 - q * 66 - (Math.abs((i % 7) - 3) > 1 ? 40 : 0); return u <= 0 ? null : <Wortel key={i} x={tx} y={ty - (1 - u * u) * 900} s={0.72} r={(i % 2 ? 74 : -98) + S(i * 5) * 16 + (1 - u) * 180} />; })}
        {range(9).map((i) => { const u = (t * 0.9 + i / 9) % 1; return <g key={i} transform={`translate(${120 + i * 106} ${1060 - u * 330 + S(i * 3) * 80}) rotate(${u * 160 + i * 30})`} opacity={S(u * 3.14)}><rect x={-22} y={-22} width={44} height={44} rx={5} fill="#fffdf4" stroke="#cfc6b2" strokeWidth={4} /></g>; })}
      </DapurHijau>
    </Kam></Frame>
  );
};
export const Kembung: React.FC = () => {
  const t = useT(), g = kata('5B', 'kembung', 0.8) - 0.1, b = naik(t, 0.1, 0.35) * 0.35 + naik(t, g, 0.35) * 0.65 + (t > g ? S((t - g) * 16) * 0.07 * Math.exp(-(t - g) * 3) : 0);
  return (
    <Frame><Kam laju={0.09} fx={520} fy={1040} dx={-18}>
      <Rumah k="kb" h={860} isi="kasur" warna={['#f4dcc8', '#d98f7c']} jendela={70}><Kelinci k="kbk" x={500} y={1290} s={1.4} kembung={b} kuping={0.35 * b} kedip={0.1 + b * 0.25} mata={[-0.5, 0.6]} angguk={b * 8} />
        {b > 0.3 && range(3).map((i) => <path key={i} d={`M${215 - i * 34} ${1000 - i * 24}q-40 120 0 ${190 + i * 40}`} stroke="#fff6d8" strokeWidth={13} fill="none" strokeLinecap="round" opacity={(0.85 - i * 0.22) * (0.6 + 0.4 * S(t * 14 - i))} />)}
      </Rumah>
    </Kam></Frame>
  );
};
export const PenuhAngin: React.FC = () => {
  const t = useT(), y = 620 + S(t * 3) * 26, x = 700 + S(t * 2.1) * 26, tx = 316 + 1.16 * 128, ty = 1236 - 1.16 * 560;
  return (
    <Frame><Kam laju={0.05} fy={820} dx={20} dy={-10}>
      <PasarMalam h={860} k="pa">
        <Orang b={SA} x={316} y={1236} s={1.16} mulut="ngap" hadap={0.5} mata={[0.8, -1]} miring={5 + S(t * 3) * 3} alat={<path d={`M124-446Q${150 + S(t * 3) * 12}-380 ${118 + S(t * 4) * 14}-300`} stroke="#c9382c" strokeWidth={7} fill="none" strokeLinecap="round" />} tangan={[santai(-1), { siku: [146, -438], tuju: [128, -532], tgn: 'genggam', atas: true }]} />
        <path d={`M${tx} ${ty - 8}Q${tx + 60 + S(t * 3) * 20} ${(ty + y) / 2 + 110} ${x - 10} ${y + 44}`} stroke="#c9382c" strokeWidth={8} fill="none" />
        <Kelinci k="pak" x={x} y={y + 40} s={0.88} kembung={1} kuping={0.4} r={S(t * 2.6) * 7} kedip={0.05} mata={[-0.4, 0.8]} bayang={false} />
        <g transform={`translate(${x - 10} ${y + 44})`}><path d="M0 0C-40-34-56-6-44 12C-34 24-12 12 0 0C40-34 56-6 44 12C34 24 12 12 0 0Z" fill="#c9382c" stroke="#7d1f18" strokeWidth={5} /><circle r={11} fill="#7d1f18" /></g>
        <ellipse cx={x} cy={1262} rx={170} ry={20} fill="url(#bay)" opacity={0.6} />
        {range(4).map((i) => <path key={i} d={`M${880 + i * 24} ${430 + i * 150}q${50 + S(t * 6 + i) * 16}-34 100 0t90 0`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />)}
      </PasarMalam>
    </Kam></Frame>
  );
};
/* ---------- 6 ---------- */
export const SakitBanget: React.FC = () => {
  const t = useT(), g = kata('6A', 'sakit', 0.5), u = naik(t, g - 0.12, 0.18), f = S(t * 48) * 5 * u;
  return (
    <Frame><Kam laju={0.1} fy={820} dx={-14}>
      <Kandangan k="sb" /><KelinciDepan k="sbk" x={540 + f} y={900} s={1.75} sakit={u} kuping={u * 0.75} miring={-5 * u + S(t * 5) * 2} mata={[0, 0.5]} />
      {t > g && range(8).map((i) => { const a = -2.7 + i * 0.32 * 1.05, q = 330 + S(t * 17 + i) * 18; return <path key={i} d={`M${540 + Math.cos(a) * q} ${860 + S(a) * q}L${540 + Math.cos(a) * (q + 100)} ${860 + S(a) * (q + 100)}`} stroke="#fff3c4" strokeWidth={18} strokeLinecap="round" opacity={0.85} />; })}
      <Merah t0={g} sisa={0.24} />
    </Kam></Frame>
  );
};
/** dalam kandang: dinding papan, alas rumput kering */
const Kandangan: React.FC<{ k: string; m?: 'siang' | 'malam' }> = ({ k, m = 'siang' }) => <g><rect x={-300} y={-300} width={1700} height={2600} fill="#a9774a" />{range(13).map((i) => <g key={i}><path d={`M-300 ${-160 + i * 130}H1400`} stroke="#7b5230" strokeWidth={9} /><path d={`M${rnd(`${k}a${i}`, -100, 500)} ${-90 + i * 130}q200-18 ${rnd(`${k}b${i}`, 300, 640)} 6`} stroke="#94653c" strokeWidth={6} fill="none" /><circle cx={rnd(`${k}c${i}`, 60, 1020)} cy={-96 + i * 130} r={8} fill="#6b4526" /></g>)}<path d="M-300 1210H1400V2300H-300Z" fill="#c9ab58" />{range(150).map((i) => { const x = rnd(`${k}x${i}`, -60, 1140), y = rnd(`${k}y${i}`, 1206, 1900); return <path key={i} d={`M${x} ${y}l${rnd(`${k}p${i}`, -90, 90)} ${rnd(`${k}q${i}`, -26, 12)}`} stroke={['#e9d68e', '#b99c4a', '#f0e0a0', '#a08438'][i % 4]} strokeWidth={8} strokeLinecap="round" />; })}{m === 'malam' && <rect x={-300} y={-300} width={1700} height={2600} fill="#3d558f" opacity={0.7} style={{ mixBlendMode: 'multiply' }} />}</g>;
export const GakMauMakan: React.FC = () => {
  const t = useT(), g = kata('6B', 'nggak', 1) - 0.1, u = naik(t, g, 0.25), d = naik(t, 0.05, 0.45), w = S(t * 9) * 26;
  return (
    <Frame><Kam laju={0.06} fx={520} fy={980} dx={18}>
      <Kandangan k="gm" />
      <g transform={`rotate(${-4 * u} 430 1290)`}><Kelinci k="gmk" x={400 + u * 100} y={1290} s={1.32} flip={u > 0.5} kuping={0.45} kedip={0.4} bungkuk={0.7} angguk={6 + S(t * 15) * 13 * u} mata={[0.2, 0.6]} /></g>
      <LenganDekat x={1030 - d * 170 + w * 0.5} y={930 + w} r={-62} s={3} isi={<g transform="rotate(20)"><Ikat x={0} y={0} s={0.52} r={0} /></g>} />
    </Kam></Frame>
  );
};
/* ---------- 7 ---------- */
export const PasGakMakan: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.06} fy={900} dx={-22}>
      <Rumah k="pg" h={860} m="malam" isi="sofa" warna={['#d8cfe4', '#8d7fae']} jendela={110}>
        <g transform={`translate(760 60) rotate(${S(t * 1.8) * 6})`} opacity={0.34}><path d="M420-60Q180 90-150 150M150 60Q60 190-60 260M250 10Q160 220 100 330" stroke="#1f1a3a" strokeWidth={22} fill="none" strokeLinecap="round" />{range(16).map((i) => <ellipse key={i} cx={-160 + (i * 83) % 420} cy={120 + (i * 47) % 230} rx={46} ry={17} fill="#1f1a3a" transform={`rotate(${i * 37 + S(t * 4 + i) * 14} ${-160 + (i * 83) % 420} ${120 + (i * 47) % 230})`} />)}</g>
        <Jerami k="pgj" x={790} y={1296} w={190} h={150} n={130} /><Mangkuk x={520} y={1310} s={0.75} isi={1} />
        <Kelinci k="pgk" x={400 + S(t * 26) * 6} y={1290} r={S(t * 5) * 3} s={1.1} flip kuping={0.5} kedip={0.46} bungkuk={0.8} angguk={8 + S(t * 5) * 9} mata={[0.2, 0.7]} />
        {[0, 1, 2, 3].map((i) => { const u = (t * 0.8 + i * 0.27) % 1; return <circle key={i} cx={792 + S(u * 6.283 + i) * 120} cy={1130 - S(u * 12.566 + i) * 80} r={10} fill="#2b1a10" />; })}
      </Rumah>
    </Kam></Frame>
  );
};
export const MakinMampet: React.FC = () => {
  const t = useT(), g = kata('7B', 'mampet', 1.4) - 0.15, st = naik(t, g - 0.5, 0.5), jalan = Math.min(t, g - 0.5) * 0.7 + (t > g - 0.5 ? (1 - Math.exp(-Math.max(0, t - g + 0.5) * 5)) * 0.14 : 0), gt = t > g ? S(t * 60) * 5 * Math.exp(-(t - g) * 2) : 0;
  return (
    <Frame><Kam laju={0.05} fy={900} dx={-22}><g transform={`translate(${gt} 0)`}><Pabrik t={t * (1 - st * 0.7)} mc={st} jalan={jalan} />
      {/* sumbatan di pipa keluar */}
      {range(9).map((i) => { const u = naik(t, 0.1 + i * 0.1, 0.3); return <g key={i} transform={`translate(${872 + (i % 3) * 84 - (1 - u) * 120} ${1078 + Math.floor(i / 3) * 52}) scale(${u})`}><circle r={50} fill="#5b4526" stroke="#33260f" strokeWidth={6} /><circle cx={-14} cy={-14} r={12} fill="#8a6c40" /></g>; })}
      <g transform="translate(540 700)">{range(3).map((i) => { const u = (t * 0.9 + i / 3) % 1; return <circle key={i} cx={(i - 1) * 190 + S(u * 8) * 20} cy={60 - u * 150} r={34 + u * 26} fill="#dff0ea" fillOpacity={0.55} stroke="#fff" strokeWidth={5} opacity={st * (1 - u)} />; })}</g></g>
      <g transform={`translate(640 440) scale(${Math.max(0.001, pop(t, g))})`}><path d="M0-130L150 120H-150Z" fill="#fad146" stroke="#7b2a10" strokeWidth={18} strokeLinejoin="round" /><path d="M0-50V40" stroke="#7b2a10" strokeWidth={26} strokeLinecap="round" /><circle cy={82} r={15} fill="#7b2a10" /></g>
      <Merah t0={g} sisa={0.2} puncak={0.5} />
    </Kam></Frame>
  );
};
/* ---------- 8 ---------- */
export const SatuDuaHari: React.FC = () => {
  const t = useT(), a = kata('8A', 'satu', 0.7), b = kata('8A', 'dua', 1), c = naik(t, a, 0.25) + naik(t, b, 0.25);
  return (
    <Frame><Kam laju={0.06} fy={820} dx={-16}>
      <Rumah k="sd" h={1090} m="sore" isi="rak" warna={['#efe3b8', '#b9893f']}><Kalender x={360} y={350} s={1.04} coret={c} r={S(t * 5) * 3.6} /><Kelinci k="sdk" x={650} y={1310} s={0.85} kembung={0.3 + c * 0.1} kuping={0.6} kedip={0.5} bungkuk={0.9} angguk={8 + S(t * 6) * 8} /></Rumah>
    </Kam></Frame>
  );
};
export const MakinBengkak: React.FC = () => {
  const t = useT(), b = 0.5 + naik(t, 0.1, 1) * 0.55 + S(t * 6) * 0.03, w = S(t * 9) * 7;
  return (
    <Frame><Kam laju={0.08} fy={960} dx={20}>
      <Beranda k="mb" h={760} m="sore">
        <Orang b={SA} x={300} y={1600} s={1.36} kaki={null} bayang={false} mulut="ngap" hadap={0.4} mata={[0.5, 1]} miring={8 + w} tangan={[{ siku: [-128, -430], tuju: [-88, -540 + w * 3], tgn: 'buka', atas: true }, santai(1)]} />
        <Orang b={SB} x={790} y={1600} s={1.36} kaki={null} bayang={false} mulut="meringis" hadap={-0.4} mata={[-0.5, 1]} miring={-8 - w} tangan={[santai(-1), { siku: [128, -430], tuju: [88, -540 - w * 3], tgn: 'buka', atas: true }]} />
        <Meja y={1130} k="mb" kain="#7d9b6a" /><Kelinci k="mbk" x={520} y={1290} s={1.12} kembung={b} kuping={0.8} kedip={0.55} bungkuk={0.9} angguk={10} />
      </Beranda>
    </Kam></Frame>
  );
};
export const AkhirnyaMati: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.05} fy={940} dx={-18}>
      <Belakang h={800} k="am" m="malam"><g /></Belakang>
      <Orang b={SA} x={800} y={1210} s={1.04} mulut="datar" hadap={-0.4} mata={[-0.6, 1]} miring={-10 + S(t * 4) * 4} tangan={[{ siku: [-116, -426], tuju: [-14, -400], tgn: 'kepal', atas: true }, { siku: [116, -426], tuju: [18, -372], tgn: 'kepal', atas: true }]} />
      <Mangkuk x={925} y={1306} s={0.5} /><Kelinci k="amk" x={350} y={1290} s={1.3} lemas={1} kedip={1} kembung={0.3} napas={0} />
      {range(5).map((i) => { const x = 160 + i * 96; return <g key={i} transform={`translate(${x} ${1322 + (i % 2) * 10}) rotate(${S(i * 2 + t) * 6})`}><path d="M0 0V-54" stroke="#4b8a45" strokeWidth={6} /><g transform="translate(0 -60)">{range(5).map((j) => <ellipse key={j} cy={-12} rx={9} ry={12} fill="#f4ecd8" transform={`rotate(${j * 72})`} />)}<circle r={7} fill="#e9c659" /></g></g>; })}
      {range(16).map((i) => { const u = (t * 0.6 + i / 16) % 1; return <path key={i} transform={`translate(${(i * 173) % 1080 + S(u * 7 + i) * 90} ${220 + u * 1080}) rotate(${u * 500 + i * 50}) scale(1.6)`} d="M-24 0Q0-17 24 0Q0 17-24 0Z" fill={i % 2 ? '#8d8a3e' : '#b3803a'} />; })}
      <rect x={-300} y={-300} width={1700} height={2660} fill="#3d4f94" opacity={0.42} style={{ mixBlendMode: 'multiply' }} />{range(14).map((i) => <circle key={i} cx={rnd(`kn${i}`, 40, 1040) + S(t * 1.7 + i) * 60} cy={rnd(`ko${i}`, 620, 1240) + S(t * 2.3 + i * 2) * 50} r={9} fill="#f6f08a" opacity={0.45 + 0.5 * S(t * 6 + i * 3)} />)}
    </Kam></Frame>
  );
};
/* ---------- 9 ---------- */
export const BikinKaget: React.FC = () => <Frame><Panik b={SA} angkat={46} mulai={kata('9A', 'kaget', 0.7) - 0.05} lihat={[0.2, 0.4]} latar={<Gang h={1100} k="bk"><g /></Gang>} sisa={0.2} /></Frame>;
/** topeng kelinci tersenyum di tongkat */
const Topeng: React.FC = () => <g><path d="M-9 90H9V236H-9Z" fill="#a8734a" stroke="#5e3d1e" strokeWidth={4} /><path d="M-66-100C-28-126 28-126 66-100C106-70 122-8 114 40C104 92 56 114 0 114C-56 114-104 92-114 40C-122-8-106-70-66-100Z" fill="#ffd9a0" stroke="#8a5a14" strokeWidth={7} /><path d="M40-112C100-70 110 40 40 108C100 100 112 60 114 40C122-8 106-70 66-100Z" fill="#e0a85c" opacity={0.6} />{[-1, 1].map((z) => <g key={z}><path d={`M${z * 98}-14Q${z * 72}-54 ${z * 46}-14`} stroke="#5a2f10" strokeWidth={12} fill="none" strokeLinecap="round" /><circle cx={z * 82} cy={28} r={20} fill="#ef8f7e" opacity={0.8} /></g>)}<path d="M-14 10H14L0 26Z" fill="#c4553f" /><path d="M-56 44Q0 104 56 44Q0 62-56 44Z" fill="#fff" stroke="#5a2f10" strokeWidth={7} strokeLinejoin="round" /></g>;
export const JagoNyembunyiin: React.FC = () => {
  const t = useT(), g = kata('9B', 'nyembunyiin', 1.4) - 0.1, u = naik(t, g, 0.4), g2 = t > g + 0.9 ? naik(t, g + 0.9, 0.25) * (1 - naik(t, g + 1.5, 0.25)) : 0, v = u * (1 - g2 * 0.55), tx = (1 - v) * 190, ty = 6 + (1 - v) * 120, ta = (1 - v) * 24 + S(t * 4) * 2, gx = tx - S((ta * Math.PI) / 180) * 190, gy = ty + Math.cos((ta * Math.PI) / 180) * 190;
  return (
    <Frame><Kam laju={0.06} fy={880} dx={18}>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#4a1f2c" />{range(15).map((i) => <path key={i} d={`M${-260 + i * 120}-300Q${-230 + i * 120 + S(t * 1.6 + i) * 10} 500 ${-260 + i * 120} 1190`} stroke={i % 2 ? '#8f2f3a' : '#a83a44'} strokeWidth={122} fill="none" />)}
      <path d="M-300 1170H1400V2300H-300Z" fill="#a8734a" />{range(10).map((i) => <path key={i} d={`M${540 + (i - 4.5) * 130} 1170L${540 + (i - 4.5) * 300} 2100`} stroke="#7b5230" strokeWidth={8} />)}<path d="M340-100L120 1330H960L740-100Z" fill="#ffe89a" opacity={0.17} />
      <KelinciDepan k="jnk" x={540} y={890} s={1.05} sakit={1} kuping={0.55 - u * 0.4} miring={S(t * 30) * 1.5} bayang kakiKanan={false} depan={<g><g transform={`translate(${tx} ${ty}) rotate(${ta}) scale(1.06)`}><Topeng /></g>{[[KL.g, 50], [KL.w, 45]].map(([c, w]) => <path key={c} d={`M92 274Q${(92 + gx) / 2 + 8} ${(274 + gy) / 2 + 16} ${gx} ${gy}`} stroke={c as string} strokeWidth={w as number} fill="none" strokeLinecap="round" />)}<ellipse cx={gx} cy={gy} rx={33} ry={27} fill={KL.w} stroke={KL.g} strokeWidth={2.4} strokeOpacity={0.6} /><path d={`M${gx - 10} ${gy - 24}v17M${gx + 10} ${gy - 24}v17`} stroke={KL.g} strokeWidth={3} opacity={0.6} strokeLinecap="round" /></g>} />
      {range(5).map((i) => { const q = (t * 1.2 + i / 5) % 1; return <Tetes key={i} x={540 + (i % 2 ? 1 : -1) * (150 + i * 8)} y={760 + q * 180} s={1.5 * (1 - q * 0.4)} />; })}
      {/* poni panggung */}{range(9).map((i) => <path key={i} d={`M${-90 + i * 140}-60H${50 + i * 140}V170Q${-20 + i * 140} 250 ${-90 + i * 140} 170Z`} fill={i % 2 ? '#8f2f3a' : '#b8434d'} stroke="#e9c659" strokeWidth={7} />)}
    </Kam></Frame>
  );
};
/* ---------- 10 ---------- */
const Padang: React.FC<{ k: string; h: number; children?: React.ReactNode }> = ({ k, h, children }) => <Savana h={h} k={k} batu={k !== 'pt'}>{children}</Savana>;
export const HewanMangsa: React.FC = () => {
  const t = useT(), u = t / 1.7;
  return (
    <Frame><Kam laju={0.06} fy={900} dx={-24}>
      <Padang k="hm" h={780}>
        <ellipse cx={-60 + u * 900} cy={1240} rx={230} ry={36} fill="#1c3a14" opacity={0.45} />
        <Kelinci k="hmk" x={600} y={1290} s={0.95} kedip={0} mata={[-0.3, -1]} angguk={-14} kuping={0.05} napas={3} />
        <Elang x={40 + u * 560} y={560 + S(t * 3) * 24} s={1.5} f={t * 9} r={12} />
      </Padang>
    </Kam></Frame>
  );
};
export const PuraAnteng: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.09} fy={860} dx={16}>
      <Padang k="pt" h={860}>
        <KelinciDepan k="ptk" x={540} y={880} s={1.42} kedip={0.4} kunyah={Math.max(0, S(t * 13)) * 0.7} mata={[S(t * 5) * 0.9, 0]} kuping={0.04} miring={S(t * 4) * 4} />
        <Kupu x={200} y={620} s={1.1} c={['#f4f0e4', '#e6b36a']} /><Kupu x={900} y={560} s={0.9} f={3} />
        {range(4).map((i) => { const q = (t * 0.9 + i / 4) % 1; return <Tetes key={i} x={540 + [-178, 176, -196, 190][i]} y={760 + q * 260} s={2 * (1 - q * 0.3)} />; })}
        <ellipse cx={540 + S(t * 1.8) * 330} cy={1330} rx={330} ry={52} fill="#1c3a14" opacity={0.4} />
      </Padang>
    </Kam></Frame>
  );
};
export const BiarGakDiincar: React.FC = () => {
  const t = useT(), g = kata('10C', 'musuh', 1) - 0.1, i = Math.min(2, t * 2.4), x = 240 + 300 * (i < 1 ? naik(i, 0, 0.6) : i < 2 ? 1 + naik(i, 1, 0.6) : 2), y = 1050 + S(t * 5) * 10;
  return (
    <Frame><Kam laju={0.05} fy={940} dx={-20}>
      <Padang k="bd" h={720}>
        {[[210, 1140], [540, 1190], [870, 1140]].map(([a, b], n) => <Kelinci key={a} k={`bdk${n}`} x={a} y={b} s={0.54} flip={n === 2} kedip={n === 1 ? 0.35 : 0.15} kunyah={Math.max(0, S(t * 18 + n))} angguk={8 + S(t * 6 + n * 2) * 13} />)}
      </Padang>
      {/* pandangan elang: dua lingkaran menyatu */}
      <mask id="bdm"><rect x={-400} y={-400} width={1900} height={2800} fill="#fff" /><ellipse cx={360} cy={980} rx={420} ry={430} fill="#000" /><ellipse cx={720} cy={980} rx={420} ry={430} fill="#000" /></mask><rect x={-400} y={-400} width={1900} height={2800} fill="#1d120b" opacity={0.86} mask="url(#bdm)" />
      <g transform={`translate(${x} ${y})`} stroke="#d8322a" strokeWidth={13} fill="none" opacity={t > g ? 0.35 + 0.35 * S(t * 40) : 1}><circle r={118} /><path d="M0-160V-76M0 76V160M-160 0H-76M76 0H160" strokeLinecap="round" /></g>
      <g transform={`translate(540 700) scale(${Math.max(0.001, pop(t, g))})`} fill="none" strokeLinecap="round"><path d="M-52-40Q-44-104 6-102Q62-98 56-44Q50-8 4 6V36" stroke="#5a3a10" strokeWidth={46} /><path d="M-52-40Q-44-104 6-102Q62-98 56-44Q50-8 4 6V36" stroke="#fad146" strokeWidth={28} /><circle cx={4} cy={92} r={23} fill="#5a3a10" stroke="none" /><circle cx={4} cy={92} r={15} fill="#fad146" stroke="none" /></g>
    </Kam></Frame>
  );
};
/* ---------- 11 ---------- */
export const BaruSadar: React.FC = () => {
  const t = useT(), g = kata('11A', 'lemas', 1.4) - 0.1, q = 0.55 + naik(t, g - 0.2, 0.4) * 0.45;
  return (
    <Frame><Kam laju={0.09} fx={620} fy={940} dx={-24}>
      <Rumah k="bs" h={820} m="pagi" warna={['#cfe0cf', '#7fa08a']} jendela={90}><Bingkai x={900} y={300} s={0.95} r={S(t * 4) * 5} /><g transform={`translate(600 -20) rotate(${S(t * 3.4) * 11})`}><path d="M0-200V250" stroke="#4a3b2c" strokeWidth={8} /><path d="M-34 240H34L104 350H-104Z" fill="#e9b04a" /><path d="M10 240H34L104 350H40Z" fill="#c98a2c" /><circle cy={362} r={28} fill="#fff3c4" /></g>
        <Kandang x={660} y={1230} s={1.18} buka isi={<Kelinci k="bsk" x={-20} y={-150} s={0.72} lemas={q} kedip={0.5 + (q - 0.55) * 0.6} kembung={0.4} bayang={false} />} />
        <Orang b={SA} x={190} y={1900} s={1.72} punggung bayang={false} miring={7 + S(t * 5) * 4} tangan={[{ siku: [-126, -424], tuju: [-140, -326], tgn: 'buka', atas: true }, { siku: [138, -452], tuju: [222 + S(t * 8) * 44, -524 + S(t * 8) * 18], tgn: 'buka', atas: true }]} />
      </Rumah>
    </Kam></Frame>
  );
};
export const UdahTerlambat: React.FC = () => {
  const t = useT(), g = kata('11B', 'terlambat', 1.1), u = Math.min(1, (t + 0.15) / Math.max(0.6, g + 0.2)), h = 210 * (1 - u), b = 205 * u;
  return (
    <Frame><Kam laju={0.06} fy={840} dx={20}>
      <Rumah k="ut" h={900} m="malam" warna={['#e0d2dd', '#a37b96']} jendela={690}><Kelinci k="utk" x={760} y={1240} s={0.72} flip lemas={1} kedip={0.95} kembung={0.3} napas={0.4} /><Meja y={1262} k="ut" /></Rumah>
      <g transform={`translate(420 830) rotate(${S(t * 5) * 3.5} 0 450)`}><ellipse cy={452} rx={250} ry={26} fill="url(#bay)" />
        <clipPath id="jpA"><path d="M-150-380H150C150-200 60-70 16 0H-16C-60-70-150-200-150-380Z" /></clipPath><clipPath id="jpB"><path d="M-150 380H150C150 200 60 70 16 0H-16C-60 70-150 200-150 380Z" /></clipPath>
        <path d="M-150-380H150C150-200 60-70 16 0C60 70 150 200 150 380H-150C-150 200-60 70-16 0C-60-70-150-200-150-380Z" fill="#dff0f2" fillOpacity={0.55} stroke="#7fa3ab" strokeWidth={10} />
        <g clipPath="url(#jpA)"><path d={`M-200 ${-h - 10}Q0 ${-h + 40} 200 ${-h - 10}V20H-200Z`} fill="#e6b84e" /></g><g clipPath="url(#jpB)"><path d={`M-200 400V${390 - b * 0.7}Q0 ${360 - b * 1.25} 200 ${390 - b * 0.7}V400Z`} fill="#e6b84e" /><path d={`M30 400V${380 - b}Q120 ${360 - b * 0.9} 200 ${390 - b * 0.7}V400Z`} fill="#b9852a" opacity={0.6} /></g>{u < 1 && <path d={`M0-10V${370 - b * 0.9}`} stroke="#e6b84e" strokeWidth={14} />}{u < 1 && range(16).map((i) => { const q = (t * 2.6 + i / 16) % 1; return <circle key={i} cx={S(i * 5) * (12 + q * 70)} cy={20 + q * (340 - b * 0.9)} r={7} fill="#f3cf74" />; })}
        <path d="M-118-340Q-112-210-60-120" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />{[-410, 380].map((y) => <g key={y}><rect x={-196} y={y} width={392} height={54} rx={14} fill="#8a5b34" /><rect x={-196} y={y + 30} width={392} height={24} rx={10} fill="#6b4526" /></g>)}{[-176, 176].map((x) => <rect key={x} x={x - 13} y={-370} width={26} height={760} fill="#a8734a" />)}</g>
    </Kam></Frame>
  );
};
