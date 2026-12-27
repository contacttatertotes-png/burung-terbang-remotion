import React from 'react';
import { INK, Pt } from '../ular/lib';
import { Anggota, Depan, lengkung, range, tabung, Tubuh, Warna } from '../kucing/tubuh';
import { BADAN, KEPALA, KepalaKucing, LORENG, MukaKucing, OREN, PUTIH } from '../kucing/Kucing';

export const S = { stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

export type KakiAksi = { siku: Pt; ke: Pt; /** arah telapak, 0 = ke kanan */ r?: number };
const kakiAksi = (z: 1 | -1, g: KakiAksi | null, w: Warna): Anggota => {
  const q = g ?? { siku: [z * 52, -130] as Pt, ke: [z * 52, -26] as Pt }, [x, y] = q.ke, r = q.r ?? (Math.atan2(y - q.siku[1], x - q.siku[0]) * 180) / Math.PI, T = `translate(${x} ${y}) rotate(${r})`;
  if (!g) { const c = `M${x - 34} ${y - 6}C${x - 58} ${y + 8} ${x - 52} ${y + 30} ${x - 26} ${y + 30}H${x + 26}C${x + 52} ${y + 30} ${x + 58} ${y + 8} ${x + 34} ${y - 6}Z`; return { t: lengkung([[z * 58, -250], q.siku, q.ke]), r: (u) => 42 - u * 10, w, sisi: z > 0 ? -1 : 1, mulai: 0.34, ujung: { ink: <path d={c} fill={INK} stroke={INK} strokeWidth={18} />, isi: <><path d={c} fill={PUTIH} /><path d={`M${x - 14} ${y + 28}v-16M${x + 14} ${y + 28}v-16`} stroke={INK} strokeWidth={5} /></> } }; }
  return { t: lengkung([[z * 66, -262], q.siku, q.ke]), r: (u) => 44 - u * 11, w, sisi: z > 0 ? -1 : 1, mulai: 0.3, ujung: { ink: <g transform={T}><ellipse cx={12} rx={60} ry={50} fill={INK} /></g>, isi: <g transform={T}><ellipse cx={12} rx={51} ry={41} fill={PUTIH} /><path d="M60 -13H38M60 13H38" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g> } };
};
/** kucing duduk yang kaki depannya bebas digerakkan. Tapak y=0, kepala y=-470. pegang = benda di depan badan, di belakang kaki depan */
export const KucingAksi: React.FC<MukaKucing & { ekor?: number; miring?: number; kiri?: KakiAksi | null; kanan?: KakiAksi | null; pegang?: React.ReactNode; kepala?: Pt; berdiri?: boolean }> = ({ ekor = 0, miring = 0, kiri = null, kanan = null, pegang, kepala = [0, 0], berdiri, ...m }) => {
  const w = m.w ?? OREN, L = LORENG(w), f = m.f ?? 0, e = Math.sin(f * 0.12) * 16 + ekor, nap = Math.sin(f * 0.13) * 3;
  const et = lengkung([[-130, -40], [-226, -14], [-290, -60], [-296, -150 - e * 0.4], [-262, -220 - e]]);
  const tapak = (z: number): string => `M${z * 118 - 52} -14C${z * 118 - 70} 8 ${z * 118 - 60} 26 ${z * 118 - 34} 26H${z * 118 + 34}C${z * 118 + 60} 26 ${z * 118 + 70} 8 ${z * 118 + 52} -14Z`;
  const kk = [kakiAksi(-1, kiri, w), kakiAksi(1, kanan, w)];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Tubuh inti={[{ d: BADAN, c: w.c }, { d: tabung(et, (u) => 32 - u * 8), c: w.c }]} depan={pegang ? [] : kk.filter((_, i) => [kiri, kanan][i] === null && !berdiri)}>
        {[0.5, 0.68].map((u) => { const i = Math.round(u * (et.length - 1)); return <path key={u} d={tabung(et.slice(i - 1, i + 2), () => 20)} fill={L} />; })}<path d={tabung(et.slice(-6), (u) => 24 - u * 2)} fill={L} />
        <path d="M100 -370C150 -290 140 -120 110 4H140Q186 4 194 -22C218 -80 206 -170 178 -220C166 -280 150 -330 104 -380Z" fill={w.d} opacity={0.55} />
        <path d={berdiri ? 'M0 -206C-84 -206 -112 -60 0 -38C112 -60 84 -206 0 -206Z' : 'M-62 -350C-90 -270 -60 -200 0 -176C60 -200 90 -270 62 -350Z'} fill={PUTIH} /><path d="M-196 -160l58 10M-206 -104l62 4M-202 -54l56 -4M196 -160l-58 10M206 -104l-62 4M202 -54l-56 -4" stroke={L} strokeWidth={19} />
        {!berdiri && <path d="M-128 -190C-172 -130 -160 -50 -118 -10M128 -190C172 -130 160 -50 118 -10" stroke={INK} strokeWidth={7} fill="none" />}
      </Tubuh>
      {[-1, 1].map((z) => (berdiri || pegang || [kiri, kanan][z > 0 ? 1 : 0]) && <g key={z}><path d={tapak(z)} fill={PUTIH} {...S} strokeWidth={9} /><path d={`M${z * 118 - 14} 24v-15M${z * 118 + 14} 24v-15`} stroke={INK} strokeWidth={5} /></g>)}
      {pegang}
      {kk.map((a, i) => (pegang || berdiri || [kiri, kanan][i]) && [kiri, kanan][i] && <Depan key={i} a={a} tb={9} />)}
      <g transform={`translate(${kepala[0]} ${-470 + nap + kepala[1]}) rotate(${miring}) scale(.9)`}><KepalaKucing {...m} /></g>
    </g>
  );
};
/** kucing tidur melingkar. Alas y=0, lebar sekitar 720 */
export const KucingTidur: React.FC<{ f: number; w?: Warna }> = ({ f, w = OREN }) => {
  const L = LORENG(w), n = Math.sin(f * 0.09), et = lengkung([[300, -90], [350, -30], [250, 6], [90, -6], [-40, -22]]);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Tubuh inti={[{ d: `M-300 0C-370 -70 -330 -190 -200 -236C-90 -${290 + n * 8} 130 -${300 + n * 8} 250 -216C360 -150 370 -40 300 0Z`, c: w.c }]}>
        <path d="M190 -250C330 -190 370 -60 310 0H60C230 -30 280 -150 190 -250Z" fill={w.d} opacity={0.5} />
        <path d="M-40 -300Q-10 -230 -40 -170M50 -304Q86 -230 56 -160M140 -290Q180 -220 150 -150" stroke={L} strokeWidth={22} fill="none" /><path d="M96 -40C70 -130 130 -190 210 -170" stroke={INK} strokeWidth={7} fill="none" />
      </Tubuh>
      <path d={tabung(et, (u) => 36 - u * 6)} fill={INK} stroke={INK} strokeWidth={18} /><path d={tabung(et, (u) => 36 - u * 6)} fill={w.c} /><path d={tabung(et.slice(-6), () => 28)} fill={L} />
      {[0.35, 0.55].map((u) => { const i = Math.round(u * (et.length - 1)); return <path key={u} d={tabung(et.slice(i - 1, i + 2), () => 26)} fill={L} />; })}
      <g transform={`translate(-170 ${-128 + n * 3}) rotate(-7) scale(.72)`}><KepalaKucing w={w} f={f} lid={1} telinga={0.4} /></g>
    </g>
  );
};
/** gelas kopi hitam bergagang. Alas (0,0), tinggi 180 */
export const GelasKopi: React.FC<{ f?: number; isi?: number; uap?: boolean }> = ({ f = 0, isi = 1, uap }) => (
  <g {...S}>
    {uap && range(3).map((i) => { const q = (f * 0.012 + i / 3 + 9) % 1; return <path key={i} d={`M${-34 + i * 34} ${-196 - q * 60}q${16 * Math.sin(f * 0.08 + i)} -24 0 -48`} stroke="#fff" strokeWidth={11} fill="none" opacity={0.75 * Math.sin(q * Math.PI)} />; })}
    <path d="M58 -140C130 -150 130 -40 52 -44" fill="none" strokeWidth={34} /><path d="M58 -140C130 -150 130 -40 52 -44" fill="none" stroke="#e4eff0" strokeWidth={15} />
    <path d="M-66 -180H66L56 -8Q0 10 -56 -8Z" fill="#e4eff0" />{isi > 0 && <><path d="M-60 -138H60L53 -16Q0 -2 -53 -16Z" fill="#4a2413" stroke="none" /><ellipse cy={-138} rx={60} ry={9} fill="#7a4526" stroke="none" /></>}
    <path d="M-66 -180H66L56 -8Q0 10 -56 -8Z" fill="none" /><path d="M-40 -150L-34 -40" stroke="#fff" strokeWidth={11} opacity={0.85} />
  </g>
);
/** kromosom. nyala 0..1 = pita gen oren menyala */
export const Kromosom: React.FC<{ y?: boolean; nyala?: number; c?: string; d?: string }> = ({ y, nyala = 0, c = '#7fb8ea', d = '#4b86c4' }) => {
  const g = y ? 'M-52 -96Q-6 -40 -4 10V96M52 -96Q6 -40 4 10' : 'M-78 -130Q42 0 -78 130M78 -130Q-42 0 78 130', id = React.useId().replace(/:/g, '');
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {nyala > 0 && <><radialGradient id={`${id}g`}><stop offset="0" stopColor="#ffb347" stopOpacity={0.9} /><stop offset="1" stopColor="#ffb347" stopOpacity={0} /></radialGradient><circle cx={0} cy={-84} r={190} fill={`url(#${id}g)`} opacity={nyala} /></>}
      <path d={g} stroke={INK} strokeWidth={76} /><path d={g} stroke={c} strokeWidth={54} />
      <mask id={id}><path d={g} stroke="#fff" strokeWidth={54} /></mask><g mask={`url(#${id})`}>{(y ? [-20, 40] : [-20, 44, 92]).map((q) => <path key={q} d={`M-120 ${q}H120`} stroke={d} strokeWidth={17} />)}{!y && <path d="M-120 -88H120" stroke={nyala > 0 ? '#ff9a2a' : d} strokeWidth={36} />}{!y && nyala > 0 && <path d="M-120 -97H120" stroke="#ffd58a" strokeWidth={9} opacity={nyala} />}</g>
    </g>
  );
};
/** kucing duduk tembus pandang: siluet polos, garis tepi terang */
export const KucingKaca: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const e = tabung(lengkung([[130, -40], [226, -14], [290, -60], [296, -150], [262, -220]]), (u) => 32 - u * 8), K = 'translate(0 -470) scale(.9)';
  return <g strokeLinejoin="round" strokeLinecap="round"><g stroke="#a9dcff" strokeWidth={17} fill="#a9dcff"><path d={BADAN} /><path d={e} /><path d={KEPALA} transform={K} /></g><g fill="#1b4c8a"><path d={BADAN} /><path d={e} /><path d={KEPALA} transform={K} /></g><g transform={K} stroke="#a9dcff" strokeWidth={9} fill="none" opacity={0.42}><path d="M-142 -18C-130 -66 -60 -84 -24 -44C-20 4 -58 32 -92 28C-118 24 -136 6 -142 -18ZM142 -18C130 -66 60 -84 24 -44C20 4 58 32 92 28C118 24 136 6 142 -18ZM-25 34Q0 24 25 34Q20 58 0 64Q-20 58 -25 34ZM0 64V80C-14 106 -54 108 -70 88M0 80C14 106 54 108 70 88" /></g>{children}</g>;
};
export const Hati: React.FC<{ c?: string }> = ({ c = '#e8476a' }) => <g><path d="M0 46C-70 0 -60 -54 -26 -54C-8 -54 0 -38 0 -30C0 -38 8 -54 26 -54C60 -54 70 0 0 46Z" fill={c} {...S} strokeWidth={9} /><path d="M-32 -30q4 -10 12 -10" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
export const Lambang: React.FC<{ betina?: boolean }> = ({ betina }) => <g {...S}><circle r={52} fill={betina ? '#e8638c' : '#3f86d0'} strokeWidth={9} /><g fill="none" stroke="#fff" strokeWidth={10}>{betina ? <><circle cy={-11} r={18} /><path d="M0 8V36M-13 24H13" /></> : <><circle cx={-7} cy={8} r={18} /><path d="M7 -6L25 -24M9 -26H26V-9" /></>}</g></g>;
