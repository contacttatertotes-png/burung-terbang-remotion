import React from 'react';
import { AbsoluteFill, random } from 'remotion';
import { INK, Puff } from './lib';
import { Cam, Layer } from './Yard';

/** Lokasi-lokasi episode. Semua punya props yang sama, tinggal ditukar di tiap shot. */
export type LocProps = { f: number; cam: Cam; blur?: number };

const Wrap: React.FC<{ blur?: number; children: React.ReactNode }> = ({ blur = 0, children }) => (
  <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>{children}</AbsoluteFill>
);
const range = (n: number) => [...Array(n)].map((_, i) => i);
const S = { stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

const Floor: React.FC<{ y?: number; a: string; b: string; tile?: boolean }> = ({ y = 1040, a, b, tile }) => (
  <g>
    <rect x={-600} y={y} width={2400} height={1500} fill={a} />
    {range(25).map((i) => {
      const x = -660 + i * 100;
      return i % 2 ? null : <path key={i} d={`M${x} ${y}h100L${540 + (x + 100 - 540) * 3.4} 2500H${540 + (x - 540) * 3.4}Z`} fill={b} opacity={0.55} />;
    })}
    {(tile ? [30, 80, 155, 265, 420, 640] : [70, 210, 430]).map((d) => (<path key={d} d={`M-600 ${y + d}H1800`} stroke={INK} strokeWidth={4} opacity={0.25} />))}
    <path d={`M-600 ${y}H1800`} {...S} strokeWidth={8} />
  </g>
);

const Window: React.FC<{ x: number; y: number; w: number; h: number; curtain?: string }> = ({ x, y, w, h, curtain }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#a9d4e4" {...S} strokeWidth={14} />
    <Puff sw={4} base="#41692f" light="#6f9a45" c={[[x + w * 0.25, y + h * 0.85, h * 0.16], [x + w * 0.55, y + h * 0.8, h * 0.18], [x + w * 0.82, y + h * 0.87, h * 0.14]]} />
    <path d={`M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`} stroke="#f3ead2" strokeWidth={16} />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#f3ead2" strokeWidth={14} /><rect x={x - 9} y={y - 9} width={w + 18} height={h + 18} fill="none" {...S} strokeWidth={6} />
    {curtain && [0, 1].map((s) => (<path key={s} transform={s ? `translate(${2 * x + w} 0) scale(-1 1)` : undefined} d={`M${x - 50} ${y - 30}H${x + w * 0.36}Q${x + w * 0.2} ${y + h * 0.5} ${x + w * 0.05} ${y + h + 50}H${x - 50}Z`} fill={curtain} {...S} />))}
  </g>
);

/** 2: warung kopi */
export const Warung: React.FC<LocProps> = ({ f, cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.5}>
      <rect x={-300} y={-200} width={1700} height={1300} fill="#b9854c" />
      {range(18).map((i) => (<g key={i}><rect x={-300 + i * 96} y={-200} width={96} height={1300} fill={i % 3 ? '#b07a42' : '#c2905a'} /><path d={`M${-300 + i * 96} -200V1100`} stroke={INK} strokeWidth={5} opacity={0.45} /></g>))}
      {[470, 720].map((y, r) => (
        <g key={y}>
          {range(9).map((i) => { const x = -70 + i * 140; const h = 90 + random(`j${y}${i}`) * 50; const c = ['#d8462f', '#e8b53a', '#3f8f8a', '#7a4a8c', '#efe5cc'][(i + r * 2) % 5]; return <g key={i}><rect x={x} y={y - h} width={86} height={h} rx={12} fill={c} {...S} strokeWidth={7} /><rect x={x + 8} y={y - h - 22} width={70} height={26} rx={6} fill="#6b3f22" {...S} strokeWidth={6} /><path d={`M${x + 18} ${y - h + 20}v${h - 40}`} stroke="#fff" strokeWidth={9} opacity={0.45} /></g>; })}
          <rect x={-200} y={y} width={1480} height={30} fill="#7a4a26" {...S} />
        </g>
      ))}
    </Layer>
    <Layer cam={cam} depth={0.8}>
      {range(5).map((k) => (<g key={k} transform={`rotate(${Math.sin(f * 0.06 + k) * 1.5} ${60 + k * 250} 90)`}>{range(6).map((i) => (<rect key={i} x={20 + k * 250} y={100 + i * 54} width={76} height={50} fill={['#d8462f', '#e8b53a', '#4f9a4a'][k % 3]} {...S} strokeWidth={5} />))}</g>))}
      {range(13).map((i) => (<path key={i} d={`M${-160 + i * 110} -260H${-50 + i * 110}V70a55 46 0 0 1 -110 0Z`} fill={i % 2 ? '#f3ead2' : '#c93a2a'} {...S} />))}
      <rect x={-300} y={960} width={1700} height={70} fill="#8d5a30" {...S} />
      <rect x={-300} y={1030} width={1700} height={1300} fill="#a06b3b" />
      {range(9).map((i) => (<path key={i} d={`M${-180 + i * 180} 1034V2300`} stroke={INK} strokeWidth={6} opacity={0.4} />))}
      <g transform="translate(930 960)"><path d="M-60 -96H50L38 0H-48Z" fill="#f6f1e2" {...S} /><path d="M50 -76c50 0 44 56 -6 52" fill="none" {...S} /><ellipse cx={-5} cy={-94} rx={54} ry={12} fill="#4a2a18" {...S} strokeWidth={6} /><path d={`M-20 -130q${16 * Math.sin(f * 0.15)} -34 0 -70M14 -130q${-16 * Math.sin(f * 0.15)} -34 0 -70`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} /></g>
    </Layer>
  </Wrap>
);

/** 5: dapur */
export const Dapur: React.FC<LocProps> = ({ f, cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.6}>
      <rect x={-300} y={-200} width={1700} height={1300} fill="#efe0b6" />
      {range(9).map((r) => range(16).map((c) => (<rect key={`${r}-${c}`} x={-280 + c * 104} y={560 + r * 62} width={98} height={56} fill={(r + c) % 5 ? '#d5e4df' : '#8fc0b8'} />)))}
      <Window x={90} y={120} w={330} h={330} curtain="#d9674a" />
      <rect x={560} y={330} width={560} height={26} fill="#7a4a26" {...S} />
      {[[620, '#c93a2a', 52], [760, '#8d969b', 64], [920, '#3f6f9a', 56]].map(([x, c, r], i) => (<g key={i}><path d={`M${x} 356v40`} {...S} /><circle cx={x as number} cy={396 + (r as number)} r={r as number} fill={c as string} {...S} /><path d={`M${(x as number) - 24} ${380 + (r as number)}q10 -22 30 -22`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.6} /></g>))}
      {[600, 700, 800, 900, 1000].map((x, i) => (<path key={x} d={`M${x} 330v-${70 + (i % 2) * 24}h64v${70 + (i % 2) * 24}Z`} fill={['#e8b53a', '#f6f1e2', '#4f9a4a'][i % 3]} {...S} strokeWidth={7} />))}
      <rect x={-300} y={1010} width={1700} height={54} fill="#6d4a35" {...S} />
      <rect x={-300} y={1064} width={1700} height={1200} fill="#d9b06c" />
      {range(6).map((i) => (<g key={i}><rect x={-220 + i * 260} y={1090} width={236} height={400} rx={10} fill="#e4c07f" {...S} /><circle cx={-14 + i * 260} cy={1180} r={13} fill="#6d4a35" /></g>))}
      <g transform="translate(900 1010)"><rect x={-170} y={-60} width={340} height={60} rx={10} fill="#8d969b" {...S} /><path d="M-90 -70C-110 -190 90 -190 70 -70Z" fill="#c93a2a" {...S} /><path d="M70 -110l62 -44M-60 -160q50 -70 110 0" fill="none" {...S} strokeWidth={13} />{range(3).map((i) => { const t = (f / 40 + i / 3) % 1; return <circle key={i} cx={140 + t * 40} cy={-170 - t * 130} r={16 + t * 34} fill="#fff" opacity={0.55 * (1 - t)} />; })}</g>
    </Layer>
  </Wrap>
);

/** 6: ruang koleksi / lab ular */
export const Lab: React.FC<LocProps> = ({ f, cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.5}>
      <defs><linearGradient id="labw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12333c" /><stop offset="1" stopColor="#1f5058" /></linearGradient></defs>
      <rect x={-300} y={-200} width={1700} height={1400} fill="url(#labw)" />
      {[430, 760].map((y, r) => (
        <g key={y}>
          {range(6).map((i) => { const x = -60 + i * 210 + r * 60; return (
            <g key={i}><rect x={x} y={y - 210} width={136} height={210} rx={22} fill={['#6fae8a', '#b8a24a', '#5c93ad'][(i + r) % 3]} opacity={0.85} {...S} />
              <path d={`M${x + 36} ${y - 30}C${x + 120} ${y - 40} ${x + 116} ${y - 90} ${x + 66} ${y - 84}C${x + 20} ${y - 80} ${x + 26} ${y - 140} ${x + 80} ${y - 138 + Math.sin(f * 0.06 + i) * 4}`} fill="none" stroke={INK} strokeWidth={25} strokeLinecap="round" /><path d={`M${x + 36} ${y - 30}C${x + 120} ${y - 40} ${x + 116} ${y - 90} ${x + 66} ${y - 84}C${x + 20} ${y - 80} ${x + 26} ${y - 140} ${x + 80} ${y - 138 + Math.sin(f * 0.06 + i) * 4}`} fill="none" stroke="#d9cfa4" strokeWidth={13} strokeLinecap="round" />
              <rect x={x - 6} y={y - 236} width={148} height={38} rx={8} fill="#39474d" {...S} /><path d={`M${x + 18} ${y - 180}v130`} stroke="#fff" strokeWidth={10} opacity={0.4} /></g>); })}
          <rect x={-300} y={y} width={1700} height={32} fill="#5a3a22" {...S} />
        </g>
      ))}
      <path d="M540 -200L60 1300H1020Z" fill="#fff4c4" opacity={0.13} />
      <rect x={-300} y={1190} width={1700} height={70} fill="#6d4a35" {...S} /><rect x={-300} y={1260} width={1700} height={1000} fill="#3a271b" />
    </Layer>
  </Wrap>
);

/** 7: puskesmas, meja stainless */
export const Klinik: React.FC<LocProps> = ({ cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.6}>
      <rect x={-300} y={-200} width={1700} height={1300} fill="#cfe6dd" />
      <rect x={-300} y={620} width={1700} height={500} fill="#8fc3b3" /><path d="M-300 620H1400" {...S} />
      <path d="M440 60H1300" {...S} strokeWidth={14} />
      {range(8).map((i) => (<path key={i} d={`M${480 + i * 96} 66q48 26 96 0V880q-48 26 -96 0Z`} fill={i % 2 ? '#5fa7c4' : '#78bbd4'} {...S} strokeWidth={7} />))}
      <g transform="translate(200 900)"><rect x={-90} y={-170} width={180} height={170} rx={14} fill="#f6f1e2" {...S} /><rect x={-60} y={-206} width={120} height={40} rx={8} fill="#c93a2a" {...S} /><path d="M-50 -90H50M-50 -50H30" stroke={INK} strokeWidth={9} opacity={0.5} /></g>
      <rect x={-300} y={900} width={1700} height={130} fill="#eef4f2" {...S} />
    </Layer>
    <Layer cam={cam} depth={1}>
      <defs><linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d5dde0" /><stop offset=".45" stopColor="#a9b5ba" /><stop offset="1" stopColor="#7e8b91" /></linearGradient></defs>
      <rect x={-600} y={1030} width={2400} height={1500} fill="url(#steel)" {...S} />
      {range(7).map((i) => (<path key={i} d={`M${-300 + i * 230} 1034L${-560 + i * 330} 2300`} stroke="#fff" strokeWidth={i % 2 ? 10 : 34} opacity={0.16} />))}
    </Layer>
  </Wrap>
);

/** 11B: ruang tamu */
export const RuangTamu: React.FC<LocProps> = ({ cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.6}>
      <rect x={-300} y={-200} width={1700} height={1300} fill="#8fb39a" />
      {range(24).map((i) => (<path key={i} d={`M${-300 + i * 74} -200V1040`} stroke="#7ea189" strokeWidth={22} />))}
      <Window x={20} y={240} w={330} h={400} curtain="#c9553f" />
      
      <rect x={-300} y={990} width={1700} height={52} fill="#f3ead2" {...S} />
      <Floor a="#b9793f" b="#a3672f" />
      <g><path d="M560 760Q560 690 640 690H1180Q1260 690 1260 760V1000H560Z" fill="#3f6f9a" {...S} /><path d="M910 700V900" {...S} /><rect x={520} y={860} width={760} height={190} rx={40} fill="#4d83b3" {...S} /><rect x={490} y={800} width={110} height={270} rx={46} fill="#3f6f9a" {...S} /></g>
      <g transform="translate(110 1080)"><path d="M-50 0h100l-16 120h-68Z" fill="#c9693a" {...S} />{[-60, -25, 15, 55].map((a) => (<path key={a} transform={`rotate(${a})`} d="M0 0C-50 -90 -40 -190 0 -240C40 -190 50 -90 0 0Z" fill={a % 2 ? '#41692f' : '#6f9a45'} {...S} strokeWidth={7} />))}</g>
    </Layer>
  </Wrap>
);

/** 11C: garasi pos damkar */
export const PosDamkar: React.FC<LocProps> = ({ f, cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.6}>
      <rect x={-300} y={-200} width={1700} height={1300} fill="#cfc4ae" />
      {range(14).map((r) => range(13).map((c) => (<rect key={`${r}-${c}`} x={-300 + c * 140 + (r % 2) * 70} y={-200 + r * 60} width={132} height={52} fill="#b9ab90" opacity={0.5} />)))}
      <rect x={60} y={300} width={1100} height={800} fill="#2d3338" {...S} strokeWidth={14} />
      <rect x={240} y={110} width={640} height={136} rx={16} fill="#d8321f" {...S} /><text x={560} y={212} textAnchor="middle" fontFamily="InterSub" fontWeight={700} fontSize={104} fill="#fff" letterSpacing={6}>DAMKAR</text>
      <Floor a="#8b9197" b="#7b8187" />
      <g {...S}>
        <rect x={150} y={470} width={920} height={560} rx={40} fill="#d8321f" /><rect x={210} y={530} width={800} height={220} rx={22} fill="#9fd0de" /><path d="M610 530V750M270 720L400 560" />
        <rect x={330} y={400} width={560} height={64} rx={20} fill="#39474d" />
        {[380, 720].map((x, i) => (<rect key={x} x={x} y={410} width={120} height={44} rx={14} fill={Math.sin(f * 0.5 + i * 3.1) > 0 ? '#5fb4ff' : '#2a5f94'} />))}
        <rect x={150} y={800} width={920} height={50} fill="#f6f1e2" /><rect x={420} y={880} width={380} height={110} fill="#8d969b" /><path d="M430 915H790M430 950H790" strokeWidth={7} />
        {[250, 970].map((x) => (<circle key={x} cx={x} cy={920} r={46} fill="#ffe98a" />))}
        <rect x={120} y={1020} width={980} height={50} rx={14} fill="#c3cbcf" /><rect x={190} y={1060} width={150} height={90} rx={20} fill="#1c1a18" /><rect x={880} y={1060} width={150} height={90} rx={20} fill="#1c1a18" />
      </g>
    </Layer>
  </Wrap>
);

/** 3B + 8: sawah. n = 0 siang, 1 malam */
export const Sawah: React.FC<LocProps & { n?: number }> = ({ f, cam, blur, n = 0 }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.12}>
      <defs>
        <linearGradient id="sw1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f97cc" /><stop offset=".8" stopColor="#d6ebdd" /></linearGradient>
        <linearGradient id="sw2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1230" /><stop offset=".8" stopColor="#4a669c" /></linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1700} height={1500} fill="url(#sw1)" /><rect x={-300} y={-300} width={1700} height={1500} fill="url(#sw2)" opacity={n} />
      {range(30).map((i) => (<circle key={i} cx={random(`p${i}`) * 1080} cy={random(`q${i}`) * 700} r={2 + random(`r${i}`) * 3} fill="#fff" opacity={n * 0.8} />))}
      <circle cx={860} cy={300 + n * 700} r={74} fill="#fff1b0" opacity={1 - n} /><g opacity={n}><circle cx={220} cy={280} r={80} fill="#f4f0d6" /><circle cx={194} cy={262} r={15} fill="#d8d3b4" /><circle cx={244} cy={306} r={20} fill="#d8d3b4" /></g>
      {[[120, 520, 0.8], [620, 210, 1.1]].map(([x, y, s], i) => (<g key={i} opacity={1 - n * 0.75} transform={`translate(${x + f * 0.4} ${y}) scale(${s})`}><Puff sw={0} base="#cfdde0" light="#ffffff" c={[[0, 0, 54], [70, -34, 70], [150, -8, 60], [214, 10, 40], [-54, 14, 34]]} /></g>))}
    </Layer>
    <Layer cam={cam} depth={0.3}><path d="M-300 1060V820L40 640L260 780L470 560Q520 520 570 560L820 800L1040 690L1400 860V1060Z" fill="#6c94a0" /><path d="M470 560Q520 520 570 560L610 600L550 590L500 610L450 582Z" fill="#dfeaea" /></Layer>
    <Layer cam={cam} depth={0.6}>
      <Puff base="#2f6135" light="#4f8c45" c={range(13).map((i) => [-60 + i * 100, 900 + (i % 2) * 16, 62 + (i % 3) * 10] as [number, number, number])} />
      {range(4).map((k) => { const y = 910 + k * 52; return <g key={k}><path d={`M-300 ${y}Q${300 + k * 90} ${y - 26} 1400 ${y + 6}V${y + 90}H-300Z`} fill={k % 2 ? '#7fb648' : '#94c654'} {...S} strokeWidth={7} />{range(46).map((i) => (<path key={i} d={`M${-190 + i * 32} ${y + 34}l-7 -22M${-190 + i * 32} ${y + 34}l7 -24`} stroke="#3d7a2c" strokeWidth={5} />))}</g>; })}
      <g transform="translate(180 930)" {...S}><path d="M-90 0V-150M90 0V-150M-90 -50H90" strokeWidth={15} /><rect x={-104} y={-64} width={208} height={24} fill="#a9743f" /><path d="M-160 -130L0 -270L160 -130Z" fill="#c79a4e" /><path d="M-110 -140L0 -250M-40 -136L0 -250M50 -136L0 -250" strokeWidth={5} opacity={0.6} /></g>
    </Layer>
    <Layer cam={cam} depth={1}>
      <path d="M-500 1106Q300 1080 1600 1110V2500H-500Z" fill="#b98a55" {...S} /><path d="M-500 1500Q400 1470 1600 1520V2500H-500Z" fill="#9c6f40" opacity={0.6} />
      {range(60).map((i) => { const y = 1150 + random(`sy${i}`) * 780; const x = -150 + random(`sx${i}`) * 1380; return i % 3 ? <path key={i} d={`M${x} ${y}h${30 + (y - 1100) * 0.05}`} stroke={INK} strokeWidth={5} opacity={0.22} strokeLinecap="round" /> : <path key={i} d={`M${x - 20} ${y}l-8 -34l16 24l6 -44l10 42l16 -30l-2 42Z`} fill="#7fb648" {...S} strokeWidth={6} />; })}
    </Layer>
    <AbsoluteFill style={{ background: '#3c55a8', mixBlendMode: 'multiply', opacity: n * 0.62 }} />
  </Wrap>
);

/** 4 + 12A: kebun bambu waktu senja */
export const Bambu: React.FC<LocProps> = ({ f, cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.15}>
      <defs><linearGradient id="bb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c1836" /><stop offset=".45" stopColor="#a83c3c" /><stop offset="1" stopColor="#ffb050" /></linearGradient><radialGradient id="bbs"><stop offset="0" stopColor="#fff2c0" /><stop offset=".3" stopColor="#ffce70" stopOpacity=".6" /><stop offset="1" stopColor="#ffce70" stopOpacity="0" /></radialGradient></defs>
      <rect x={-300} y={-300} width={1700} height={1500} fill="url(#bb)" /><circle cx={620} cy={760} r={430} fill="url(#bbs)" />
    </Layer>
    {[0.35, 0.75].map((d, L) => (
      <Layer key={d} cam={cam} depth={d}>
        {range(L ? 8 : 16).map((i) => {
          const x = -120 + i * (L ? 178 : 86) + random(`b${L}${i}`) * 40; const w = L ? 46 : 24; const c = L ? ['#4d5a2c', '#6e7a38'] : ['#59343a', '#74484a'];
          return <g key={i} transform={`rotate(${(random(`a${L}${i}`) - 0.5) * 7 + Math.sin(f * 0.04 + i) * 0.5} ${x} 1080)`}>
            <rect x={x} y={-300} width={w} height={1400} fill={c[0]} {...(L ? S : { stroke: 'none' })} /><rect x={x + 7} y={-300} width={w * 0.3} height={1400} fill={c[1]} />
            {range(9).map((k) => (<path key={k} d={`M${x - 5} ${-160 + k * 150 + (i % 3) * 40}h${w + 10}`} stroke={L ? INK : '#3c2028'} strokeWidth={L ? 9 : 6} />))}
            {range(L ? 5 : 3).map((k) => (<path key={k} transform={`translate(${x + w / 2} ${60 + k * 170 + (i % 2) * 60}) rotate(${(k % 2 ? 20 : 150) + i * 7})`} d="M0 0Q70 -34 160 6Q70 26 0 0ZM10 0Q60 50 130 66Q50 60 10 0Z" fill={L ? '#4c5c28' : '#5e3638'} {...(L ? { ...S, strokeWidth: 5 } : {})} />))}
          </g>;
        })}
      </Layer>
    ))}
    <Layer cam={cam} depth={1}>
      <defs><linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a4633a" /><stop offset="1" stopColor="#4d2a1c" /></linearGradient></defs>
      <path d="M-500 1050Q300 1024 1600 1046V2500H-500Z" fill="url(#bg2)" {...S} />
      {range(70).map((i) => (<path key={i} transform={`translate(${-150 + random(`lx${i}`) * 1380} ${1080 + random(`ly${i}`) * 820}) rotate(${random(`lr${i}`) * 360})`} d="M-26 0Q0 -13 30 0Q0 11 -26 0Z" fill={['#c98a3c', '#8a5a2c', '#6d6a30'][i % 3]} stroke={INK} strokeWidth={4} />))}
    </Layer>
  </Wrap>
);

/** 10: semak hutan */
export const Hutan: React.FC<LocProps> = ({ f, cam, blur }) => (
  <Wrap blur={blur}>
    <Layer cam={cam} depth={0.15}>
      <defs><linearGradient id="ht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c4a3c" /><stop offset=".6" stopColor="#5f9a6a" /><stop offset="1" stopColor="#b9d68a" /></linearGradient></defs>
      <rect x={-300} y={-300} width={1700} height={1500} fill="url(#ht)" />
      {range(9).map((i) => (<rect key={i} x={-80 + i * 140} y={-300} width={34 + (i % 3) * 14} height={1400} fill="#3c7258" opacity={0.7} />))}
    </Layer>
    <Layer cam={cam} depth={0.5}>
      {[-40, 330, 900].map((x, i) => (<g key={x}><path d={`M${x} 1090C${x + 30} 700 ${x + 14} 200 ${x - 10} -300H${x + 150}C${x + 130} 200 ${x + 120} 700 ${x + 190} 1090Z`} fill={i % 2 ? '#6d4e34' : '#5d432e'} {...S} strokeWidth={11} />{range(9).map((k) => (<path key={k} d={`M${x + 40 + (k % 3) * 26} ${k * 120}q12 40 0 80`} stroke={INK} strokeWidth={6} opacity={0.45} fill="none" />))}</g>))}
      {[200, 640, 800].map((x, i) => (<path key={x} d={`M${x} -100Q${x + 40 + Math.sin(f * 0.05 + i) * 16} ${260 + i * 60} ${x - 10} ${520 + i * 70}`} stroke="#2f5a2c" strokeWidth={13} fill="none" strokeLinecap="round" />))}
      <Puff base="#24502f" light="#3f7a3c" c={range(12).map((i) => [-80 + i * 110, -30 + (i % 2) * 60, 130] as [number, number, number])} />
      <Puff base="#2c5c30" light="#4f8c3f" c={range(13).map((i) => [-90 + i * 104, 1020 + (i % 2) * 20, 78] as [number, number, number])} />
    </Layer>
    <Layer cam={cam} depth={1}>
      <path d="M-500 1070Q300 1040 1600 1066V2500H-500Z" fill="#5d5a34" {...S} />
      {range(54).map((i) => (<path key={i} transform={`translate(${-150 + random(`hx${i}`) * 1380} ${1100 + random(`hy${i}`) * 820}) rotate(${random(`hr${i}`) * 360})`} d="M-30 0Q0 -17 34 0Q0 15 -30 0Z" fill={['#a9783a', '#7a8a3c', '#4a4a26'][i % 3]} stroke={INK} strokeWidth={4} />))}
      {[[-10, 1130], [1050, 1150]].map(([x, y]) => (<g key={x} transform={`translate(${x} ${y})`}>{[-150, -120, -90, -60, -30].map((a) => (<path key={a} transform={`rotate(${a + Math.sin(f * 0.06 + a) * 2})`} d="M0 0C70 -44 190 -40 280 20C190 44 80 40 0 0Z" fill={a % 60 ? '#3f7a3c' : '#5c9a44'} {...S} strokeWidth={7} />))}</g>))}
    </Layer>
  </Wrap>
);

/** 10B: lantai hutan dilihat dari atas */
export const TanahAtas: React.FC<{ cam: Cam }> = ({ cam }) => (
  <Layer cam={cam} depth={1}>
    <defs><radialGradient id="ta"><stop offset="0" stopColor="#7c7440" /><stop offset="1" stopColor="#4a4526" /></radialGradient></defs>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#ta)" />
    {range(26).map((i) => (<ellipse key={i} cx={random(`ex${i}`) * 1200 - 60} cy={random(`ey${i}`) * 2000} rx={60 + random(`er${i}`) * 90} ry={34 + random(`es${i}`) * 40} fill={i % 2 ? '#5b6a34' : '#8a7c46'} opacity={0.5} />))}
    <path d="M-100 330C240 390 420 210 700 260S1040 120 1240 170" fill="none" stroke={INK} strokeWidth={54} /><path d="M-100 330C240 390 420 210 700 260S1040 120 1240 170" fill="none" stroke="#6d4e34" strokeWidth={38} /><path d="M-100 322C240 382 420 202 700 252S1040 112 1240 162" fill="none" stroke="#8d6a48" strokeWidth={9} />
    {range(110).map((i) => (<g key={i} transform={`translate(${random(`tx${i}`) * 1240 - 80} ${random(`ty${i}`) * 2060 - 60}) rotate(${random(`tr${i}`) * 360}) scale(${0.8 + random(`ts${i}`) * 0.9})`}><path d="M-46 0Q-10 -30 50 0Q-10 26 -46 0Z" fill={['#a9783a', '#7a8a3c', '#c08a40', '#4f6a30', '#8a5a2c'][i % 5]} stroke={INK} strokeWidth={5} /><path d="M-42 0H40" stroke={INK} strokeWidth={3} opacity={0.5} /></g>))}
    {[[60, 1780, 0], [1040, 1700, 200], [1020, 90, 120], [40, 60, 40]].map(([x, y, r]) => (<g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>{range(7).map((k) => (<path key={k} transform={`rotate(${k * 51})`} d="M0 0C60 -40 170 -36 230 0C170 36 60 40 0 0Z" fill={k % 2 ? '#3f7a3c' : '#5c9a44'} {...S} strokeWidth={7} />))}</g>))}
  </Layer>
);
