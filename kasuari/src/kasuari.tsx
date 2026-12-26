/** Kasuari: samping, depan, dari atas, kaki close-up. Telapak di y=0, puncak tanduk sekitar -790 (setinggi orang). */
import React, { useId } from 'react';
import { range, rnd } from './kit';
import { Badan, P2, tekuk } from './orang';

const H0 = '#1b1a22', H1 = '#262530', H2 = '#34333f', H3 = '#484756', BI = '#2f7fc0', BD = '#1f5790', BL = '#6db5de', ME = '#d23b2f', MD = '#9c2420', TJ = '#a98d62', TD = '#7b6242', TL = '#cdb68a', KK = '#929886', KD = '#6c7264', KO = '#383c34', PR = '#3a3a40', CK = '#e9dfc4', CD = '#b9a981', CO = '#4a4030';
const S = Math.sin, C = Math.cos;
const mix = (a: P2, b: P2, u: number): P2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const kubik = (a: P2, b: P2, c: P2, d: P2, n = 26): P2[] => range(n + 1).map((i) => { const u = i / n, v = 1 - u; return [0, 1].map((k) => v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * d[k]) as P2; });
/** cakar melengkung: pangkal di 0,0 lebar w, panjang L ke kanan */
export const Cakar: React.FC<{ L: number; w: number; r?: number; x?: number; y?: number }> = ({ L, w, r = 0, x = 0, y = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M0 ${-w / 2}C${L * 0.45} ${-w * 0.75} ${L * 0.85} ${-w * 0.1} ${L} ${w * 0.55}C${L * 0.7} ${w * 0.42} ${L * 0.4} ${w * 0.55} 0 ${w / 2}Z`} fill={CK} stroke={CO} strokeWidth={Math.max(1.4, w * 0.05)} /><path d={`M0 ${w * 0.12}C${L * 0.4} ${w * 0.1} ${L * 0.75} ${w * 0.25} ${L} ${w * 0.55}C${L * 0.7} ${w * 0.42} ${L * 0.4} ${w * 0.55} 0 ${w / 2}Z`} fill={CD} opacity={0.9} /></g>;

/** kepala samping menghadap kanan, pangkal leher di 0,0 */
const KepalaS: React.FC<{ mangap: number; r: number; galak: number; kedip?: boolean; lirik: P2 }> = ({ mangap: m, r, galak, kedip, lirik }) => (
  <g transform={`rotate(${r})`}>
    <g transform={`translate(24 14) rotate(${m * 24})`}><path d="M-10-6L62-2Q72 4 60 9Q22 18-12 12Z" fill={PR} stroke="#17171b" strokeWidth={2} /><path d="M0-2L56 1L50 5L0 7Z" fill="#a33a35" /></g>
    {m > 0.1 && <path d={`M22 4L74 2L66 ${8 + m * 20}L26 ${14 + m * 8}Z`} fill="#4b1310" opacity={0.9} />}
    <path d="M-30-22C-52-70-40-122 2-136C26-134 40-92 38-26Z" fill={TJ} stroke="#4f3c24" strokeWidth={2} /><path d="M2-136C26-134 40-92 38-26L14-24C24-60 22-104 2-136Z" fill={TD} opacity={0.75} /><path d="M-26-46C-32-80-24-108-6-122" stroke={TL} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M-38 14C-46-18-22-40 10-38C32-36 42-20 40 4C28 26-22 34-38 14Z" fill={BI} stroke={BD} strokeWidth={2} /><path d="M-38 14C-22 30 28 26 40 4Q8 14-40 4Z" fill={BD} opacity={0.8} /><path d="M-24-20Q-8-32 10-30" stroke={BL} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M22-28C40-34 74-20 104-4Q112 4 102 8Q64 8 26 12Q32-8 22-28Z" fill={PR} stroke="#17171b" strokeWidth={2} /><path d="M34-22Q66-18 92-4" stroke="#6b6b74" strokeWidth={5} fill="none" strokeLinecap="round" /><ellipse cx={66} cy={-6} rx={6} ry={2.6} fill="#131316" />
    {kedip ? <path d="M-6-8Q6-1 18-8" stroke="#111" strokeWidth={5} fill="none" strokeLinecap="round" /> : <><circle cx={6} cy={-9} r={12} fill="#d8762a" stroke="#14100c" strokeWidth={3} /><circle cx={6 + lirik[0] * 4} cy={-9 + lirik[1] * 4} r={6.6} fill="#100b08" /><circle cx={3 + lirik[0] * 4} cy={-13 + lirik[1] * 3} r={2.6} fill="#fff" /></>}
    {galak > 0.05 && <path d={`M-12 ${-20 - 6 * galak}L24 ${-18 + 8 * galak}`} stroke="#15151b" strokeWidth={8 * galak} strokeLinecap="round" />}
  </g>
);
/** dua gelambir merah menggantung */
const Gelambir: React.FC<{ x: number; y: number; s: number; a: number }> = ({ x, y, s, a }) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-6-8C-22 24-24 60-10 72C6 74 10 40 8-6Z" fill={MD} /><path d="M2-8C-10 30-8 74 6 82C24 80 24 34 14-8Z" fill={ME} /><path d="M6 10Q2 44 8 62" stroke="#ef7a62" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;

/** satu kaki samping. tapak = titik telapak, ang = jari diangkat (derajat) */
const KakiS: React.FC<{ hip: P2; tapak: P2; ang: number; jauh?: boolean }> = ({ hip, tapak, ang, jauh }) => {
  const [l, m] = tekuk(hip, [tapak[0], tapak[1] - 14], 176, 170, 1), c = jauh ? KD : KK, d = jauh ? '#50554a' : KD, n = 10, g = (u: number) => mix(hip, l, u), q = (u: number) => mix(l, m, u);
  const L = [...range(n).map((i) => g(i / n)), ...range(n + 1).map((i) => q(i / n))];
  const jari = (r: number, P: number, w: number, ck: number) => <g transform={`rotate(${r})`}><path d={`M-8 ${-w / 2 - 2}L${P} ${-w * 0.36}Q${P + 7} 0 ${P} ${w * 0.4}L-8 ${w / 2 + 2}Z`} fill={c} stroke={KO} strokeWidth={1.6} strokeOpacity={0.6} />{range(3).map((i) => <path key={i} d={`M${10 + i * P * 0.27} ${-w * 0.42}v${w * 0.5}`} stroke={d} strokeWidth={3} />)}<Cakar L={ck} w={w * 0.62} x={P - 1} y={-1} r={6} /></g>;
  return (
    <g>
      <g transform={`translate(${m[0]} ${m[1]}) rotate(${ang})`}>{jari(-9, 46, 17, 20)}{jari(8, 74, 21, 24)}{!jauh && <g transform="translate(6 4)">{jari(2, 40, 21, 66)}</g>}<path d="M-14-14Q-20 10-6 14Q12 14 14-10Z" fill={c} /></g>
      <Badan t={L} r={(u) => 25 - u * 9 + (Math.abs(u - 0.5) < 0.08 ? 4 : 0)} c={c} d={d} o={KO} sisi={1} />
      {range(5).map((i) => { const a = q(0.2 + i * 0.16); return <path key={i} d={`M${a[0] - 4} ${a[1] - 4}l18 3`} stroke={d} strokeWidth={3.4} opacity={0.8} />; })}
      <Badan t={range(9).map((i) => g((i / 8) * 0.52))} r={(u) => 66 - u * 34} c={jauh ? H0 : H1} d={H0} o={H0} sisi={1} />
      {!jauh && range(9).map((i) => { const a = g(0.32 + (i % 3) * 0.1); return <path key={i} d={`M${a[0] - 26 + i * 6} ${a[1] - 16}q-4 26 ${-8 + (i % 3) * 5} 48`} stroke={i % 2 ? H2 : H0} strokeWidth={7} strokeLinecap="round" fill="none" />; })}
    </g>
  );
};
export type PropS = { x: number; y: number; s: number; flip?: boolean; r?: number; sosor?: number; turun?: number; mangap?: number; galak?: number; fase?: number; langkah?: number; tendang?: number; kepak?: number; kedip?: boolean; lirik?: P2; angguk?: number; bayang?: boolean };
/** menghadap kanan. sosor 0 = leher tegak, 1 = maju menyerang. turun 1 = paruh ke tanah. tendang 0..1 kaki depan */
export const Kasuari: React.FC<PropS> = ({ x, y, s, flip, r = 0, sosor = 0, turun = 0, mangap = 0, galak = 0, fase, langkah = 1, tendang = 0, kepak, kedip, lirik = [0.3, 0], angguk = 0, bayang = true }) => {
  const id = useId().replace(/:/g, ''), hop = fase === undefined ? 0 : -Math.abs(S(fase)) * 12 * langkah;
  const kp = mix(mix([150, -660 + angguk], [318, -520 + angguk], sosor), [330, -120 + angguk], turun);
  const L = kubik([84, -430], mix(mix([150, -500], [180, -470], sosor), [190, -430], turun), mix(mix([104, -590], [240, -540], sosor), [300, -330], turun), kp);
  const kaki = (z: number): [P2, number] => { if (fase === undefined) return [[z ? 28 : -34, 0], 0]; const p = fase + (z ? 0 : Math.PI), u = Math.max(0, C(p)); return [[S(p) * 150 * langkah + 6, -u * 120 * langkah], u * 46 * langkah]; };
  const [a0, r0] = kaki(0), [a1, r1] = kaki(1);
  const T: P2 = mix(a1, [262, -330], tendang), badan = 'M-236-352C-222-420-150-510-40-520C50-526 118-486 128-430C132-372 96-306 20-292C-60-280-120-300-160-306C-196-312-228-328-236-352Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      {bayang && <ellipse cx={0} cy={4} rx={190} ry={22} fill="url(#bay)" />}
      <g><KakiS hip={[-34, -330 + hop]} tapak={a0} ang={r0} jauh /></g>
      <g transform={`translate(0 ${hop})`}>
        <Badan t={L} r={(u) => 52 - 28 * Math.min(1, u * 1.35)} c={BI} d={BD} o={BD} sisi={1} />
        <Badan t={L.slice(8, 19)} r={(u) => 19 - u * 6} c={ME} d={MD} o={MD} sisi={1} />
        <Badan t={L.slice(0, 11)} r={(u) => 58 - 27 * u} c={H1} d={H0} o={H0} sisi={1} />
        {range(12).map((i) => { const a = L[2 + (i % 9)]; return <path key={i} d={`M${a[0] - 34 + (i % 4) * 20} ${a[1] - 4}q-10 24-20 44`} stroke={i % 2 ? H2 : H0} strokeWidth={8} strokeLinecap="round" fill="none" />; })}
        <Gelambir x={L[17][0] + 20} y={L[17][1] + 8} s={0.95} a={-8 + (fase === undefined ? 0 : S(fase * 2) * 12)} />
        <g transform={`translate(${kp[0]} ${kp[1]})`}><KepalaS mangap={mangap} r={sosor * 4 + turun * 48} galak={galak} kedip={kedip} lirik={lirik} /></g>
        <clipPath id={id}><path d={badan} /></clipPath><path d={badan} fill={H1} /><g clipPath={`url(#${id})`}><path d="M-250-380C-120-350 40-350 140-420V-260H-250Z" fill={H0} /></g>
        {/* bulu lebat menjuntai ke belakang */}
        {range(96).map((i) => { const u = rnd(`kb${i}`, 0, 1), v = rnd(`kv${i}`, 0, 1), px = 104 - u * 300, at = -512 + (u > 0.55 ? (u - 0.55) * 270 : 0) + (u < 0.15 ? (0.15 - u) * 260 : 0), py = at + v * (-318 - at), P = 52 + rnd(`kp${i}`, 0, 34); return <path key={i} d={`M${px} ${py}q${-P * 0.55} ${P * 0.12} ${-P} ${P * (0.5 + v * 0.35)}`} stroke={[H2, H0, H3, H1, H2][i % 5]} strokeWidth={rnd(`kw${i}`, 5, 9)} strokeLinecap="round" fill="none" opacity={v < 0.4 ? 1 : 0.85} />; })}
        {kepak !== undefined && <g transform={`translate(34 -440) rotate(${-34 - kepak * 46}) scale(1.5)`}>{range(6).map((i) => <path key={i} d={`M-30 ${-4 + i * 3}Q-74 ${-20 + i * 9} ${-112 + i * 5} ${-26 + i * 15}`} stroke={i % 2 ? '#8886a0' : '#b0aec4'} strokeWidth={6} strokeLinecap="round" fill="none" />)}<path d="M22-10C10-28-34-26-52-8C-44 14-6 24 16 14C26 8 28-2 22-10Z" fill="#5a596d" stroke={H0} strokeWidth={4} /><path d="M8-10Q-16-16-36-6M6 2Q-14 0-32 6" stroke="#8886a0" strokeWidth={4} fill="none" strokeLinecap="round" /></g>}
      </g>
      <KakiS hip={[14, -334 + hop]} tapak={T} ang={r1 - tendang * 62} />
    </g>
  );
};

/** muka dari depan, tengah di 0,0 */
const MukaD: React.FC<{ mangap: number; galak: number; lirik: P2; kedip?: boolean }> = ({ mangap: m, galak: g, lirik, kedip }) => (
  <g>
    <path d="M-30-30C-36-100-18-146 6-150C28-138 38-94 30-30Z" fill={TJ} stroke="#4f3c24" strokeWidth={2} /><path d="M6-150C28-138 38-94 30-30H8C18-70 18-120 6-150Z" fill={TD} opacity={0.75} /><path d="M-20-44C-24-84-16-112-6-126" stroke={TL} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M-50-2C-52-38-28-50 0-50S52-38 50-2C46 34 24 48 0 48S-46 34-50-2Z" fill={BI} stroke={BD} strokeWidth={2} /><path d="M16-49C42-44 52-28 50-2C46 34 24 48 4 48C26 14 30-16 16-49Z" fill={BD} opacity={0.75} /><path d="M-36-20Q-28-38-10-40" stroke={BL} strokeWidth={6} fill="none" strokeLinecap="round" />
    {m > 0.05 && <><path d={`M-20 22L20 22L10 ${50 + m * 40}Q0 ${60 + m * 42}-10 ${50 + m * 40}Z`} fill={PR} stroke="#17171b" strokeWidth={2} /><path d={`M-14 24H14L6 ${44 + m * 38}H-6Z`} fill="#8e2a26" /></>}
    <path d="M-25-14Q0-34 25-14L13 38Q0 60-13 38Z" fill={PR} stroke="#17171b" strokeWidth={2} /><path d="M-10-12Q-6 14-2 40" stroke="#74747e" strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={-9} cy={6} rx={3} ry={5} fill="#111" /><ellipse cx={9} cy={6} rx={3} ry={5} fill="#111" />
    {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 35} -12)`}>{kedip ? <path d="M-11 0Q0 8 11 0" stroke="#111" strokeWidth={5} fill="none" strokeLinecap="round" /> : <><circle r={13} fill="#d8762a" stroke="#14100c" strokeWidth={3} /><circle cx={lirik[0] * 5} cy={lirik[1] * 5} r={7} fill="#100b08" /><circle cx={lirik[0] * 5 - 3} cy={lirik[1] * 5 - 4} r={2.6} fill="#fff" /></>}{g > 0.05 && <path d={`M${z * 17} ${-20 - g * 5}L${-z * 14} ${-18 + g * 11}`} stroke="#15151b" strokeWidth={9 * g} strokeLinecap="round" />}</g>)}
  </g>
);
const KakiD: React.FC<{ x: number; z: number; angkat: number; atas: number }> = ({ x, z, angkat, atas }) => {
  const m: P2 = [x + z * 6, -12 - angkat * 120], h: P2 = [x + z * 20, atas + (m[1] - atas) * 0.5], w = 1 + angkat * 0.12;
  const jari = (r: number, P: number, b: number, ck: number) => <g transform={`rotate(${r})`}><path d={`M-6 ${-b / 2}L${P} ${-b * 0.4}Q${P + 7} 0 ${P} ${b * 0.42}L-6 ${b / 2}Z`} fill={KK} stroke={KO} strokeWidth={1.6} strokeOpacity={0.6} />{[0.3, 0.58].map((u) => <path key={u} d={`M${P * u} ${-b * 0.4}v${b * 0.8}`} stroke={KD} strokeWidth={3} />)}<Cakar L={ck} w={b * 0.66} x={P - 2} r={z > 0 ? 4 : -4} /></g>;
  return (
    <g>
      <g transform={`translate(${m[0]} ${m[1]}) scale(${w} ${w * (1 - angkat * 0.3)})`}>{jari(z > 0 ? 24 : 156, 44, 19, 18)}<g transform={z > 0 ? 'scale(-1 1)' : undefined}><g transform="rotate(50)"><path d="M-6-11L38-9Q46 0 38 9L-6 11Z" fill={KK} stroke={KO} strokeWidth={1.6} strokeOpacity={0.6} /><path d="M12-9v18M25-9v18" stroke={KD} strokeWidth={3} /><Cakar L={62} w={15} x={36} r={6} /></g></g>{jari(90, 50, 24, 22)}<circle r={17} fill={KK} /></g>
      <Badan t={[...range(8).map((i) => mix([x, atas], h, i / 8)), ...range(9).map((i) => mix(h, m, i / 8))]} r={(u) => 25 - u * 8 + (Math.abs(u - 0.5) < 0.09 ? 4 : 0)} c={KK} d={KD} o={KO} sisi={-1} />
      {range(6).map((i) => { const a = mix(h, m, 0.14 + i * 0.14); return <path key={i} d={`M${a[0] - 13} ${a[1]}q13 6 24 0`} stroke={KD} strokeWidth={3.4} fill="none" />; })}
    </g>
  );
};
/** menghadap kamera. kp = letak muka. fase = jalan/lari ke kamera */
export const KasuariDepan: React.FC<{ x: number; y: number; s: number; r?: number; kp?: P2; sk?: number; mangap?: number; galak?: number; fase?: number; langkah?: number; lirik?: P2; miring?: number; kedip?: boolean; bayang?: boolean; tanpaKaki?: boolean; children?: React.ReactNode }> = ({ x, y, s, r = 0, kp = [0, -640], sk = 1, mangap = 0, galak = 0, fase, langkah = 1, lirik = [0, 0], miring = 0, kedip, bayang = true, tanpaKaki, children }) => {
  const L = kubik([0, -430], [kp[0] * 0.2 + 16, -500], [kp[0] * 0.8 - 18, kp[1] + 90], [kp[0], kp[1] + 26]), u = (z: number) => (fase === undefined ? 0 : Math.max(0, S(fase + (z > 0 ? Math.PI : 0))) * langkah), hop = fase === undefined ? 0 : -Math.abs(S(fase)) * 14 * langkah;
  const b = 'M-138-360C-144-450-84-520 0-524S144-450 138-360C132-300 70-268 0-268S-132-300-138-360Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {bayang && <ellipse cy={4} rx={170} ry={24} fill="url(#bay)" />}
      {!tanpaKaki && [-1, 1].map((z) => <KakiD key={z} x={z * 58} z={z} angkat={u(z)} atas={-300 + hop} />)}
      <g transform={`translate(0 ${hop})`}>
        <path d={b} fill={H1} /><path d="M40-520C104-506 142-440 138-360C132-300 70-268 20-268C88-330 92-440 40-520Z" fill={H0} />
        {range(84).map((i) => { const q = Math.sqrt(rnd(`db${i}`, 0, 1)), a = rnd(`da${i}`, 0, 6.283), px = C(a) * q * 124, py = -396 + S(a) * q * 118, P = rnd(`dp${i}`, 44, 74); return <path key={i} d={`M${px} ${py - 14}q${px * 0.14} ${P * 0.5} ${px * 0.12} ${P}`} stroke={[H2, H0, H3, H1, H2][i % 5]} strokeWidth={rnd(`dw${i}`, 5, 9)} strokeLinecap="round" fill="none" />; })}
        <Badan t={L} r={(v) => 50 - 20 * Math.min(1, v * 1.4) + v * v * (sk - 1) * 14} c={BI} d={BD} o={BD} sisi={-1} />
        <path d={`M${L[14][0] - 14} ${L[14][1]}Q${L[8][0] - 30} ${L[8][1]} ${L[5][0] - 18} ${L[5][1] + 20}Q${L[8][0]} ${L[8][1] + 10} ${L[14][0] - 2} ${L[14][1]}Z`} fill={ME} opacity={0.85} />
        <path d="M-66-430Q-60-496-34-506Q0-516 34-506Q60-496 66-430Q40-350 0-344Q-40-350-66-430Z" fill={H1} />{range(39).map((i) => { const a = i % 13, b = Math.floor(i / 13); return <path key={i} d={`M${(a - 6) * (6.4 + b * 2.2)} ${-478 + b * 36 - S((a / 12) * 3.14) * 24}q${(a - 6) * 1.2} 26 ${(a - 6) * 2} ${54 + ((i * 7) % 5) * 5}`} stroke={[H2, H0, H3, H1][(i * 3) % 4]} strokeWidth={9} strokeLinecap="round" fill="none" />; })}
        <g transform={`translate(${kp[0]} ${kp[1] + 34 * sk}) scale(${sk})`}><Gelambir x={-13} y={2} s={0.84} a={7 + (fase === undefined ? 0 : S(fase) * 12)} /><Gelambir x={11} y={2} s={0.84} a={-7 + (fase === undefined ? 0 : S(fase) * 12)} /></g>
        {children}
        <g transform={`translate(${kp[0]} ${kp[1]}) rotate(${miring}) scale(${sk})`}><MukaD mangap={mangap} galak={galak} lirik={lirik} kedip={kedip} /></g>
      </g>
    </g>
  );
};
/** dari atas, menghadap ke bawah layar */
export const KasuariAtas: React.FC<{ x: number; y: number; s: number; r?: number; leher?: number }> = ({ x, y, s, r = 0, leher = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={18} cy={16} rx={120} ry={170} fill="url(#bay)" />
    {[-1, 1].map((z) => <g key={z} transform={`translate(${z * 46} 86)`}>{[-24, 0, 24].map((a) => <path key={a} d="M0 0V44" transform={`rotate(${a})`} stroke={KK} strokeWidth={12} strokeLinecap="round" />)}</g>)}
    <path d="M0-190C54-160 100-80 96 10C90 80 48 116 0 118S-90 80-96 10C-100-80-54-160 0-190Z" fill={H1} />
    {range(70).map((i) => { const q = Math.sqrt(rnd(`ab${i}`, 0, 1)), a = rnd(`aa${i}`, 0, 6.283), px = C(a) * q * 80, py = -20 + S(a) * q * 112; return <path key={i} d={`M${px} ${py}q${px * 0.1}-28 ${px * 0.02}-56`} stroke={[H2, H0, H3][i % 3]} strokeWidth={7} strokeLinecap="round" fill="none" />; })}
    <path d={`M-22 100Q${leher - 18} 130 ${leher - 13} 176H${leher + 13}Q${leher + 18} 130 22 100Z`} fill={BI} stroke={BD} strokeWidth={2} />
    <g transform={`translate(${leher} 186)`}><ellipse rx={27} ry={31} fill={BI} stroke={BD} strokeWidth={2} /><path d="M-13 20L0 70L13 20Z" fill={PR} />{[-1, 1].map((z) => <circle key={z} cx={z * 23} cy={8} r={6} fill="#d8762a" stroke="#14100c" strokeWidth={2} />)}<path d="M-11 24Q-16-30 0-42Q16-30 11 24Z" fill={TJ} stroke="#4f3c24" strokeWidth={2} /><path d="M0 20V-34" stroke={TL} strokeWidth={5} /></g>
  </g>
);
/** kaki kiri burung dari dekat. pergelangan di 0,-420; telapak di y=0. Jari dalam (kiri layar) bercakar belati. */
export const KakiMakro: React.FC<{ x: number; y: number; s: number; r?: number; kilap?: number; nyala?: number }> = ({ x, y, s, r = 0, kilap = 0, nyala = 0 }) => {
  const jr = (t: P2[], w: number) => <><Badan t={t} r={(u) => w - u * w * 0.34} c={KK} d={KD} o={KO} sisi={1} />{range(6).map((i) => { const j = Math.round((0.16 + i * 0.14) * (t.length - 1)), a = t[j], b = t[Math.min(j + 1, t.length - 1)], an = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, h = w * (0.9 - i * 0.05); return <path key={i} transform={`translate(${a[0]} ${a[1]}) rotate(${an})`} d={`M0 ${-h}Q12 0 0 ${h}`} stroke={KD} strokeWidth={7} fill="none" />; })}</>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={10} cy={10} rx={360} ry={40} fill="url(#bay)" />
      <g><Cakar L={92} w={44} x={264} y={-26} r={12} />{jr(kubik([10, -120], [110, -120], [180, -70], [272, -28]), 46)}</g>
      <g>{nyala > 0 && <path d="M-196-74C-300-104-420-60-470 34C-380 20-300 16-190-16Z" fill="#ffe06a" opacity={0.55 * nyala} stroke="#ffe06a" strokeWidth={34} strokeLinejoin="round" />}<g transform="translate(-186 -46) scale(-1 1)"><Cakar L={282} w={64} r={4} /></g>{jr(kubik([-6, -120], [-80, -130], [-140, -80], [-200, -46]), 50)}</g>
      <g><Cakar L={96} w={54} x={36} y={34} r={78} />{jr(kubik([0, -170], [6, -110], [18, -40], [34, 34]), 56)}</g>
      <Badan t={range(16).map((i) => [S(i / 5) * 6, -1500 + i * 92] as P2)} r={(u) => 74 - u * 12} c={KK} d={KD} o={KO} sisi={-1} />
      {range(20).map((i) => <path key={i} d={`M-62 ${-1420 + i * 68}Q0 ${-1392 + i * 68} 56 ${-1424 + i * 68}`} stroke={KD} strokeWidth={8} fill="none" />)}
      {kilap > 0 && <g transform={`translate(-330 -52) scale(${kilap})`} fill="#fffbe0"><path d="M0-70Q8-8 70 0Q8 8 0 70Q-8 8-70 0Q-8-8 0-70Z" /></g>}
    </g>
  );
};

/* ---------- benda ---------- */
export const Pisang: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-52-26C-40 26 20 44 58 8L64-4L54-10C24 10-16-2-32-34L-36-46L-48-42Z" fill="#f4c93a" stroke="#8a6512" strokeWidth={3} strokeLinejoin="round" /><path d="M-48-14C-34 30 22 42 58 8L62 0C26 24-22 18-48-14Z" fill="#cf9a20" /><path d="M-36-46L-48-42L-46-32L-33-35Z" fill="#6b4c18" /></g>;
export const Belati: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0-34C120-46 210-24 282 18C200 26 110 32 0 34Z" fill="#dfe6ea" stroke="#4b565c" strokeWidth={5} strokeLinejoin="round" /><path d="M0 4C120 2 210 6 282 18C200 26 110 32 0 34Z" fill="#a9b5bc" /><path d="M20-20Q130-28 210-8" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /><rect x={-18} y={-58} width={24} height={116} rx={9} fill="#c79a3a" stroke="#6b4d14" strokeWidth={5} /><rect x={-150} y={-27} width={134} height={54} rx={20} fill="#6a3f22" stroke="#351d0d" strokeWidth={5} />{range(4).map((i) => <path key={i} d={`M${-128 + i * 28}-25l12 50`} stroke="#8f5c35" strokeWidth={7} />)}<circle cx={-156} r={22} fill="#c79a3a" stroke="#6b4d14" strokeWidth={5} /></g>;
/** ompreng makan: nasi, telur, sayur, pisang, susu. Tengah di 0,0, lebar 360 */
export const Ompreng: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-170-84H170L200 74Q200 92 182 92H-182Q-200 92-200 74Z" fill="#8d999f" stroke="#48535a" strokeWidth={4} strokeLinejoin="round" /><path d="M-160-76H160L186 70H-186Z" fill="#d5dde1" />
    {['M-148-66H-52L-58-8H-160Z', 'M-40-66H42L46-8H-46Z', 'M54-66H148L160-8H58Z', 'M-162 4H-12V60H-174Z', 'M0 4H162L174 60H0Z'].map((d) => <path key={d} d={d} fill="#aab6bc" stroke="#87949b" strokeWidth={3} strokeLinejoin="round" />)}
    {range(9).map((i) => <ellipse key={i} cx={-134 + (i % 5) * 16} cy={-22 - Math.floor(i / 5) * 18} rx={15} ry={9} fill={i % 2 ? '#4f9a3c' : '#78bb4c'} />)}<circle cx={-84} cy={-36} r={9} fill="#e6782d" /><circle cx={-114} cy={-46} r={9} fill="#e6782d" />
    <ellipse cx={-18} cy={-32} rx={18} ry={21} fill="#fffdf5" stroke="#cfc8b4" strokeWidth={2} /><circle cx={-18} cy={-28} r={9} fill="#f0b02d" /><ellipse cx={22} cy={-32} rx={18} ry={21} fill="#fffdf5" stroke="#cfc8b4" strokeWidth={2} /><circle cx={22} cy={-28} r={9} fill="#f0b02d" />
    <Pisang x={104} y={-32} s={0.66} r={-8} />
    <path d="M-160 50C-154-6-116-26-86-24S-28 0-24 50Q-90 62-160 50Z" fill="#fffef8" stroke="#d5d0c0" strokeWidth={2} />{range(18).map((i) => <ellipse key={i} cx={-142 + (i * 37) % 106} cy={2 + (i * 23) % 44} rx={6} ry={2.6} fill="#e6e1d2" transform={`rotate(${(i * 47) % 90 - 45} ${-142 + (i * 37) % 106} ${2 + (i * 23) % 44})`} />)}
    <path d="M16 48Q26 12 74 12T138 48Q80 60 16 48Z" fill="#a4582a" /><path d="M34 34Q60 18 92 24" stroke="#d58a4d" strokeWidth={7} strokeLinecap="round" fill="none" />
  </g>
);
export const Susu: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 0V-104L-22-132H26L36-104V0Z" fill="#f7fafb" stroke="#58707c" strokeWidth={4} strokeLinejoin="round" /><path d="M12 0V-104L22-132H26L36-104V0Z" fill="#c9d8df" /><path d="M-34-74H36V-30H-34Z" fill="#3f8fcb" /><text x={1} y={-42} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={24} fill="#fff">SUSU</text><path d="M10-132V-172L28-184" stroke="#e25a4a" strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
