import React from 'react';
import { AbsoluteFill } from 'remotion';
import { A, HIJAU, JAUH, Kepala, LebahJauh, Mulut, Pohon, range, rnd, Rumpun, Tajuk } from './kit';

/** Satu adegan. Subtitle digambar terpisah (Board.tsx) supaya tidak kena filter cat. */
export const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="langit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fa6da" /><stop offset=".55" stopColor="#a3d0e6" /><stop offset="1" stopColor="#eaf2e2" /></linearGradient>
          <linearGradient id="air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc3e3" /><stop offset=".22" stopColor="#4b9fd0" /><stop offset="1" stopColor="#2a71ab" /></linearGradient>
          <linearGradient id="tanah" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b4d768" /><stop offset=".45" stopColor="#84bb48" /><stop offset="1" stopColor="#5b9a38" /></linearGradient>
          <radialGradient id="bay"><stop offset="0" stopColor="#1c3a14" stopOpacity=".7" /><stop offset=".6" stopColor="#1c3a14" stopOpacity=".38" /><stop offset="1" stopColor="#1c3a14" stopOpacity="0" /></radialGradient>
          <radialGradient id="bola" cx=".38" cy=".3" r=".75"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#f6f8f8" /><stop offset="1" stopColor="#c3d3dd" /></radialGradient>
          <radialGradient id="debu"><stop offset="0" stopColor="#d9bd8a" stopOpacity=".8" /><stop offset="1" stopColor="#d9bd8a" stopOpacity="0" /></radialGradient>
          <radialGradient id="sorot"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".5" /><stop offset=".55" stopColor="#ffe9a8" stopOpacity=".22" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient><radialGradient id="vin" cy=".45" r=".8"><stop offset=".62" stopColor="#10202c" stopOpacity="0" /><stop offset="1" stopColor="#10202c" stopOpacity=".3" /></radialGradient>
        </defs>
        {children}
        <rect width={1080} height={1920} fill="url(#vin)" />
      </svg>
  </AbsoluteFill>
);

/** Langit, gunung, dan barisan pohon pucat. h = garis cakrawala */
export const Jauh: React.FC<{ h: number; k: string; langit?: string }> = ({ h, k, langit = 'url(#langit)' }) => (
  <g>
    <rect width={1080} height={h + 40} fill={langit} />
    <rect y={h - 84} width={1080} height={60} fill="#e6f1ea" /><path d={`M0 ${h - 46}Q270 ${h - 62} 540 ${h - 48}T1080 ${h - 50}V${h + 10}H0Z`} fill="#a5c39a" />
    {range(9).map((i) => <Pohon key={i} k={`${k}${i}`} x={i * 134 + rnd(`${k}x${i}`, -22, 22)} y={h + 4} s={rnd(`${k}s${i}`, 0.5, 0.64)} c={JAUH} batang={['#a59c89', '#958d7d']} n={40} />)}
  </g>
);

/** Kilau air: garis lensa tipis terang dan gelap */
export const Kilau: React.FC<{ y: [number, number]; n: number; k: string }> = ({ y, n, k }) => (
  <g>{range(n).map((i) => { const u = i / n, b = y[0] + (y[1] - y[0]) * u ** 1.25, a = rnd(`${k}${i}`, -60, 1080), L = rnd(`${k}l${i}`, 40, 150) * (0.6 + u), t = 1.6 + u * 4; return <ellipse key={i} cx={a} cy={b} rx={L / 2} ry={t} fill={i % 3 ? '#d9eff5' : '#1d5c94'} opacity={i % 3 ? 0.6 : 0.5} />; })}</g>
);

/** Lengan: siku, pergelangan, putaran tangan, jenis tangan */
export type Lengan = { e: [number, number]; w: [number, number]; r?: number; t?: 'telapak' | 'kepal' | 'none' };
export const ORANYE: [string, string, string, string] = ['#e07b2c', '#eb9a50', '#b85a1d', '#7a3710'];
export const TOSCA: [string, string, string, string] = ['#2f9188', '#52aba0', '#216b66', '#123f3e'];

/** Sarang lebah: sisir lilin setengah lingkaran, masih nempel di dahan patah */
export const Sarang: React.FC<{ jatuh?: boolean }> = ({ jatuh }) => {
  const p = 'M-150-92C-96-104-40-98 6-102C62-106 112-98 150-90C168-34 132 44 66 78C34 96-14 98-48 84C-124 56-168-20-150-92Z';
  return (
    <g>
      {!jatuh && <ellipse cx={6} cy={88} rx={220} ry={32} fill="url(#bay)" />}
      <g transform="rotate(-9)">
        <clipPath id="srg"><path d={p} /></clipPath>
        <path d={p} fill="#5d3710" transform="translate(13 7)" />
        <g clipPath="url(#srg)">
          <rect x={-190} y={-130} width={380} height={250} fill="#c98a34" />
          {range(16).flatMap((r) => range(22).map((c) => { const x = -180 + c * 17.4 + (r % 2) * 8.7, y = -108 + r * 15, v = rnd(`h${r}${c}`, 0, 1), t = y + 100 < 46 + Math.sin(x / 30) * 14; return <path key={`${r}-${c}`} d={`M${x} ${y - 8.5}l7.4 4.200v8.500l-7.400 4.200l-7.400-4.200v-8.500Z`} fill={t ? ['#e9c37a', '#dfb365', '#f0d194'][Math.floor(v * 3)] : v < 0.5 ? '#6d3e10' : v < 0.8 ? '#8a5317' : '#d99a3a'} />; }))}
          <path d="M44-130C112-50 92 40-10 110H200V-130Z" fill="#3d1f06" opacity={0.36} /><path d="M-140-80Q-156-10-100 40" stroke="#fbe3ad" strokeWidth={9} fill="none" opacity={0.4} strokeLinecap="round" />
        </g>
        <path d={p} fill="none" stroke="#3d2208" strokeWidth={2.2} />
        <path d="M-6-104L12-70L-8-44L18-10L6 22L16 40" stroke="#371c06" strokeWidth={5} fill="none" strokeLinejoin="round" />
        <path d="M-96 42C-96 66-92 74-88 84C-82 74-82 62-83 52M-34 84C-36 104-30 112-26 118C-20 108-21 98-22 88" fill="#e8a02a" stroke="#94590f" strokeWidth={1.2} />
        <path d="M-232-104C-150-128 60-130 246-98L272-114L260-90L280-76L246-72C90-98-110-100-222-72L-250-86Z" fill="#8a6848" /><path d="M-222-72C-110-100 90-98 246-72L251-85C90-114-120-112-236-88Z" fill="#5e432c" />
        {range(9).map((i) => <path key={i} d={`M${-190 + i * 48} ${-103 - Math.sin(i / 2.6) * 8}q18-4 32-1`} stroke="#4c3522" strokeWidth={2} fill="none" />)}
        {/* lebah nempel di sisir */}
        {range(7).map((i) => <LebahJauh key={i} x={rnd(`na${i}`, -118, 104)} y={rnd(`nb${i}`, -70, 56)} s={1.05} r={rnd(`nc${i}`, 0, 360)} />)}
        <Tajuk k="dhn" x={-196} y={-116} w={56} h={38} c={HIJAU} n={50} />
      </g>
    </g>
  );
};

export const Kolam: React.FC<{ y: number; k: string }> = ({ y, k }) => (
  <g>
    <path d={`M0 ${y - 16}C160 ${y - 40} 330 ${y + 4} 540 ${y - 14}S900 ${y - 38} 1080 ${y - 10}V1920H0Z`} fill="#6a5230" />
    <path d={`M0 ${y}C160 ${y - 24} 330 ${y + 20} 540 ${y + 2}S900 ${y - 22} 1080 ${y + 6}V1920H0Z`} fill="url(#air)" />
    <path d={`M0 ${y}C160 ${y - 24} 330 ${y + 20} 540 ${y + 2}S900 ${y - 22} 1080 ${y + 6}V${y + 26}C900 ${y} 700 ${y + 2} 540 ${y + 24}S160 ${y - 4} 0 ${y + 22}Z`} fill="#1f5b8c" opacity={0.35} />
    <Kilau k={k} n={44} y={[y + 40, 1890]} />
  </g>
);
export const Alang: React.FC<{ k: string; x: [number, number]; y: number; h: [number, number]; n: number }> = ({ k, x, y, h, n }) => <Rumpun k={k} n={n} x={x} y={[y - 6, y + 14]} h={h} c={['#3f7a35', '#8fb552', '#2c5e30', '#a9c768', '#4f8c3b']} />;

/** Kepala si kaos oranye nongol dari air, tengah di x=540 permukaan air y=1236 */
export const DiAir: React.FC<{ mulut: Mulut; mata: [number, number]; daun?: boolean }> = ({ mulut, mata, daun }) => {
  const k = React.useId().replace(/:/g, '');
  return (<>
    <g fill="none" stroke="#e3f3f7">{[[420, 78, 3, 0.4], [330, 58, 4, 0.6], [246, 40, 6, 0.9]].map(([a, b, w, o], i) => <ellipse key={i} cx={540} cy={1236} rx={a} ry={b} strokeWidth={w} opacity={o} />)}</g>
    <ellipse cx={540} cy={1244} rx={226} ry={34} fill="#184c78" opacity={0.6} />
    <clipPath id={k}><path d="M0 0H1080V1230Q900 1230 770 1232Q540 1276 310 1232Q200 1230 0 1230Z" /></clipPath>
    <g clipPath={`url(#${k})`}>
      <path d="M494 1130V1240Q540 1262 586 1240V1130Z" fill={A.skinD} />
      <path d="M322 1300Q324 1222 420 1204L492 1190Q540 1226 588 1190L660 1204Q756 1222 758 1300Z" fill={ORANYE[0]} /><path d="M588 1190L660 1204Q756 1222 758 1300H610Q616 1240 584 1200Z" fill={ORANYE[2]} /><path d="M322 1300Q324 1222 420 1204L492 1190Q540 1226 588 1190L660 1204Q756 1222 758 1300" fill="none" stroke={ORANYE[3]} strokeWidth={3} />
      <path d="M414 1206Q436 1230 432 1270M664 1206Q646 1230 650 1270" stroke={ORANYE[3]} strokeWidth={3} fill="none" opacity={0.7} /><path d="M488 1190Q540 1238 592 1190L584 1180Q540 1216 496 1180Z" fill={ORANYE[2]} stroke={ORANYE[3]} strokeWidth={2} />
      <g transform="translate(540 1006) rotate(-3) scale(2.15)">
        <Kepala l={A} mulut={mulut} mata={mata} basah />
        {daun && (<g transform="translate(14 -90) rotate(10)" stroke="#2c5e30" strokeWidth={1}><path d="M0 6C-30 6-44-6-38-18C-22-26-2-16 4 2Z" fill="#7fb34a" /><path d="M4 6C10-16 28-24 40-14C40 0 22 10 8 8Z" fill="#5b9440" /><path d="M0 4L-32-14M8 4L34-10" stroke="#c6e08a" strokeWidth={1.4} /></g>)}
        <g fill="#d8eef4" fillOpacity={0.9} stroke="#7fb0c4" strokeWidth={0.8}>{[[-38, 6, 0.9], [36, 34, 1], [-26, 46, 0.8], [31, -34, 0.7], [-13, 82, 0.8], [-35, -28, 0.6]].map(([a, b, s], i) => <path key={i} transform={`translate(${a} ${b}) scale(${s})`} d="M0-9C4-2 5 6 0 6S-4-2 0-9Z" />)}</g>
      </g>
    </g>
    <path d="M298 1232Q540 1288 782 1232" stroke="#f3fafb" strokeWidth={6} fill="none" strokeLinecap="round" />
  </>);
};

