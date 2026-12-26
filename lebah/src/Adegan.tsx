import React from 'react';
import { Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { A as LA, Awan, B as LB, HIJAU, Kelapa, Kepala, Lebah, LebahJauh, Logo, Mulut, Papan, Pohon, range, rnd, Rumpun, Tajuk, Warung } from './kit';
import { Alang, DiAir, Frame, Jauh, Kilau, Kolam, ORANYE, Sarang, TOSCA } from './Scenes';
import { ayunBelakang, ayunDepan, Badan, Baju, Lari, Lengan, Lgn, Orang, P2 } from './orang';
import { HIT, PANEL_START } from './filmData';

export const SA: Baju = { l: LA, baju: ORANYE, celana: ['#51698a', '#3a4f6d', '#22324a'], sepatu: '#3b2a22' };
export const SB: Baju = { l: LB, baju: TOSCA, celana: ['#a08a68', '#7f6b4d', '#54452f'], sepatu: '#2f3438', kemeja: true, caping: true };
const RUMPUT = ['#4f8c38', '#b9d470', '#6fa844'];
const FPS = 24, S = Math.sin;
const useT = () => useCurrentFrame() / FPS;
/** detik sebuah kata diucapkan, dihitung dari awal panelnya */
const kata = (no: string, w: string, cad: number) => (HIT[no]?.[w] ?? cad * FPS) / FPS;
const jepit = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** 0 ke 1 mulai detik a selama d, halus */
const naik = (t: number, a: number, d: number) => { const u = jepit((t - a) / d); return u * u * (3 - 2 * u); };
/** muncul dengan mantul kecil */
const pop = (t: number, a: number) => { const u = jepit((t - a) / 0.28); return u <= 0 ? 0 : 1 + 0.35 * Math.exp(-6 * u) * S(u * 9) - Math.exp(-9 * u); };
/** Kamera. laju = zoom per detik, dx dy = geser piksel per detik (positif: gambar ke kanan / ke bawah).
 *  Geseran dipusatkan di tengah adegan dan zoom awal dinaikkan secukupnya, jadi tepi gambar tidak pernah bocor. */
const Kam: React.FC<{ z?: number; laju: number; fx?: number; fy?: number; dx?: number; dy?: number; goyang?: number; children: React.ReactNode }> = ({ z = 1, laju, fx = 540, fy = 860, dx = 0, dy = 0, goyang = 0, children }) => {
  const t = useT(), D = useVideoConfig().durationInFrames / FPS, h = D / 2;
  const aman = 1.004 + Math.max((Math.abs(dx) * h) / Math.min(fx, 1080 - fx), (Math.abs(dy) * h) / Math.min(fy, 1920 - fy));
  const k = Math.max(aman, (laju < 0 ? Math.max(z, aman - laju * D) : Math.max(z, aman)) + laju * t), g = goyang * Math.exp(-t * 7);
  return <g transform={`translate(${fx + dx * (t - h) + S(t * 70) * g} ${fy + dy * (t - h) + S(t * 57 + 1) * g}) scale(${k}) translate(${-fx} ${-fy})`}>{children}</g>;
};
/** potongan langsung di dalam satu adegan */
const Potong: React.FC<{ f: number; a: React.ReactNode; b: React.ReactNode }> = ({ f, a, b }) => <><Sequence durationInFrames={f}>{a}</Sequence><Sequence from={f}>{b}</Sequence></>;
/** kawanan lebah: tiap ekor melayang di jalurnya sendiri. ke = kecepatan bersama */
const Gerombol: React.FC<{ k: string; n: number; x: P2; y: P2; s?: P2; flip?: boolean; v?: P2; ribut?: number }> = ({ k, n, x, y, s = [1, 1.6], flip, v = [0, 0], ribut = 16 }) => {
  const t = useT();
  return <g>{range(n).map((i) => { const p = rnd(`${k}p${i}`, 0, 6.28), w = rnd(`${k}w${i}`, 5, 9), c = rnd(`${k}c${i}`, 0.75, 1.25); return <LebahJauh key={i} x={rnd(`${k}x${i}`, ...x) + v[0] * t * c + S(t * w + p) * ribut} y={rnd(`${k}y${i}`, ...y) + v[1] * t * c + S(t * w * 1.3 + p * 2) * ribut} s={rnd(`${k}s${i}`, ...s) * (1 + 0.04 * S(t * 60 + p))} r={rnd(`${k}r${i}`, -18, 18) + S(t * w + p) * 9} flip={flip} />; })}</g>;
};
const Lb: React.FC<{ k: string; x: number; y: number; s: number; r?: number; flip?: boolean; v?: P2; ribut?: number }> = ({ k, x, y, s, r = 0, flip, v = [0, 0], ribut = 9 }) => { const t = useT(), p = rnd(k, 0, 6); return <Lebah k={k} x={x + v[0] * t + S(t * 5.3 + p) * ribut} y={y + v[1] * t} s={s} r={r + S(t * 4 + p) * 4} flip={flip} />; };

type Suasana = 'siang' | 'pagi' | 'sore' | 'malam';
const LANGIT: Record<Suasana, [string, string, string] | null> = { siang: null, pagi: ['#6db3e0', '#cfe3dc', '#fdeccb'], sore: ['#6d93cf', '#f2b890', '#fde0a8'], malam: ['#0f1f3d', '#1f3a63', '#38597f'] };
const TINT: Record<Suasana, [string, number]> = { siang: ['#fff', 0], pagi: ['#ffe6b8', 0.55], sore: ['#ffc58e', 0.6], malam: ['#3f5f9e', 0.86] };
const BALIK = ['kw', 'mk', 'sg', 'tm', 'ig', 'ml', 'sl'];
const Kampung: React.FC<{ h: number; k: string; air?: number; m?: Suasana; awan?: boolean; pohon?: boolean; children?: React.ReactNode }> = ({ h, k, air, m = 'siang', awan = true, pohon = true, children }) => {
  const t = useT(), l = LANGIT[m], [c, o] = TINT[m];
  return (
    <g style={{ isolation: 'isolate' }}>
      <g transform={BALIK.includes(k) ? 'translate(1080 0) scale(-1 1)' : undefined}>
        {l && <><defs><linearGradient id={`l${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={l[0]} /><stop offset=".7" stopColor={l[1]} /><stop offset="1" stopColor={l[2]} /></linearGradient></defs></>}<Jauh h={h} k={k} langit={l ? `url(#l${k})` : undefined} />{m === 'malam' && <rect width={1080} height={h + 40} fill={`url(#l${k})`} opacity={0.6} />}
        {m === 'malam' && range(26).map((i) => <circle key={i} cx={rnd(`${k}z${i}`, 0, 1080)} cy={rnd(`${k}u${i}`, 10, h - 200)} r={rnd(`${k}i${i}`, 1.500, 4)} fill="#e8f0ff" opacity={0.8} />)}
        {awan && m !== 'malam' && <><Awan k={`${k}a`} x={260 + t * 9} y={Math.max(80, h * 0.26)} s={0.95} /><Awan k={`${k}b`} x={850 + t * 6} y={Math.max(120, h * 0.42)} s={0.7} /></>}
      </g>
      <path d={`M0 ${h}H1080V1920H0Z`} fill="url(#tanah)" />
      <Rumpun k={`${k}r`} n={44} x={[0, 1080]} y={[h + 60, air ? air - 30 : 1880]} h={[16, 46]} c={RUMPUT} />
      {children}
      {pohon && [0, 1].map((i) => <Pohon key={i} k={`${k}b${i}`} x={i ? 1080 + rnd(`${k}m`, 0, 80) : -rnd(`${k}n`, 0, 80)} y={h + rnd(`${k}o${i}`, 60, 110)} s={rnd(`${k}q${i}`, 1.15, 1.55)} />)}
      {air && <Kolam y={air} k={`${k}k`} />}
      {o > 0 && <rect x={-200} y={m === 'malam' ? -200 : h} width={1480} height={2400} fill={c} opacity={o} style={{ mixBlendMode: 'multiply' }} />}
    </g>
  );
};
/** sawah: petak hijau kuning dengan baris padi menuju titik hilang */
const Sawah: React.FC<{ h: number }> = ({ h }) => (
  <g>
    <path d={`M0 ${h}H1080V1920H0Z`} fill="#a9c253" />
    {range(23).map((i) => { const a = (i - 11) * 190; return <path key={i} d={`M${540 + a * 0.06} ${h}L${540 + a * 1.9 - 34} 1920H${540 + a * 1.9 + 34}Z`} fill={i % 2 ? '#7da33a' : '#c3d066'} opacity={0.85} />; })}
    {range(9).map((i) => { const y = h + 26 + i * i * 17; return <path key={i} d={`M0 ${y}Q540 ${y - 6} 1080 ${y}`} stroke="#6c9034" strokeWidth={2 + i * 0.9} opacity={0.5} fill="none" />; })}
    <Rumpun k="pd" n={150} x={[0, 1080]} y={[h + 40, 1900]} h={[24, 74]} c={['#6f9a34', '#d8cf6a', '#94b446', '#e3d98a']} />
  </g>
);
const Panah: React.FC<{ x: number; y: number; r: number; s: number }> = ({ x, y, r, s }) => <path transform={`translate(${x} ${y}) rotate(${r}) scale(${Math.max(0.001, s)})`} d="M-70-16H20V-46L84 0L20 46V16H-70Z" fill="#fad146" stroke="#7b5a10" strokeWidth={5} strokeLinejoin="round" />;
const BawahAir: React.FC<{ y: number; id: string }> = ({ y, id }) => {
  const t = useT(), g = range(9).map((i) => `${i ? 'L' : 'M'}${i * 135} ${y + S(i * 1.4 + t * 3) * 11}`).join('');
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#63bcd4" /><stop offset=".35" stopColor="#2f8aae" /><stop offset="1" stopColor="#13405f" /></linearGradient></defs>
      <path d={`${g}V1960H0Z`} fill={`url(#${id})`} />
      {range(5).map((i) => { const w = S(t * 0.9 + i) * 30; return <path key={i} d={`M${120 + i * 210} ${y + 14}L${-90 + i * 230 + w} 1960H${90 + i * 250 + w}L${190 + i * 210} ${y + 14}Z`} fill="#d7f3f3" opacity={0.1} />; })}
      <path d={g} stroke="#eefafc" strokeWidth={9} fill="none" strokeLinejoin="round" />
    </g>
  );
};
const Gelembung: React.FC<{ k: string; n: number; x: P2; y: P2; v?: number }> = ({ k, n, x, y, v = 190 }) => { const t = useT(), H = y[1] - y[0]; return <g fill="#dff4f8" fillOpacity={0.35} stroke="#eefafc" strokeWidth={3}>{range(n).map((i) => { const u = (((rnd(`${k}y${i}`, 0, H) - t * v * rnd(`${k}v${i}`, 0.7, 1.3)) % H) + H) % H; return <circle key={i} cx={rnd(`${k}x${i}`, ...x) + S(t * 4 + i) * 8} cy={y[0] + u} r={rnd(`${k}r${i}`, 6, 20)} />; })}</g>; };

/* ---------- adegan ---------- */
const joran = (t: number) => <><path d="M-10-452L84-900" stroke="#6b4a22" strokeWidth={8} strokeLinecap="round" /><path d={`M84-900Q${120 + S(t * 6) * 10}-560 96-300`} stroke="#f4f6ee" strokeWidth={2} fill="none" /></>;
export const Jatuh: React.FC = () => {
  const t = useT(), u = jepit(t / 0.34), y = 340 + (1052 - 340) * u * u, m = t > 0.34 ? Math.abs(S(jepit((t - 0.34) / 0.26) * Math.PI)) * 46 : 0, kaget = naik(t, 0.3, 0.2), lebur = jepit((t - 0.34) / 0.5);
  return (
    <Frame><Kam laju={0.05} dy={-30} dx={-14} goyang={t > 0.34 && t < 0.6 ? 10 : 0}>
      <Kampung h={690} k="jt" pohon={false}><Kelapa k="k3" x={22} y={880} s={1.25} /></Kampung><Kolam y={1200} k="om" />
      <path d="M1090 104C900 120 760 176 612 186L604 170L622 164L608 150C760 142 900 66 1090 30Z" fill="#8a6848" /><path d="M1090 104C900 120 760 176 612 186L614 174C760 166 900 106 1090 84Z" fill="#5e432c" /><Tajuk k="d1" x={960} y={16} w={330} h={150} c={HIJAU} n={230} /><Tajuk k="d2" x={70} y={-30} w={230} h={120} c={HIJAU} />
      <Orang b={SA} x={216} y={1150} s={0.86} mulut={kaget > 0.4 ? 'teriak' : 'senyum'} mata={kaget > 0.4 ? [0.6, 0.6] : [0, 0.3]} hadap={0.5 * kaget} r={-3 * kaget} tangan={[{ tuju: [-90 - 74 * kaget, -360 - 260 * kaget], tgn: 'buka' }, { tuju: [90 + 74 * kaget, -360 - 260 * kaget], tgn: 'buka' }]} />
      <Orang b={SB} x={872} y={1150} s={0.86} mulut={kaget > 0.4 ? 'teriak' : 'datar'} mata={kaget > 0.4 ? [-0.6, 0.6] : [0, 0.3]} hadap={-0.5 * kaget} r={3 * kaget} tangan={[{ tuju: [-90 - 70 * kaget, -380 - 230 * kaget], tgn: 'buka' }, { siku: [120, -412], tuju: [84, -466], tgn: 'genggam', putar: 46, atas: true }]} alat={<g transform="translate(76 12)">{joran(t)}</g>} />
      {t > 0.34 && <g>{range(14).map((i) => { const a = (i / 13) * Math.PI; return <circle key={i} cx={548 - Math.cos(a) * (120 + 130 * lebur)} cy={1138 - S(a) * (20 + 50 * lebur)} r={rnd(`dr${i}`, 30, 56) * (0.6 + 0.5 * lebur)} fill="url(#debu)" opacity={1 - lebur * 0.6} />; })}</g>}
      <g transform={`translate(548 ${y - m}) rotate(${u < 1 ? 26 * (1 - u) : S(t * 16) * 5 * Math.exp(-(t - 0.34) * 5)})`}><Sarang jatuh={u < 1} /></g>
      {t > 0.36 && range(16).map((i) => { const a = rnd(`ja${i}`, -2.9, -0.25), L = (t - 0.36) * rnd(`jl${i}`, 380, 760); return <LebahJauh key={i} x={548 + Math.cos(a) * L + S(t * 9 + i) * 12} y={1000 + S(a) * L} s={rnd(`js${i}`, 1, 1.9)} r={S(t * 7 + i) * 20} flip={Math.cos(a) > 0} />; })}
      {t > 0.5 && <><Lb k="j1" x={470} y={960} s={1.2} r={12} v={[-50, -230]} /><Lb k="j2" x={630} y={930} s={1.1} r={-12} flip v={[40, -260]} /></>}
      <Alang k="r2" n={8} x={[-10, 90]} y={1222} h={[80, 190]} /><Alang k="r3" n={7} x={[1010, 1090]} y={1222} h={[70, 160]} />
    </Kam></Frame>
  );
};
export const Kaget: React.FC = () => {
  const t = useT(), g = S(t * 21) * 3, u = naik(t, 0, 0.18);
  return (
    <Frame><Kam laju={0.08} fy={760} dx={44}>
      <Kampung h={700} k="kg" />
      <Orang b={SA} x={262} y={2560 + 20 * (1 - u)} s={2.55} r={g * 0.25} mulut="teriak" mata={[0.6, S(t * 5) * 0.5 - 0.3]} hadap={0.5} tangan={[{ siku: [-116, -418], tuju: [-74, -548 + g * 0.8], tgn: 'buka', atas: true }, { siku: [116, -418], tuju: [74, -548 - g * 0.8], tgn: 'buka', atas: true }]} />
      <Orang b={SB} x={838} y={2620 + 20 * (1 - u)} s={2.55} r={-g * 0.25} mulut={t > 0.9 ? 'meringis' : 'teriak'} mata={[-0.6, S(t * 5 + 1) * 0.5 - 0.3]} hadap={-0.5} tangan={[{ siku: [-116, -418], tuju: [-74, -548 + g * 0.8], tgn: 'buka', atas: true }, { siku: [116, -418], tuju: [74, -548 - g * 0.8], tgn: 'buka', atas: true }]} />
      <Gerombol k="kgl" n={8} x={[100, 980]} y={[250, 520]} s={[1.2, 2]} v={[60, 20]} /><Lb k="kg1" x={300} y={450} s={1.6} r={8} flip v={[330, 40]} ribut={20} />
    </Kam></Frame>
  );
};
const Percik: React.FC<{ u: number; k: string }> = ({ u, k }) => (
  <g opacity={jepit(2.2 - u * 1.6)}>
    {range(17).map((i) => { const a = -1.25 + (i / 16) * 2.5, L = rnd(`${k}${i}`, 200, 420) * (1 - Math.abs(a) * 0.3) * S(jepit(u * 1.15) * 2.6), px = S(a) * L, py = -Math.cos(a) * L; return <path key={i} d={`M${px * 0.16 - 26} 6Q${px * 0.5 - 18} ${py * 0.65} ${px} ${py}Q${px * 0.5 + 22} ${py * 0.5} ${px * 0.16 + 26} 6Z`} fill={i % 3 ? '#d9f0f7' : '#9fd3ea'} opacity={0.9} />; })}
    {range(46).map((i) => { const a = rnd(`${k}q${i}`, -1.3, 1.3), V = rnd(`${k}w${i}`, 420, 960), tt = u * 0.9; return <circle key={i} cx={S(a) * V * tt} cy={Math.min(20, -Math.cos(a) * V * tt + 900 * tt * tt)} r={rnd(`${k}e${i}`, 4, 13)} fill="#eef9fc" />; })}
    {range(12).map((i) => <circle key={i} cx={(-210 + i * 38) * (0.7 + u * 0.5)} cy={6 + (i % 2) * 8} r={rnd(`${k}f${i}`, 22, 38) * jepit(1.3 - u * 0.7)} fill="#f2fafc" />)}
  </g>
);
export const Nyebur: React.FC = () => {
  const t = useT(), T0 = 0.62, u = jepit(t / T0), air = t >= T0, kx = 160 + 330 * u, ky = 900 - 330 * S(u * 2.5) + 180 * u * u, w = t - T0;
  return (
    <Frame><Kam laju={0.05} fx={500} fy={1000} dx={-46}>
      <Kampung h={620} k="ny" air={900} /><Warung x={890} y={800} s={0.6} />
      {!air && <g transform={`translate(${kx} ${ky}) rotate(${20 + 128 * u})`}><g transform="translate(0 380) scale(.86)"><Orang b={SA} x={0} y={0} s={1} bayang={false} mulut="teriak" mata={[0.3, 0.4]} tangan={[{ tuju: [-110, -720] }, { tuju: [110, -720] }]} kaki={[[-70, -40], [80, -90]]} /></g></g>}
      {air && <>
        <g fill="none" stroke="#e3f3f7">{range(3).map((i) => { const r = jepit(w * 1.1 - i * 0.16); return r > 0 && <ellipse key={i} cx={490} cy={1175} rx={120 + r * 420} ry={22 + r * 76} strokeWidth={7 * (1 - r) + 1} opacity={1 - r * 0.8} />; })}</g>
        <clipPath id="nyc"><path d="M0 0H1080V1160H0Z" /></clipPath>
        <g clipPath="url(#nyc)"><g transform={`translate(490 ${1010 + Math.min(1, w * 1.5) * 300}) rotate(180)`}><Orang b={SA} x={0} y={0} s={0.9} bayang={false} tangan={[{ tuju: [-60, -360] }, { tuju: [60, -360] }]} kaki={[[-70 - S(w * 22) * 26, -18], [68 + S(w * 22 + 1.5) * 26, -26]]} /></g></g>
        <g transform="translate(490 1160) scale(1.12)"><Percik u={w * 0.66} k="cy" /></g>
      </>}
      <Gerombol k="nyl" n={13} x={[-60, 300]} y={[480, 860]} s={[1.1, 1.8]} flip v={[190, 110]} /><Lb k="ny1" x={100} y={700} s={1.4} flip r={14} v={[230, 110]} />
    </Kam></Frame>
  );
};
export const KeWarung: React.FC = () => {
  const t = useT(), x = 250 + t * 215;
  return (
    <Frame><Kam z={1.1} laju={0.03} dx={-84}>
      <Kampung h={640} k="kw"><path d="M-100 1140Q500 1080 1180 890V1010Q560 1230-100 1300Z" fill="#c9a66c" /></Kampung><Warung x={930} y={930} s={0.95} />
      <Lari b={SB} x={x} y={1196 - t * 24} s={0.88} fase={t * 13} mulut="teriak" />
      <g>{range(6).map((i) => { const u = (t * 2.2 + i / 6) % 1; return <circle key={i} cx={x - 70 - u * 150} cy={1196 - u * 44} r={20 + u * 34} fill="url(#debu)" opacity={1 - u} />; })}</g>
      <Gerombol k="kwl" n={13} x={[-160, 150]} y={[520, 960]} s={[1.1, 1.8]} flip v={[215, 0]} /><Lb k="kw1" x={30} y={700} s={1.5} flip r={-4} v={[222, 0]} />
    </Kam></Frame>
  );
};
export const Ledek: React.FC = () => {
  const t = useT(), g = S(t * 15) * 8;
  return (
    <Frame><Kam laju={0.06} fy={1000} dx={-34}>
      <Kampung h={560} k="ld" air={880} /><Kelapa k="ldp" x={150} y={760} s={1.2} /><Lari b={SB} x={760 + t * 90} y={850} s={0.34} fase={t * 13} />
      <g transform={`translate(0 ${S(t * 4) * 6})`}><DiAir mulut={S(t * 17) > -0.35 ? 'teriak' : 'ngap'} mata={[0.7, -0.1]} />
        <g transform="translate(700 1236) scale(1.72)"><clipPath id="ldc"><path d="M-300-400H300V6H-300Z" /></clipPath><g clipPath="url(#ldc)"><Lengan b={SA} bahu={[-20, 40]} sisi={1} g={{ tuju: [98 + g * 0.5, -104 - g], tgn: 'tunjuk', putar: 12, cermin: false }} /></g></g>
        <ellipse cx={772} cy={1242} rx={64} ry={12} fill="none" stroke="#f3fafb" strokeWidth={5} /></g>
      <Gerombol k="ldl" n={8} x={[60, 420]} y={[300, 640]} v={[40, 30]} flip />
      <g stroke="#fff3c4" strokeWidth={11} strokeLinecap="round" opacity={S(t * 17) > -0.3 ? 1 : 0}><path d="M740 960L796 930M752 1010L816 1008M322 960L268 928" /></g>
    </Kam></Frame>
  );
};
const X: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${Math.max(0.001, s)})`} strokeLinecap="round"><path d="M-74-74L74 74M74-74L-74 74" stroke="#6b160f" strokeWidth={78} /><path d="M-74-74L74 74M74-74L-74 74" stroke="#d8322a" strokeWidth={60} /></g>;
export const Berenang: React.FC = () => {
  const t = useT(), y = 780 + t * 130, r = 26 + S(t * 6) * 9;
  return (
    <Frame><Kam laju={0.05} dy={-44} dx={18}>
      <rect width={1080} height={900} fill="#cfe9ea" /><Awan k="bra" x={250} y={210} s={0.9} /><Awan k="brb" x={820} y={280} s={0.75} /><BawahAir y={500} id="br" />
      <Gelembung k="brg" n={24} x={[150, 930]} y={[560, 1300]} />
      <Lebah k="br1" x={540} y={y} s={4.3} r={r} />
      <g transform={`translate(560 ${y + 10}) rotate(${r})`}><ellipse rx={96} ry={122} fill="none" stroke="#7d1f18" strokeWidth={60} /><ellipse rx={96} ry={122} fill="none" stroke="#e8533f" strokeWidth={54} /><ellipse rx={96} ry={122} fill="none" stroke="#fdf3e0" strokeWidth={54} strokeDasharray="58 58" /></g>
      <X x={850} y={690} s={pop(t, kata('4B', 'berenang', 0.9))} />
    </Kam></Frame>
  );
};
/** dari balik kepala yang di kolam: temennya lari ke warung, gak nengok */
export const Cuek: React.FC = () => {
  const t = useT(), g = S(t * 13) * 9;
  return (
    <Frame><Kam laju={0.055} fx={600} fy={900} dx={26}>
      <Kampung h={560} k="ck" air={960}><path d="M560 960C600 860 700 800 752 700L812 706C800 820 760 890 800 966Z" fill="#c9a66c" /></Kampung><Warung x={790} y={720} s={0.72} />
      <Orang b={SB} x={676 + t * 34} y={920 - t * 66} s={0.47 - t * 0.055} punggung langkah={t * 13} tangan={ayunBelakang(t * 13)} />
      <Gerombol k="ckl" n={11} x={[420, 900]} y={[330, 560]} s={[0.9, 1.6]} v={[30, 10]} /><Lb k="ck1" x={470} y={640} s={1.1} flip r={8} v={[70, 0]} />
      <g transform={`translate(0 ${S(t * 5) * 7})`}>
        <g fill="none" stroke="#e3f3f7"><ellipse cx={300} cy={1290} rx={390} ry={64} strokeWidth={5} opacity={0.6} /><ellipse cx={300} cy={1290} rx={300} ry={44} strokeWidth={8} opacity={0.9} /></g>
        <clipPath id="ckb"><path d="M-400 0H1400V1286Q300 1336-400 1286Z" /></clipPath>
        <g clipPath="url(#ckb)"><Orang b={SA} x={300} y={2400} s={2.05} punggung basah bayang={false} kaki={null} tangan={[{ tuju: [-150, -470] }, { tuju: [128 + g * 0.6, -692 - g], tgn: 'buka' }]} /></g>
      </g>
    </Kam></Frame>
  );
};
export const Tutup: React.FC = () => {
  const t = useT(), T0 = kata('5B', 'nutup', 1.1) + 0.12, buka = 1 - naik(t, T0 - 0.14, 0.14), z = t - T0, g = z > 0 ? Math.exp(-z * 5) : 0, W = 2.25;
  const sx = 0.12 + 0.88 * (1 - buka);
  return (
    <Frame><g transform={`translate(${S(z * 60) * 9 * g} ${S(z * 71) * 6 * g})`}><Kam laju={0.05} fx={640} dx={-28}>
      <Kampung h={700} k="tt" /><Warung x={560} y={1210} s={W} />
      {/* daun pintu: engsel kanan */}
      <g transform={`translate(560 1210) scale(${W})`}>{t < T0 - 0.05 && <><clipPath id="pt"><rect x={62} y={-176} width={80} height={176} /></clipPath><g clipPath="url(#pt)"><Orang b={SB} x={101 + (1 - naik(t, 0, 0.7)) * -60} y={-4} s={0.215} mulut="teriak" mata={[0, 0]} langkah={t * 12} bayang={false} tangan={[{ tuju: [-80, -460], tgn: 'kepal' }, { tuju: [110, -520] }]} /></g></>}
        <g transform={`translate(${140} 0) scale(${sx} 1) translate(${-140} 0)`}><rect x={62} y={-176} width={78} height={176} fill="#7a9e92" stroke="#466a62" strokeWidth={3} /><rect x={72} y={-164} width={58} height={66} fill="none" stroke="#557d73" strokeWidth={3} /><rect x={72} y={-86} width={58} height={74} fill="none" stroke="#557d73" strokeWidth={3} /><circle cx={70} cy={-88} r={4.500} fill="#e0b13f" /></g></g>
      <g transform={`translate(318 680) rotate(${S(z * 13) * 9 * g + 2})`}><Papan x={0} y={0} s={0.9} r={0} /></g>
      {z > 0 && z < 0.5 && <g stroke="#fff3c4" strokeWidth={13} strokeLinecap="round" opacity={1 - z * 2}><path d="M676 770L636 734M664 980H610M676 1160L636 1190M910 760L952 722M920 980H974M910 1160L956 1194" /></g>}
      {[[900, 830, 1.7, 16, 0], [660, 1040, 1.45, -6, 1], [860, 1090, 1.3, 20, 0]].map(([x, y, s, r, f], i) => { const d = z > 0 ? S(jepit(z * 3 - i * 0.2) * Math.PI) * 70 : 0; return <Lb key={i} k={`tt${i}`} x={f ? x - 60 * buka - d : x + 260 * buka + d} y={y - 90 * buka} s={s} r={r} flip={!!f} />; })}
      <Gerombol k="ttl" n={9} x={[560, 1040]} y={[200, 430]} s={[1.4, 2.2]} />
    </Kam></g></Frame>
  );
};
const NapasJauh: React.FC = () => {
  const t = useT(), pn = naik(t, 1.4, 1.4), a = S(t * (5 + pn * 9));
  return (
    <Frame><Kam laju={0.05} fy={900} dy={-30} dx={16}>
      <rect width={1080} height={700} fill="url(#langit)" /><Awan k="na" x={800} y={140} s={0.8} /><BawahAir y={440} id="nn" />
      <Gerombol k="nal" n={17} x={[60, 1020]} y={[110, 360]} s={[1.500, 2.400]} ribut={34} /><Lb k="na1" x={330} y={290} s={1.400} flip r={18} ribut={30} /><Lb k="na2" x={760} y={300} s={1.400} r={-18} ribut={30} />
      {range(9).map((i) => <path key={i} d={`M${rnd(`gg${i}`, 0, 1080)} 1920q${rnd(`gh${i}`, -60, 60) + S(t * 2 + i) * 30} -200 ${rnd(`gi${i}`, -30, 30) + S(t * 2 + i) * 40} -${rnd(`gj${i}`, 340, 560)}`} stroke={['#2f6d52', '#3f8560'][i % 2]} strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.8} />)}
      <Orang b={SA} x={540 + S(t * 1.7) * 10} y={1590 + S(t * 2.4) * 14} s={1.2} r={S(t * 1.9) * 3} bayang={false} basah mulut="kembung" mata={[S(t * 3) * 0.3, -0.9]} tangan={[{ tuju: [-150, -470 - a * 34], tgn: 'buka' }, { tuju: [150, -470 + a * 34], tgn: 'buka' }]} kaki={[[-46, -24 - 52 * (1 + a)], [46, -24 - 52 * (1 - a)]]} />
      <Gelembung k="ng" n={16 + Math.round(pn * 12)} x={[440, 640]} y={[460, 760]} v={260} />
      <rect y={440} width={1080} height={1520} fill="#1b6d94" opacity={0.17} />
    </Kam></Frame>
  );
};
const NapasDekat: React.FC = () => {
  const t = useT(), a = S(t * (9 + t * 3)), p = naik(t, 0.9, 1);
  return (
    <Frame><Kam laju={0.075} fy={880} dx={-22}>
      <rect width={1080} height={400} fill="url(#langit)" /><BawahAir y={170} id="nd" />
      <Gerombol k="ndl" n={12} x={[60, 1020]} y={[30, 130]} s={[1.8, 2.8]} ribut={26} />
      {range(6).map((i) => <path key={i} d={`M${i < 3 ? 30 + i * 60 : 900 + (i - 3) * 70} 1920q${S(t * 2 + i) * 40} -340 ${S(t * 2 + i) * 60} -${rnd(`nj${i}`, 760, 1100)}`} stroke={['#2f6d52', '#3f8560'][i % 2]} strokeWidth={38} strokeLinecap="round" fill="none" opacity={0.75} />)}
      <Orang b={SA} x={540 + S(t * 2) * 10} y={2640 + S(t * 3) * 10} s={2.75} r={a * 1.2 * p} bayang={false} basah mulut="kembung" mata={[S(t * 7) * 0.5, -0.9]} tangan={[{ siku: [-126, -440], tuju: [-96, -530 + a * 6], tgn: 'buka', atas: true }, { siku: [126, -440], tuju: [96, -530 - a * 6], tgn: 'buka', atas: true }]} />
      <Gelembung k="ndg" n={12 + Math.round(p * 16)} x={[380, 700]} y={[180, 900]} v={430} />
      <rect y={170} width={1080} height={1800} fill="#1b6d94" opacity={0.17} />
    </Kam></Frame>
  );
};
/** dua angle: jauh dulu, lalu potong ke muka pas "yang di kolam kehabisan napas" */
export const NahanNapas: React.FC = () => <Potong f={Math.round(kata('6', 'yang', 1.15) * FPS) - 1} a={<NapasJauh />} b={<NapasDekat />} />;
export const DariAtas: React.FC = () => {
  const t = useT(), u = pop(t, 0.12);
  return (
    <Frame><Kam laju={0.08} fy={860} dx={30} dy={-26}>
      <rect width={1080} height={1920} fill="url(#tanah)" /><Rumpun k="da" n={50} x={[0, 1080]} y={[40, 1900]} h={[20, 50]} c={RUMPUT} />
      <path d="M90 420C260 220 760 200 960 400S1060 1240 900 1500S260 1640 110 1400S-40 640 90 420Z" fill="#6a5230" /><path d="M112 440C270 250 750 228 940 416S1036 1226 884 1474S274 1606 134 1382S-14 640 112 440Z" fill="url(#air)" /><Kilau k="dak" n={34} y={[420, 1500]} />
      <g fill="none" stroke="#e3f3f7">{range(4).map((i) => { const r = (t * 0.75 + i / 4) % 1; return <circle key={i} cx={540} cy={860} r={70 + r * 330} strokeWidth={9 * (1 - r) + 1} opacity={1 - r} />; })}</g>
      <g transform={`translate(540 860) scale(${0.35 + 0.65 * u})`} opacity={jepit(u * 2)}>
        <g transform="translate(0 16)">{[-1, 1].map((z) => <Lengan key={z} b={SA} bahu={[z * 66, 0]} sisi={z as 1 | -1} g={{ tuju: [z * (178 + S(t * 9) * 14), -30 + S(t * 9 + z) * 24] }} />)}<ellipse rx={104} ry={52} fill={ORANYE[0]} /><path d="M20-51A104 52 0 0 1 20 51Q60 0 20-51Z" fill={ORANYE[2]} opacity={0.6} /></g>
        <ellipse cx={-62} cy={2} rx={12} ry={18} fill={LA.skin} /><ellipse cx={62} cy={2} rx={12} ry={18} fill={LA.skinD} /><circle r={64} fill={LA.hair} /><path d="M-40-26Q0-62 44-28M-34 2Q0-28 38 0M-24 30Q4 6 32 28" stroke={LA.hairL} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      {range(24).map((i) => { const a = (i / 24) * 6.283 + t * 0.9, R = 345 + rnd(`dr${i}`, -45, 90) - t * 24, x = 540 + Math.cos(a) * R, y = 830 + S(a) * R; return <g key={i}><ellipse cx={x + 16} cy={y + 34} rx={24} ry={9} fill="#12385c" opacity={0.3} /><LebahJauh x={x} y={y + S(t * 12 + i) * 6} s={rnd(`ds${i}`, 1.700, 2.700)} r={(a * 180) / Math.PI} /></g>; })}
      <Tajuk k="daa" x={60} y={150} w={250} h={210} c={HIJAU} n={200} /><Tajuk k="dab" x={1040} y={1680} w={240} h={230} c={HIJAU} n={200} />
    </Kam></Frame>
  );
};
const DiJendela: React.FC<{ mata: P2; mulut?: Mulut }> = ({ mata, mulut = 'senyum' }) => <g transform="translate(-24 -103) scale(.56)"><path d="M-84 120Q-84 64-30 58H30Q84 64 84 120Z" fill={TOSCA[0]} /><path d="M20 58H30Q84 64 84 120H20Z" fill={TOSCA[2]} opacity={0.7} /><rect x={-20} y={42} width={40} height={30} fill={LB.skinD} /><g transform="translate(0 -18)"><Kepala l={LB} mulut={mulut} mata={mata} /></g></g>;
export const Nongol: React.FC = () => {
  const t = useT(), m = naik(t, 0.25, 0.7);
  return (
    <Frame><Kam laju={0.055} fy={980} dx={-26}>
      <Kampung h={540} k="q" air={890} pohon={false}><Kelapa k="n2" x={52} y={760} s={1.450} /><Pohon k="t2" x={1040} y={740} s={1.250} /></Kampung>
      <Warung x={792} y={764} s={1.020}><rect x={-155} y={-196} width={186} height={112} fill="#54403a" /><DiJendela mata={[-0.8, 0.6]} /></Warung>
      <Alang k="ns" n={12} x={[-20, 130]} y={930} h={[120, 270]} /><Alang k="nt" n={7} x={[1000, 1100]} y={920} h={[80, 190]} />
      <g transform={`translate(0 ${26 * (1 - naik(t, 0, 0.25)) + S(t * 4) * 5})`}><DiAir mulut={m > 0.6 ? 'meringis' : 'ngap'} mata={[S(t * 4) * 0.5 * m, 0.5 - 1.3 * m]} daun /></g>
      <Gerombol k="nol" n={20} x={[60, 1020]} y={[200, 470]} s={[1, 1.800]} ribut={22} />
      <Lb k="B1" x={190} y={742} s={1.750} r={26} flip v={[16, 14]} /><Lb k="B2" x={410} y={606} s={1.350} r={34} flip v={[8, 16]} /><Lb k="B4" x={900} y={930} s={1.850} r={-14} v={[-18, 6]} /><Lb k="B5" x={176} y={1040} s={1.400} r={2} flip v={[18, 0]} />
    </Kam></Frame>
  );
};
export const Makro: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.055} fy={860} dx={34}>
      <Kampung h={560} k="mk" air={820} />
      <ellipse cx={560} cy={1160} rx={290 + S(t * 5) * 14} ry={28} fill="#12385c" opacity={0.4} /><g fill="none" stroke="#e3f3f7">{range(3).map((i) => { const r = (t * 0.7 + i / 3) % 1; return <ellipse key={i} cx={560} cy={1160} rx={200 + r * 260} ry={22 + r * 34} strokeWidth={4} opacity={0.7 * (1 - r)} />; })}</g>
      <Lebah k="mk1" x={530 + S(t * 3) * 14} y={850} s={5} r={5 + S(t * 4) * 3} />
      <Gerombol k="mkl" n={7} x={[80, 1000]} y={[260, 480]} s={[1.400, 2]} />
    </Kam></Frame>
  );
};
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
export const Nunggu: React.FC = () => {
  const t = useT(), j = 40 + t * 210, a = ((j - 90) * Math.PI) / 180, besar = j > 180 ? 1 : 0, p = S(t * 14);
  return (
    <Frame><Kam laju={0.05} fy={760} dx={-22} dy={-16}>
      <Kampung h={620} k="nu" />
      <PapanInfo y={290} h={860}>
        <g transform="translate(540 445) scale(.8)"><circle r={158} fill="#6e4726" /><circle r={138} fill="#fbf4e0" stroke="#4a2d15" strokeWidth={4} />{range(12).map((i) => <path key={i} d="M0-126V-106" transform={`rotate(${i * 30})`} stroke="#4a2d15" strokeWidth={i % 3 ? 5 : 10} />)}<path d={`M0 0V-104A104 104 0 ${besar} 1 ${Math.cos(a) * 104} ${S(a) * 104}Z`} fill="#fad146" opacity={0.8} /><path d={`M0 0L${Math.cos(a) * 98} ${S(a) * 98}`} stroke="#d8322a" strokeWidth={9} strokeLinecap="round" /><path d="M0 0V-82" stroke="#33200f" strokeWidth={11} strokeLinecap="round" /><circle r={12} fill="#33200f" /></g>
        {[[270, 610, 8], [540, 668, -4], [810, 610, -8]].map(([x, y, r], i) => <Lb key={i} k={`nu${i}`} x={x} y={y} s={1.550} r={r} flip={x < 540} />)}
        <clipPath id="airpapan"><path d="M130 790Q230 768 330 790T530 790T730 790T950 790V1110H130Z" /></clipPath>
        <g clipPath="url(#airpapan)"><rect x={130} y={740} width={820} height={380} fill="#3f93bd" /><path d="M130 960H950V1120H130Z" fill="#2b75a0" /><Orang b={SA} x={540} y={1440} s={0.82} bayang={false} basah mulut="kembung" mata={[S(t * 9) * 0.4, -0.9]} tangan={[{ tuju: [-150, -500 - p * 30] }, { tuju: [150, -500 + p * 30] }]} /><Gelembung k="nug" n={8} x={[600, 670]} y={[800, 900]} /></g>
        <path d="M130 790Q230 768 330 790T530 790T730 790T950 790" stroke="#eefafc" strokeWidth={9} fill="none" /><path d="M130 790V1110H950V790" fill="none" stroke="#24587a" strokeWidth={5} />
      </PapanInfo>
      <Rumpun k="nur" n={26} x={[90, 990]} y={[1270, 1330]} h={[50, 110]} c={RUMPUT} />
    </Kam></Frame>
  );
};
/** dari mata orang yang di dalam air: lingkaran langit, lebah nunggu, tangan sendi kelihatan */
export const DariMata: React.FC = () => {
  const t = useT(), z = 1 + t * 0.32, R = 330 * z;
  const tepi = range(140).map((i) => { const a = (i / 140) * 6.283, r = R * (1 + 0.035 * S(a * 5 + t * 7) + 0.02 * S(a * 9 - t * 5)); return `${i ? 'L' : 'M'}${540 + Math.cos(a) * r} ${660 + S(a) * r * 0.92}`; }).join('') + 'Z';
  return (
    <Frame>
      <defs><radialGradient id="mt" cy=".34" r=".8"><stop offset="0" stopColor="#6cc3d8" /><stop offset=".5" stopColor="#23769b" /><stop offset="1" stopColor="#0c2c48" /></radialGradient></defs>
      <rect width={1080} height={1920} fill="url(#mt)" />
      {range(12).map((i) => { const a = (i / 12) * 6.283 + t * 0.12; return <path key={i} d={`M540 660L${540 + Math.cos(a - 0.05) * 1700} ${660 + S(a - 0.05) * 1700}L${540 + Math.cos(a + 0.05) * 1700} ${660 + S(a + 0.05) * 1700}Z`} fill="#bfeaf0" opacity={0.1} />; })}
      <path d={tepi} fill="#9fd4ea" stroke="#eefafc" strokeWidth={16} strokeLinejoin="round" />
      <clipPath id="mtc"><path d={tepi} /></clipPath><g clipPath="url(#mtc)"><rect width={1080} height={1200} fill="url(#langit)" /><Awan k="mta" x={400} y={500} s={0.8} /><Tajuk k="mt1" x={140} y={560} w={190} h={150} c={HIJAU} /><Tajuk k="mt2" x={960} y={760} w={190} h={160} c={HIJAU} /></g>
      <Gerombol k="mtl" n={13} x={[330, 750]} y={[450, 860]} s={[1.400 * z, 2.200 * z]} ribut={26} /><Lb k="mt3" x={370} y={560} s={1.5 * z * z} r={20} flip /><Lb k="mt4" x={740} y={700} s={1.7 * z * z} r={-14} />
      <Gelembung k="mtg" n={20} x={[200, 880]} y={[700, 1500]} v={420} />
      <g transform="translate(540 1640) scale(3.100)"><Lengan b={SA} bahu={[-150, 90]} sisi={-1} g={{ tuju: [-92 + S(t * 6) * 4, -92 - t * 14], tgn: 'buka' }} /><Lengan b={SA} bahu={[150, 90]} sisi={1} g={{ tuju: [92 - S(t * 6) * 4, -84 - t * 16], tgn: 'buka' }} /></g>
    </Frame>
  );
};
export const Sasaran: React.FC = () => {
  const t = useT(), T0 = kata('9B', 'muka', 0.9), k = naik(t, T0 - 0.3, 0.3), s = 1.900 - 0.9 * k, d = 1 - 0.32 * naik(t, 0, T0 + 0.3);
  const g = (x: number, y: number): P2 => [540 + (x - 540) * d, 1000 + (y - 1000) * d];
  return (
    <Frame><Kam laju={0.11} fy={1010} dx={-14}>
      <Kampung h={500} k="ss" air={800} /><g transform={`translate(${S(t * 40) * 3} 0)`}><DiAir mulut="meringis" mata={[S(t * 11) * 0.6, 0.1]} /></g>
      <g transform={`translate(540 1010) rotate(${(1 - k) * 50}) scale(${s})`} fill="none" opacity={jepit(t * 6)}><circle r={236} stroke="#5d120e" strokeWidth={24} /><circle r={236} stroke="#d8322a" strokeWidth={16} /><path d="M0-300V-200M0 200V262M-300 0H-200M200 0H300" stroke="#d8322a" strokeWidth={18} strokeLinecap="round" /></g>
      {([[100, 700, 1.700, 36, 1], [980, 700, 1.700, -36, 0], [40, 1090, 1.400, -6, 1], [1040, 1090, 1.400, 6, 0], [360, 440, 1.400, 62, 1], [740, 440, 1.400, -62, 0]] as const).map(([x, y, z, r, f], i) => { const [a, b] = g(x, y); return <Lb key={i} k={`s${i}`} x={a} y={b} s={z} r={r} flip={!!f} />; })}
      <Gerombol k="ssl" n={12} x={[60, 1020]} y={[190, 380]} v={[0, 60]} />
    </Kam></Frame>
  );
};
export const Sengat: React.FC = () => {
  const t = useT(), T0 = kata('10A', 'bau', 1.1), q = 1 + 0.07 * S(t * 15), h = jepit((t - T0 + 0.5) / 0.7);
  return (
    <Frame><Kam laju={0.05} fy={960} dy={34} dx={-14}>
      <Kampung h={520} k="sg" m="malam" pohon={false} />
      <path d="M0 800Q300 740 560 800T1080 780V1960H0Z" fill={LA.skin} /><path d="M0 1010Q400 930 1080 1000V1960H0Z" fill={LA.skinD} opacity={0.35} /><path d="M0 800Q300 740 560 800T1080 780" stroke={LA.tepi} strokeWidth={5} fill="none" />
      {range(26).map((i) => <path key={i} d={`M${rnd(`hx${i}`, 0, 1080)} ${rnd(`hy${i}`, 860, 1800)}q16-40 44-54`} stroke={LA.tepi} strokeWidth={3} fill="none" opacity={0.5} />)}
      <ellipse cx={526} cy={1080} rx={250 * q} ry={110 * q} fill="#d9694e" opacity={0.65} /><ellipse cx={526} cy={1066} rx={170 * q} ry={72 * q} fill="#e58a68" />
      <g transform={`translate(526 1070) scale(${1 + (q - 1) * 1.300} ${2 - q}) translate(-526 -1070)`}><path d="M470 790Q520 770 560 800C600 850 580 920 548 960L526 1070L504 958C462 920 440 850 470 790Z" fill="#7a4a1c" stroke="#2b1708" strokeWidth={5} /><path d="M480 806Q520 790 548 814C574 860 560 900 540 926C500 920 470 870 480 806Z" fill="#c98a3a" /><path d="M508 960L526 1072L544 960Z" fill="#241207" />{[990, 1012, 1034].map((y) => <path key={y} d={`M${526 - (1072 - y) * 0.120} ${y}l-13-9M${526 + (1072 - y) * 0.120} ${y}l13-9`} stroke="#241207" strokeWidth={5} />)}</g>
      {range(34).map((i) => { const u = (i / 34 + t * 0.35) % 1; return u > h ? null : <circle key={i} cx={530 + S(u * 9 - t * 2) * (40 + u * 190)} cy={770 - u * 560} r={16 + u * 44} fill="#ffdf6b" opacity={0.6 - u * 0.42} />; })}
      <Lb k="sg1" x={920} y={600} s={2} r={-16} v={[-40, -10]} /><Lb k="sg2" x={150} y={520} s={1.700} r={16} flip v={[40, 0]} />
    </Kam></Frame>
  );
};
export const Dipanggil: React.FC = () => {
  const t = useT(), J = 'M60 1250C260 1040 420 1120 560 900S820 640 1010 330';
  const pos = (u: number): P2 => { const v = 1 - u; return [60 + 950 * v + S(v * 6.283) * -60, 1250 - 920 * v + S(v * 6.283) * -40]; };
  return (
    <Frame><Kam laju={0.05} dx={44} dy={-34}>
      <Kampung h={760} k="dp" m="malam" />
      <path d={J} stroke="#ffdf6b" strokeWidth={130} fill="none" opacity={0.2} strokeLinecap="round" /><path d={J} stroke="#ffe58a" strokeWidth={74} fill="none" opacity={0.3} strokeLinecap="round" /><path d={J} stroke="#fff3c0" strokeWidth={26} fill="none" opacity={0.75} strokeLinecap="round" strokeDasharray="4 60" strokeDashoffset={-t * 150} />
      <Gerombol k="dpl" n={22} x={[640, 1120]} y={[160, 560]} s={[1.200, 2]} v={[-120, 110]} />
      {range(5).map((i) => { const u = jepit(0.02 + i * 0.15 + t * 0.19, 0, 1.100), [x, y] = pos(u); return <Lb key={i} k={`dp${i}`} x={x} y={y} s={1 + u * 2.300} r={-34} ribut={6} />; })}
    </Kam></Frame>
  );
};
const LurusJauh: React.FC = () => {
  const t = useT(), p = naik(t, 0.06, 0.35);
  return (
    <Frame><Kam laju={0.05} fy={700} dy={-30} dx={22}>
      <Kampung h={400} k="lr" pohon={false}><Sawah h={400} /></Kampung>
      <path d="M430 400H610L1080 1920H0Z" fill="#c9a66c" /><path d="M430 400L0 1920H60L450 400ZM610 400L1080 1920H1020L590 400Z" fill="#a78549" opacity={0.6} />
      {range(7).map((i) => { const u = ((i / 7 + t * 0.5) % 1) ** 2; return <ellipse key={i} cx={540 + (i % 2 ? 1 : -1) * (40 + 330 * u)} cy={410 + u * 1500} rx={6 + 26 * u} ry={2 + 8 * u} fill="#9a7842" opacity={0.7} />; })}
      {p > 0.01 && <g><path d={`M540 700V${700 + 470 * p}`} stroke="#7b5a10" strokeWidth={54} /><path d={`M540 700V${700 + 470 * p}`} stroke="#fad146" strokeWidth={40} strokeDasharray="56 40" strokeDashoffset={-t * 200} /><path transform={`translate(540 ${1205 - 470 * (1 - p)})`} d="M0 26L-86-84H86Z" fill="#fad146" stroke="#7b5a10" strokeWidth={6} strokeLinejoin="round" /></g>}
      <Orang b={SB} x={540} y={1130} s={0.92} mulut="meringis" mata={[0, 0]} langkah={t * 13} tangan={ayunDepan(t * 13)} />
      <Gerombol k="lrl" n={18} x={[260, 820]} y={[170, 370]} s={[1, 1.800]} v={[0, 24]} />
    </Kam></Frame>
  );
};
/** kamera nempel tanah, lebah kelihatan di sela kaki yang lari */
const SelaKaki: React.FC = () => {
  const t = useT(), dekat = 1 + t * 0.55;
  return (
    <Frame><Kam laju={0.055} fy={900} dx={-30} dy={16}>
      <Kampung h={760} k="sk"><path d="M470 760H610L1240 1920H-160Z" fill="#c9a66c" /><path d="M470 760L-160 1920H-60L492 760ZM610 760L1240 1920H1140L588 760Z" fill="#a78549" opacity={0.6} /></Kampung>
      {range(7).map((i) => { const u = (1 - ((i / 7 + t * 0.7) % 1)) ** 2; return <ellipse key={i} cx={540 + (i % 2 ? 1 : -1) * (30 + 420 * u)} cy={772 + u * 1150} rx={8 + 34 * u} ry={3 + 11 * u} fill="#9a7842" opacity={0.7} />; })}
      <Gerombol k="skl" n={20} x={[300, 780]} y={[430, 780]} s={[1.1 * dekat, 1.9 * dekat]} v={[0, 40]} ribut={26} />
      <Lb k="sk1" x={520} y={700} s={1.3 * dekat * dekat} r={6} v={[6, 60]} ribut={16} />
      <Orang b={SB} x={540} y={1300} s={3.7} langkah={t * 12} kangkang={48} tangan={ayunDepan(t * 12)} bayang={false} />
      <ellipse cx={540} cy={1312} rx={420} ry={34} fill="url(#bay)" opacity={0.8} />
      {range(10).map((i) => { const u = (t * 1.9 + i / 10) % 1; return <circle key={i} cx={540 + (i % 2 ? 1 : -1) * (150 + u * 170)} cy={1300 - u * 70} r={24 + u * 46} fill="url(#debu)" opacity={1 - u} />; })}
    </Kam></Frame>
  );
};
/** dua angle: dari sela kaki, lalu potong ke jalan lurus pas "lari lurus" */
export const Lurus: React.FC = () => <Potong f={Math.round(kata('11', 'lari', 2.05) * FPS) - 1} a={<SelaKaki />} b={<LurusJauh />} />;
export const TutupMuka: React.FC = () => {
  const t = useT(), u = naik(t, 0.25, 0.4), y = -545 - 74 * u;
  return (
    <Frame><Kam laju={0.055} fy={800} dx={-32}>
      <Kampung h={720} k="tm" m="sore" />
      <Orang b={SA} x={540} y={2120} s={1.980} mulut="datar" mata={[S(t * 5) * 0.7, 0]} tarik={0.01 + 0.99 * u} tangan={[{ siku: [-150, -420 - 120 * u], tuju: [-60, y], tgn: 'kepal', atas: true, cermin: true, putar: -20 }, { siku: [150, -420 - 120 * u], tuju: [60, y], tgn: 'kepal', atas: true, cermin: false, putar: 20 }]} />
      <Lb k="tm1" x={150} y={560} s={1.700} flip r={12} v={[50, 10]} /><Lb k="tm2" x={930} y={520} s={1.800} r={-12} v={[-50, 16]} /><Gerombol k="tml" n={8} x={[90, 1000]} y={[220, 420]} />
    </Kam></Frame>
  );
};
const Mobil: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={300} ry={30} fill="url(#bay)" />
    <path d="M-262-34V-104Q-260-138-214-146L-134-160L-70-236Q-60-248-40-248H112Q134-248 148-232L204-154Q262-146 268-104V-34Z" fill="#c23b34" stroke="#5d120e" strokeWidth={3} /><path d="M-262-86H268V-34H-262Z" fill="#8f2622" /><path d="M-108-158L-60-218Q-54-226-42-226H16V-158ZM34-226H108Q120-226 128-214L168-158H34Z" fill="#23323c" /><path d="M-60-218L-90-160H-60L-26-226ZM60-226L40-160H64L92-226Z" fill="#7fa3b5" opacity={0.6} /><path d="M25-228V-44" stroke="#5d120e" strokeWidth={3} /><path d="M42-134H72" stroke="#5d120e" strokeWidth={7} strokeLinecap="round" /><path d="M-262-112L-226-116V-90H-262Z" fill="#fff2c0" /><path d="M244-114H268V-90H244Z" fill="#ffb09c" />
    {[-162, 168].map((c) => <g key={c}><circle cx={c} cy={-34} r={46} fill="#1f1d1d" /><circle cx={c} cy={-34} r={25} fill="#c9cdd0" />{range(5).map((i) => <path key={i} d={`M${c}-34v-22`} transform={`rotate(${i * 72} ${c} -34)`} stroke="#6a7176" strokeWidth={6} />)}</g>)}
  </g>
);
export const RumahMobil: React.FC = () => {
  const t = useT(), a = pop(t, kata('13A', 'rumah', 0.4)), b = pop(t, kata('13A', 'mobil', 0.9)), g = S(t * 10) * 8;
  return (
    <Frame><Kam laju={0.05} dx={-52}>
      <Kampung h={660} k="rm" m="pagi"><path d="M-100 1010H1180V1300H-100Z" fill="#6f7276" /><path d="M-100 1010H1180V1026H-100ZM-100 1284H1180V1300H-100Z" fill="#a9a698" /><path d="M-100 1150H1180" stroke="#e7dfc4" strokeWidth={9} strokeDasharray="90 70" /></Kampung>
      <g transform="translate(290 1020)"><ellipse cx={0} cy={2} rx={290} ry={24} fill="url(#bay)" /><rect x={-230} y={-300} width={460} height={300} fill="#efe3c6" /><rect x={110} y={-300} width={120} height={300} fill="#c9b78f" opacity={0.6} /><path d="M-280-290L-190-450H190L280-290Z" fill="#b8634a" /><path d="M90-450H190L280-290H130Z" fill="#8f4532" />{range(4).map((i) => <path key={i} d={`M${-200 - i * 21} ${-432 + i * 38}H${200 + i * 21}`} stroke="#8f4532" strokeWidth={4} />)}<path d="M-44-210H50V0H-44Z" fill="#2c211b" stroke="#6b4a2b" strokeWidth={10} /><path d="M-44-210L-112-188V22L-44 0Z" fill="#7a9e92" stroke="#466a62" strokeWidth={4} />{[-196, 92].map((c) => <g key={c}><rect x={c} y={-210} width={86} height={104} fill="#4b7c91" stroke="#6b4a2b" strokeWidth={9} /><path d={`M${c + 43}-210V-106M${c}-158H${c + 86}`} stroke="#6b4a2b" strokeWidth={5} /></g>)}</g>
      <Mobil x={752} y={1230} s={0.92} /><Panah x={290} y={490 + g} r={90} s={a * 1.150} /><Panah x={772} y={900 + g} r={90} s={b * 1.150} />
      <Gerombol k="rml" n={9} x={[480, 1040]} y={[230, 600]} v={[-30, 0]} />
    </Kam></Frame>
  );
};
export const DiDalam: React.FC = () => {
  const t = useT(), g = S(t * 8) * 4 * Math.exp(-t * 1.5), buka = 1 - naik(t, 0, 0.16), z = Math.max(0, t - 0.16), gt = S(z * 60) * 7 * Math.exp(-z * 6), L = naik(t, 0.7, 0.4);
  return (
    <Frame><g transform={`translate(${z > 0 ? gt : 0} 0)`}><Kam laju={0.05} fy={800} dx={-32}>
      <rect width={1080} height={1920} fill="#d8c193" />{range(9).map((i) => <path key={i} d={`M${i * 135} 0V1400`} stroke="#c3a873" strokeWidth={5} />)}<rect y={1400} width={1080} height={520} fill="#8f6238" />{range(5).map((i) => <path key={i} d={`M0 ${1424 + i * 100}H1080`} stroke="#6f4825" strokeWidth={6} />)}<rect y={1376} width={1080} height={26} fill="#a57a48" />
      <clipPath id="lubang"><rect x={590} y={420} width={400} height={980} /></clipPath><g clipPath="url(#lubang)"><g transform="translate(400 300) scale(.72)"><Kampung h={860} k="dd" m="pagi" pohon={false} /></g></g>
      {/* daun pintu kayu berkaca, engsel kanan */}
      <g transform={`translate(990 0) scale(${1 - 0.75 * buka} 1) translate(-990 0)`}>
        <path fillRule="evenodd" d="M590 420H990V1400H590ZM640 480V870H940V480Z" fill="#8a5a34" stroke="#5a381c" strokeWidth={6} /><path d="M640 930H940V1340H640Z" fill="#7a4d2b" stroke="#5a381c" strokeWidth={6} /><path d="M790 480V870" stroke="#7a4d2b" strokeWidth={16} />
        <clipPath id="kaca"><rect x={640} y={480} width={300} height={390} /></clipPath><g clipPath="url(#kaca)">{[[730, 600, 1.35, 0], [870, 740, 1.4, 1], [850, 560, 1, 0]].map(([x, y, s, f], i) => { const d = Math.abs(S(t * 9 + i * 1.5)); return <Lebah key={i} k={`dd${i}`} x={x} y={y + d * 12} s={s * (0.9 + 0.1 * d)} r={10 - i * 14} flip={!!f} />; })}<path d="M660 870L800 480H850L710 870ZM850 870L940 620V760L900 870Z" fill="#fff" opacity={0.17} /></g>
        <circle cx={622} cy={905} r={17} fill="#e0b13f" stroke="#7b5a10" strokeWidth={4} />
      </g>
      <path d="M570 1400V400H1010V1400" stroke="#6b4325" strokeWidth={34} fill="none" />
      <g transform={`translate(270 210) rotate(${g} 0 -40)`}><path d="M0-40L-60 20M0-40L60 20" stroke="#5e4a30" strokeWidth={4} /><circle cy={-42} r={8} fill="#777" /><rect x={-126} y={16} width={252} height={372} rx={5} fill="#fffaf0" stroke="#b7a47c" strokeWidth={3} /><rect x={-126} y={16} width={252} height={226} fill="#1d2a26" /><Logo x={0} y={130} w={184} color="#ffffff" />{range(28).map((i) => <rect key={i} x={-108 + (i % 7) * 32} y={262 + Math.floor(i / 7) * 30} width={21} height={18} rx={3} fill={i % 7 === 0 ? '#c23b34' : '#8fa0a6'} />)}</g>
      <Orang b={SB} x={350} y={1590} s={1.2} r={5} mulut={L > 0.5 ? 'senyum' : 'meringis'} mata={[0.9, -0.1]} hadap={0.8} tangan={[{ tuju: [-104, -340], tgn: 'kepal' }, { tuju: [206 - 60 * buka, -520], tgn: 'buka', arah: 1, tegak: true, putar: 8 }]} />
    </Kam></g></Frame>
  );
};
export const Igd: React.FC = () => {
  const t = useT(), x = t * 120, buka = naik(t, 1.300, 0.6) * 120, f = t * 11, pg: P2 = [404 + x, 830 + S(f * 2) * 6], s = 0.86;
  const loc = (ox: number, oy: number): P2 => { const X = (pg[0] - ox) / s, Y = (pg[1] - oy) / s + 24, a = (-7 * Math.PI) / 180, y0 = Y + 330; return [X * Math.cos(a) - y0 * S(a), X * S(a) + y0 * Math.cos(a) - 330]; };
  return (
    <Frame><Kam laju={0.045} fx={600} dx={-44}>
      <Kampung h={640} k="ig" m="sore" pohon={false}><path d="M-100 1130H1180V1400H-100Z" fill="#8b9094" /><path d="M-100 1130H1180V1150H-100Z" fill="#c4c7c4" /></Kampung>
      <g><rect x={400} y={360} width={820} height={780} fill="#f0f1ea" /><rect x={400} y={360} width={820} height={34} fill="#4f9d8f" /><rect x={560} y={440} width={300} height={150} rx={10} fill="#c23b34" stroke="#7d1f18" strokeWidth={5} /><text x={710} y={555} textAnchor="middle" fontFamily="PoppinsCover, Inter, sans-serif" fontWeight={800} fontSize={108} fill="#fff">IGD</text><path d="M500 620H1010V664H500Z" fill="#c23b34" />
        <rect x={560} y={680} width={400} height={460} fill="#fdf3cf" /><path d="M620 1140L700 900H820L900 1140Z" fill="#e8d9a6" /><clipPath id="pig"><rect x={560} y={680} width={400} height={460} /></clipPath><g clipPath="url(#pig)">{[-1, 1].map((z) => <g key={z} transform={`translate(${z * buka} 0)`}><rect x={z < 0 ? 560 : 760} y={680} width={200} height={460} fill="#9cc4cf" stroke="#6e7f82" strokeWidth={9} /><path d={`M${z < 0 ? 590 : 790} 1130L${z < 0 ? 680 : 880} 690H${z < 0 ? 716 : 916}L${z < 0 ? 636 : 836} 1130Z`} fill="#fff" opacity={0.3} /></g>)}</g><rect x={560} y={680} width={400} height={460} fill="none" stroke="#6e7f82" strokeWidth={12} /><path d="M1006 800h22v-22h26v22h22v26h-22v22h-26v-22h-22z" fill="#c23b34" /></g>
      <Lari b={SA} x={210 + x} y={1250} s={s} fase={f + 0.8} condong={7} mulut="ngap" mata={[0.2, -0.5]} bengkak depan={{ siku: [-34, -424], tuju: [34, -456], tgn: 'buka', atas: true, cermin: true }} belakang={{ tuju: loc(210 + x, 1250), tgn: 'kepal', arah: -1 }} />
      <Lari b={SB} x={560 + x} y={1244} s={s} fase={f} condong={7} mulut="teriak" belakang={{ tuju: loc(560 + x, 1244), tgn: 'genggam', arah: 1 }} />
    </Kam></Frame>
  );
};
export const Selamat: React.FC = () => {
  const t = useT(), j = pop(t, kata('15A', 'selamat', 0.9) - 0.1), k = S(t * 19) * 2.5;
  return (
    <Frame><Kam laju={0.05} fy={900} dx={30}>
      <Kampung h={700} k="sl" /><Warung x={850} y={960} s={0.95} />
      <Orang b={SB} x={826} y={1900 + k} s={1.6} mulut="senyum" mata={[-0.7, 0]} hadap={-0.6} r={-2} tangan={[{ tuju: [-190, -520], tgn: 'buka' }, { tuju: [84, -330], tgn: 'kepal' }]} />
      <Orang b={SA} x={376} y={1930} s={1.7} mulut={j > 0.5 ? 'senyum' : 'meringis'} mata={[0.1, 0]} bengkak r={1} tangan={[{ siku: [-126, -436], tuju: [-126 - 96 * S(0.35 + 2.5 * jepit(j)), -436 + 96 * Math.cos(0.35 + 2.5 * jepit(j))], tgn: j > 0.4 ? 'jempol' : 'kepal', tegak: j > 0.4, atas: true }, { tuju: [92, -350], tgn: 'kepal' }]} />
    </Kam></Frame>
  );
};
const Mancing: React.FC<{ x: number; y: number; s: number; mata?: P2 }> = ({ x, y, s, mata = [0, 0.4] }) => {
  const t = useT(), g = S(t * 2.200), k: [string, string, string] = SA.celana, b = S(t * 3) * 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={190} ry={28} fill="url(#bay)" />
      <Orang b={SA} x={0} y={326} s={1} kaki={null} bayang={false} mulut="senyum" mata={mata} bengkak r={g * 0.6} tangan={[{ siku: [-112, -420], tuju: [-48, -412], tgn: 'kepal', putar: 34, atas: true }, { siku: [112, -414], tuju: [64, -440], tgn: 'kepal', putar: 30, atas: true }]} alat={<path d="M-44-406L150-520" stroke="#3a2412" strokeWidth={12} strokeLinecap="round" />}></Orang>
      {[-1, 1].map((z) => { const u = S(t * 3 + z) * 9, P: P2[] = range(20).map((i) => { const v = i / 19, a: P2 = [z * 32, -14], q: P2 = [z * 74, -40], c: P2 = [z * 60 + u, 120]; return [(1 - v) ** 2 * a[0] + 2 * v * (1 - v) * q[0] + v * v * c[0], (1 - v) ** 2 * a[1] + 2 * v * (1 - v) * q[1] + v * v * c[1]]; }); return <g key={z}><g transform={`translate(${z * 60 + u} 122) rotate(${-u * 0.6})`}><path d="M-25 26V4Q-23-14 0-14T25 4V26Z" fill={SA.sepatu} /><path d="M-27 20H27V32H-27Z" fill="#efe9dc" /></g><Badan t={P} r={(v) => 37 - v * 11} c={k[0]} d={k[1]} o={k[2]} sisi={-1} /></g>; })}
      <path d={`M150-194Q330-370 352 ${-600 + g * 8}`} stroke="#6b4a22" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M352 ${-600 + g * 8}Q360-240 336 ${190 + b}`} stroke="#f4f6ee" strokeWidth={2.400} fill="none" /><ellipse cx={336} cy={196} rx={40} ry={8} fill="none" stroke="#e3f3f7" strokeWidth={3} opacity={0.7} /><ellipse cx={336} cy={190 + b} rx={12} ry={16} fill="#d8322a" /><path d={`M324 ${190 + b}h24`} stroke="#fff" strokeWidth={6} />
    </g>
  );
};
export const MancingLagi: React.FC = () => (
  <Frame><Kam laju={0.05} dx={34}>
    <Kampung h={610} k="ml" air={1130} m="pagi"><Kelapa k="mlp" x={130} y={820} s={1.300} /></Kampung>
    <Mancing x={470} y={1090} s={0.920} /><Alang k="mla" n={7} x={[0, 130]} y={1150} h={[80, 190]} /><Alang k="mlb" n={6} x={[960, 1080]} y={1150} h={[80, 170]} />
  </Kam></Frame>
);
export const DekatWarung: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={-0.05} dx={-20}>
      <Kampung h={520} k="dw" air={1150} m="sore"><Kelapa k="dwp" x={60} y={800} s={1.300} /></Kampung>
      <Warung x={640} y={1090} s={1.720}><rect x={-160} y={-200} width={200} height={120} fill="#6b5145" /><DiJendela mata={[-0.7, 0.4]} /></Warung>
      <g transform={`translate(905 690) rotate(${S(t * 2.200) * 3 - 2})`}><Papan x={0} y={0} s={0.860} r={0} /></g>
      <Mancing x={250} y={1112} s={0.640} mata={[t > 0.7 ? 0.9 : 0, -0.2]} />
      <Lb k="dw1" x={-60} y={440} s={1.300} r={8} flip v={[330, 60]} ribut={24} />
    </Kam></Frame>
  );
};
