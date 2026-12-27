/** Episode kecoa. SA = "kamu" (kaos oranye), SB = temennya (peci, kemeja tosca). */
import React from 'react';
import { Sequence, useCurrentFrame } from 'remotion';
import { Papan, range, rnd } from './kit';
import { Frame } from './Scenes';
import { Lengan, Lgn, Orang } from './orang';
import { Kam, Kampung, kata, naik, Panah, pop, S, SA, SB, useT } from './alat';
import { CK, KakiSandal, KecoaAtas, KecoaDepan, KecoaSamping, KepalaKecoa, Sandal } from './kecoa';
import { Dapur, Gelas, Kalender, LantaiAtas, Mandi, Meja, Ruang, Teras } from './rumah';
import { Merah, Panik, santai } from './bahaya';
import { FILM_FRAMES, PANEL_START } from './filmData';

const X: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${Math.max(0.001, s)})`} strokeLinecap="round"><path d="M-74-74L74 74M74-74L-74 74" stroke="#6b160f" strokeWidth={78} /><path d="M-74-74L74 74M74-74L-74 74" stroke="#d8322a" strokeWidth={60} /></g>;
const Centang: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${Math.max(0.001, s)})`} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M-80 6L-22 66L88-66" stroke="#1d4d24" strokeWidth={70} /><path d="M-80 6L-22 66L88-66" stroke="#58b04a" strokeWidth={50} /></g>;
const PapanInfo: React.FC<{ y: number; h: number; children: React.ReactNode }> = ({ y, h, children }) => (
  <g>
    <ellipse cx={540} cy={1300} rx={440} ry={36} fill="url(#bay)" />
    {[200, 820].map((x) => <g key={x}><rect x={x} y={y - 46} width={62} height={1346 - y} rx={6} fill="#6e4526" /><rect x={x + 38} y={y - 46} width={24} height={1346 - y} fill="#553319" /></g>)}
    <rect x={76} y={y} width={928} height={h} rx={10} fill="#b98a52" stroke="#5e3d1e" strokeWidth={5} />
    {range(5).map((i) => <g key={i}><path d={`M78 ${y + ((i + 1) * h) / 6}H1002`} stroke="#7f5a30" strokeWidth={5} /><path d={`M${120 + i * 90} ${y + (i + 0.45) * (h / 6)}q180-16 ${360 + i * 20} 4`} stroke="#9c7140" strokeWidth={4} fill="none" /></g>)}
    {children}
  </g>
);
/** garis benturan memancar */
const Plak: React.FC<{ x: number; y: number; t: number; r?: number; n?: number }> = ({ x, y, t, r = 270, n = 12 }) => t < 0 || t > 0.4 ? null : <g stroke="#fff3c4" strokeLinecap="round" opacity={1 - t / 0.4}>{range(n).map((i) => { const a = (i / n) * 6.283 + 0.2, q = r + t * 420, l = 90 * (1 - t / 0.5); return <path key={i} d={`M${x + Math.cos(a) * q} ${y + S(a) * q}L${x + Math.cos(a) * (q + l)} ${y + S(a) * (q + l)}`} strokeWidth={20} />; })}</g>;
/** sandal dipegang di tumitnya, buat prop alat. pergelangan di x y */
const Pegang: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><Sandal x={0} y={-104} s={0.58} /></g>;

/* ---------- LOOP: satu gambar dari baris 12 nyambung ke baris 1 ---------- */
/** panjang adegan terakhir. Adegan pertama lanjut tepat dari frame sesudahnya, jadi gambarnya nggak lompat waktu video muter ulang */
const AKHIR = FILM_FRAMES - PANEL_START[PANEL_START.length - 1];
const Geprekan: React.FC = () => {
  const tau = (useCurrentFrame() - AKHIR) / 24, hit = Math.max(0.2, kata('1A', 'geprek', 0.42) + 0.06);
  const angkat = naik(tau, -AKHIR / 24 - 0.3, 0.75), turun = Math.max(0, Math.min(1, (tau - hit + 0.14) / 0.14)) ** 2, d = tau - hit;
  const h = (0.35 + 0.65 * angkat + S(tau * 21) * 0.018) * (1 - turun) + (d > 0 ? Math.exp(-d * 9) * Math.abs(S(d * 26)) * 0.1 : 0);
  const g = d > 0 ? Math.exp(-d * 8) * 16 : 0, kr = d > 0 ? S(d * 24) * 7 : 0, z = 1.08 + 0.045 * (tau + 1);
  return (
    <Frame>
      <g transform={`translate(${540 + S(tau * 80) * g} ${860 + S(tau * 67) * g}) scale(${z}) translate(-540 -860)`}>
        <LantaiAtas k="lp" />
        <KecoaAtas x={500 + tau * 6} y={840 - tau * 8} s={1.28} r={-16 + kr} gepeng={turun} fase={d > 0 ? d * 34 : undefined} />
        <ellipse cx={520 - h * 120} cy={880 + h * 90} rx={150 + h * 60} ry={330 + h * 60} fill="url(#bay)" opacity={0.95 - h * 0.4} transform={`rotate(-20 520 880)`} />
        <g transform={`translate(${520 + h * 215} ${850 + h * 130}) rotate(${-18 + h * 26}) scale(${1 + h * 0.28})`}>
          <Sandal x={0} y={0} s={1.5} />
          <g transform="translate(26 398) scale(4.1) rotate(-8)"><Lengan b={SA} bahu={[60, 300]} sisi={1} g={{ siku: [30, 190], tuju: [0, -10], tgn: 'genggam' }} /></g>
        </g>
        <Plak x={520} y={850} t={d} r={400} n={14} />
      </g>
    </Frame>
  );
};
export const BahkanPas: React.FC = () => <Geprekan />;
export const Geprek: React.FC = () => <Sequence from={-AKHIR} layout="none"><Geprekan /></Sequence>;

/* ---------- 1 ---------- */
export const MasihKabur: React.FC = () => {
  const t = useT(), u = t * 300, k = pop(t, 0.15);
  return (
    <Frame><Kam laju={0.06} fy={900} dx={30}>
      <Dapur k="mk" h={800} m="siang">
        <Orang b={SA} x={360} y={1190} s={1.02} mulut="ngap" panik={undefined} hadap={0.7} mata={[0.9, 0.9]} miring={4 + S(t * 9) * 2} alat={<Pegang x={-176} y={-600 + S(t * 9) * 10} r={-24} />} tangan={[{ siku: [-158, -474], tuju: [-176, -578 + S(t * 9) * 10], tgn: 'genggam', atas: true }, { siku: [128, -430], tuju: [198, -500 - k * 10], tgn: 'buka', atas: true }]} />
        <KecoaSamping k="mkc" x={330 + u} y={1290} s={1.25} fase={t * 34} kedip={0.1} lirik={-0.8} r={S(t * 34) * 1.5} />
        {range(5).map((i) => { const a = (t * 2.4 + i / 5) % 1; return <circle key={i} cx={70 + u - a * 200} cy={1276 - a * 70 + i * 5} r={12 + a * 34} fill="#fff4dc" opacity={0.75 * (1 - a)} />; })}
      </Dapur>
    </Kam></Frame>
  );
};
/* ---------- 2 ---------- */
export const KerasLentur: React.FC = () => {
  const t = useT(), g = kata('2A', 'lentur', 1.6) - 0.25, a = t < g ? Math.max(0, S(t * 13)) : 0, p = t < g ? a * 0.12 : naik(t, g, 0.16) * (1 - naik(t, g + 0.4, 0.14)) + Math.exp(-Math.max(0, t - g - 0.5) * 8) * S(Math.max(0, t - g - 0.5) * 30) * 0.2;
  return (
    <Frame><Kam laju={0.09} fx={480} fy={880} dx={-20}>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#5d8f86" />{range(13).map((i) => <path key={i} d={`M-300 ${-100 + i * 170}Q540 ${-120 + i * 170} 1400 ${-90 + i * 170}`} stroke="#4c7a73" strokeWidth={7} fill="none" />)}
      <KecoaAtas x={400} y={850} s={2.15} r={-8} gepeng={p} fase={undefined}><ellipse cx={24} cy={30} rx={48} ry={38} fill="#2b1006" opacity={0.45 * Math.min(1, p * 1.4)} /></KecoaAtas>
      <g transform={`translate(${575 + (1 - Math.min(1, p * 2 + a)) * 80} ${868 - (1 - Math.min(1, p * 2 + a)) * 30}) rotate(-74) scale(4)`}><g transform="translate(0 62)"><Lengan b={SA} bahu={[40, 300]} sisi={1} g={{ siku: [14, 170], tuju: [0, 0], tgn: 'tunjuk' }} /></g></g>
      {t < g && range(3).map((i) => <path key={i} d={`M${470 + i * 14} ${730 - i * 52}q40-34 92-20`} stroke="#fff3c4" strokeWidth={13} fill="none" strokeLinecap="round" opacity={a > 0.55 ? 0.95 - i * 0.2 : 0} />)}
    </Kam></Frame>
  );
};
export const PelatNekuk: React.FC = () => {
  const t = useT(), b = 0.5 - 0.5 * Math.cos(t * 6.4), q = 176 - b * 34, y = -462, up = -b * 190;
  const lg = (z: 1 | -1): Lgn => ({ siku: [z * (150 + (1 - b) * 8), -446 + 16], tuju: [z * q, y - 40 + 22], tgn: 'genggam', atas: true, putar: z * (4 - b * 16) });
  return (
    <Frame><Kam laju={0.06} fy={860} dx={24}>
      <Kampung h={760} k="pn" m="pagi">
        <Orang b={SA} x={540} y={1840} s={1.75} mulut={b > 0.5 ? 'meringis' : 'senyum'} mata={[0, 0.8]} miring={S(t * 6.4) * 3} tangan={[lg(-1), lg(1)]}
          alat={<g transform="translate(0 -52)"><path d={`M${-q - 26} ${y - 44}C${-q * 0.6} ${y - 60 - up} ${q * 0.6} ${y - 60 - up} ${q + 26} ${y - 44}L${q + 26} ${y + 16}C${q * 0.6} ${y - up} ${-q * 0.6} ${y - up} ${-q - 26} ${y + 16}Z`} fill="#b9c4c9" stroke="#5d6a70" strokeWidth={4} transform="translate(0 30)" /><path d={`M${-q} ${y - 6}C${-q * 0.6} ${y - 24 - up} ${q * 0.6} ${y - 24 - up} ${q} ${y - 6}`} stroke="#f4fafb" strokeWidth={12} fill="none" opacity={0.85} strokeLinecap="round" /></g>} />
      </Kampung>
    </Kam></Frame>
  );
};
/* ---------- 3 ---------- */
export const Ketindih: React.FC = () => {
  const t = useT(), g = kata('3A', 'ketindih', 0.3) + 0.12, u = Math.min(1, Math.max(0, (t - g + 0.2) / 0.2)) ** 2, d = t - g, q = d > 0 ? Math.exp(-d * 9) * 14 : 0;
  return (
    <Frame><Kam laju={0.08} fy={1000} dx={-20}>
      <g transform={`translate(0 ${S(t * 70) * q})`}><Mandi k="kt" h={880}>
        <KecoaSamping k="ktc" x={560} y={1240} s={1.5} fase={d < 0 ? t * 20 : undefined} pipih={Math.max(0, u - 0.55) * 1.9} kedip={0.05} />
        <KakiSandal x={520} y={1180 - (1 - u) * 620} s={1.28} r={(1 - u) * -9} />
        {d > 0 && d < 0.5 && range(8).map((i) => <circle key={i} cx={520 + (i - 3.5) * (110 + d * 260)} cy={1236 - (i % 3) * 20 - d * 60} r={26 + d * 60} fill="#eef8f6" opacity={0.7 * (1 - d * 2)} />)}
      </Mandi></g>
    </Kam></Frame>
  );
};
const Injak: React.FC<{ y: number }> = ({ y }) => <g transform={`translate(0 ${y})`}><path d="M-300-900H1400V-30Q1400 0 1360 0H-300Z" fill="#f6f1e2" /><path d="M-300-150H1400V-24Q1400 0 1360 0H-300Z" fill="#2f78c0" /><path d="M-300-44H1400V-24Q1400 0 1360 0H-300Z" fill="#1f4f86" />{range(18).map((i) => <path key={i} d={`M${-260 + i * 96}-130V-60`} stroke="#5d9bd6" strokeWidth={16} strokeLinecap="round" />)}<path d="M-300-900H1400V-560Q700-470-300-520Z" fill="#cf9566" /><path d="M-300-560Q700-470 1400-560V-520Q700-420-300-470Z" fill="#b0774c" /></g>;
export const Gepeng: React.FC = () => {
  const t = useT(), p = naik(t, 0.12, 0.7) * 0.94 + S(t * 24) * 0.02, atas = 1190 - 135 * 2.15 * (1 - p * 0.66) - 4;
  return (
    <Frame><Kam laju={0.05} fy={1000} dx={18}>
      <Mandi k="gp" h={900} besar={2.4} polos>
        <KecoaSamping k="gpc" x={550} y={1190} s={2.15} pipih={p} kedip={0} lirik={S(t * 14) * 0.6} antena />
        <Injak y={atas} />
        {[190, 900].map((x) => <Panah key={x} x={x} y={atas - 330 + S(t * 11) * 16} r={90} s={1.25} />)}
      </Mandi>
    </Kam></Frame>
  );
};
export const BalikLagi: React.FC = () => {
  const t = useT(), d = Math.max(0, t - 0.22), p = t < 0.22 ? 0.94 : 0.94 * Math.exp(-d * 9) * Math.cos(d * 22), j = kata('3C', 'tanpa', 0.8);
  return (
    <Frame><Kam laju={0.05} fy={1000} dx={-18}>
      <Mandi k="bl" h={900} besar={2.4} polos>
        <KecoaSamping k="blc" x={520 + naik(t, 0.9, 1.2) * 90} y={1200 - Math.abs(S(d * 9)) * 60 * Math.exp(-d * 4)} s={2.2} pipih={p} kedip={0.35} lirik={0.3} fase={t > 0.9 ? t * 13 : undefined} />
        <Injak y={870 - naik(t, 0.05, 0.42) * 1100} />
      </Mandi>
      <Centang x={820} y={560} s={pop(t, j) * 1.1} />
      {t > j && range(6).map((i) => { const a = i * 1.05, u = Math.min(1, (t - j) * 1.8); return <path key={i} transform={`translate(${820 + Math.cos(a) * (150 + u * 70)} ${560 + S(a) * (150 + u * 70)}) scale(${1.2 * (1 - u * 0.7)})`} d="M0-26L7-7L26 0L7 7L0 26L-7 7L-26 0L-7-7Z" fill="#fff3a8" />; })}
    </Kam></Frame>
  );
};
/* ---------- 4 ---------- */
/** kecoa kecil sederhana buat tumpukan, biar tetap kebaca satu-satu */
const Mini: React.FC<{ x: number; y: number; r: number; f: number }> = ({ x, y, r, f }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M-14 8l${-8 + S(f) * 3} 14M2 9l${2 + S(f + 2) * 3} 14M14 8l${9 + S(f + 4) * 3} 12M34-4Q50-14 60-8`} stroke={CK.o} strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={31} cy={1} r={9} fill={CK.g} stroke={CK.o} strokeWidth={2.500} /><path d="M-38 0C-34-17 2-19 20-13V13C2 17-34 15-38 0Z" fill={CK.a} stroke={CK.o} strokeWidth={3} /><path d="M-30-3C-20-11 0-12 12-9" stroke="#f0b277" strokeWidth={4} fill="none" strokeLinecap="round" /><ellipse cx={20} rx={9} ry={13} fill={CK.k} stroke={CK.o} strokeWidth={2.500} /></g>;
const Koin: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path d="M-128-13V13A128 26 0 0 0 128 13V-13Z" fill="#c08a2a" /><path d="M20-13V38A128 26 0 0 0 128 13V-13Z" fill="#8f6118" opacity={0.7} />{range(13).map((i) => <path key={i} d={`M${-114 + i * 19} ${-2 + (1 - ((i - 6) / 7) ** 2) * 23}v18`} stroke="#8f6118" strokeWidth={3.500} />)}<ellipse cy={-13} rx={128} ry={26} fill="#eec355" stroke="#8f6118" strokeWidth={3} /><ellipse cy={-13} rx={98} ry={18} fill="none" stroke="#c08a2a" strokeWidth={4} /></g>;
export const NahanBeban: React.FC = () => {
  const t = useT(), n = Math.min(24, Math.floor(3 + t * 15)), w = S(t * 5) * 0.6;
  return (
    <Frame><Kam laju={0.05} fy={1000} dx={-26}>
      <Ruang k="nb" h={760} m="pagi" warna={['#f0c9a4', '#e8b98e']}><Meja y={1130} k="nb" kain="#4d8f84" />
        <KecoaSamping k="nbc" x={560} y={1260} s={1.5} pipih={0.2 + S(t * 18) * 0.03} kedip={0.35} lirik={0.4} />
        {range(n).map((i) => { const j = t * 15 - i + 3, jt = Math.max(0, 1 - j * 0.35); return <Koin key={i} x={530 + S(i * 1.9) * 9 + w * i * i * 0.11} y={1066 - i * 29 - jt * 240} />; })}
      </Ruang>
    </Kam></Frame>
  );
};
export const RatusanKali: React.FC = () => {
  const t = useT(), a = 9 * Math.exp(-t * 2.4) * Math.cos(t * 8) + S(t * 2.6) * 0.8, r = (a * Math.PI) / 180, U = (z: number): [number, number] => [540 + z * 262 * Math.cos(r), 560 + z * 262 * S(r)];
  const piring = (z: 1 | -1, isi: React.ReactNode) => { const [x, y] = U(z); return <g transform={`translate(${x} ${y})`}><path d="M0 0L-170 330M0 0L170 330" stroke="#6b5a3a" strokeWidth={7} />{isi}<path d="M-190 330H190Q150 396 0 396T-190 330Z" fill="#d9a63c" stroke="#7d5a18" strokeWidth={5} /><path d="M60 332H190Q160 386 60 394Z" fill="#a87820" opacity={0.6} /></g>; };
  return (
    <Frame><Kam laju={0.09} fy={840} dx={22}>
      <Kampung h={800} k="rk" m="sore" pohon={false}>
        <ellipse cx={540} cy={1276} rx={250} ry={30} fill="url(#bay)" /><path d="M512 540H568L584 1210H496Z" fill="#d9a63c" stroke="#7d5a18" strokeWidth={5} /><path d="M380 1270Q400 1200 540 1196T700 1270Z" fill="#c08f2c" stroke="#7d5a18" strokeWidth={5} />
        <g transform={`rotate(${a} 540 560)`}><path d="M268 546H812V576H268Z" fill="#e6b950" stroke="#7d5a18" strokeWidth={5} /></g><circle cx={540} cy={560} r={34} fill="#f2d27a" stroke="#7d5a18" strokeWidth={6} />
        {piring(-1, <KecoaSamping k="rk1" x={8} y={330} s={0.62} bayang={false} kedip={0.35} lirik={0.8} />)}
        {piring(1, <g>{range(36).map((i) => { const q = Math.floor((Math.sqrt(8 * (35 - i) + 1) - 1) / 2), c = 35 - i - (q * (q + 1)) / 2; return <Mini key={i} x={(c - q / 2) * 39 + rnd(`rx${i}`, -7, 7)} y={64 + q * 34 + rnd(`ry${i}`, -5, 5)} r={rnd(`rr${i}`, -38, 38) + (i % 2 ? 180 : 0) + S(t * 9 + i) * 6} f={t * 16 + i} />; })}</g>)}
      </Kampung>
    </Kam></Frame>
  );
};
/* ---------- 5 ---------- */
export const BukanCuma: React.FC = () => {
  const t = useT(), w = S(t * 13) * 16;
  return (
    <Frame><Kam laju={0.06} fy={860} dx={-22}>
      <Teras k="bc" h={860}>
        <Papan x={470} y={270} s={1.12} r={S(t * 2.4) * 2.5} />
        <Orang b={SB} x={770} y={1430} s={1.24} mulut={S(t * 12) > 0 ? 'ngap' : 'senyum'} hadap={-0.4} mata={[-0.7, 0]} miring={-3 + S(t * 6) * 2} tangan={[{ siku: [-142, -462], tuju: [-128 + w * 0.8, -566], tgn: 'tunjuk', atas: true, putar: w * 0.5 }, santai(1)]} />
      </Teras>
      <Orang b={SA} x={150} y={1960} s={1.72} punggung bayang={false} mulut="datar" miring={S(t * 3) * 2} tangan={[santai(-1), { siku: [128, -440], tuju: [196, -500 + S(t * 4) * 6], tgn: 'genggam', atas: true }]} alat={<Pegang x={204} y={-506 + S(t * 4) * 6} r={58} />} />
    </Kam></Frame>
  );
};
export const KepalaPutus: React.FC = () => {
  const t = useT(), g = kata('5B', 'putus', 0.7) + 0.04, u = Math.min(1, Math.max(0, (t - g + 0.13) / 0.13)) ** 2, d = Math.max(0, t - g), q = d > 0 ? Math.exp(-d * 9) * 15 : 0, on = t >= g;
  const hx = 800 + Math.min(d, 0.75) * 170, hy = 1044 - S(Math.min(1, d / 0.75) * 3.14) * 420 + Math.min(1, d / 0.75) * 96;
  return (
    <Frame><Kam laju={0.09} fx={680} fy={1000} dx={-16}>
      <g transform={`translate(${S(t * 77) * q} ${S(t * 63) * q})`}><Dapur k="kp" h={760} m="sore" polos geser={-160}>
        <ellipse cx={560} cy={1230} rx={520} ry={34} fill="url(#bay)" /><path d="M90 1172H1010L1050 1222H50Z" fill="#dcb27a" /><path d="M50 1222H1050V1252H50Z" fill="#a87a45" />{range(4).map((i) => <path key={i} d={`M${120 + i * 40} ${1184 + i * 10}H${920 - i * 60}`} stroke="#b98a52" strokeWidth={4} />)}
        {/* umpan */}<path d="M852 1186L960 1186L940 1126Z" fill="#f2c94c" stroke="#a8791a" strokeWidth={4} /><circle cx={926} cy={1164} r={8} fill="#cf9c2c" />
        <KecoaSamping k="kpc" x={600} y={1196} s={1.5} kepala={!on} kedip={0.3} fase={on ? undefined : t * 9} />
        {/* besi jebakan: engsel di 560, jatuh ke leher */}
        <g transform={`translate(590 1200) rotate(${-172 + u * 132})`}><path d="M0-16H250Q272-16 272 6T250 28H0" stroke="#5d686e" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M0-19H250" stroke="#dfe8eb" strokeWidth={5} /></g>{range(6).map((i) => <circle key={i} cx={560 + i * 13} cy={1200} r={17} fill="none" stroke="#5d686e" strokeWidth={7} />)}
        {on && <g transform={`translate(${hx} ${hy}) rotate(${d * 330}) scale(1.5)`}><KepalaKecoa kedip={0} antena={false} /><path d="M36-22Q70-60 116-54M40-14Q80-30 122-10" stroke={CK.o} strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
      </Dapur></g>
      <Plak x={792} y={1060} t={on ? d : -1} r={120} n={11} />
      <Merah t0={g} sisa={0.26} />
    </Kam></Frame>
  );
};
export const BelumMati: React.FC = () => {
  const t = useT();
  return <Frame><Panik b={SA} mulai={kata('5C', 'dia', 0.05) + 0.1} lihat={[S(t * 2) * 0.4, 0.9]} latar={<Dapur k="bm" h={1100} m="sore" />} depan={<g><path d="M-300 1226H1380V2200H-300Z" fill="#b07a48" /><path d="M-300 1226H1380V1244H-300Z" fill="#e0b27c" /><KecoaSamping k="bmc" x={250 + t * 270} y={1262} s={0.98} kepala={false} fase={t * 17} /></g>} sisa={0.22} /></Frame>;
};
/* ---------- 6 ---------- */
const BUST = 'M250 1130V1010C262 920 380 890 432 862V770C372 726 346 664 350 590C354 480 430 420 526 424C622 428 676 498 674 586L700 640C704 656 690 664 672 664L668 716C664 760 628 770 588 766L586 862C650 890 780 920 796 1010V1130Z';
export const BerhentiNapas: React.FC = () => {
  const t = useT(), g = kata('6A', 'berhenti', 1.4), st = naik(t, g, 0.25), n = 1 + S(Math.min(t, g) * 6) * 0.07 * (1 - st) - st * 0.16;
  const jl = (u: number): [number, number] => u < 0.35 ? [860 - (u / 0.35) * 190, 640 + S(u * 8) * 6] : u < 0.55 ? [670 - ((u - 0.35) / 0.2) * 152, 648 + ((u - 0.35) / 0.2) * 40] : [518, 688 + ((u - 0.55) / 0.45) * 270];
  return (
    <Frame><Kam laju={0.05} fy={820} dx={-24}>
      <Ruang k="bn" h={1000} m="siang" jendela={false} jam={false}>
        <g transform="translate(540 800) scale(.92) translate(-540 -800)"><PapanInfo y={380} h={790}>
          <clipPath id="bnc"><rect x={80} y={384} width={920} height={782} /></clipPath><g clipPath="url(#bnc)">
            <path d={BUST} fill="#e9b98d" stroke="#6b3a1e" strokeWidth={8} /><path d="M588 766L586 862C650 890 780 920 796 1010V1130H640C650 1000 560 900 540 780Z" fill="#c98f60" opacity={0.55} /><circle cx={606} cy={574} r={11} fill="#3b1d10" /><path d="M596 712Q636 716 662 704" stroke="#6b3a1e" strokeWidth={7} fill="none" strokeLinecap="round" />
            <path d="M664 648Q560 640 528 690Q512 740 518 900" stroke="#8fd3ea" strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.85} />
            {[-1, 1].map((z) => <path key={z} transform={`translate(518 930) scale(${z * n} ${n})`} d="M14-44C60-70 122 10 126 120C126 176 60 178 24 150C10 130 12 20 14-44Z" fill={st > 0.5 ? '#9a8a8a' : '#e2726a'} stroke={st > 0.5 ? '#5e5252' : '#93332c'} strokeWidth={7} />)}<path d="M518 880V940M518 936L470 984M518 936L566 984" stroke="#8fd3ea" strokeWidth={18} strokeLinecap="round" />
            {range(9).map((i) => { const u = ((Math.min(t, g) * 0.75 + i / 9) % 1), [x, y] = jl(u); return <circle key={i} cx={x} cy={y} r={14} fill="#eafaff" stroke="#3f94b4" strokeWidth={5} opacity={st > 0.5 && u > 0.5 ? 0 : 1} />; })}
          </g>
        </PapanInfo></g>
        <X x={520} y={800} s={pop(t, g) * 1.05} />
      </Ruang>
    </Kam></Frame>
  );
};
export const HabisCairan: React.FC = () => {
  const t = useT(), u = naik(t, 0.05, 1.7), y = 560 + u * 640, B = 'M440 560H640V640Q640 676 690 690Q790 716 800 850L790 1010Q770 1046 736 1010L724 850V1240H584L560 1050H520L496 1240H356V850L344 1010Q310 1046 290 1010L280 850Q290 716 390 690Q440 676 440 640Z';
  return (
    <Frame><Kam laju={0.05} fy={880} dx={22}>
      <Kampung h={900} k="hc" m="malam">
        <ellipse cx={540} cy={1250} rx={330 + u * 130} ry={34} fill="#4fb3dd" opacity={0.85} />
        <clipPath id="hcb"><path d={B} /></clipPath><path d={B} fill="#eaf4f6" opacity={0.5} />
        <g clipPath="url(#hcb)"><path d={`M200 ${y}${range(9).map((i) => `Q${240 + i * 80} ${y + (i % 2 ? 1 : -1) * (14 + S(t * 8) * 6)} ${280 + i * 80} ${y}`).join('')}V1300H200Z`} fill="#4fb3dd" /><path d={`M640 ${y}H820V1300H640Z`} fill="#2f86b4" opacity={0.5} />{range(9).map((i) => <circle key={i} cx={rnd(`hcx${i}`, 340, 740)} cy={y + 40 + ((rnd(`hcy${i}`, 0, 600) - t * 120 + 900) % 600)} r={rnd(`hcr${i}`, 7, 16)} fill="#d9f3fb" opacity={0.7} />)}</g>
        <path d={B} fill="none" stroke="#f8fbf6" strokeWidth={13} strokeLinejoin="round" /><ellipse cx={540} cy={560} rx={100} ry={22} fill="#f8fbf6" />
        {range(16).map((i) => { const v = (t * 1.5 + i / 16) % 1, z = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${540 + z * (60 + v * (170 + (i % 4) * 34))} ${552 - S(v * 3.14) * (120 + (i % 3) * 50) + v * v * 640}) scale(${1.5 - v * 0.5})`} d="M0-24Q15 2 0 13Q-15 2 0-24Z" fill="#67c6ea" stroke="#eafaff" strokeWidth={3} opacity={1 - v * v} />; })}
      </Kampung>
      <g transform="translate(880 900)"><rect x={-54} y={-330} width={108} height={330} rx={16} fill="#22324a" stroke="#f8fbf6" strokeWidth={9} /><rect x={-24} y={-356} width={48} height={26} fill="#f8fbf6" /><rect x={-40} y={-316 + 302 * u} width={80} height={Math.max(2, 302 * (1 - u))} rx={8} fill={u > 0.6 ? '#e0342a' : '#67c6ea'} /></g>
    </Kam></Frame>
  );
};
/* ---------- 7 ---------- */
export const TapiKecoa: React.FC = () => {
  const t = useT();
  return <Frame><Kam laju={0.1} fy={820} dx={-18}><Dapur k="tk" h={1080} m="malam" polos><g /></Dapur><KecoaDepan x={540} y={880 + S(t * 3) * 10} s={1.22} kedip={0.42 - 0.4 * naik(t, 0.55, 0.12)} lirik={[S(t * 3) * 0.6, 0]} r={S(t * 2.2) * 3} /></Kam></Frame>;
};
export const LubangKecil: React.FC = () => {
  const t = useT(), g = naik(t, 0.05, 0.3);
  return (
    <Frame><Kam laju={0.09} fx={470} fy={980} dx={-28}>
      <Dapur k="lk" h={940} m="malam" polos geser={90}><g /></Dapur>
      <ellipse cx={500} cy={990} rx={760} ry={420} fill="#ffe6a6" opacity={0.2} />
      <KecoaSamping k="lkc" x={620} y={1230} s={2.7} lubang={g} kedip={0.35} />
      {range(8).map((i) => { const a = 620 + (-150 + i * 29) * 2.7, b = 1230 + (-66 + Math.abs(i - 3.8) * -1.6) * 2.7, u = (t * 1.25 + (i % 2) * 0.5) % 1; return <g key={i} opacity={g * S(u * 3.14)} transform={`translate(${a} ${b + 34 + (i % 2 ? 1 - u : u) * 120})`}><path d="M0 0q-13 14 0 28t0 28" stroke="#dff7ff" strokeWidth={10} fill="none" strokeLinecap="round" />{i % 2 ? <path d="M-14 6L0-10L14 6" stroke="#dff7ff" strokeWidth={9} fill="none" strokeLinecap="round" /> : <path d="M-14 50L0 66L14 50" stroke="#dff7ff" strokeWidth={9} fill="none" strokeLinecap="round" />}</g>; })}
    </Kam></Frame>
  );
};
export const BukanHidung: React.FC = () => {
  const t = useT(), w = S(t * 9) * 4;
  return (
    <Frame><Kam laju={0.09} fy={760} dx={16}>
      <Kampung h={860} k="bh" pohon={false}>
        <path d="M-300 420Q540 500 1380 410" stroke="#f3ecd8" strokeWidth={9} fill="none" />
        {([['#d9674d', 90], ['#4d8f84', 960], ['#e8c25a', 330]] as [string, number][]).map(([c, x], i) => <g key={i} transform={`translate(${x} ${452 + (i === 2 ? 10 : 0)}) rotate(${S(t * 2.4 + i) * 6})`}><path d="M-110 0H110L160 110L104 136L92 100V360H-92V100L-104 136L-160 110Z" fill={c} /><path d="M20 0H110L160 110L104 136L92 100V360H34Z" fill="#00000022" />{[-70, 70].map((q) => <path key={q} d={`M${q - 9}-24H${q + 9}V26H${q - 9}Z`} fill="#c98f4e" />)}</g>)}
        <Orang b={SB} x={540} y={2560} s={2.75} bayang={false} mulut="kembung" mata={[0, 0.5]} miring={w} tangan={[santai(-1), santai(1)]}>
          <g transform={`rotate(${w} 0 -660) translate(2 -630) rotate(${S(t * 9) * 5})`}><path d="M-15-14L-7-14L-5 10L-13 46H-24L-14 12Z" fill="#e6b566" stroke="#7d5320" strokeWidth={2} strokeLinejoin="round" /><path d="M15-14L7-14L5 10L13 46H24L14 12Z" fill="#d49e4c" stroke="#7d5320" strokeWidth={2} strokeLinejoin="round" /><circle cy={12} r={9} fill="#aab4b9" stroke="#59646a" strokeWidth={2.5} /><circle cy={12} r={3.5} fill="#59646a" /></g>
        </Orang>
      </Kampung>
    </Kam></Frame>
  );
};
/* ---------- 8 ---------- */
export const CairanPelan: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.05} fx={560} fy={1000} dx={26}>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#17324a" />{range(16).map((i) => <path key={`a${i}`} d={`M${-300 + i * 110}-300V2300M-300 ${i * 120}H1400`} stroke="#2a4f6e" strokeWidth={4} />)}<ellipse cx={540} cy={980} rx={620} ry={420} fill="#3f7ea2" opacity={0.35} />
      <path d="M-300 1218H1400V2300H-300Z" fill="#10263a" opacity={0.7} />
      <KecoaSamping k="cpc" x={580} y={1220} s={2.5} kepala={false} xray />
      {/* siput: tanda pelan */}
      <g transform={`translate(${400 + t * 44} 872) scale(1.5)`}><path d="M-84 0Q-70-16-40-16H50Q74-18 80-52Q96-66 104-48Q104 0 70 0Z" fill="#e8c48b" stroke="#6b4526" strokeWidth={4} /><path d="M86-56L78-88M98-54L106-84" stroke="#6b4526" strokeWidth={5} strokeLinecap="round" /><circle cx={78} cy={-90} r={6} fill="#2b1a10" /><circle cx={106} cy={-86} r={6} fill="#2b1a10" /><circle cx={6} cy={-48} r={46} fill="#c9673f" stroke="#6b2f17" strokeWidth={4} /><path d="M6-48q14-10 18 8t-24 18t-26-30t36-28t34 40" stroke="#f3cfa4" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
    </Kam></Frame>
  );
};
export const LukaNutup: React.FC = () => {
  const t = useT(), g = kata('8B', 'nutup', 1.1), u = naik(t, 0.15, g - 0.15), R = 96 * (1 - u);
  return (
    <Frame><Kam laju={0.08} fx={600} fy={940} dx={-20}>
      <Mandi k="ln" h={1130} besar={3} polos><g /></Mandi>
      <g transform="translate(560 900)">
        <path d="M-900-330C-600-420-260-380-60-250V270C-260 380-600 400-900 330Z" fill={CK.a} stroke={CK.o} strokeWidth={12} /><path d="M-900 120C-560 190-260 180-60 90V270C-260 380-600 400-900 330Z" fill={CK.k} /><path d="M-900 220C-560 290-260 280-60 190V270C-260 380-600 400-900 330Z" fill={CK.g} opacity={0.5} />
        <path d="M-330-380C-120-400 140-250 150 0C140 230-90 330-290 330C-200 130-200-190-330-380Z" fill={CK.k} stroke={CK.o} strokeWidth={13} /><path d="M-190-300C-20-260 70-120 60 10C-20 0-120-140-190-300Z" fill={CK.g} /><path d="M-240-350C-60-330 90-200 118-40" stroke="#fbe0b0" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.8} />
        <ellipse cx={150} cy={10} rx={96} ry={150} fill="#c99a5a" stroke={CK.o} strokeWidth={12} /><ellipse cx={166} cy={10} rx={74} ry={124} fill="#f1d6a4" /><ellipse cx={170} cy={10} rx={R * 0.6} ry={R} fill="#7d4b22" />{u < 0.95 && range(8).map((i) => { const a = i * 0.785; return <path key={i} d={`M${170 + Math.cos(a) * 66} ${10 + S(a) * 112}L${170 + Math.cos(a) * (R * 0.6 + 10)} ${10 + S(a) * (R + 14)}`} stroke="#fff6df" strokeWidth={9} strokeLinecap="round" opacity={0.85} />; })}
        <g transform={`translate(172 10) scale(${pop(t, g) * 1.05}) rotate(70)`}><rect x={-170} y={-58} width={340} height={116} rx={58} fill="#f0bd8c" stroke="#a8703f" strokeWidth={8} /><rect x={-52} y={-54} width={104} height={108} fill="#fff4df" />{[-116, 116].flatMap((a) => [-22, 22].map((b) => <circle key={`${a}${b}`} cx={a} cy={b} r={8} fill="#a8703f" />))}</g>
        {t > g && range(5).map((i) => { const a = -1.2 + i * 0.6, q = Math.min(1, (t - g) * 2.2); return <path key={i} transform={`translate(${190 + Math.cos(a) * (190 + q * 90)} ${S(a) * (200 + q * 90)}) scale(${2 * (1 - q * 0.6)})`} d="M0-26L7-7L26 0L7 7L0 26L-7 7L-26 0L-7-7Z" fill="#fff3a8" />; })}
      </g>
    </Kam></Frame>
  );
};
/* ---------- 9 ---------- */
export const TanpaKepala: React.FC = () => {
  const t = useT(), k = naik(t, 0.5, 0.2);
  return (
    <Frame><Kam laju={0.05} fy={940} dx={-30}>
      <Dapur k="tp" h={780} m="pagi">
        <Orang b={SB} x={600} y={1650} s={1.42} kaki={null} bayang={false} mulut={k > 0.5 ? 'ngap' : 'datar'} mata={[-0.8 + t * 0.9, 0.9]} hadap={-0.4 + t * 0.4} miring={-4 + S(t * 11) * 2 * k} tangan={[santai(-1), { siku: [146, -446], tuju: [120 + k * 20, -540 + S(t * 16) * 5 * k], tgn: 'genggam', atas: true }]} alat={<g transform={`translate(${126 + k * 20} ${-538 + S(t * 16) * 5 * k}) rotate(${S(t * 16) * 5 * k})`}><Gelas x={0} y={38} s={0.62} /></g>} />
        <Meja y={1120} k="tp" kain="#c9553f" /><Gelas x={920} y={1190} s={1} isi="#e8b84a" />
        <KecoaSamping k="tpc" x={250 + t * 200} y={1270} s={1.22} kepala={false} plester={1} fase={t * 15} />
      </Dapur>
    </Kam></Frame>
  );
};
export const BerhariHari: React.FC = () => {
  const t = useT(), h = t * 1.35 + 0.12, u = h % 1, sg = u < 0.5, v = sg ? u * 2 : (u - 0.5) * 2, gl = Math.max(0, Math.min(1, 0.5 - S(h * 6.283) * 1.7));
  return (
    <Frame><Kam laju={0.09} fy={860} dx={20}>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#d9a884" />{range(12).map((i) => <path key={i} d={`M${-250 + i * 140}-300V2300`} stroke="#cf9a74" strokeWidth={60} />)}
      <clipPath id="bhw"><rect x={150} y={400} width={780} height={760} /></clipPath>
      <g clipPath="url(#bhw)"><rect x={140} y={390} width={800} height={780} fill="#8fd0ee" /><rect x={140} y={390} width={800} height={780} fill="#14264a" opacity={gl} />{range(22).map((i) => <circle key={i} cx={rnd(`bs${i}`, 160, 920)} cy={rnd(`bt${i}`, 410, 900)} r={4} fill="#fff" opacity={gl} />)}
        <g transform={`translate(${180 + v * 720} ${980 - S(v * 3.14) * 440})`}>{sg ? <><circle r={74} fill="#ffd95a" /><circle r={104} fill="#ffe89a" opacity={0.35} /></> : <><circle r={62} fill="#fdf3cf" /><circle cx={-16} cy={-12} r={13} fill="#e3d6a8" /><circle cx={20} cy={18} r={9} fill="#e3d6a8" /></>}</g>
        {range(8).map((i) => <circle key={i} cx={150 + i * 114} cy={1150 + S(t * 2 + i) * 6} r={104} fill={i % 2 ? '#4b8a45' : '#66a551'} />)}<rect x={140} y={960} width={800} height={220} fill="#14264a" opacity={gl * 0.55} /></g>
      <path d="M150 400H930V1160H150ZM540 400V1160M150 740H930" stroke="#7b5230" strokeWidth={30} fill="none" /><path d="M165 400V1160" stroke="#a1734a" strokeWidth={8} />{[0, 1].map((q) => <path key={q} d={`M${q ? 1010 : 70} 350H${q ? 800 : 280}Q${(q ? 900 : 180) + S(t * 2.4 + q) * 22} 760 ${(q ? 940 : 140) + S(t * 2.4 + q) * 26} 1180H${q ? 1010 : 70}Z`} fill="#4d8f84" stroke="#33665e" strokeWidth={4} />)}
      <path d="M60 1160H1020V1230H60Z" fill="#a1734a" /><path d="M60 1206H1020V1240H60Z" fill="#6b4526" />
      <KecoaSamping k="bhc" x={330 + t * 210} y={1186} s={1.25} kepala={false} plester={1} fase={t * 14} />
    </Kam></Frame>
  );
};
export const Semingguan: React.FC = () => {
  const t = useT(), c = 2 + Math.min(1, t / 0.62) * 5;
  return (
    <Frame><Kam laju={0.06} fy={820} dx={-16}>
      <Ruang k="sm" h={1080} m="sore" jendela={false} warna={['#bcd9d3', '#a9cbc4']}><Kalender x={440} y={370} s={1.04} coret={c} r={S(t * 2.6) * 1.3} />
        <KecoaSamping k="smc" x={760 + t * 90} y={1290} s={0.95} kepala={false} plester={1} fase={t * 13} />
      </Ruang>
    </Kam></Frame>
  );
};
/* ---------- 10 ---------- */
export const TetapMati: React.FC = () => {
  const t = useT(), g = kata('10A', 'mati', 1.6) - 0.1, j = naik(t, g - 0.25, 0.25);
  return (
    <Frame><Kam laju={0.09} fy={960} dx={18}>
      <Teras k="tm" h={760} m="siang">
        <Papan x={545} y={215} s={1.12} r={S(t * 2.4) * 2.5} />
        <Orang b={SA} x={310} y={1570} s={1.3} kaki={null} bayang={false} mulut={j > 0.5 ? 'ngap' : 'datar'} hadap={0.5} mata={[0.6, 1]} miring={9 + S(t * 3) * 2} tangan={[santai(-1), santai(1)]} />
        <Orang b={SB} x={790} y={1570} s={1.3} kaki={null} bayang={false} mulut={j > 0.5 ? 'meringis' : 'datar'} hadap={-0.5} mata={[-0.6, 1]} miring={-9 + S(t * 3 + 1) * 2} tangan={[santai(-1), { siku: [140, -440], tuju: [104, -540], tgn: 'buka', atas: true }]} />
        <Meja y={1090} k="tm" />
        {j < 1 ? <g transform={`rotate(${j * 90} 640 1200)`}><KecoaSamping k="tmc" x={530 + S(t * 9) * 8} y={1260} s={1.3} kepala={false} plester={1} fase={t * 6} r={S(t * 8) * 3} /></g> : <KecoaSamping k="tmc" x={530} y={1264 - Math.abs(S((t - g) * 9)) * 36 * Math.exp(-(t - g) * 5)} s={1.3} kepala={false} plester={1} mati />}
      </Teras>
    </Kam></Frame>
  );
};
export const GakPunyaOtak: React.FC = () => {
  const t = useT(), g = kata('10B', 'otak', 1.2) - 0.12, d = 1 + S(t * 9) * 0.04, a = naik(t, 0.02, 0.25);
  return (
    <Frame><Kam laju={0.05} fy={860} dx={-22}>
      <Kampung h={900} k="go" m="sore" pohon={false}>
        <KecoaSamping k="goc" x={440} y={1270} s={1.45} kepala={false} plester={1} fase={undefined} r={S(t * 4) * 1.5} />
        {[[700, 1060, 24], [740, 990, 36]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * pop(t, 0.02 + i * 0.07)} fill="#fffdf4" />)}
        <g transform={`translate(600 690) scale(${a})`}>{[[-250, 30, 130], [-130, -110, 150], [60, -140, 160], [230, -40, 150], [180, 110, 130], [-20, 140, 150], [-180, 120, 120], [0, 0, 210]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fffdf4" />)}
          <g transform={`scale(${d * 1.75} ${1.75 / d})`}><path d="M-150 40C-190-10-160-80-104-88C-84-140 0-150 34-118C90-140 150-96 146-44C180-10 160 60 104 62C84 100 10 104-16 78C-60 100-130 90-150 40Z" fill="#ef9aa6" stroke="#9c3f52" strokeWidth={8} /><path d="M30 78C84 100 160 60 146-44C160 40 60 60 30 78Z" fill="#c9667a" opacity={0.6} /><path d="M-104-88Q-70-70-84-34M-20-112Q-40-60 4-46Q40-34 20 6M34-118Q70-90 54-56M146-44Q110-50 98-14M-150 30Q-104 0-60 26Q-30 46-50 72M104 62Q96 20 54 34" stroke="#9c3f52" strokeWidth={9} fill="none" strokeLinecap="round" /></g></g>
      </Kampung>
      <X x={600} y={690} s={pop(t, g) * 1.05} />
    </Kam></Frame>
  );
};
/* ---------- 11 ---------- */
export const GakBisaMinum: React.FC = () => {
  const t = useT(), u = Math.max(0, S(t * 5.6)), g = kata('11A', 'minum', 1.3);
  return (
    <Frame><Kam laju={0.09} fx={640} fy={1060} dx={-24}>
      <Mandi k="gm" h={820}>
        <ellipse cx={850} cy={1262} rx={330} ry={48} fill="#4fb3dd" /><ellipse cx={850} cy={1256} rx={300} ry={38} fill="#8fdaf2" />{range(3).map((i) => { const v = (t * 0.9 + i / 3) % 1; return <ellipse key={i} cx={760} cy={1256} rx={20 + v * 170} ry={3 + v * 24} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - v} />; })}
        <KecoaSamping k="gmc" x={410 + u * 50} y={1256} s={1.6} r={u * 9} kepala={false} plester={1} />
      </Mandi>
      <X x={850} y={940} s={pop(t, g - 0.08) * 0.85} />
    </Kam></Frame>
  );
};
export const Kehausan: React.FC = () => {
  const t = useT(), y = 1210 - Math.abs(S(t * 8)) * 26 * Math.exp(-t * 5);
  return (
    <Frame><Kam laju={0.06} fy={960} dx={20}>
      <defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f08a3c" /><stop offset="1" stopColor="#fde1a0" /></linearGradient></defs>
      <rect x={-300} y={-300} width={1700} height={1200} fill="url(#gr)" /><g transform={`translate(780 460) rotate(${t * 22})`}>{range(14).map((i) => <path key={i} d="M-20-190L0-270L20-190Z" fill="#ffe27a" transform={`rotate(${(i * 360) / 14})`} />)}<circle r={158} fill="#fff0a8" /><circle r={128} fill="#ffd34a" /></g>
      <path d="M-300 860Q100 780 420 850T1400 820V1000H-300Z" fill="#d99a54" /><path d="M-300 900H1400V2300H-300Z" fill="#e2b06c" />
      {range(9).flatMap((i) => range(7).map((j) => { const a = -120 + i * 160 + (j % 2) * 80, b = 950 + j * j * 24, w = 74 + j * 9, h = 20 + j * 12; return <path key={`${i}${j}`} d={`M${a - w} ${b}L${a - w * 0.4 + rnd(`k${i}${j}`, -14, 14)} ${b - h}L${a + w * 0.6} ${b - h * 0.8}L${a + w} ${b + h * 0.2}L${a + w * 0.3} ${b + h}L${a - w * 0.5} ${b + h * 0.9}Z`} fill={(i + j) % 2 ? '#edc283' : '#e7b875'} stroke="#9c6431" strokeWidth={5} strokeLinejoin="round" />; }))}
      <g transform="translate(150 1100)"><path d="M-26 40V-230Q-26-262 0-262T26-230V40Z" fill="#5b9148" /><path d="M4 40V-262Q26-260 26-230V40Z" fill="#3f6f36" /><path d="M-24-60H-84Q-104-60-104-84V-150M24-100H70Q92-100 92-124V-180" stroke="#5b9148" strokeWidth={34} fill="none" strokeLinecap="round" /></g>
      <g transform="translate(800 1200) rotate(94)"><Gelas x={0} y={0} s={1.1} penuh={0} /></g>
      <KecoaSamping k="khc" x={540} y={y} s={1.45} kepala={false} plester={1} mati />
      {range(4).map((i) => <path key={i} d={`M-100 ${700 + i * 46}${range(9).map((j) => `q70 ${(j % 2 ? 1 : -1) * (12 + S(t * 7 + i) * 9)} 140 0`).join('')}`} stroke="#fff2c8" strokeWidth={7} fill="none" opacity={0.35} />)}
    </Kam></Frame>
  );
};
/* ---------- 12 ---------- */
export const SusahMati: React.FC = () => {
  const t = useT(), w = S(t * 7);
  return (
    <Frame><Kam laju={0.08} fy={920} dx={-20}>
      <Ruang k="ss" h={800} m="sore" warna={['#e6b8a0', '#dba68b']}>
        <g transform={`translate(${t * 26} 0)`}><Orang b={SA} x={600} y={1200} s={1.16} langkah={t * 7} tenang mulut="meringis" hadap={-0.5} mata={[-0.7, 1]} miring={-5 + w} alat={<Pegang x={176} y={-650 + w * 8} r={22} />} tangan={[{ siku: [-136, -436], tuju: [-168, -524 + w * 5], tgn: 'buka', atas: true }, { siku: [160, -536], tuju: [176, -628 + w * 8], tgn: 'genggam', atas: true }]} /></g>
        <KecoaSamping k="ssc" x={330 + t * 45} y={1290} s={1.3} fase={t * 8} kedip={0.42} lirik={-0.6} />
      </Ruang>
    </Kam></Frame>
  );
};
