import React from 'react';
import { INK, iv, Pt } from '../ular/lib';
import { Anggota, jalur, lengkung, range, tabung, Tubuh, Warna } from './tubuh';

export const OREN: Warna = { c: '#e2913f', d: '#b9682a', l: '#f3b469' };
export const ABU: Warna = { c: '#8d929c', d: '#646a76', l: '#b2b7c0' };
export const PUTIH = '#fbeccd';
export const LORENG = (w: Warna) => (w === OREN ? '#a9531f' : '#4d535f');

export const KEPALA = 'M-160 -58C-196 -150 -212 -246 -188 -286C-150 -276 -104 -228 -76 -184C-30 -200 30 -200 76 -184C104 -228 150 -276 188 -286C212 -246 196 -150 160 -58C190 -14 206 34 196 74L222 96L190 108L200 134L160 132C122 170 62 190 0 190C-62 190 -122 170 -160 132L-200 134L-190 108L-222 96L-196 74C-206 34 -190 -14 -160 -58Z';

export type MukaKucing = { ngeong?: number; lid?: number; px?: number; py?: number; pupil?: number; telinga?: number; w?: Warna; f?: number; bayangan?: React.ReactNode; punggung?: boolean; tarik?: number };
/** Kepala kucing tampak depan, tengah (0,0). Telinga dan pipi satu garis dengan kepala. pupil 0 = garis tipis, 1 = bulat gelap */
export const KepalaKucing: React.FC<MukaKucing> = ({ ngeong = 0, lid = 0, px = 0, py = 0, pupil = 0.7, telinga = 0, w = OREN, f = 0, bayangan, punggung, tarik = 0 }) => {
  const id = React.useId().replace(/:/g, ''), L = LORENG(w), m = ngeong, bw = 34 + m * 24 + tarik * 34, bh = m * 66 + tarik * 34, kumis = Math.sin(f * 0.25) * 2;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs><clipPath id={`${id}k`}><path d={KEPALA} /></clipPath>{[-1, 1].map((s) => <clipPath key={s} id={`${id}m${s}`}><path d="M-58 4C-46 -44 24 -62 60 -22C64 26 26 54 -8 50C-34 46 -52 28 -58 4Z" transform={`translate(${s * 84} -22) scale(${s} 1)`} /></clipPath>)}</defs>
      <g transform={telinga ? `translate(0 ${telinga * 10}) scale(1 ${1 - telinga * 0.06})` : undefined}>
        <path d={KEPALA} fill={INK} stroke={INK} strokeWidth={22} /><path d={KEPALA} fill={w.c} />
        <g clipPath={`url(#${id}k)`}>
          <path d="M70 -300H260V240H20C120 150 150 20 118 -120Z" fill={w.d} opacity={0.5} />
          <path d="M-26 -210L-14 -108L0 -150L14 -108L26 -210ZM-84 -206L-52 -122L-46 -206ZM84 -206L52 -122L46 -206Z" fill={L} />
          <path d="M-230 -6L-148 14L-228 30ZM-230 54L-150 56L-226 86ZM230 -6L148 14L228 30ZM230 54L150 56L226 86Z" fill={L} />
          {!punggung && <path d="M0 -36C-34 10 -104 40 -104 104C-100 170 -40 200 0 200C40 200 100 170 104 104C104 40 34 10 0 -36Z" fill={PUTIH} />}
          {punggung && <path d="M-90 -40Q0 -84 90 -40M-104 20Q0 -26 104 20M-96 82Q0 40 96 82M-70 140Q0 108 70 140" stroke={L} strokeWidth={20} fill="none" />}
        </g>
        {punggung ? <path d="M-178 -262C-150 -246 -118 -214 -98 -186M178 -262C150 -246 118 -214 98 -186" stroke={L} strokeWidth={9} fill="none" /> : [-1, 1].map((s) => <path key={s} transform={`scale(${s} 1)`} d="M172 -248C184 -200 176 -140 152 -92C130 -120 112 -146 104 -178C124 -204 146 -232 172 -248Z" fill="#d98a86" stroke={INK} strokeWidth={6} />)}
      </g>
      {!punggung && <>
        {[-1, 1].map((s) => {
          const cx = s * 84 + 2 * s, r = 17 + pupil * 21, tutup = Math.max(0, Math.min(1, lid)), y0 = -76 + 104 * tutup;
          return (
            <g key={s}>
              <g clipPath={`url(#${id}m${s})`}>
                <rect x={cx - 80} y={-90} width={160} height={130} fill="#c9d84f" /><ellipse cx={cx} cy={6} rx={66} ry={34} fill="#e9ef8c" />
                <ellipse cx={cx + px * 22} cy={-20 + py * 16} rx={r} ry={36 + pupil * 4} fill="#0f0a08" />
                {bayangan && <g transform={`translate(${cx + px * 22} ${-20 + py * 16})`}>{bayangan}</g>}
                <ellipse cx={cx + px * 22 - 12} cy={-38 + py * 16} rx={9} ry={11} fill="#fff" /><circle cx={cx + px * 22 + 12} cy={-4 + py * 16} r={5} fill="#fff" opacity={0.8} />
                <path d={`M${cx - 80} -110H${cx + 80}V${y0 - 4}Q${cx} ${y0 + 12} ${cx - 80} ${y0 - 4}Z`} fill={w.d} /><path d={`M${cx - 80} ${y0 - 4}Q${cx} ${y0 + 12} ${cx + 80} ${y0 - 4}`} stroke={INK} strokeWidth={9} fill="none" />
              </g>
              <path d="M-58 4C-46 -44 24 -62 60 -22C64 26 26 54 -8 50C-34 46 -52 28 -58 4Z" transform={`translate(${s * 84} -22) scale(${s} 1)`} fill="none" stroke={INK} strokeWidth={10} />
            </g>
          );
        })}
        {/* mulut dulu, moncong menutup bibir atas */}
        {(m > 0.04 || tarik > 0) && <><path d={`M${-bw} 92C${-bw - 12} ${104 + bh * 0.6} ${-bw * 0.6} ${110 + bh} 0 ${112 + bh}C${bw * 0.6} ${110 + bh} ${bw + 12} ${104 + bh * 0.6} ${bw} 92Z`} fill="#5a141b" stroke={INK} strokeWidth={10} />
          <path d={`M${-bw * 0.6} ${106 + bh * 0.7}Q0 ${70 + bh * 0.62} ${bw * 0.6} ${106 + bh * 0.7}Q0 ${116 + bh} ${-bw * 0.6} ${106 + bh * 0.7}Z`} fill="#e0757c" />
          {(m > 0.4 || tarik > 0.3) && <path d={`M${-bw + 8} 96l9 28l10 -26M${bw - 8} 96l-9 28l-10 -26`} fill="#fffdf2" stroke={INK} strokeWidth={4} />}</>}
        <path d="M0 78C-14 104 -56 108 -72 84C-62 62 -30 52 0 58C30 52 62 62 72 84C56 108 14 104 0 78Z" fill={PUTIH} />
        <path d="M0 62V80C-14 106 -54 108 -70 88M0 80C14 106 54 108 70 88" stroke={INK} strokeWidth={9} fill="none" />
        <path d="M-25 34Q0 24 25 34Q20 58 0 64Q-20 58 -25 34Z" fill="#d9727a" stroke={INK} strokeWidth={8} /><path d="M-12 40q8 -5 14 -3" stroke="#f6b3b5" strokeWidth={5} fill="none" />
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`} stroke={INK} fill="none">{[[-14, 60], [4, 80], [24, 100]].map(([a, y], i) => <path key={i} d={`M78 ${y}Q160 ${y + a - 12} 262 ${y + a * 1.6 + kumis * (i - 1)}`} strokeWidth={5} />)}{[64, 80, 96].map((x, i) => <circle key={x} cx={x - i * 4} cy={76 + (i % 2) * 14} r={2} strokeWidth={3} />)}</g>)}
      </>}
    </g>
  );
};

const kakiDepan = (z: number, w: Warna, angkat = 0): Anggota => {
  const x = z * 52, y = -26 - angkat * 90;
  const cakar = `M${x - 34} ${y - 6}C${x - 58} ${y + 8} ${x - 52} ${y + 30} ${x - 26} ${y + 30}H${x + 26}C${x + 52} ${y + 30} ${x + 58} ${y + 8} ${x + 34} ${y - 6}Z`;
  return { t: jalur([z * 58, -250], [z * 50, -130 - angkat * 30], [x, y], 40), r: (u) => 42 - u * 10, w, sisi: z > 0 ? -1 : 1, mulai: 0.34, ujung: { ink: <path d={cakar} fill={INK} stroke={INK} strokeWidth={18} />, isi: <><path d={cakar} fill={PUTIH} /><path d={`M${x - 14} ${y + 28}v-16M${x + 14} ${y + 28}v-16`} stroke={INK} strokeWidth={5} /></> } };
};
export const BADAN = 'M-104 -380C-150 -330 -166 -280 -178 -220C-206 -170 -218 -80 -194 -22Q-186 4 -140 4H140Q186 4 194 -22C218 -80 206 -170 178 -220C166 -280 150 -330 104 -380Z';
/** Kucing duduk. Tapak di y=0, tengah kepala y=-470. */
export const KucingDuduk: React.FC<MukaKucing & { ekor?: number; angkat?: number; belakang?: boolean; miring?: number; children?: React.ReactNode }> = ({ ekor = 0, angkat = 0, belakang, miring = 0, children, ...m }) => {
  const w = m.w ?? OREN, L = LORENG(w), f = m.f ?? 0, e = Math.sin(f * 0.12) * 16 + ekor, nap = Math.sin(f * 0.13) * 3;
  const et = lengkung(belakang ? [[120, -30], [210, -6], [290, -34], [318, -110 - e * 0.5], [290, -180 - e]] : [[130, -40], [226, -14], [290, -60], [296, -150 - e * 0.4], [262, -220 - e]]);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Tubuh inti={[{ d: BADAN, c: w.c }, { d: tabung(et, (u) => 32 - u * 8), c: w.c }]} depan={belakang ? [] : [kakiDepan(-1, w), kakiDepan(1, w, angkat)]}>
        {[0.5, 0.68].map((u) => { const i = Math.round(u * (et.length - 1)); return <path key={u} d={tabung(et.slice(i - 1, i + 2), () => 20)} fill={L} />; })}
        <path d={tabung(et.slice(-6), (u) => 24 - u * 2)} fill={L} />
        <path d="M100 -370C150 -290 140 -120 110 4H140Q186 4 194 -22C218 -80 206 -170 178 -220C166 -280 150 -330 104 -380Z" fill={w.d} opacity={0.55} />
        {belakang ? <path d="M-70 -300Q0 -340 70 -300M-96 -238Q0 -284 96 -238M-110 -172Q0 -222 110 -172M-112 -104Q0 -156 112 -104M-96 -44Q0 -88 96 -44" stroke={L} strokeWidth={21} fill="none" />
          : <><path d="M-62 -350C-90 -270 -60 -200 0 -176C60 -200 90 -270 62 -350Z" fill={PUTIH} /><path d="M-196 -160l58 10M-206 -104l62 4M-202 -54l56 -4M196 -160l-58 10M206 -104l-62 4M202 -54l-56 -4" stroke={L} strokeWidth={19} /><path d="M-128 -190C-172 -130 -160 -50 -118 -10M128 -190C172 -130 160 -50 118 -10" stroke={INK} strokeWidth={7} fill="none" /></>}
      </Tubuh>
      {children}
      <g transform={`translate(0 ${-470 + nap}) rotate(${miring}) scale(.9)`}><KepalaKucing {...m} punggung={belakang} /></g>
    </g>
  );
};

const kaki4 = (h: Pt, fase: number, w: Warna, dep: boolean, langkah: number): Anggota => {
  const a = Math.sin(fase) * langkah, up = Math.max(0, Math.cos(fase)) * 34 * (langkah ? 1 : 0), x = h[0] + a * 62, y = -20 - up;
  const cakar = `M${x - 24} ${y - 10}C${x - 32} ${y + 14} ${x - 28} ${y + 22} ${x - 12} ${y + 22}H${x + 34}C${x + 54} ${y + 20} ${x + 48} ${y - 4} ${x + 26} ${y - 10}Z`;
  return { t: jalur(h, [h[0] + a * 26 + (dep ? 6 : -30), -128 - up * 0.6], [x, y], 40), r: (u) => (dep ? 46 : 60) * (1 - u) ** 1.2 + 26 - u * 2, w, sisi: 1, mulai: 0.42, ujung: { ink: <path d={cakar} fill={INK} stroke={INK} strokeWidth={18} />, isi: <path d={cakar} fill={PUTIH} /> } };
};
/** Kucing jalan ke kanan, tampak samping. Tapak y=0, panjang sekitar 620. diam = berdiri */
export const KucingJalan: React.FC<MukaKucing & { diam?: boolean; ekorNaik?: number; kepala?: Pt; miring?: number }> = ({ diam, ekorNaik = 1, kepala: k = [262, -392], miring = 0, ...m }) => {
  const w = m.w ?? OREN, L = LORENG(w), f = m.f ?? 0, p = f * 0.32, n = diam ? 0 : 1, by = Math.abs(Math.sin(p)) * -7 * n, g: Warna = { c: w.d, d: w.d, l: w.c };
  const et = lengkung([[-232, -300], [-310, -330 - ekorNaik * 30], [-346, -400 - ekorNaik * 60], [-330 + Math.sin(f * 0.14) * 24, -480 - ekorNaik * 90]]);
  const punggung = lengkung([[-196, -250], [-110, -272], [0, -262], [110, -256], [190, -296], [k[0] - 14, k[1] + 30]]);
  const d = tabung(punggung, (u) => 82 + Math.sin(u * Math.PI * 1.25) * 14 - u * 14);
  return (
    <g strokeLinejoin="round" strokeLinecap="round" transform={`translate(0 ${by})`}>
      <Tubuh inti={[{ d, c: w.c }, { d: tabung(et, (u) => 30 - u * 7), c: w.c }]} belakang={[kaki4([-150, -220], p + Math.PI, g, false, n), kaki4([186, -220], p, g, true, n)]} depan={[kaki4([-206, -230], p, w, false, n), kaki4([130, -230], p + Math.PI, w, true, n)]}>
        {[-140, -76, -12, 52].map((x, i) => <path key={x} d={`M${x} ${-338 + (i % 2) * 6}Q${x + 20} -296 ${x + 6} -250`} stroke={L} strokeWidth={20} fill="none" />)}
        <path d={tabung(et.slice(-8), (u) => 25 - u * 2)} fill={L} />
      </Tubuh>
      <g transform={`translate(${k[0]} ${k[1]}) rotate(${miring}) scale(.62)`}><KepalaKucing {...m} /></g>
    </g>
  );
};
/** Kucing dilihat dari atas, mendongak ke kamera. Tengah kepala (0,0). */
export const KucingDongak: React.FC<MukaKucing> = (m) => {
  const w = m.w ?? OREN, L = LORENG(w), f = m.f ?? 0, e = Math.sin(f * 0.12) * 40;
  const et = lengkung([[0, 420], [40 + e * 0.2, 540], [130 + e * 0.6, 610], [230 + e, 590]]);
  const cakar = (z: number): Anggota => ({ t: jalur([z * 84, 120], [z * 140, 170], [z * 150, 232], 30), r: (u) => 40 - u * 4, w, mulai: 0.3, ujung: { ink: <ellipse cx={z * 152} cy={246} rx={53} ry={43} fill={INK} />, isi: <><ellipse cx={z * 152} cy={246} rx={44} ry={34} fill={PUTIH} /><path d={`M${z * 152 - 14} 278v-16M${z * 152 + 14} 278v-16`} stroke={INK} strokeWidth={5} /></> } });
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Tubuh inti={[{ d: 'M-110 60C-170 160 -190 300 -140 400Q-100 452 0 452Q100 452 140 400C190 300 170 160 110 60Z', c: w.c }, { d: tabung(et, (u) => 32 - u * 8), c: w.c }]} depan={[cakar(-1), cakar(1)]}>
        <path d="M60 60C130 180 130 340 60 452Q110 440 140 400C190 300 170 160 110 60Z" fill={w.d} opacity={0.55} />
        <path d="M-60 240Q0 262 60 240M-76 304Q0 330 76 304M-72 368Q0 394 72 368" stroke={L} strokeWidth={20} fill="none" /><path d={tabung(et.slice(-7), (u) => 25 - u * 2)} fill={L} />
      </Tubuh>
      <KepalaKucing {...m} />
    </g>
  );
};
export const buka = (f: number, ...t: [number, number][]) => Math.max(0, ...t.map(([a, b]) => iv(f, [a, a + 3, b - 5, b], [0, 1, 0.8, 0])));
export { range };
