import React from 'react';
import { INK, Pt } from '../ular/lib';
import { Anggota, Belakang, Depan, jalur, lengkung, range, tabung, Warna } from '../kucing/tubuh';

/** Kucing gembul episode oren: kepala lebar, kuping kecil (satu sobek), mata kuning besar, satu taring nongol, kalung lonceng */
export const OREN: Warna = { c: '#f28f2b', d: '#cf661a', l: '#ffb35c' };
export const ABU: Warna = { c: '#87909e', d: '#606978', l: '#aeb6c2' };
export const KRIM = '#fff0d2';
const LOR = (w: Warna) => (w === OREN ? '#bf4d10' : '#454c59');
const S = { stroke: INK, strokeWidth: 0, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

export const KEPALA = 'M-150 -128C-172 -178 -188 -224 -176 -240C-158 -252 -96 -214 -62 -172C-24 -182 24 -182 62 -172C96 -214 158 -252 176 -240C182 -232 182 -222 180 -212L156 -200L174 -180C168 -162 160 -144 150 -128C208 -84 240 -20 238 42C234 120 140 166 0 166C-140 166 -234 120 -238 42C-240 -20 -208 -84 -150 -128Z';
export const BADAN = 'M-116 -372C-160 -320 -190 -262 -208 -196C-244 -130 -246 -52 -210 -14Q-192 6 -150 6H150Q192 6 210 -14C246 -52 244 -130 208 -196C190 -262 160 -320 116 -372Z';
const MATA = 'M-60 2C-62 -44 -30 -60 4 -58C40 -56 62 -34 60 4C58 40 30 54 0 54C-34 54 -58 38 -60 2Z';

export type MukaKucing = { ngeong?: number; lid?: number; /** kelopak mata kanan sendiri */ lidKanan?: number; px?: number; py?: number; pupil?: number; telinga?: number; w?: Warna; f?: number; /** arah hadap -1..1 */ hadap?: number };
export const KepalaKucing: React.FC<MukaKucing> = ({ ngeong: m = 0, lid = 0, lidKanan, px = 0, py = 0, pupil = 0.6, telinga = 0, w = OREN, f = 0, hadap = 0 }) => {
  const id = React.useId().replace(/:/g, ''), L = LOR(w), kumis = Math.sin(f * 0.25) * 2.5, X = hadap * 34, bw = 38 + m * 22, bh = m * 54;
  return (
    <g {...S}>
      <defs><clipPath id={`${id}k`}><path d={KEPALA} /></clipPath>{[-1, 1].map((s) => <clipPath key={s} id={`${id}m${s}`}><path d={MATA} transform={`translate(${s * 82 + X} -10) scale(${s} 1)`} /></clipPath>)}</defs>
      <g transform={telinga ? `translate(0 ${telinga * 12}) scale(1 ${1 - telinga * 0.07})` : undefined}>
        <path d={KEPALA} fill={INK} strokeWidth={22} /><path d={KEPALA} fill={w.c} />
        <g clipPath={`url(#${id}k)`}>
          <path d="M150 -140C226 -60 210 100 60 170H260V-140Z" fill={w.d} opacity={0.45} />
          <g stroke={L} fill="none"><path d={`M${X * 0.7} -186V-104`} strokeWidth={30} /><path d={`M${-54 + X * 0.7} -178Q${-46 + X * 0.7} -146 ${-50 + X * 0.7} -122M${54 + X * 0.7} -178Q${46 + X * 0.7} -146 ${50 + X * 0.7} -122`} strokeWidth={24} /><path d="M-246 16H-188M-240 70L-186 62M246 16H188M240 70L186 62" strokeWidth={24} /></g>
        </g>
        {[-1, 1].map((s) => <path key={s} transform={`scale(${s} 1)`} d="M154 -216C160 -192 152 -160 138 -136C120 -150 104 -164 90 -178C110 -198 136 -212 154 -216Z" fill="#f2a59a" strokeWidth={7} />)}
      </g>
      {[-1, 1].map((s) => {
        const cx = s * 82 + X, t = Math.max(0, Math.min(1, s > 0 ? lidKanan ?? lid : lid)), y0 = -72 + 122 * t;
        if (t > 0.92) return <path key={s} d={`M${cx - 54} 0Q${cx} 46 ${cx + 54} 0`} strokeWidth={13} fill="none" />;
        return (
          <g key={s}>
            <g clipPath={`url(#${id}m${s})`}>
              <rect x={cx - 80} y={-90} width={160} height={150} fill="#ffd93f" /><ellipse cx={cx} cy={34} rx={66} ry={36} fill="#ffef9a" />
              <ellipse cx={cx + px * 22} cy={-6 + py * 14} rx={13 + pupil * 28} ry={42} fill="#120b08" /><ellipse cx={cx + px * 22 - 13} cy={-24 + py * 14} rx={pupil < 0.15 ? 5 : 10} ry={pupil < 0.15 ? 7 : 12} fill="#fff" />{pupil >= 0.15 && <circle cx={cx + px * 22 + 12} cy={12 + py * 14} r={5.500} fill="#fff" opacity={0.8} />}
              <path d={`M${cx - 80} -110H${cx + 80}V${y0 + (s < 0 ? 10 : -4)}L${cx - 80} ${y0 + (s < 0 ? -4 : 10)}Z`} fill={w.l} /><path d={`M${cx - 80} ${y0 + (s < 0 ? -4 : 10)}L${cx + 80} ${y0 + (s < 0 ? 10 : -4)}`} strokeWidth={11} />
            </g>
            <path d={MATA} transform={`translate(${cx} -10) scale(${s} 1)`} fill="none" strokeWidth={11} />
          </g>
        );
      })}
      <g transform={`translate(${X * 1.25} 0)`}>
        {m > 0.04 && <><path d={`M${-bw} 92C${-bw - 8} ${100 + bh * 0.6} ${-bw * 0.6} ${106 + bh} 0 ${106 + bh}S${bw + 8} ${100 + bh * 0.6} ${bw} 92Z`} fill="#5a141b" strokeWidth={10} /><ellipse cy={102 + bh * 0.72} rx={bw * 0.55} ry={bh * 0.24} fill="#ea7f86" /><path d={`M${-bw + 8} 94l9 26l11 -26M${bw - 8} 94l-9 26l-11 -26`} fill="#fffdf2" strokeWidth={4} /></>}
        {m <= 0.04 && <path d="M-34 104Q0 142 34 104Z" fill={KRIM} />}
        <path d="M0 58C-22 40 -96 40 -100 78C-102 112 -34 118 0 92C34 118 102 112 100 78C96 40 22 40 0 58Z" fill={KRIM} />
        {m <= 0.04 && <path d="M31 101L46 134L61 98" fill="#fffdf2" strokeWidth={7} />}
        <path d="M0 62V84C-16 112 -62 112 -78 88M0 84C16 112 62 112 78 88" strokeWidth={10} fill="none" />
        <path d="M-32 38Q0 26 32 38Q30 60 0 70Q-30 60 -32 38Z" fill="#b8484a" strokeWidth={8} /><path d="M-15 42q10 -5 18 -2" stroke="#f0a3a0" strokeWidth={6} fill="none" />
        {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`} fill="none">{[0, 1].map((i) => <path key={i} d={`M116 ${70 + i * 24}Q180 ${58 + i * 36} ${250 - i * 8} ${46 + i * 66 + kumis * (i ? -1 : 1)}`} strokeWidth={7} />)}</g>)}
      </g>
    </g>
  );
};

/** kalung biru dengan lonceng, digambar di bawah dagu */
const Kalung: React.FC = () => <g {...S}><path d="M-128 -330Q0 -238 128 -330" fill="none" strokeWidth={44} /><path d="M-128 -330Q0 -238 128 -330" fill="none" stroke="#2f7fc1" strokeWidth={26} /><circle cy={-262} r={26} fill="#ffd24a" strokeWidth={9} /><path d="M-22 -262H22M0 -256V-242" strokeWidth={6} /></g>;

export type KakiAksi = { siku: Pt; ke: Pt; /** arah telapak, 0 = ke kanan */ r?: number };
/** telapak dari depan, alas di y=30 */
const TAPAK = (x: number, y: number) => `M${x - 40} ${y - 6}C${x - 66} ${y + 4} ${x - 62} ${y + 30} ${x - 32} ${y + 30}H${x + 32}C${x + 62} ${y + 30} ${x + 66} ${y + 4} ${x + 40} ${y - 6}Z`;
const Jari: React.FC<{ x: number; y: number }> = ({ x, y }) => <path d={`M${x - 16} ${y + 28}v-17M${x + 16} ${y + 28}v-17`} strokeWidth={6} fill="none" stroke={INK} />;
const lengan4 = (z: 1 | -1, g: KakiAksi | null, w: Warna): Anggota => {
  if (!g) { const x = z * 58, y = -26; return { t: jalur([z * 74, -236], [z * 60, -130], [x, y - 20], 40), r: (u) => 48 - u * 8, w, sisi: z > 0 ? -1 : 1, mulai: 0.36, ujung: { ink: <path d={TAPAK(x, y)} fill={INK} stroke={INK} strokeWidth={18} />, isi: <><path d={TAPAK(x, y)} fill={KRIM} /><Jari x={x} y={y} /></> } }; }
  const [x, y] = g.ke, r = g.r ?? (Math.atan2(y - g.siku[1], x - g.siku[0]) * 180) / Math.PI, T = `translate(${x} ${y}) rotate(${r})`;
  return { t: lengkung([[z * 84, -262], g.siku, g.ke]), r: (u) => 50 - u * 9, w, sisi: z > 0 ? -1 : 1, mulai: 0.3, ujung: { ink: <g transform={T}><ellipse cx={14} rx={66} ry={57} fill={INK} /></g>, isi: <g transform={T}><ellipse cx={14} rx={57} ry={48} fill={KRIM} /><path d="M70 -16H44M70 16H44" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g> } };
};
/** ekor gemuk bergaris, ujungnya krim */
const Ekor: React.FC<{ t: Pt[]; w: Warna; r?: number; pita?: number[] }> = ({ t, w, r = 46, pita = [0.32, 0.52] }) => { const n = t.length - 1, R = (u: number) => r - u * 8; return <><path d={tabung(t, R)} fill={w.c} /><path d={tabung(t.slice(-Math.round(n * 0.22)), () => r - 7)} fill={KRIM} />{pita.map((u) => { const i = Math.round(u * n); return <path key={u} d={tabung(t.slice(i - 1, i + 2), () => R(u) - 0.5)} fill={LOR(w)} />; })}</>; };

type Duduk = MukaKucing & { ekor?: number; miring?: number; kiri?: KakiAksi | null; kanan?: KakiAksi | null; /** benda di depan badan, di belakang kaki depan */ pegang?: React.ReactNode; berdiri?: boolean; kalung?: boolean; /** ekor di kiri */ ekorKiri?: boolean; children?: React.ReactNode };
/** kucing duduk tampak depan. Tapak y=0, tengah kepala y=-455. kiri/kanan = kaki depan yang digerakkan */
export const KucingDuduk: React.FC<Duduk> = ({ ekor = 0, miring = 0, kiri = null, kanan = null, pegang, berdiri, kalung = true, ekorKiri, children, ...m }) => {
  const w = m.w ?? OREN, L = LOR(w), f = m.f ?? 0, e = Math.sin(f * 0.12) * 16 + ekor, nap = Math.sin(f * 0.13) * 3, z = ekorKiri ? -1 : 1, id = React.useId().replace(/:/g, '');
  const et = lengkung([[z * 120, -44], [z * 212, -34], [z * 268, -88], [z * 270, -176 - e * 0.4], [z * 252, -236 - e]]), kk = ([[-1, kiri], [1, kanan]] as [1 | -1, KakiAksi | null][]).map(([s, g]) => ({ s, g, a: lengan4(s, g, w) }));
  const diam = kk.filter((q) => !q.g && !berdiri && !pegang), gerak = kk.filter((q) => q.g);
  return (
    <g {...S}>
      <path d={tabung(et, (u) => 46 - u * 8)} fill={INK} stroke={INK} strokeWidth={18} /><Ekor t={et} w={w} />
      <path d={BADAN} fill={INK} strokeWidth={18} />{diam.map((q) => <g key={q.s}>{q.a.ujung?.ink}</g>)}
      <path d={BADAN} fill={w.c} /><clipPath id={id}><path d={BADAN} /></clipPath>
      <g clipPath={`url(#${id})`}><path d="M112 -380C176 -290 178 -110 120 10H260V-380Z" fill={w.d} opacity={0.5} /><ellipse cy={berdiri ? -150 : -178} rx={berdiri ? 112 : 104} ry={berdiri ? 116 : 142} fill={KRIM} /><path d="M-250 -196L-172 -184M-256 -136L-178 -130M-256 -76L-184 -76M250 -196L172 -184M256 -136L178 -130M256 -76L184 -76" stroke={L} strokeWidth={24} /></g>
      {!berdiri && !pegang && <path d="M-142 -168C-178 -112 -168 -44 -130 -6M142 -168C178 -112 168 -44 130 -6" strokeWidth={8} fill="none" />}
      {kk.map((q) => (berdiri || pegang || q.g) && <g key={q.s}><path d={TAPAK(q.s * 128, -8)} fill={KRIM} strokeWidth={10} /><Jari x={q.s * 128} y={-8} /></g>)}
      {diam.map((q) => <Depan key={q.s} a={q.a} tb={9} />)}
      {children}{pegang}
      {gerak.map((q) => <Depan key={q.s} a={q.a} tb={9} />)}
      {kalung && w === OREN && <Kalung />}
      <g transform={`translate(0 ${-455 + nap}) rotate(${miring}) scale(.94)`}><KepalaKucing {...m} /></g>
    </g>
  );
};

const kakiJalan = (h: Pt, fase: number, w: Warna, langkah: number): Anggota => {
  const a = Math.sin(fase) * langkah, up = Math.max(0, Math.cos(fase)) * 30 * langkah, x = h[0] + a * 52, y = -22 - up;
  const c = `M${x - 38} ${y - 10}C${x - 48} ${y + 14} ${x - 42} ${y + 24} ${x - 22} ${y + 24}H${x + 42}C${x + 66} ${y + 22} ${x + 60} ${y - 6} ${x + 36} ${y - 12}Z`;
  return { t: jalur(h, [h[0] + a * 24, -110 - up * 0.5], [x, y - 26], 40), r: (u) => 58 - u * 18, w, sisi: 1, mulai: 0.44, ujung: { ink: <path d={c} fill={INK} stroke={INK} strokeWidth={18} />, isi: <><path d={c} fill={KRIM} /><path d={`M${x + 18} ${y + 22}v-14M${x + 38} ${y + 20}v-12`} stroke={INK} strokeWidth={5} /></> } };
};
const SAMPING = 'M-256 -236C-262 -336 -160 -374 -20 -362C100 -368 214 -390 264 -330C306 -250 266 -148 150 -122C40 -92 -110 -92 -196 -122C-240 -146 -252 -186 -256 -236Z';
/** kucing jalan ke kanan, tampak samping. Tapak y=0, panjang sekitar 640 */
export const KucingJalan: React.FC<MukaKucing & { diam?: boolean; ekorNaik?: number; miring?: number }> = ({ diam, ekorNaik = 1, miring = 0, ...m }) => {
  const w = m.w ?? OREN, L = LOR(w), f = m.f ?? 0, p = f * 0.3, n = diam ? 0 : 1, by = Math.abs(Math.sin(p)) * -8 * n, g: Warna = { c: w.d, d: w.d, l: w.c }, id = React.useId().replace(/:/g, '');
  const et = lengkung([[-206, -270], [-296, -300], [-340, -370 - ekorNaik * 24], [-322 + Math.sin(f * 0.14) * 20, -440 - ekorNaik * 54]]), dpn = [kakiJalan([-176, -190], p, w, n), kakiJalan([142, -190], p + Math.PI, w, n)];
  return (
    <g {...S} transform={`translate(0 ${by})`}>
      {[kakiJalan([-104, -180], p + Math.PI, g, n), kakiJalan([206, -180], p, g, n)].map((a, i) => <Belakang key={i} a={a} tb={9} />)}
      <path d={tabung(et, (u) => 46 - u * 8)} fill={INK} stroke={INK} strokeWidth={18} /><path d={SAMPING} fill={INK} strokeWidth={18} /><Ekor t={et} w={w} />
      <path d={SAMPING} fill={w.c} /><clipPath id={id}><path d={SAMPING} /></clipPath><g clipPath={`url(#${id})`}><ellipse cx={-10} cy={-104} rx={210} ry={50} fill={KRIM} />{[-170, -92, -14, 64].map((x, i) => <path key={x} d={`M${x} -390Q${x + 16} -310 ${x + 2} ${-262 + (i % 2) * 18}`} stroke={L} strokeWidth={28} fill="none" />)}</g>
      {dpn.map((a, i) => <Depan key={i} a={a} tb={9} />)}
      <g transform={`translate(262 -372) rotate(${miring}) scale(.7)`}><KepalaKucing hadap={0.8} {...m} /></g>
    </g>
  );
};

/** kucing tidur meringkuk seperti roti. Alas y=0, lebar sekitar 740. intip = mata kanan kebuka */
export const KucingTidur: React.FC<{ f: number; w?: Warna; intip?: number; px?: number; kibas?: number }> = ({ f, w = OREN, intip = 0, px = 0.8, kibas = 0 }) => {
  const L = LOR(w), n = Math.sin(f * 0.1), id = React.useId().replace(/:/g, ''), B = `M-300 2C-372 -60 -344 -196 -210 -246C-90 -${300 + n * 10} 130 -${312 + n * 10} 250 -228C366 -156 382 -40 312 2Z`;
  const et = lengkung([[300, -70], [366, -44 - kibas * 0.2], [330, 4 - kibas * 0.6], [210, -10 - kibas], [100, -22 - kibas * 1.4]]);
  return (
    <g {...S}>
      <path d={B} fill={INK} strokeWidth={18} /><path d={B} fill={w.c} /><clipPath id={id}><path d={B} /></clipPath>
      <g clipPath={`url(#${id})`}><path d="M210 -280C340 -200 330 -60 200 10H420V-280Z" fill={w.d} opacity={0.5} />{[-20, 70, 160].map((x, i) => <path key={x} d={`M${x} -330Q${x + 34} -250 ${x + 8} ${-186 + (i % 2) * 16}`} stroke={L} strokeWidth={30} fill="none" />)}</g>
      <path d="M96 -34C66 -130 130 -196 214 -172" strokeWidth={8} fill="none" />
      <path d={tabung(et, (u) => 46 - u * 6)} fill={INK} stroke={INK} strokeWidth={18} /><Ekor t={et} w={w} pita={[0.62]} />
      <g transform={`translate(-150 ${-122 + n * 4}) rotate(-6) scale(.76)`}><KepalaKucing w={w} f={f} lid={1} lidKanan={1 - intip} px={px} pupil={0.5} /></g>
      {[-250, -72].map((x) => <g key={x}><path d={TAPAK(x, -24)} fill={KRIM} strokeWidth={10} /><Jari x={x} y={-24} /></g>)}
    </g>
  );
};
/** siluet tembus pandang dengan garis tepi terang */
export const KucingKaca: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const e = tabung(lengkung([[120, -44], [212, -34], [268, -88], [270, -176], [252, -236]]), (u) => 46 - u * 8), K = 'translate(0 -455) scale(.94)';
  return <g strokeLinejoin="round" strokeLinecap="round"><g stroke="#a9dcff" strokeWidth={17} fill="#a9dcff"><path d={e} /><path d={BADAN} /><path d={KEPALA} transform={K} /></g><g fill="#1b4c8a"><path d={e} /><path d={BADAN} /><path d={KEPALA} transform={K} /></g><g transform={K} stroke="#a9dcff" strokeWidth={9} fill="none" opacity={0.42}><path d={MATA} transform="translate(-82 -10) scale(-1 1)" /><path d={MATA} transform="translate(82 -10)" /><path d="M-32 38Q0 26 32 38Q30 60 0 70Q-30 60 -32 38ZM0 70V84C-16 112 -62 112 -78 88M0 84C16 112 62 112 78 88" /></g>{children}</g>;
};
/** gumpalan debu berantem: kepala, cakar, dan ekor nongol gantian */
export const Berantem: React.FC<{ f: number }> = ({ f }) => {
  const q = Math.floor(f / 4), Cakar: React.FC<{ r: number; w: Warna }> = ({ r, w }) => { const t = lengkung([[120, 0], [230, -20], [318, 6]]); return <g transform={`rotate(${r})`}><path d={tabung(t, () => 40)} fill={INK} stroke={INK} strokeWidth={18} /><ellipse cx={336} cy={6} rx={62} ry={54} fill={INK} /><path d={tabung(t, () => 40)} fill={w.c} /><ellipse cx={336} cy={6} rx={53} ry={45} fill={KRIM} /><path d="M388 -10l26 -7M390 7h28M388 24l26 7" stroke={INK} strokeWidth={9} /><path d="M388 -10H366M388 22H366" stroke={INK} strokeWidth={6} /></g>; };
  const P: [number, number, number][] = range(11).map((i) => { const a = (i / 11) * 6.283 + f * 0.05; return [Math.cos(a) * 205, Math.sin(a) * 104 + 30, 84 + Math.sin(f * 0.8 + i * 2) * 14]; });
  return (
    <g {...S}>
      <Cakar r={-150 + (q % 3) * 26} w={OREN} /><Cakar r={-34 - (q % 2) * 22} w={ABU} /><Cakar r={24 + (q % 3) * 12} w={OREN} />
      <g transform={`translate(-160 -236) rotate(${-14 + (q % 2) * 12}) scale(.6)`}><KepalaKucing f={f} ngeong={1} telinga={1} lid={0.12} pupil={0.05} px={0.8} /></g><g transform={`translate(176 -230) rotate(${14 - (q % 2) * 12}) scale(.6)`}><KepalaKucing w={ABU} f={f} ngeong={1} telinga={1} lid={0.12} pupil={0.05} px={-0.8} /></g>
      {P.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + 9} fill={INK} />)}<ellipse cy={30} rx={220} ry={130} fill="#efe3c6" />{P.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#efe3c6" />)}{P.map(([x, y, r], i) => <circle key={i} cx={x - r * 0.12} cy={y - r * 0.2} r={r * 0.66} fill="#fffaf0" />)}
      <g fill="none" stroke="#7d6a45" strokeWidth={13}><path transform={`translate(-90 40) rotate(${f * 22})`} d="M0 0C14 -20 44 -6 38 22C30 54 -24 58 -40 20C-56 -30 -8 -74 44 -56" /><path transform={`translate(110 50) rotate(${-f * 22}) scale(.8)`} d="M0 0C14 -20 44 -6 38 22C30 54 -24 58 -40 20C-56 -30 -8 -74 44 -56" /></g>{[[-250, -70], [262, -40], [10, -118]].map(([x, y], i) => <path key={x} transform={`translate(${x} ${y}) rotate(${f * 9 + i * 30}) scale(${0.9 + Math.sin(f + i * 2) * 0.2})`} d="M0 -46L13 -15L46 -14L20 6L29 38L0 19L-29 38L-20 6L-46 -14L-13 -15Z" fill="#ffd24a" strokeWidth={8} />)}
    </g>
  );
};
