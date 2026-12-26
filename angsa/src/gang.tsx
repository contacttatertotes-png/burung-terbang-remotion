/** Latar gang kampung: lurus ke dalam (Gang), dari samping (GangSamping), dan dari atas (GangAtas). */
import React from 'react';
import { Awan, HIJAU, Kelapa, Pohon, range, rnd, Rumpun, Tajuk } from './kit';
import { RUMPUT, TINT, LANGIT, Suasana, useT } from './alat';
import { Jauh } from './Scenes';

type C4 = [string, string, string];
const CAT: C4[] = [['#8ecfc0', '#6fb0a2', '#4c8a7e'], ['#f1dca6', '#d6bd82', '#a88c52'], ['#eaa58e', '#cc8570', '#9c5c49'], ['#a9cbe6', '#86aacb', '#5a7f9f'], ['#d9e2a4', '#b9c57f', '#8b9854'], ['#f0c4c9', '#d29fa6', '#a4727a']];
const DS = [0.86, 1.3, 1.85, 2.6, 3.7, 5.3, 7.6];
const Tint: React.FC<{ m: Suasana }> = ({ m }) => { const [c, o] = TINT[m]; return o > 0 ? <rect x={-300} y={-300} width={1700} height={2600} fill={c} opacity={o * (m === 'malam' ? 0.95 : 0.8)} style={{ mixBlendMode: 'multiply' }} /> : null; };

export const Gang: React.FC<{ k: string; h?: number; vx?: number; m?: Suasana; mulai?: number; jemur?: boolean; got?: 1 | -1; children?: React.ReactNode }> = ({ k, h = 640, vx = 540, m = 'siang', mulai = 0, jemur = true, got = 1, children }) => {
  const t = useT(), H = 1160, W = 640, l = LANGIT[m];
  const P = (z: number, d: number, v: number, w = W) => `${(vx + (z * w) / d).toFixed(1)} ${(h + (H - v) / d).toFixed(1)}`;
  const Q = (z: number, a: number, b: number, v1: number, v2: number, w = W) => `M${P(z, a, v1, w)}L${P(z, b, v1, w)}L${P(z, b, v2, w)}L${P(z, a, v2, w)}Z`;
  return (
    <g style={{ isolation: 'isolate' }}>
      {l && <defs><linearGradient id={`g${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={l[0]} /><stop offset=".7" stopColor={l[1]} /><stop offset="1" stopColor={l[2]} /></linearGradient></defs>}
      <Jauh h={h + 20} k={k} langit={l ? `url(#g${k})` : undefined} />
      {m !== 'malam' && <><Awan k={`${k}a`} x={vx - 90 + t * 9} y={h - 460} s={0.8} /><Awan k={`${k}b`} x={vx + 170 + t * 6} y={h - 330} s={0.5} /></>}
      <Tajuk k={`${k}t1`} x={vx - 250} y={h - 330} w={250} h={170} c={HIJAU} n={170} /><Tajuk k={`${k}t2`} x={vx + 270} y={h - 310} w={240} h={180} c={HIJAU} n={170} /><Pohon k={`${k}p`} x={vx + 6} y={h + 30} s={0.62} />
      <path d={`M-300 ${h + 60}H1400V2300H-300Z`} fill="#8fb060" /><path d={`M${P(-1, 9, 0)}L${P(1, 9, 0)}L${P(1, 0.6, 0)}L${P(-1, 0.6, 0)}Z`} fill="#c9c3b2" />
      <path d={`M${P(-1, 9, 0, 460)}L${P(1, 9, 0, 460)}L${P(1, 0.6, 0, 460)}L${P(-1, 0.6, 0, 460)}Z`} fill="#d8d2c1" /><path d={`M${P(0.2, 9, 0, 460)}L${P(1, 9, 0, 460)}L${P(1, 0.6, 0, 460)}L${P(0.35, 0.6, 0, 460)}Z`} fill="#b9b2a0" opacity={0.55} />
      {[0.8, 0.98, 1.2, 1.5, 1.9, 2.5, 3.4, 5].map((d) => <path key={d} d={`M${P(-1, d, 0, 460)}L${P(1, d, 0, 460)}`} stroke="#978f7c" strokeWidth={7 / d + 1} />)}
      {range(26).map((i) => { const d = rnd(`${k}bt${i}`, 0.7, 3.4), a = rnd(`${k}bu${i}`, -430, 430); return <ellipse key={i} cx={vx + a / d} cy={h + H / d} rx={rnd(`${k}bv${i}`, 12, 46) / d} ry={rnd(`${k}bw${i}`, 3, 9) / d} fill={i % 2 ? '#a69e8a' : '#ebe6d8'} opacity={0.7} />; })}
      <path d={`M${P(got, 9, 0, 470)}L${P(got, 9, 0, 590)}L${P(got, 0.6, 0, 590)}L${P(got, 0.6, 0, 470)}Z`} fill="#2f3f3a" /><path d={`M${P(got, 9, 0, 505)}L${P(got, 9, 0, 580)}L${P(got, 0.6, 0, 580)}L${P(got, 0.6, 0, 505)}Z`} fill="#5d7f74" /><path d={`M${P(got, 9, 0, 462)}L${P(got, 0.6, 0, 462)}`} stroke="#efe9da" strokeWidth={6} />
      {([-1, 1] as const).map((z) => range(6).map((j) => {
        const i = 5 - j, a = DS[i], b = DS[i + 1], c = CAT[(i * 2 + (z > 0 ? 3 : 0) + mulai) % CAT.length], T = 1750 + rnd(`${k}h${z}${i}`, 0, 330), e = (u: number) => 1 / (1 / a + (1 / b - 1 / a) * u);
        return (
          <g key={`${z}${i}`}>
            <path d={Q(z, a, b, 0, T)} fill={z < 0 ? c[0] : c[1]} /><path d={Q(z, a, b, 0, 260)} fill={c[2]} opacity={0.75} /><path d={Q(z, e(0.9), b, 0, T)} fill={c[2]} opacity={0.35} />
            {i % 2 === (z > 0 ? 0 : 1)
              ? <><path d={Q(z, e(0.22), e(0.66), 0, 1120)} fill="#5e3a22" /><path d={Q(z, e(0.27), e(0.61), 0, 1070)} fill={['#8b5a35', '#5c8a86', '#a14f3c'][i % 3]} /><path d={Q(z, e(0.32), e(0.56), 120, 480)} fill="#3e2616" opacity={0.35} /><path d={Q(z, e(0.32), e(0.56), 580, 960)} fill="#3e2616" opacity={0.35} /></>
              : <><path d={Q(z, e(0.18), e(0.74), 560, 1200)} fill="#f2ead6" /><path d={Q(z, e(0.23), e(0.69), 610, 1150)} fill="#3d5561" /><path d={Q(z, e(0.23), e(0.44), 610, 1150)} fill="#7fa3ad" opacity={0.6} />{[0.32, 0.41, 0.5, 0.6].map((u) => <path key={u} d={`M${P(z, e(u), 610)}L${P(z, e(u), 1150)}`} stroke="#f2ead6" strokeWidth={9 / e(u)} />)}<path d={Q(z, e(0.14), e(0.78), 500, 560)} fill={c[2]} /></>}
            <path d={`M${P(z, a, T)}L${P(z, b, T)}L${P(z, b, T - 40, W - 120)}L${P(z, a, T - 40, W - 120)}Z`} fill="#7d3b2a" /><path d={`M${P(z, a, T - 40, W - 120)}L${P(z, b, T - 40, W - 120)}L${P(z, b, T + 330, W + 220)}L${P(z, a, T + 330, W + 220)}Z`} fill={i % 2 ? '#b8634a' : '#a9573f'} />
            {range(7).map((q) => { const u = (q + 0.5) / 7; return <path key={q} d={`M${P(z, e(u), T - 40, W - 120)}L${P(z, e(u), T + 330, W + 220)}`} stroke="#7d3b2a" strokeWidth={5 / e(u)} />; })}
            <path d={Q(z, a, b, T - 190, T - 30)} fill="#22160f" opacity={0.22} />
            {(() => { const d = e(0.86), px = vx + (z * (W - (z === got ? 6 : 60))) / d, py = h + H / d; return z !== got && <g transform={`translate(${px} ${py}) scale(${1.25 / d})`}><path d="M-52-92H52L38 0H-38Z" fill="#b8573a" stroke="#6d2c1a" strokeWidth={3} /><path d="M12-92H52L38 0H8Z" fill="#8a3c26" /><rect x={-60} y={-108} width={120} height={24} rx={4} fill="#c96a4a" /><Rumpun k={`${k}pt${z}${i}`} n={5} x={[-34, 34]} y={[-100, -96]} h={[90, 210]} c={['#3f7a35', '#8fb552', '#2c5e30', '#a9c768']} /></g>; })()}
          </g>
        );
      }))}
      {range(18).map((i) => { const d = rnd(`${k}ru${i}`, 0.8, 4); return <g key={i} transform={`translate(${vx - (got * 632) / d} ${h + H / d}) scale(${1 / d})`}><Rumpun k={`${k}rv${i}`} n={2} x={[-20, 30]} y={[0, 6]} h={[50, 120]} c={RUMPUT} /></g>; })}
      {jemur && <g><path d={`M${P(-1, 2.9, 1700)}Q${vx} ${h - 90} ${P(1, 2.9, 1700)}`} stroke="#3b3b3b" strokeWidth={4} fill="none" />{[['#e8e2d2', 96], ['#c9503f', 74], ['#4d79a8', 110], ['#e6b84a', 70]].map(([c, g], i) => { const x = vx - 128 + i * 76, y = h - 144 + (1 - Math.abs(i - 1.5) / 2) * 6; return <g key={i}><path d={`M${x - 28} ${y}H${x + 28}L${x + 30 + Math.sin(t * 3 + i) * 5} ${y + (g as number)}Q${x} ${y + (g as number) + 10} ${x - 28 + Math.sin(t * 3 + i) * 5} ${y + (g as number)}Z`} fill={c as string} stroke="#2b2b2b" strokeOpacity={0.3} strokeWidth={2} /><path d={`M${x + 6} ${y}H${x + 28}L${x + 30} ${y + (g as number)}H${x + 8}Z`} fill="#1d1d2b" opacity={0.16} /></g>; })}</g>}
      {children}
      <Tint m={m} />
    </g>
  );
};

/** Gang dari samping. y = garis kaki tembok, g = geser dunia dalam piksel (positif: jalan ke kanan) */
export const GangSamping: React.FC<{ k: string; y?: number; g?: number; m?: Suasana; mulai?: number; got?: number; children?: React.ReactNode }> = ({ k, y = 1010, g = 0, m = 'siang', mulai = 0, got, children }) => {
  const t = useT(), l = LANGIT[m], W = 620, i0 = Math.floor((g - 300) / W);
  return (
    <g style={{ isolation: 'isolate' }}>
      {l && <defs><linearGradient id={`s${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={l[0]} /><stop offset=".7" stopColor={l[1]} /><stop offset="1" stopColor={l[2]} /></linearGradient></defs>}
      <rect x={-300} y={-300} width={1700} height={y + 300} fill={l ? `url(#s${k})` : 'url(#langit)'} />
      {m !== 'malam' && <><Awan k={`${k}a`} x={240 + t * 9} y={150} s={0.95} /><Awan k={`${k}b`} x={820 + t * 7} y={240} s={0.7} /></>}
      <g transform={`translate(${-g * 0.4} 0)`}><Kelapa k={`${k}kl`} x={210} y={y - 160} s={1.15} />{range(6).map((i) => <Tajuk key={i} k={`${k}j${i}`} x={-60 + i * 330} y={y - 560 - rnd(`${k}y${i}`, 0, 60)} w={230} h={150} c={HIJAU} n={150} />)}</g>
      {range(5).map((j) => {
        const i = i0 + j, x = i * W - g, c = CAT[(((i + mulai) % 6) + 6) % 6], T = 520, pagar = (((i + mulai) % 3) + 3) % 3 === 1;
        return pagar ? (
          <g key={i}><rect x={x} y={y - 330} width={W} height={330} fill="#b5654a" />{range(11).map((r) => <g key={r}><path d={`M${x} ${y - 330 + r * 30}h${W}`} stroke="#d9b49c" strokeWidth={4} />{range(9).map((q) => <path key={q} d={`M${x + q * 70 + (r % 2) * 35} ${y - 330 + r * 30}v30`} stroke="#d9b49c" strokeWidth={4} />)}</g>)}{range(16).map((q) => <rect key={q} x={x + rnd(`${k}bq${i}${q}`, 0, W - 70)} y={y - 328 + Math.floor(rnd(`${k}br${i}${q}`, 0, 11)) * 30} width={62} height={26} fill={q % 2 ? '#9c4f38' : '#c87c5e'} opacity={0.7} />)}<rect x={x} y={y - 350} width={W} height={26} fill="#cfc6b2" /><Rumpun k={`${k}pg${i}`} n={12} x={[x + 20, x + W - 20]} y={[y - 344, y - 340]} h={[40, 130]} c={['#3f7a35', '#8fb552', '#2c5e30']} /></g>
        ) : (
          <g key={i}><rect x={x} y={y - T} width={W} height={T} fill={c[0]} /><rect x={x} y={y - 110} width={W} height={110} fill={c[2]} opacity={0.8} /><rect x={x + W - 34} y={y - T} width={34} height={T} fill={c[2]} opacity={0.5} />
            <rect x={x + 60} y={y - 400} width={210} height={210} fill="#f2ead6" stroke={c[2]} strokeWidth={4} /><rect x={x + 76} y={y - 384} width={178} height={178} fill="#3d5561" /><path d={`M${x + 76} ${y - 384}h90l-60 178h-30Z`} fill="#7fa3ad" opacity={0.6} />{[1, 2, 3].map((q) => <rect key={q} x={x + 74 + q * 44} y={y - 384} width={7} height={178} fill="#f2ead6" />)}
            <rect x={x + 360} y={y - 420} width={176} height={420} fill="#5e3a22" /><rect x={x + 374} y={y - 406} width={148} height={406} fill={['#5c8a86', '#8b5a35'][Math.abs(i) % 2]} /><path d={`M${x + 392} ${y - 388}h112v150h-112ZM${x + 392} ${y - 210}h112v170h-112Z`} fill="#22160f" opacity={0.2} /><circle cx={x + 504} cy={y - 220} r={8} fill="#e0b64c" />
            <path d={`M${x - 26} ${y - T}L${x + 26} ${y - T - 128}H${x + W - 26}L${x + W + 26} ${y - T}Z`} fill="#a9573f" />{range(5).map((r) => range(15).map((q) => <path key={`${r}${q}`} d={`M${x - 20 + q * 44 + (r % 2) * 10} ${y - T - 126 + r * 25}h44v18q-22 12-44 0Z`} fill={['#b8634a', '#a9573f', '#9c4d37', '#c07054'][Math.floor(rnd(`${k}gt${i}${r}${q}`, 0, 4))]} stroke="#7d3b2a" strokeWidth={1.200} />))}<rect x={x} y={y - T} width={W} height={34} fill="#22160f" opacity={0.25} /></g>
        );
      })}
      <path d={`M-300 ${y}H1400V2300H-300Z`} fill="#d3cdbb" /><path d={`M-300 ${y}H1400V${y + 26}H-300Z`} fill="#7c7462" opacity={0.6} />
      {range(5).map((i) => <path key={i} d={`M-300 ${y + 70 + i * i * 36 + i * 40}H1400`} stroke="#a79f8c" strokeWidth={3 + i} opacity={0.6} />)}
      {range(7).map((i) => { const x = (((i * 300 - g) % 2100) + 2100) % 2100 - 400; return <path key={i} d={`M${x} ${y + 26}L${540 + (x - 540) * 2.1} 1920`} stroke="#a79f8c" strokeWidth={5} opacity={0.7} />; })}
      {range(34).map((i) => { const u = rnd(`${k}ky${i}`, 0.05, 1), x = (((rnd(`${k}kx${i}`, 0, 1600) - g * (1 + u * 0.8)) % 1600) + 1600) % 1600 - 260; return <ellipse key={i} cx={x} cy={y + 30 + u * 860} rx={10 + u * 34} ry={3 + u * 6} fill={i % 2 ? '#b0a892' : '#eeeadd'} opacity={0.75} />; })}
      <Rumpun k={`${k}rr`} n={20} x={[-60, 1140]} y={[y + 6, y + 22]} h={[20, 66]} c={RUMPUT} />
      {got && <><rect x={-300} y={got - 20} width={1700} height={26} fill="#efe9da" /><rect x={-300} y={got + 6} width={1700} height={190} fill="#33443f" /><rect x={-300} y={got + 60} width={1700} height={150} fill="#5d7f74" />{range(16).map((i) => <ellipse key={i} cx={rnd(`${k}gx${i}`, -40, 1120)} cy={got + rnd(`${k}gy${i}`, 80, 190)} rx={rnd(`${k}gz${i}`, 24, 80)} ry={4} fill="#a9c9bd" opacity={0.6} />)}<rect x={-300} y={got + 196} width={1700} height={26} fill="#efe9da" /><rect x={-300} y={got + 222} width={1700} height={1000} fill="#c9c3b2" /></>}
      {children}
      <Tint m={m} />
    </g>
  );
};

/** Gang tegak lurus dari atas; jalan vertikal x 270..790, got di kanan. g = geser dunia ke bawah */
export const GangAtas: React.FC<{ k: string; g?: number; m?: Suasana; children?: React.ReactNode }> = ({ k, g = 0, m = 'siang', children }) => (
  <g style={{ isolation: 'isolate' }}>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#d6d0bf" />
    {range(14).map((i) => { const y = (((i * 200 + g) % 2800) + 2800) % 2800 - 400; return <path key={i} d={`M250 ${y}H840`} stroke="#a79f8c" strokeWidth={6} />; })}
    {range(40).map((i) => <ellipse key={i} cx={rnd(`${k}x${i}`, 280, 760)} cy={(((rnd(`${k}y${i}`, 0, 2800) + g) % 2800) + 2800) % 2800 - 400} rx={rnd(`${k}r${i}`, 8, 26)} ry={rnd(`${k}s${i}`, 6, 15)} fill={i % 2 ? '#b7af9b' : '#efebdf'} opacity={0.8} />)}
    <rect x={770} y={-300} width={16} height={2600} fill="#efe9da" /><rect x={786} y={-300} width={84} height={2600} fill="#33443f" /><rect x={806} y={-300} width={64} height={2600} fill="#5d7f74" />
    {[-1, 1].map((z) => range(5).map((i) => { const y = (((i * 640 + (z > 0 ? 260 : 0) + g) % 3200) + 3200) % 3200 - 800, x = z < 0 ? -320 : 876, w = z < 0 ? 580 : 600; return (
      <g key={`${z}${i}`}><rect x={x + (z < 0 ? 16 : 0)} y={y + 20} width={w} height={600} fill="#221a14" opacity={0.35} /><rect x={x} y={y} width={w} height={600} fill={['#b8634a', '#a9573f', '#8f6a58', '#c07054', '#a35a45'][(i + (z > 0 ? 2 : 0)) % 5]} />{range(18).map((q) => <path key={q} d={`M${x} ${y + q * 33}h${w}`} stroke="#6f3324" strokeWidth={4} opacity={0.7} />)}{range(15).map((q) => <path key={q} d={`M${x + q * 40} ${y}v600`} stroke="#6f3324" strokeWidth={2} opacity={0.4} />)}<rect x={z < 0 ? x + w - 22 : x} y={y} width={22} height={600} fill="#e0a68c" opacity={0.5} /></g>
    ); }))}
    {children}
    <Tajuk k={`${k}t1`} x={60} y={(((250 + g) % 2800) + 2800) % 2800 - 400} w={230} h={210} c={HIJAU} n={190} /><Tajuk k={`${k}t2`} x={1020} y={(((1700 + g) % 2800) + 2800) % 2800 - 400} w={220} h={230} c={HIJAU} n={190} />
    <Tint m={m} />
  </g>
);
