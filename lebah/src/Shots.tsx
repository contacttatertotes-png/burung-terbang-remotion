import React from 'react';
import { A, Awan, B, HIJAU, Kelapa, Kepala, Lebah, LebahJauh, Logo, Look, Papan, Pohon, range, rnd, Ruas, Rumpun, Tajuk, Telapak, Warung } from './kit';
import { Alang, DiAir, Frame, Jauh, Kepal, Kilau, Kolam, Lari, Orang, ORANYE, TOSCA } from './Scenes';

const JEANS: [string, string, string] = ['#51698a', '#3a4f6d', '#22324a'], KHAKI: [string, string, string] = ['#a08a68', '#7f6b4d', '#54452f'];
const siA = { l: A, baju: ORANYE, celana: JEANS, sepatu: '#3b2a22' }, siB = { l: B, baju: TOSCA, celana: KHAKI, sepatu: '#2f3438', kemeja: true, caping: true };
const RUMPUT = ['#4f8c38', '#b9d470', '#6fa844'];

const BALIK = ['nu', 'kw', 'ck', 'mk', 'sg', 'dp', 'tm', 'ig', 'ml', 'cv'];
/** Kampung pinggir kolam: h cakrawala, air = garis tepi kolam (kosong = tanpa kolam) */
const Kampung: React.FC<{ h: number; k: string; air?: number; awan?: boolean }> = ({ h, k, air, awan = true }) => (
  <g>
    <g transform={BALIK.includes(k) ? 'translate(1080 0) scale(-1 1)' : undefined}><Jauh h={h} k={k} />
    {awan && <><Awan k={`${k}a`} x={260} y={h * 0.3} s={0.95} /><Awan k={`${k}b`} x={850} y={h * 0.46} s={0.7} /></>}</g>
    <path d={`M0 ${h}H1080V1920H0Z`} fill="url(#tanah)" />
    <path d={`M360 ${h}L-60 1300H300L560 ${h}ZM700 ${h}L900 1300H1200L860 ${h}Z`} fill="#d3ec8a" opacity={0.22} />
    <Rumpun k={`${k}r`} n={44} x={[0, 1080]} y={[h + 60, air ? air - 30 : 1850]} h={[16, 44]} c={RUMPUT} />
    {!['dd', 'ig', 'lr'].includes(k) && [0, 1].map((i) => <Pohon key={i} k={`${k}b${i}`} x={i ? 1080 - rnd(`${k}m`, -40, 30) : rnd(`${k}n`, -40, 30)} y={h + rnd(`${k}o${i}`, 60, 110)} s={rnd(`${k}q${i}`, 1.15, 1.55)} />)}
    {air && <Kolam y={air} k={`${k}k`} />}
  </g>
);
const Kawanan: React.FC<{ k: string; n: number; x: [number, number]; y: [number, number]; s?: [number, number]; flip?: boolean; r?: [number, number] }> = ({ k, n, x, y, s = [1, 1.6], flip, r = [-25, 25] }) => (
  <g>{range(n).map((i) => <LebahJauh key={i} x={rnd(`${k}x${i}`, ...x)} y={rnd(`${k}y${i}`, ...y)} s={rnd(`${k}s${i}`, ...s)} r={rnd(`${k}r${i}`, ...r)} flip={flip} />)}</g>
);
const Ciprat: React.FC<{ x: number; y: number; s: number; k: string }> = ({ x, y, s, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {range(15).map((i) => { const a = -1.25 + (i / 14) * 2.5, L = rnd(`${k}${i}`, 190, 400) * (1 - Math.abs(a) * 0.3), px = Math.sin(a) * L, py = -Math.cos(a) * L; return <path key={i} d={`M${px * 0.16 - 26} 6Q${px * 0.5 - 18} ${py * 0.65} ${px} ${py}Q${px * 0.5 + 22} ${py * 0.5} ${px * 0.16 + 26} 6Z`} fill={i % 3 ? '#d9f0f7' : '#9fd3ea'} opacity={0.9} />; })}
    {range(40).map((i) => { const a = rnd(`${k}q${i}`, -1.4, 1.4), L = rnd(`${k}w${i}`, 180, 470); return <circle key={i} cx={Math.sin(a) * L} cy={-Math.cos(a) * L} r={rnd(`${k}e${i}`, 4, 13)} fill="#eef9fc" />; })}
    {range(12).map((i) => <circle key={i} cx={-210 + i * 38} cy={6 + (i % 2) * 8} r={rnd(`${k}f${i}`, 22, 38)} fill="#f2fafc" />)}
  </g>
);
/** Pantulan gelap di air, dipakai pas pemandangan bawah air */
const BawahAir: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <defs><linearGradient id="dalam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fb9d2" /><stop offset=".35" stopColor="#2b86ab" /><stop offset="1" stopColor="#123f63" /></linearGradient></defs>
    <path d={`M0 ${y}Q135 ${y - 26} 270 ${y}T540 ${y}T810 ${y}T1080 ${y}V1920H0Z`} fill="url(#dalam)" />
    {range(5).map((i) => <path key={i} d={`M${120 + i * 210} ${y}L${-90 + i * 230} 1920H${90 + i * 250}L${190 + i * 210} ${y}Z`} fill="#d7f3f3" opacity={0.1} />)}
    <path d={`M0 ${y}Q135 ${y - 26} 270 ${y}T540 ${y}T810 ${y}T1080 ${y}`} stroke="#eefafc" strokeWidth={9} fill="none" />
    <path d={`M0 ${y + 22}Q135 ${y - 4} 270 ${y + 22}T540 ${y + 22}T810 ${y + 22}T1080 ${y + 22}`} stroke="#aee0ea" strokeWidth={5} fill="none" opacity={0.7} />
  </g>
);
const Gelembung: React.FC<{ k: string; n: number; x: [number, number]; y: [number, number] }> = ({ k, n, x, y }) => (
  <g fill="#dff4f8" fillOpacity={0.35} stroke="#eefafc" strokeWidth={3}>{range(n).map((i) => <circle key={i} cx={rnd(`${k}x${i}`, ...x)} cy={rnd(`${k}y${i}`, ...y)} r={rnd(`${k}r${i}`, 6, 24)} />)}</g>
);
const Tulisan: React.FC<{ x: number; y: number; size: number; c?: string; children: string }> = ({ x, y, size, c = '#fad146', children }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={size} fill={c} stroke="#2a1a10" strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">{children}</text>
);
const Panah: React.FC<{ x: number; y: number; r: number; s?: number; c?: string }> = ({ x, y, r, s = 1, c = '#d8322a' }) => <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M-70-16H20V-46L84 0L20 46V16H-70Z" fill={c} stroke="#5d120e" strokeWidth={4} strokeLinejoin="round" />;
/** Orang duduk di pinggir kolam sambil mancing, menghadap depan */
const Mancing: React.FC<{ x: number; y: number; s: number; bengkak?: boolean; mata?: [number, number] }> = ({ x, y, s, bengkak, mata = [0, 0.4] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-6} rx={200} ry={30} fill="url(#bay)" />
    <path d="M150-250Q330-420 350-640" stroke="#6b4a22" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M350-640Q356-250 330 190" stroke="#f4f6ee" strokeWidth={2.4} fill="none" /><ellipse cx={330} cy={190} rx={12} ry={16} fill="#d8322a" /><path d="M318 190h24" stroke="#fff" strokeWidth={6} />
    <g transform="translate(0 330)"><Orang {...siA} x={0} y={0} s={1} mulut="senyum" mata={mata} tanpaKaki bengkak={bengkak} lengan={[{ e: [-128, -490], w: [-52, -424], t: 'none' }, { e: [140, -500], w: [112, -424], t: 'none' }]} /></g>
    {[-1, 1].map((k) => <g key={k}><Ruas a={[k * 40, -52]} b={[k * 104, -36]} r={[46, 40]} c={JEANS[0]} d={JEANS[1]} o={JEANS[2]} /><Ruas a={[k * 104, -36]} b={[k * 92, 118]} r={[40, 27]} c={JEANS[0]} d={JEANS[1]} o={JEANS[2]} datar /><path d={`M${k * 92 - 30} 146V126Q${k * 92} 104 ${k * 92 + 30} 126V146Z`} fill="#3b2a22" /><path d={`M${k * 92 - 32} 142H${k * 92 + 32}V156H${k * 92 - 32}Z`} fill="#efe9dc" /></g>)}
    <path d="M-60-104L152-252" stroke="#3a2412" strokeWidth={13} strokeLinecap="round" /><Kepal x={-46} y={-100} r={-30} l={A} /><Kepal x={106} y={-216} r={-35} l={A} />
  </g>
);

// 1B: dua muka kaget
export const Kaget: React.FC = () => (
  <Frame>
    <Kampung h={760} k="kg" /><Kelapa k="kgp" x={540} y={800} s={0.9} pucat />
    <Orang {...siA} x={286} y={1960} s={1.65} mata={[0.6, 0.7]} hadap={0.5} /><Orang {...siB} x={812} y={1990} s={1.65} mata={[-0.6, 0.7]} hadap={-0.5} lengan={[{ e: [-130, -520], w: [-120, -600], r: 6 }, { e: [132, -500], w: [126, -610], r: 4 }]} />
    <path d="M556 962L738 846M566 1010L700 980" stroke="none" /><Kawanan k="kgl" n={8} x={[140, 960]} y={[290, 560]} s={[1.2, 2]} />
    <Lebah k="kg1" x={560} y={520} s={1.5} r={8} flip />
  </Frame>
);
// 2: nyebur
export const Nyebur: React.FC = () => (
  <Frame>
    <Kampung h={620} k="ny" air={900} /><Warung x={860} y={810} s={0.6} />
    <Ciprat x={440} y={1150} s={1.18} k="cy" />
    <g transform="translate(440 1130)">
      {[[-1, -26], [1, 20]].map(([k, r]) => <g key={k} transform={`translate(${k * 34} 0) rotate(${r * 0.8})`}><Ruas a={[0, 6]} b={[0, -170]} r={[46, 36]} c={JEANS[0]} d={JEANS[1]} o={JEANS[2]} datar /><Ruas a={[0, -170]} b={[k * 26, -320]} r={[36, 27]} c={JEANS[0]} d={JEANS[1]} o={JEANS[2]} datar /><g transform={`translate(${k * 26} -330) rotate(${180 + k * 8})`}><path d="M-34-14Q-30-40 0-40T34-14V8H-34Z" fill="#3b2a22" /><path d="M-36 4H36V18H-36Z" fill="#efe9dc" /></g></g>)}
    </g>
    <g>{range(13).map((i) => <circle key={i} cx={200 + i * 40} cy={1158 + (i % 2) * 10} r={rnd(`nb${i}`, 28, 46)} fill="#f2fafc" />)}</g>
    <g fill="none" stroke="#e3f3f7"><ellipse cx={440} cy={1185} rx={390} ry={62} strokeWidth={6} opacity={0.7} /><ellipse cx={440} cy={1190} rx={500} ry={86} strokeWidth={4} opacity={0.4} /></g>
    <Kawanan k="nyl" n={14} x={[620, 1040]} y={[520, 1010]} s={[1.1, 1.8]} r={[-30, 5]} /><Lebah k="ny1" x={790} y={960} s={1.25} r={-14} />
  </Frame>
);
// 3: lari ke warung
export const KeWarung: React.FC = () => (
  <Frame>
    <Kampung h={640} k="kw" /><Pohon k="kwp" x={70} y={860} s={1.05} />
    <path d="M0 1130Q500 1080 1080 900V1010Q560 1230 0 1290Z" fill="#c9a66c" /><Warung x={890} y={930} s={0.92} />
    <Lari {...siB} x={450} y={1190} s={0.86} mulut="teriak" />
    <g>{range(7).map((i) => <circle key={i} cx={rnd(`kd${i}`, 230, 400)} cy={rnd(`ke${i}`, 1140, 1200)} r={rnd(`kf${i}`, 24, 48)} fill="url(#debu)" />)}</g>
    <Kawanan k="kwl" n={12} x={[20, 290]} y={[520, 960]} s={[1.1, 1.8]} flip /><Lebah k="kw1" x={180} y={760} s={1.25} flip r={-6} />
  </Frame>
);
// 4A: ngeledek dari air
export const Ledek: React.FC = () => (
  <Frame>
    <Kampung h={560} k="ld" air={880} /><Kelapa k="ldp" x={150} y={760} s={1.2} />
    <Lari {...siB} x={880} y={850} s={0.34} />
    <DiAir mulut="teriak" mata={[0.7, -0.1]} />
    <Ruas a={[770, 1250]} b={[850, 1090]} r={[34, 27]} c={A.skin} d={A.skinD} o={A.tepi} /><g transform="translate(856 1064) scale(1.7) rotate(16)"><path d="M-13 6L-18-14Q-16-26-6-26L-4-70Q2-78 8-70L8-26Q18-24 18-12L13 6Z" fill={A.skinL} stroke={A.tepi} strokeWidth={1.4} /><path d="M8-20V-4M13-20V-6" stroke={A.tepi} strokeWidth={1.6} /></g><ellipse cx={770} cy={1250} rx={70} ry={14} fill="none" stroke="#f3fafb" strokeWidth={5} />
    <Kawanan k="ldl" n={8} x={[60, 400]} y={[330, 700]} />
    <g stroke="#fff3c4" strokeWidth={11} strokeLinecap="round"><path d="M740 960L800 930M752 1010L820 1008M300 960L250 925" /></g>
  </Frame>
);
// 4B: khayalan lebah berenang
export const Berenang: React.FC = () => (
  <Frame>
    <rect width={1080} height={1920} fill="#cfe9ea" /><BawahAir y={560} />
    <Awan k="bra" x={250} y={250} s={0.9} /><Awan k="brb" x={820} y={330} s={0.75} />
    <Gelembung k="brg" n={22} x={[120, 960]} y={[640, 1200]} />
    <Lebah k="br1" x={540} y={950} s={4.3} r={34} />
    <g transform="translate(560 960) rotate(34)"><ellipse rx={96} ry={122} fill="none" stroke="#7d1f18" strokeWidth={60} /><ellipse rx={96} ry={122} fill="none" stroke="#e8533f" strokeWidth={54} /><ellipse rx={96} ry={122} fill="none" stroke="#fdf3e0" strokeWidth={54} strokeDasharray="58 58" /></g>
    <g stroke="#6b160f" strokeWidth={78} strokeLinecap="round" opacity={0.96}><path d="M812 660L960 808M960 660L812 808" /></g><g stroke="#d8322a" strokeWidth={60} strokeLinecap="round"><path d="M812 660L960 808M960 660L812 808" /></g>
  </Frame>
);
// 5A: tidak nengok
export const Cuek: React.FC = () => (
  <Frame>
    <Kampung h={650} k="ck" /><path d="M0 800Q180 770 420 800T700 850Q420 900 0 880Z" fill="#6a5230" /><path d="M0 812Q180 782 400 810T670 850Q420 888 0 866Z" fill="url(#air)" />
    <g transform="translate(150 838) scale(.72)"><rect x={-16} y={-60} width={32} height={60} fill={A.skinD} /><path d="M-70 4Q-64-40-20-44H20Q64-40 70 4Z" fill={ORANYE[0]} /><g transform="translate(0 -110) scale(.8)"><Kepala l={A} mulut="teriak" basah mata={[0.7, 0]} /></g><Ruas a={[78, -10]} b={[96, -120]} r={[17, 13]} c={A.skin} d={A.skinD} o={A.tepi} /><Telapak x={97} y={-126} r={10} l={A} /></g>
    <path d="M430 1920L590 800H680L980 1920Z" fill="#c9a66c" /><Rumpun k="ckr" n={16} x={[0, 1080]} y={[1000, 1880]} h={[40, 90]} c={RUMPUT} />
    <Orang {...siB} x={640} y={1300} s={1.02} mulut="datar" mata={[0, 0]} lari lengan={[{ e: [-140, -500], w: [-46, -476], r: 60, t: 'kepal' }, { e: [136, -480], w: [116, -400], r: 0, t: 'kepal' }]} />
    <Kawanan k="ckl" n={10} x={[330, 1000]} y={[250, 480]} s={[0.9, 1.5]} />
  </Frame>
);
// 5B: pintu ditutup
export const Tutup: React.FC = () => (
  <Frame>
    <Kampung h={700} k="tt" /><Warung x={560} y={1210} s={2.25} tutup><rect x={-160} y={-200} width={200} height={120} fill="#2a1f1a" opacity={0.55} /></Warung>
    <g transform="translate(560 1210) scale(2.25)"><path d="M100-104L128-96" stroke="none" /></g>
    <Papan x={318} y={680} s={0.9} r={2} />
    <g stroke="#fff3c4" strokeWidth={13} strokeLinecap="round"><path d="M706 760L660 724M700 960H640M706 1150L660 1184M930 740L980 700M940 960H1000M932 1150L984 1190" /></g>
    <Lebah k="tt1" x={930} y={870} s={1.6} r={16} /><Lebah k="tt2" x={646} y={1070} s={1.4} r={-6} flip /><Lebah k="tt3" x={870} y={1080} s={1.25} r={34} />
    <Kawanan k="ttl" n={9} x={[560, 1040]} y={[240, 470]} s={[1.4, 2.2]} />
  </Frame>
);
// 6: nahan napas di dalam air
export const NahanNapas: React.FC = () => (
  <Frame>
    <rect width={1080} height={700} fill="url(#langit)" /><Awan k="na" x={800} y={150} s={0.8} />
    <BawahAir y={440} /><Kawanan k="nal" n={18} x={[80, 1000]} y={[120, 380]} s={[1.5, 2.4]} r={[-15, 15]} /><Lebah k="na1" x={330} y={300} s={1.3} flip r={18} /><Lebah k="na2" x={760} y={310} s={1.3} r={-18} />
    {range(9).map((i) => <path key={i} d={`M${rnd(`gg${i}`, 0, 1080)} 1920q${rnd(`gh${i}`, -60, 60)} -200 ${rnd(`gi${i}`, -30, 30)} -${rnd(`gj${i}`, 340, 620)}`} stroke={['#2f6d52', '#3f8560'][i % 2]} strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.8} />)}
    <g transform="translate(540 1400)">
      <Orang {...siA} x={0} y={260} s={1.1} mulut="kembung" mata={[0, -0.9]} lengan={[{ e: [-150, -500], w: [-46, -640], r: 60, t: 'none' }, { e: [160, -520], w: [212, -430], r: 130 }]} />
      <g transform="translate(-10 -520)"><Telapak x={-34} y={92} r={14} l={A} /></g>
    </g>
    <Gelembung k="ng" n={18} x={[420, 700]} y={[480, 700]} />
    <rect y={440} width={1080} height={1480} fill="#1b6d94" opacity={0.2} />
  </Frame>
);
// 7A: dari atas, kepala kecil dikepung
export const DariAtas: React.FC = () => (
  <Frame>
    <rect width={1080} height={1920} fill="url(#tanah)" /><Rumpun k="da" n={50} x={[0, 1080]} y={[40, 1900]} h={[20, 50]} c={RUMPUT} />
    <path d="M90 420C260 220 760 200 960 400S1060 1240 900 1500S260 1640 110 1400S-40 640 90 420Z" fill="#6a5230" /><path d="M112 440C270 250 750 228 940 416S1036 1226 884 1474S274 1606 134 1382S-14 640 112 440Z" fill="url(#air)" /><Kilau k="dak" n={34} y={[420, 1500]} />
    <g fill="none" stroke="#e3f3f7">{[110, 180, 260, 350].map((r, i) => <circle key={r} cx={540} cy={880} r={r} strokeWidth={8 - i * 1.6} opacity={0.9 - i * 0.2} />)}</g>
    <ellipse cx={540} cy={896} rx={118} ry={62} fill={ORANYE[0]} stroke={ORANYE[3]} strokeWidth={3} /><ellipse cx={478} cy={872} rx={13} ry={20} fill={A.skin} /><ellipse cx={602} cy={872} rx={13} ry={20} fill={A.skinD} />
    <circle cx={540} cy={866} r={62} fill={A.hair} /><path d="M500 842Q540 806 584 840M508 868Q540 838 578 866M516 896Q542 872 570 892" stroke={A.hairL} strokeWidth={6} fill="none" strokeLinecap="round" />
    {range(26).map((i) => { const a = (i / 26) * 6.283, R = 330 + rnd(`dr${i}`, -70, 110), x = 540 + Math.cos(a) * R * 0.95, y = 830 + Math.sin(a) * R * 0.98; return y > 1230 ? null : <g key={i}><ellipse cx={x + 16} cy={y + 34} rx={24} ry={9} fill="#12385c" opacity={0.3} /><LebahJauh x={x} y={y} s={rnd(`ds${i}`, 1.7, 2.7)} r={(a * 180) / Math.PI} /></g>; })}
    <Tajuk k="daa" x={60} y={150} w={250} h={210} c={HIJAU} n={200} /><Tajuk k="dab" x={1040} y={1680} w={240} h={230} c={HIJAU} n={200} />
  </Frame>
);
// 8A: lebah dari dekat, di atas air
export const Makro: React.FC = () => (
  <Frame>
    <Kampung h={560} k="mk" air={820} /><path d="M0 0" /><ellipse cx={560} cy={1150} rx={300} ry={30} fill="#12385c" opacity={0.4} /><g fill="none" stroke="#e3f3f7" opacity={0.6}><ellipse cx={560} cy={1150} rx={360} ry={44} strokeWidth={4} /></g>
    <Lebah k="mk1" x={520} y={860} s={5} r={6} />
    <Kawanan k="mkl" n={6} x={[80, 1000]} y={[300, 520]} s={[1.4, 2]} />
  </Frame>
);
/** Papan kayu penjelasan dua tiang, kayak papan info di pinggir jalan */
const PapanInfo: React.FC<{ y: number; h: number; children: React.ReactNode }> = ({ y, h, children }) => (
  <g>
    <ellipse cx={540} cy={1300} rx={440} ry={36} fill="url(#bay)" />
    {[200, 820].map((x) => <g key={x}><rect x={x} y={y - 46} width={62} height={1300 - y + 46} rx={6} fill="#6e4526" /><rect x={x + 38} y={y - 46} width={24} height={1300 - y + 46} fill="#553319" /></g>)}
    <rect x={76} y={y} width={928} height={h} rx={10} fill="#b98a52" stroke="#5e3d1e" strokeWidth={5} />
    {range(5).map((i) => <g key={i}><path d={`M78 ${y + ((i + 1) * h) / 6}H1002`} stroke="#7f5a30" strokeWidth={5} opacity={i === 5 ? 0 : 1} /><path d={`M${120 + i * 90} ${y + (i + 0.45) * (h / 6)}q180-16 ${360 + i * 20} 4`} stroke="#9c7140" strokeWidth={4} fill="none" /></g>)}
    {[[104, y + 26], [976, y + 26], [104, y + h - 26], [976, y + h - 26]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={11} fill="#4d5257" /><circle cx={a - 3} cy={b - 3} r={4} fill="#aab0b4" /></g>)}
    {children}
  </g>
);
// 8B: nunggu, dijelasin di papan kayu
export const Nunggu: React.FC = () => (
  <Frame>
    <Kampung h={620} k="nu" />
    <PapanInfo y={290} h={860}>
      <g transform="translate(540 445) scale(.8)"><circle r={158} fill="#6e4726" /><circle r={138} fill="#fbf4e0" stroke="#4a2d15" strokeWidth={4} />{range(12).map((i) => <path key={i} d="M0-126V-106" transform={`rotate(${i * 30})`} stroke="#4a2d15" strokeWidth={i % 3 ? 5 : 10} />)}<path d="M0 0V-104A104 104 0 0 1 90 52Z" fill="#fad146" opacity={0.8} /><path d="M0 0L82 47" stroke="#d8322a" strokeWidth={9} strokeLinecap="round" /><path d="M0 0V-88" stroke="#33200f" strokeWidth={11} strokeLinecap="round" /><circle r={12} fill="#33200f" /></g>
      {[[270, 610, 8], [540, 668, -4], [810, 610, -8]].map(([x, y, r], i) => <Lebah key={i} k={`nu${i}`} x={x} y={y} s={1.55} r={r} flip={x < 540} />)}
      <clipPath id="airpapan"><path d="M130 790Q230 768 330 790T530 790T730 790T950 790V1110H130Z" /></clipPath>
      <g clipPath="url(#airpapan)"><rect x={130} y={740} width={820} height={380} fill="#3f93bd" /><path d="M130 960H950V1120H130Z" fill="#2b75a0" /><g transform="translate(540 1420) scale(.76)"><Orang {...siA} x={0} y={0} s={1} mulut="kembung" mata={[0, -0.9]} lengan={[{ e: [-152, -520], w: [-206, -440], r: -120 }, { e: [152, -520], w: [206, -440], r: 120 }]} /></g><Gelembung k="nug" n={7} x={[610, 670]} y={[815, 900]} /></g>
      <path d="M130 790Q230 768 330 790T530 790T730 790T950 790" stroke="#eefafc" strokeWidth={9} fill="none" /><path d="M130 790V1110H950V790" fill="none" stroke="#24587a" strokeWidth={5} />
    </PapanInfo>
    <Rumpun k="nur" n={26} x={[90, 990]} y={[1270, 1330]} h={[50, 110]} c={RUMPUT} />
  </Frame>
);
// 9: muka jadi sasaran
export const Sasaran: React.FC = () => (
  <Frame>
    <Kampung h={500} k="ss" air={800} />
    <DiAir mulut="meringis" mata={[0, 0.2]} />
    <g fill="none"><circle cx={540} cy={1020} r={250} stroke="#5d120e" strokeWidth={24} /><circle cx={540} cy={1020} r={250} stroke="#d8322a" strokeWidth={16} /><path d="M540 700V800M540 1240V1290M220 1020H320M760 1020H860" stroke="#d8322a" strokeWidth={18} strokeLinecap="round" /></g>
    <Lebah k="s1" x={190} y={780} s={1.7} r={36} flip /><Lebah k="s2" x={890} y={780} s={1.7} r={-36} /><Lebah k="s3" x={120} y={1090} s={1.4} r={-6} flip /><Lebah k="s4" x={960} y={1090} s={1.4} r={6} /><Lebah k="s5" x={400} y={560} s={1.4} r={62} flip /><Lebah k="s6" x={700} y={560} s={1.4} r={-62} />
    <Kawanan k="ssl" n={12} x={[60, 1020]} y={[230, 440]} />
  </Frame>
);
// 10A: sengat nempel, bau keluar
export const Sengat: React.FC = () => (
  <Frame>
    <Kampung h={520} k="sg" /><rect y={760} width={1080} height={1160} fill={A.skin} /><path d="M0 800Q300 740 560 800T1080 780V700H0Z" fill="#84bb48" /><path d="M0 800Q300 740 560 800T1080 780V1920H0Z" fill={A.skin} /><path d="M0 1010Q400 930 1080 1000V1920H0Z" fill={A.skinD} opacity={0.35} /><path d="M0 800Q300 740 560 800T1080 780" stroke={A.tepi} strokeWidth={5} fill="none" />
    {range(26).map((i) => <path key={i} d={`M${rnd(`hx${i}`, 0, 1080)} ${rnd(`hy${i}`, 860, 1800)}q16-40 44-54`} stroke={A.tepi} strokeWidth={3} fill="none" opacity={0.5} />)}
    <ellipse cx={520} cy={1080} rx={250} ry={110} fill="#d9694e" opacity={0.65} /><ellipse cx={520} cy={1066} rx={170} ry={72} fill="#e58a68" />
    <path d="M470 790Q520 770 560 800C600 850 580 920 548 960L526 1070L504 958C462 920 440 850 470 790Z" fill="#7a4a1c" stroke="#2b1708" strokeWidth={5} /><path d="M480 806Q520 790 548 814C574 860 560 900 540 926C500 920 470 870 480 806Z" fill="#c98a3a" /><path d="M508 960L526 1072L544 960Z" fill="#241207" />{[990, 1012, 1034].map((y) => <path key={y} d={`M${526 - (1072 - y) * 0.12} ${y}l-13-9M${526 + (1072 - y) * 0.12} ${y}l13-9`} stroke="#241207" strokeWidth={5} />)}
    {range(26).map((i) => { const u = i / 26; return <circle key={i} cx={530 + Math.sin(u * 9) * (50 + u * 190) + rnd(`bx${i}`, -40, 40)} cy={770 - u * 470} r={16 + u * 36} fill="#fad146" opacity={0.5 - u * 0.28} />; })}
    <Lebah k="sg1" x={840} y={640} s={2} r={-16} /><Lebah k="sg2" x={220} y={560} s={1.7} r={16} flip />
  </Frame>
);
// 10B: jalur bau manggil kawanan
export const Dipanggil: React.FC = () => (
  <Frame>
    <Kampung h={760} k="dp" /><Pohon k="dpp" x={930} y={1000} s={1.25} />
    <path d="M80 1240C260 1040 420 1120 560 900S820 640 1000 380" stroke="#fad146" strokeWidth={120} fill="none" opacity={0.3} strokeLinecap="round" /><path d="M80 1240C260 1040 420 1120 560 900S820 640 1000 380" stroke="#fdeaa0" strokeWidth={44} fill="none" opacity={0.5} strokeLinecap="round" strokeDasharray="4 74" />
    <Kawanan k="dpl" n={24} x={[560, 1060]} y={[240, 640]} s={[1.2, 2]} r={[-50, -20]} />
    {[[900, 520, 1.5], [720, 730, 1.9], [560, 940, 2.4], [300, 1080, 3]].map(([x, y, s], i) => <Lebah key={i} k={`dp${i}`} x={x} y={y} s={s} r={-34} />)}
  </Frame>
);
// 11: lari lurus, dari atas miring
export const Lurus: React.FC = () => (
  <Frame>
    <Kampung h={380} k="lr" /><path d="M430 380H610L1080 1920H0Z" fill="#c9a66c" /><path d="M430 380L0 1920H60L450 380ZM610 380L1080 1920H1020L590 380Z" fill="#a78549" opacity={0.6} />
    <Tajuk k="la" x={90} y={600} w={190} h={150} c={HIJAU} /><Tajuk k="lb" x={1000} y={580} w={180} h={150} c={HIJAU} />
    <path d="M540 1220V820" stroke="#7b5a10" strokeWidth={40} strokeLinecap="round" /><path d="M540 1220V820" stroke="#fad146" strokeWidth={28} strokeLinecap="round" strokeDasharray="56 52" /><path d="M540 1330L462 1218H618Z" fill="#fad146" stroke="#7b5a10" strokeWidth={6} strokeLinejoin="round" />
    <Orang {...siB} x={540} y={1130} s={0.86} mulut="datar" mata={[0, 0]} lari lengan={[{ e: [-140, -500], w: [-46, -476], r: 60, t: 'kepal' }, { e: [136, -480], w: [116, -400], t: 'kepal' }]} />
    <Kawanan k="lrl" n={16} x={[300, 780]} y={[190, 390]} s={[1, 1.7]} />
  </Frame>
);
// 12: baju buat nutup muka
export const TutupMuka: React.FC = () => (
  <Frame>
    <Kampung h={700} k="tm" /><Pohon k="tmp" x={130} y={900} s={1.1} />
    <g transform="translate(540 1880) scale(1.75)">
      <Ruas a={[-128, -560]} b={[-62, -690]} r={[24, 17]} c={A.skin} d={A.skinD} o={A.tepi} /><Ruas a={[128, -560]} b={[62, -690]} r={[24, 17]} c={A.skin} d={A.skinD} o={A.tepi} />
      <path d="M-92-330L-96 60H96L92-330L78-590Q70-640 34-650H-34Q-70-640-78-590Z" fill={ORANYE[0]} /><path d="M20-650H34Q70-640 78-590L92-330L96 60H46L40-330Q58-480 20-650Z" fill={ORANYE[2]} />
      <Ruas a={[-76, -594]} b={[-122, -566]} r={[36, 32]} c={ORANYE[0]} d={ORANYE[2]} o={ORANYE[3]} datar /><Ruas a={[76, -594]} b={[122, -566]} r={[36, 32]} c={ORANYE[0]} d={ORANYE[2]} o={ORANYE[3]} datar />
      <g transform="translate(0 -728) scale(.86)"><Kepala l={A} mulut="datar" mata={[0.2, 0]} /></g>
      <path d="M-62-712Q0-694 62-712L74-640Q60-600 0-596T-74-640Z" fill={ORANYE[0]} stroke={ORANYE[3]} strokeWidth={2} /><path d="M20-703Q44-706 62-712L74-640Q60-604 22-598Q36-650 20-703Z" fill={ORANYE[2]} /><path d="M-62-712Q0-694 62-712" stroke={ORANYE[1]} strokeWidth={7} fill="none" /><path d="M-40-690L-20-620M-8-690L-4-616M38-692L20-624" stroke={ORANYE[3]} strokeWidth={2.4} opacity={0.6} />
      <Kepal x={-60} y={-700} r={20} l={A} s={0.95} /><g transform="translate(60 -700) scale(-1 1)"><Kepal x={0} y={0} r={20} l={A} s={0.95} /></g>
    </g>
    <Lebah k="tm1" x={190} y={620} s={1.6} flip r={12} /><Lebah k="tm2" x={890} y={560} s={1.7} r={-12} /><Kawanan k="tml" n={8} x={[90, 1000]} y={[260, 480]} />
  </Frame>
);
const Mobil: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={300} ry={30} fill="url(#bay)" />
    <path d="M-262-34V-104Q-260-138-214-146L-134-160L-70-236Q-60-248-40-248H112Q134-248 148-232L204-154Q262-146 268-104V-34Z" fill="#c23b34" stroke="#5d120e" strokeWidth={3} /><path d="M-262-86H268V-34H-262Z" fill="#8f2622" /><path d="M-108-158L-60-218Q-54-226-42-226H16V-158ZM34-226H108Q120-226 128-214L168-158H34Z" fill="#23323c" /><path d="M-60-218L-90-160H-60L-26-226ZM60-226L40-160H64L92-226Z" fill="#7fa3b5" opacity={0.6} /><path d="M25-228V-44M-60-120" stroke="#5d120e" strokeWidth={3} /><path d="M42-134H72" stroke="#5d120e" strokeWidth={7} strokeLinecap="round" /><path d="M-262-112L-226-116V-90H-262Z" fill="#fff2c0" /><path d="M244-114H268V-90H244Z" fill="#ffb09c" />
    {[-162, 168].map((c) => <g key={c}><circle cx={c} cy={-34} r={46} fill="#1f1d1d" /><circle cx={c} cy={-34} r={25} fill="#c9cdd0" />{range(5).map((i) => <path key={i} d={`M${c}-34v-22`} transform={`rotate(${i * 72} ${c} -34)`} stroke="#6a7176" strokeWidth={6} />)}</g>)}
  </g>
);
// 13A: rumah atau mobil
export const RumahMobil: React.FC = () => (
  <Frame>
    <Kampung h={660} k="rm" /><path d="M0 1010H1080V1300H0Z" fill="#6f7276" /><path d="M0 1010H1080V1026H0ZM0 1284H1080V1300H0Z" fill="#a9a698" />
    <g transform="translate(290 1020)"><ellipse cx={0} cy={2} rx={290} ry={24} fill="url(#bay)" /><rect x={-230} y={-300} width={460} height={300} fill="#efe3c6" /><rect x={110} y={-300} width={120} height={300} fill="#c9b78f" opacity={0.6} /><path d="M-280-290L-190-450H190L280-290Z" fill="#b8634a" /><path d="M90-450H190L280-290H130Z" fill="#8f4532" />{range(4).map((i) => <path key={i} d={`M${-200 - i * 21} ${-432 + i * 38}H${200 + i * 21}`} stroke="#8f4532" strokeWidth={4} />)}<path d="M-44-210H50V0H-44Z" fill="#2c211b" stroke="#6b4a2b" strokeWidth={10} /><path d="M-44-210L-112-188V22L-44 0Z" fill="#7a9e92" stroke="#466a62" strokeWidth={4} />{[-196, 92].map((c) => <g key={c}><rect x={c} y={-210} width={86} height={104} fill="#4b7c91" stroke="#6b4a2b" strokeWidth={9} /><path d={`M${c + 43}-210V-106M${c}-158H${c + 86}`} stroke="#6b4a2b" strokeWidth={5} /></g>)}</g>
    <Mobil x={780} y={1220} s={0.92} />
    <Panah x={250} y={510} r={90} s={1.1} c="#fad146" /><Panah x={790} y={890} r={90} s={1.1} c="#fad146" />
    <Kawanan k="rml" n={10} x={[440, 1040]} y={[250, 620]} />
  </Frame>
);
// 13B: aman di dalam, lebah di balik kaca
export const DiDalam: React.FC = () => (
  <Frame>
    <rect width={1080} height={1920} fill="#d8c193" />{range(9).map((i) => <path key={i} d={`M${i * 135} 0V1330`} stroke="#c3a873" strokeWidth={5} />)}<rect y={1330} width={1080} height={590} fill="#8f6238" />{range(6).map((i) => <path key={i} d={`M0 ${1350 + i * 100}H1080`} stroke="#6f4825" strokeWidth={6} />)}
    <clipPath id="kaca"><rect x={400} y={300} width={600} height={560} /></clipPath><g clipPath="url(#kaca)"><g transform="translate(300 120) scale(.72)"><Kampung h={760} k="dd" /></g><Kawanan k="ddl" n={12} x={[430, 980]} y={[330, 820]} s={[1.2, 2]} /></g>
    <Lebah k="dd1" x={600} y={500} s={1.7} r={10} /><Lebah k="dd2" x={860} y={650} s={1.8} r={-8} flip />
    <path d="M430 860L640 300H720L510 860ZM760 860L970 300H1000V340L806 860Z" fill="#fff" opacity={0.17} /><rect x={400} y={300} width={600} height={560} fill="none" stroke="#7a5230" strokeWidth={34} /><path d="M700 300V860" stroke="#7a5230" strokeWidth={20} /><path d="M370 868H1030V908H370Z" fill="#8f6238" stroke="#5e3d20" strokeWidth={4} />
    <g transform="translate(196 300)"><path d="M0-40L-60 20M0-40L60 20" stroke="#5e4a30" strokeWidth={4} /><circle cy={-42} r={8} fill="#777" /><rect x={-126} y={16} width={252} height={372} rx={5} fill="#fffaf0" stroke="#b7a47c" strokeWidth={3} /><rect x={-126} y={16} width={252} height={226} fill="#1d2a26" /><Logo x={0} y={130} w={184} color="#ffffff" />{range(28).map((i) => <rect key={i} x={-108 + (i % 7) * 32} y={262 + Math.floor(i / 7) * 30} width={21} height={18} rx={3} fill={i % 7 === 0 ? '#c23b34' : '#8fa0a6'} />)}</g>
    <Orang {...siB} x={330} y={1790} s={1.28} mulut="senyum" mata={[0.8, -0.2]} hadap={0.8} lengan={[{ e: [-130, -470], w: [-30, -440], r: 10, t: 'kepal' }, { e: [126, -480], w: [30, -470], r: -10, t: 'kepal' }]} />
  </Frame>
);
// 14: IGD
export const Igd: React.FC = () => (
  <Frame>
    <Kampung h={640} k="ig" awan={false} /><path d="M0 1130H1080V1400H0Z" fill="#8b9094" /><path d="M0 1130H1080V1150H0Z" fill="#c4c7c4" />
    <g><rect x={330} y={360} width={820} height={780} fill="#f0f1ea" /><rect x={330} y={360} width={820} height={34} fill="#4f9d8f" />{[[380, 440], [900, 440]].map(([a, b]) => <g key={a}><rect x={a} y={b} width={130} height={100} fill="#5d8fa6" stroke="#b9c2bf" strokeWidth={9} /></g>)}<path d="M500 610H1010V660H500Z" fill="#c23b34" /><rect x={560} y={440} width={300} height={150} rx={10} fill="#c23b34" stroke="#7d1f18" strokeWidth={5} /><Tulisan x={710} y={555} size={108} c="#ffffff">IGD</Tulisan><path d="M560 680H960V1140H560Z" fill="#9cc4cf" stroke="#6e7f82" strokeWidth={12} /><path d="M760 680V1140" stroke="#6e7f82" strokeWidth={9} /><path d="M590 1130L700 690H740L640 1130ZM800 1130L900 690H930L850 1130Z" fill="#fff" opacity={0.3} /><path d="M984 800h26v-26h30v26h26v30h-26v26h-30v-26h-26z" fill="#c23b34" /></g>
    <Lari {...siB} x={440} y={1240} s={0.84} mulut="teriak" />
    <g transform="translate(200 1245) scale(.84)"><Orang {...siA} x={0} y={0} s={1} mulut="ngap" mata={[0.3, -0.3]} bengkak lari lengan={[{ e: [-126, -480], w: [-20, -556], r: 40, t: 'none' }, { e: [140, -500], w: [210, -470], r: 100 }]}><Telapak x={-22} y={-540} r={30} l={A} /></Orang></g>
  </Frame>
);
// 15A: selamat tapi bengkak
export const Selamat: React.FC = () => (
  <Frame>
    <Kampung h={680} k="sl" /><Warung x={880} y={960} s={0.95} />
    <Orang {...siB} x={800} y={1760} s={1.45} mulut="senyum" mata={[-0.7, 0]} hadap={-0.6} lengan={[{ e: [-150, -540], w: [-218, -575], t: 'none' }, { e: [128, -470], w: [118, -380], t: 'none' }]} />
    <Orang {...siA} x={370} y={1790} s={1.55} mulut="meringis" mata={[0.2, 0]} bengkak lengan={[{ e: [-140, -500], w: [-104, -600], t: 'none' }, { e: [124, -470], w: [112, -380], t: 'none' }]}>
      <g transform="translate(-104 -620)" fill={A.skinL} stroke={A.tepi} strokeWidth={1.5}><path d="M-20-12Q-20-24-8-24L-6-54Q2-64 9-54L8-24H14Q22-22 21-10V14Q20 24 8 24H-10Q-21 22-20 10Z" /><path d="M-20-8H4M-20 2H4M-20 12H4" fill="none" /></g>
    </Orang>
  </Frame>
);
// 15B: mancing lagi
export const MancingLagi: React.FC = () => (
  <Frame>
    <Kampung h={610} k="ml" air={1130} /><Kelapa k="mlp" x={130} y={820} s={1.3} /><Pohon k="mlt" x={950} y={840} s={1.1} />
    <Mancing x={470} y={1090} s={0.92} bengkak /><Alang k="mla" n={7} x={[0, 130]} y={1150} h={[80, 190]} /><Alang k="mlb" n={6} x={[960, 1080]} y={1150} h={[80, 170]} />
  </Frame>
);
// 16: punchline, kolam nempel warung
export const DekatWarung: React.FC = () => (
  <Frame>
    <Kampung h={520} k="dw" air={1150} /><Kelapa k="dwp" x={60} y={800} s={1.3} />
    <Warung x={620} y={1090} s={1.72}><rect x={-160} y={-200} width={200} height={120} fill="#54403a" /><g transform="translate(-24 -108) scale(.5)"><path d="M-92 120Q-92 66-34 60H34Q92 66 92 120Z" fill={TOSCA[0]} /><path d="M20 60H34Q92 66 92 120H20Z" fill={TOSCA[2]} /><g transform="translate(0 -22)"><Kepala l={B} mulut="senyum" mata={[-0.7, 0.5]} /></g></g></Warung>
    <Papan x={905} y={690} s={0.86} r={-2} />
    <Mancing x={270} y={1112} s={0.62} bengkak mata={[0.8, -0.3]} />
    <Lebah k="dw1" x={150} y={420} s={1.1} r={8} flip /><LebahJauh x={330} y={330} s={1.4} r={10} flip />
  </Frame>
);
export const SampulLatar: React.FC = () => (
  <Frame>
    <g transform="translate(0 260)"><rect y={-260} width={1080} height={300} fill="#5fa6da" /><Kampung h={330} k="cv" air={620} awan={false} /></g>
    <rect width={1080} height={1920} fill="#0d2338" opacity={0.28} />
    <g transform="translate(-54 0) scale(1.1) translate(0 96)"><DiAir mulut="ngap" mata={[0.6, -0.7]} /></g>
    <Lebah k="c1" x={200} y={1250} s={2.5} r={16} flip /><Lebah k="c2" x={890} y={1240} s={2.6} r={-14} /><Lebah k="c3" x={176} y={1500} s={1.7} r={-8} flip /><Lebah k="c4" x={930} y={1490} s={1.8} r={8} />
  </Frame>
);
export type { Look };
