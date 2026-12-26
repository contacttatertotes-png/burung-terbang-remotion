import React from 'react';
import { HIJAU, Kepala, Logo, Papan, range, rnd, Rumpun, Tajuk } from './kit';
import { Frame, ORANYE } from './Scenes';
import { ayunBelakang, ayunDepan, Lari, Lengan, Lgn, Orang, P2 } from './orang';
import { SA, SB, RUMPUT, FPS, useT, kata, jepit, naik, pop, Kam, S } from './alat';
import { Angsa, AngsaAtas, AngsaDepan, Jerami, KepalaAngsa, Sandal, Sarung, Selempang, Telur } from './angsa';
import { Gang, GangAtas, GangSamping } from './gang';

/* ---------- bantuan ---------- */
/** dua tangan terentang megang sarung; u 0 = masih di depan dada, 1 = lebar penuh */
const rentang = (u: number, g = 0): [Lgn, Lgn] => ([-1, 1] as const).map((z) => ({ tuju: [z * (110 + 134 * u), -430 - 172 * u + g * z] as P2, arah: z, tgn: 'genggam', putar: z * -20 }) as Lgn) as [Lgn, Lgn];
/** si baju tosca bersama sarung yang dibentangkan di belakang badannya */
const Bentang: React.FC<{ x: number; y: number; s: number; u?: number; langkah?: number; mulut?: 'datar' | 'senyum' | 'teriak' | 'meringis'; mata?: P2; hadap?: number; r?: number }> = ({ x, y, s, u = 1, langkah, mulut = 'datar', mata = [0, 0.2], hadap, r = 0 }) => {
  const t = useT(), tg = rentang(u, S(t * 5) * 6);
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse cx={8} cy={4} rx={190} ry={26} fill="url(#bay)" /><Sarung t1={tg[0].tuju} t2={tg[1].tuju} u={0.55 + 0.45 * u} /><Orang b={SB} x={0} y={0} s={1} bayang={false} tenang={mulut === 'datar'} mulut={mulut} mata={mata} hadap={hadap} tangan={tg} langkah={langkah} /></g>;
};
/** yang sama dari belakang: kain nutup punggung */
const BentangBelakang: React.FC<{ x: number; y: number; s: number; r?: number; langkah?: number }> = ({ x, y, s, r = 0, langkah }) => {
  const t = useT(), g = S(t * 5) * 6;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse cx={8} cy={4} rx={190} ry={26} fill="url(#bay)" /><Orang b={SB} x={0} y={0} s={1} bayang={false} punggung langkah={langkah} tangan={rentang(1, g)} /><Sarung t1={[-244, -590 + g]} t2={[244, -590 - g]} leher={-560} /></g>;
};
const Teriak: React.FC<{ d: string; o?: number }> = ({ d, o = 1 }) => <path d={d} stroke="#fff3c4" strokeWidth={13} strokeLinecap="round" fill="none" opacity={o} />;
const Debu: React.FC<{ x: number; y: number; t: number; arah?: number; s?: number }> = ({ x, y, t, arah = -1, s = 1 }) => <g>{range(6).map((i) => { const u = (t * 2.2 + i / 6) % 1; return <circle key={i} cx={x + arah * (50 + u * 170 * s)} cy={y - u * 50 * s} r={(18 + u * 34) * s} fill="url(#debu)" opacity={1 - u} />; })}</g>;
const Bulu: React.FC<{ k: string; n: number; x: P2; y: P2 }> = ({ k, n, x, y }) => { const t = useT(); return <g>{range(n).map((i) => <path key={i} transform={`translate(${rnd(`${k}x${i}`, ...x) + S(t * 3 + i) * 24} ${rnd(`${k}y${i}`, ...y) + t * 60}) rotate(${rnd(`${k}r${i}`, 0, 360) + t * 90}) scale(${rnd(`${k}s${i}`, 0.7, 1.3)})`} d="M-26 0C-12-12 14-10 28 0C14 10-12 10-26 0ZM-36 0H20" fill="#fdfcf6" stroke="#8b9595" strokeWidth={2} />)}</g>; };
const X: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${Math.max(0.001, s)})`} strokeLinecap="round"><path d="M-74-74L74 74M74-74L-74 74" stroke="#6b160f" strokeWidth={78} /><path d="M-74-74L74 74M74-74L-74 74" stroke="#d8322a" strokeWidth={60} /></g>;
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
const turun: [Lgn, Lgn] = [{ tuju: [-92, -338], tgn: 'buka', putar: 0 }, { tuju: [92, -338], tgn: 'buka' }];

/* ---------- 1 ---------- */
/** kamera nempel tanah: angsa gede ngadang di tengah gang */
export const Ngadang: React.FC = () => {
  const t = useT(), g = S(t * 9), u = naik(t, 0.1, 0.35);
  return (
    <Frame><Kam laju={0.09} fy={880} dx={26} dy={-18}>
      <Gang k="na" h={860} />
      <AngsaDepan x={540} y={1250} s={1.7} sayap={0.25 + 0.75 * u} kp={[g * 10, -330 + g * 6]} sk={1.45} mangap={0.5 + 0.5 * u + g * 0.06} />
      <Bulu k="nab" n={5} x={[140, 940]} y={[420, 900]} />
    </Kam></Frame>
  );
};
/** dari balik angsa: dua orang kecil di ujung gang */
export const HarusLewat: React.FC = () => {
  const t = useT(), l = naik(t, 0.5, 0.2);
  return (
    <Frame><Kam laju={0.05} fy={820} dx={-34}>
      <Gang k="hl" h={600} mulai={2} jemur={false}>
        <Orang b={SA} x={560} y={960} s={0.5} mulut={l > 0.5 ? 'ngap' : 'datar'} mata={[0.2, 0.6]} tangan={l > 0.5 ? [{ tuju: [-120, -590] }, { tuju: [120, -590] }] : turun} />
        <Orang b={SB} x={712} y={972} s={0.5} mulut="datar" mata={[-0.2, 0.6]} tangan={turun} tenang alat={<Selempang />} />
      </Gang>
      <Angsa x={0} y={1700} s={2} sosor={0.12 + S(t * 4) * 0.04} mangap={0.5 + S(t * 9) * 0.3} />
    </Kam></Frame>
  );
};
/* ---------- 2 ---------- */
export const Kabur: React.FC = () => {
  const t = useT(), x = 560 + t * 60, so = naik(t, 0.2, 0.5);
  return (
    <Frame><Kam z={1.05} laju={0.03} dx={-40} fy={900}>
      <GangSamping k="kb" y={960} g={t * 520} />
      <Angsa x={180 - t * 40} y={1190} s={0.86} sosor={so * 0.8} mangap={0.4 + so * 0.6} fase={t * 14} sayap={so * 0.5} />
      <Lari b={SA} x={x + 110} y={1250} s={1.02} fase={t * 14} condong={14} mulut="teriak" mata={[0.6, 0]} />
      <Debu x={x + 60} y={1250} t={t} />
    </Kam></Frame>
  );
};
/* ---------- 3 ---------- */
export const Berhenti: React.FC = () => {
  const t = useT(), u = naik(t, 0, 0.35);
  return (
    <Frame><Kam laju={0.085} fy={620} dx={-30}>
      <Gang k="bh" h={760} mulai={3} jemur={false} />
      <Orang b={SB} x={540} y={2130 - 30 * u} s={1.9} mulut="datar" mata={[0, 0.5 * u]} r={S(t * 3) * 0.5} tangan={[{ tuju: [-96, -330], tgn: 'buka' }, { siku: [124, -430], tuju: [30, -470], tgn: 'genggam', atas: true, putar: 10 }]} tenang alat={<Selempang />} />
    </Kam></Frame>
  );
};
/** kamera rendah, sarung mengembang */
export const Lebarin: React.FC = () => {
  const t = useT(), u = pop(t, 0.12);
  return (
    <Frame><Kam laju={0.06} fy={900} dy={-26} dx={14}>
      <Gang k="lb" h={980} mulai={1} jemur={false} />
      <g transform="translate(170 130) rotate(3)"><Papan x={0} y={0} s={1} r={0} /></g>
      <Bentang x={560} y={1285} s={1.12} u={u} mulut="datar" mata={[0, 0.5]} />
      {t < 0.55 && <Teriak o={1 - t * 1.6} d="M150 700L90 660M132 860H62M960 700L1016 660M980 860H1044" />}
    </Kam></Frame>
  );
};
/* ---------- 4 ---------- */
export const Dodol: React.FC = () => {
  const t = useT(), g = S(t * 17);
  return (
    <Frame><Kam laju={0.1} fy={620} dx={36}>
      <GangSamping k="dd" y={1240} g={120 + t * 60} mulai={2} />
      <Orang b={SA} x={540} y={2560} s={2.8} r={-3 + g * 0.5} bayang={false} mulut={g > -0.35 ? 'teriak' : 'ngap'} mata={[-0.7, 0]} hadap={-0.7} tangan={[{ siku: [-126, -430], tuju: [-84, -560 + g * 4], tgn: 'buka', atas: true, putar: 16 }, { siku: [130, -430], tuju: [110, -520], tgn: 'kepal', atas: true }]} />
      <Teriak o={g > -0.3 ? 1 : 0} d="M290 830L204 866M280 750L186 742M310 900L240 960" />
    </Kam></Frame>
  );
};
/** papan khayalan: angsa jalan pelan kayak siput, X merah */
export const ManaBisa: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.055} fy={760} dx={-24} dy={-14}>
      <GangSamping k="mb" y={900} mulai={4} />
      <PapanInfo y={300} h={820}>
        <rect x={130} y={360} width={820} height={560} fill="#cfe6ea" /><path d="M130 800H950V920H130Z" fill="#9fc26a" />
        <Angsa x={390 + t * 26} y={840} s={0.92} fase={t * 5} mangap={0} kedip bayang={false} />
        <g transform={`translate(${756 + t * 12} 842)`}><path d="M-100 0C-104-20-84-30-60-28L70-26C84-50 92-64 100-64C118-62 118-30 104-12Q96 2 80 2H-92Z" fill="#d9b48c" stroke="#7a5836" strokeWidth={4} /><circle cx={-10} cy={-66} r={62} fill="#b8734a" stroke="#6b3a1e" strokeWidth={5} /><path d="M-10-66m-42 0a42 42 0 1 1 42 42a30 30 0 1 1 30-32a18 18 0 1 1-20-16" fill="none" stroke="#6b3a1e" strokeWidth={7} /><path d="M100-62L92-94M108-62L118-92" stroke="#7a5836" strokeWidth={6} strokeLinecap="round" /><circle cx={92} cy={-96} r={6} fill="#33200f" /><circle cx={118} cy={-94} r={6} fill="#33200f" /></g>
        <rect x={130} y={360} width={820} height={560} fill="none" stroke="#5e3d1e" strokeWidth={6} />
        <text x={540} y={1050} textAnchor="middle" fontFamily="Sub" fontWeight={900} fontSize={92} fill="#4a2d15">1 km/jam</text>
      </PapanInfo>
      <X x={870} y={410} s={pop(t, kata('4B', 'ngejar', 1)) * 0.75} />
      <Rumpun k="mbr" n={22} x={[90, 990]} y={[1270, 1320]} h={[40, 90]} c={RUMPUT} />
    </Kam></Frame>
  );
};
/* ---------- 5 ---------- */
/** dari balik yang teriak: temennya kecil di kejauhan, sarung kebuka */
export const Sibuk: React.FC = () => {
  const t = useT(), g = S(t * 15);
  return (
    <Frame><Kam laju={0.05} fy={760} fx={620} dx={30}>
      <Gang k="sb" h={600} vx={620} mulai={5} jemur={false}>
        <Bentang x={690} y={930} s={0.52} />
      </Gang>
      <Orang b={SA} x={330} y={2060} s={1.72} r={-2 + g * 0.7} punggung bayang={false} tangan={[{ tuju: [-126, -640 + g * 6], tgn: 'buka', putar: 20 }, { tuju: [186, -640 - g * 12], tgn: 'buka' }]} />
      <Teriak o={g > -0.3 ? 1 : 0.2} d="M520 760L590 720M536 830H616M520 900L586 938" />
    </Kam></Frame>
  );
};
/** muka dia di depan, kepala angsa naik dari balik bahunya */
export const DiBelakang: React.FC = () => {
  const t = useT(), u = naik(t, 0.25, 0.75), g = S(t * 14), sadar = t > kata('5B', 'belakang', 1.7);
  return (
    <Frame><Kam laju={0.075} fy={760} fx={600} dx={-28}>
      <Gang k="db" h={680} mulai={2} />
      <g transform={`translate(810 ${1200 + (1 - u) * 700}) scale(2.3)`}><AngsaDepan x={0} y={330} s={1} kp={[S(t * 3) * 6, -470]} mangap={0.25 + 0.6 * u} sk={1.1} lirik={-1} bayang={false} /></g>
      <Orang b={SA} x={380} y={2380} s={2.2} bayang={false} mulut={sadar ? 'meringis' : g > -0.3 ? 'teriak' : 'ngap'} mata={sadar ? [0.9, 0] : [-0.6, 0]} hadap={sadar ? 0.4 : -0.5} tangan={[{ siku: [-128, -428], tuju: [-88, -560 + g * 4], tgn: 'buka', atas: true, putar: 14 }, { siku: [126, -424], tuju: [84, -470], tgn: 'kepal', atas: true }]} />
    </Kam></Frame>
  );
};
/* ---------- 6 ---------- */
export const Disosor: React.FC = () => {
  const t = useT(), T0 = kata('6A', 'disosor', 0.5), u = naik(t, T0 - 0.16, 0.16), z = Math.max(0, t - T0), l = z > 0 ? S(jepit(z / 0.5) * Math.PI) * 90 : 0;
  return (
    <Frame><Kam laju={0.06} fx={520} fy={900} dx={-26} goyang={z > 0 ? 14 * Math.exp(-z * 6) : 0}>
      <GangSamping k="ds" y={980} g={300} mulai={1} />
      <g transform={`rotate(${u * 9} 736 1200)`}><Lari b={SA} x={736 + u * 20} y={1270 - l * 0.5} s={1.1} fase={1.2 + u * 1.2} mulut="teriak" mata={[0.2, -0.8]} condong={-6 * u} belakang={{ siku: [100, -560], tuju: [150, -650], tgn: 'buka' }} depan={{ siku: [94, -600], tuju: [120, -706], tgn: 'buka' }} /></g>
      <Angsa x={128 + u * 100} y={1290} s={1.24} sosor={0.35 + 0.65 * u} turun={-0.5 * u} mangap={1 - u * 0.55} sayap={0.3 + 0.55 * u} />
      {z > 0 && z < 0.6 && <Teriak o={1 - z * 1.4} d="M560 720L516 660M620 690L614 616M530 790L460 764" />}
      <Bulu k="dsb" n={6} x={[180, 620]} y={[560, 960]} />
    </Kam></Frame>
  );
};
export const Copot: React.FC = () => {
  const t = useT(), u = jepit(t / 1.1);
  return (
    <Frame><Kam laju={0.08} fy={820} dx={30} dy={16}>
      <Gang k="cp" h={900} mulai={4} jemur={false} />
      <g opacity={0.5} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none"><path d="M206 1210Q250 980 380 850M300 1240Q340 1060 440 940" /></g>
      <ellipse cx={560} cy={1250} rx={190 - u * 40} ry={26} fill="url(#bay)" />
      <g transform={`translate(${440 + u * 150} ${900 - S(u * 2.6) * 190})`}><Sandal x={0} y={0} s={2.7} r={-34 + u * 150} /></g>
      <g transform={`translate(${830 + u * 40} ${1130 - u * 40}) rotate(-10) scale(2)`}>
        <path d="M-46-560H66V-96Q10-78-46-96Z" fill={SA.celana[0]} /><path d="M20-560H66V-96Q44-87 20-86Z" fill={SA.celana[1]} opacity={0.7} /><path d="M-46-104Q10-86 66-104V-90Q10-72-46-90Z" fill={SA.celana[1]} />
        <path d="M-30-88Q-32-50-70-26Q-128-6-156 12Q-172 24-160 36Q-150 44-120 42H26Q56 40 54 6Q52-20 50-88Q10-76-30-88Z" fill={SA.l.skin} stroke={SA.l.tepi} strokeWidth={2} /><path d="M22-80Q36-80 50-88Q52-20 54 6Q56 40 26 42H-60Q10 34 22-80Z" fill={SA.l.skinD} opacity={0.6} />
        {[[-158, 28, 13], [-140, 34, 9], [-124, 36, 8], [-110, 37, 7.5], [-98, 38, 7]].map(([a, b, q], n) => <g key={n}><circle cx={a} cy={b} r={q} fill={SA.l.skin} stroke={SA.l.tepi} strokeWidth={1.600} /><ellipse cx={a - q * 0.35} cy={b - q * 0.3} rx={q * 0.42} ry={q * 0.34} fill="#f3cfae" /></g>)}
        <circle cx={28} cy={-30} r={9} fill={SA.l.skinL} opacity={0.6} />
      </g>
    </Kam></Frame>
  );
};
export const Nyungsep: React.FC = () => {
  const t = useT(), w = jepit(t / 0.9), g = S(t * 16) * 26;
  return (
    <Frame><Kam laju={0.055} fy={960} dx={-24} goyang={t < 0.4 ? 14 : 0}>
      <GangSamping k="ns" y={800} g={620} mulai={3} got={1090} />
      <clipPath id="nsc"><path d="M-200-300H1300V1196H-200Z" /></clipPath>
      <g clipPath="url(#nsc)"><g transform="translate(580 800) rotate(186)"><Orang b={SA} x={0} y={0} s={1.02} bayang={false} copot={1} tangan={[{ tuju: [-100, -700] }, { tuju: [100, -700] }]} kaki={[[-84 - g, -22], [92 + g, -40]]} /></g></g>
      <g opacity={jepit(1.7 - w)}>{range(20).map((i) => { const a = -1.3 + (i / 19) * 2.6, L = rnd(`np${i}`, 110, 240) * S(jepit(w * 1.1 + 0.25) * 2.6); return <path key={i} d={`M${560 + S(a) * L * 0.2 - 22} 1190Q${560 + S(a) * L * 0.6} ${1190 - Math.cos(a) * L * 0.7} ${560 + S(a) * L} ${1190 - Math.cos(a) * L}Q${560 + S(a) * L * 0.6 + 18} ${1190 - Math.cos(a) * L * 0.5} ${560 + S(a) * L * 0.2 + 22} 1190Z`} fill={i % 3 ? '#8fb3a4' : '#b9d6c8'} />; })}</g>
      <g fill="none" stroke="#c7e0d4">{range(3).map((i) => <ellipse key={i} cx={560} cy={1200} rx={120 + i * 90 + t * 40} ry={14 + i * 9} strokeWidth={6 - i} opacity={0.8 - i * 0.2} />)}</g>
      <Rumpun k="nsr" n={12} x={[0, 1080]} y={[1310, 1330]} h={[30, 80]} c={RUMPUT} />
    </Kam></Frame>
  );
};
/* ---------- 7 ---------- */
/** dari mata yang di got: angsa nongol dari bibir got, tangan sendiri nahan */
export const MasihNyosor: React.FC = () => {
  const t = useT(), a = Math.abs(S(t * 6.5)), m = 1.75 + a * 1.1;
  return (
    <Frame><Kam laju={0.07} fy={820} dx={22} goyang={5}>
      <rect width={1080} height={1920} fill="url(#langit)" /><Tajuk k="mna" x={90} y={190} w={330} h={230} c={HIJAU} n={230} /><Tajuk k="mnb" x={1010} y={150} w={310} h={240} c={HIJAU} n={230} />
      <path d="M-60 420L250 640V1920H-60Z" fill="#6fb0a2" /><path d="M1140 420L830 640V1920H1140Z" fill="#cc8570" /><path d="M-60 420L250 640V690L-60 480Z" fill="#7d3b2a" /><path d="M1140 420L830 640V690L1140 480Z" fill="#7d3b2a" />
      <AngsaDepan x={540} y={1300} s={1.5} sayap={0.9} kp={[S(t * 6.5) * 20, -330 + a * 70]} sk={m * 0.8} mangap={0.6 + a * 0.4} bayang={false} />
      <path d="M-100 1280L1180 1280V2000H-100Z" fill="#4b5a52" /><path d="M-100 1262H1180V1312H-100Z" fill="#efe9da" /><path d="M-100 1306H1180V1330H-100Z" fill="#1e2b27" opacity={0.6} />{range(8).map((i) => <path key={i} d={`M${rnd(`ml${i}`, 0, 1080)} 1320q${rnd(`mm${i}`, -14, 14)} 60 0 ${rnd(`mo${i}`, 90, 260)}`} stroke="#6f8a5a" strokeWidth={16} strokeLinecap="round" fill="none" />)}
      {([-1, 1] as const).map((z) => <g key={z} transform={`translate(${540 + z * 330} ${1660 + S(t * 13 + z) * 16}) scale(2.3)`}><Lengan b={SA} bahu={[z * 60, 190]} sisi={z} g={{ siku: [z * 40, 60], tuju: [z * -4, -110], tgn: 'buka', atas: true }} /></g>)}
    </Kam></Frame>
  );
};
/* ---------- 8 ---------- */
/** dari balik angsa di tanah: si sarung datang */
export const Nyamperin: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.07} fy={820} dx={-20} dy={16}>
      <Gang k="ny" h={820} m="sore" mulai={1} jemur={false} />
      <g opacity={0.35} fill="#fff0b8">{range(10).map((i) => <path key={i} d="M0 0L-36-900H36Z" transform={`translate(540 760) rotate(${-90 + i * 20 + t * 5})`} />)}</g>
      <Bentang x={540} y={1210 + t * 26} s={0.98 + t * 0.07} langkah={t * 6} mata={[0, 0.6]} />
      <Angsa x={60} y={1640} s={1.9} sosor={0.05} mangap={0.35 + S(t * 8) * 0.2} />
    </Kam></Frame>
  );
};
export const Mundur: React.FC = () => {
  const t = useT(), u = naik(t, 0.1, 1.3);
  return (
    <Frame><Kam laju={0.045} fy={920} dx={-46}>
      <GangSamping k="md" y={960} g={900} m="sore" mulai={5} />
      <Bentang x={340 + u * 24} y={1250} s={0.92} langkah={t * 5} mata={[0.8, 0.5]} hadap={0.8} />
      <Angsa x={800 + u * 60} y={1230} s={0.92} flip sosor={0} mangap={0.15} fase={-t * 9} kedip={t % 0.9 > 0.75} />
      <Debu x={740 + u * 60} y={1230} t={t} arah={-0.3} s={0.6} />
    </Kam></Frame>
  );
};
/* ---------- 9 ---------- */
export const JadiGini: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.08} fy={780} dx={26}>
      <GangSamping k="jg" y={1180} g={1500} m="malam" mulai={2} />
      <ellipse cx={560} cy={760} rx={760} ry={760} fill="url(#sorot)" />
      <Angsa x={230} y={1830} s={2.7} sosor={0.02 + S(t * 3) * 0.02} mangap={0.15 + 0.85 * naik(t, 0.7, 0.25)} />
    </Kam></Frame>
  );
};
export const Ngembang: React.FC = () => {
  const t = useT(), u = pop(t, kata('9B', 'sayap', 0.35)), g = kata('9B', 'gede', 1.4), p = naik(t, g - 0.25, 0.35);
  return (
    <Frame><Kam laju={0.05} fy={820} dy={-20} dx={-14}>
      <Gang k="ng" h={760} m="malam" mulai={3} jemur={false} />
      <ellipse cx={540} cy={800} rx={760} ry={640} fill="url(#sorot)" />
      <AngsaDepan x={540} y={1180} s={1.35} sayap={u} kp={[0, -390]} sk={1.15} mangap={0.3 + 0.7 * jepit(u)} />
      <g opacity={p} stroke="#fad146" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M${540 - 430 * p} 1262H${540 + 430 * p}M${580 - 430 * p} 1226L${540 - 430 * p} 1262L${580 - 430 * p} 1298M${500 + 430 * p} 1226L${540 + 430 * p} 1262L${500 + 430 * p} 1298`} /></g>
    </Kam></Frame>
  );
};
/* ---------- 10 ---------- */
export const Niru: React.FC = () => {
  const t = useT(), u = pop(t, 0.1);
  return (
    <Frame><Kam laju={0.06} fy={860} dx={12}>
      <GangSamping k="nr" y={960} g={1900} m="sore" mulai={1} />
      <path d="M520-100H560V1920H520Z" fill="#fff6dc" opacity={0.9} />
      <clipPath id="nr1"><rect x={-100} y={-100} width={622} height={2100} /></clipPath><clipPath id="nr2"><rect x={558} y={-100} width={700} height={2100} /></clipPath>
      <g clipPath="url(#nr1)"><AngsaDepan x={262} y={1210} s={0.74} sayap={u} kp={[0, -400]} sk={1.15} mangap={0.8} /></g>
      <g clipPath="url(#nr2)"><Bentang x={812} y={1230} s={0.8} u={u} mulut="meringis" mata={[0, 0]} /></g>
    </Kam></Frame>
  );
};
/* ---------- 11 ---------- */
export const LariAtas: React.FC = () => {
  const t = useT(), g = S(t * 15);
  return (
    <Frame><Kam z={1.08} laju={0.05} fy={800} dx={22}>
      <GangAtas k="la" g={t * 620}>
        <AngsaAtas x={530 + S(t * 5) * 14} y={1130 - t * 60} s={1} sayap={0.9} />
        <g transform={`translate(530 ${560 - t * 16}) rotate(${S(t * 7.5) * 4}) scale(1.05)`}>
          <ellipse cx={16} cy={26} rx={120} ry={86} fill="url(#bay)" />
          {[-1, 1].map((z) => { const v = g * z; return <g key={z}><ellipse cx={z * 34} cy={v * 62} rx={22} ry={44} fill={SA.celana[z > 0 ? 1 : 0]} />{v < 0 && <ellipse cx={z * 34} cy={v * 62 - 40} rx={18} ry={22} fill={SA.l.skin} stroke={SA.l.tepi} strokeWidth={2} />}</g>; })}
          {([-1, 1] as const).map((z) => <Lengan key={z} b={SA} bahu={[z * 70, 0]} sisi={z} g={{ siku: [z * 132, -14 + g * z * 14], tuju: [z * 92, -96 + g * z * 26], tgn: 'kepal' }} />)}
          <ellipse rx={104} ry={50} fill={ORANYE[0]} /><path d="M20-49A104 50 0 0 1 20 49Q60 0 20-49Z" fill={ORANYE[2]} opacity={0.6} />
          <circle cy={-10} r={56} fill={SA.l.hair} /><path d="M-36-30Q0-62 38-32M-30-2Q0-30 34-2M-20 24Q4 2 28 22" stroke={SA.l.hairL} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      </GangAtas>
    </Kam></Frame>
  );
};
/** kamera di tanah: kaki yang lari segede layar, angsa ngebut di selanya */
export const SelaKaki: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.09} fy={960} dx={-20} goyang={6}>
      <Gang k="sk" h={820} mulai={4} jemur={false} />
      <AngsaDepan x={540} y={1200 + t * 24} s={0.92 + t * 0.14} sayap={1} kp={[S(t * 11) * 12, -250]} sk={1.35} fase={t * 15} mangap={0.9} />
      <Debu x={440} y={1210} t={t} arah={-0.8} /><Debu x={640} y={1210} t={t + 0.2} arah={0.8} />
      <Orang b={SA} x={540} y={1560} s={2.6} bayang={false} kangkang={108} langkah={t * 13} tangan={ayunDepan(t * 13)} />
    </Kam></Frame>
  );
};
/* ---------- 12 ---------- */
export const Hadapin: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.055} fy={860} fx={500} dx={28}>
      <Gang k="hd" h={620} m="pagi" mulai={2} jemur={false}>
        <AngsaDepan x={400} y={1060} s={0.86} sayap={0.5 + S(t * 4) * 0.1} kp={[S(t * 5) * 8, -360]} sk={1.1} mangap={0.7} />
      </Gang>
      <Orang b={SB} x={800} y={2120} s={1.82} punggung bayang={false} r={S(t * 2) * 0.6} tangan={[{ tuju: [-120, -350], tgn: 'buka' }, { tuju: [120, -350], tgn: 'buka' }]} />
    </Kam></Frame>
  );
};
export const LebarTangan: React.FC = () => {
  const t = useT(), u = pop(t, kata('12B', 'lebarin', 0.1));
  return (
    <Frame><Kam laju={0.07} fy={800} dx={-20}>
      <Gang k="lt" h={760} m="pagi" mulai={0} jemur={false} />
      <Orang b={SB} x={540} y={1960} s={1.72} bayang={false} tenang mata={[0, 0.4]} tangan={[{ tuju: [-90 - 160 * u, -350 - 210 * u + S(t * 5) * 6], tgn: 'buka', arah: -1 }, { tuju: [90 + 160 * u, -350 - 210 * u - S(t * 5) * 6], tgn: 'buka', arah: 1 }]} />
    </Kam></Frame>
  );
};
export const MundurPelan: React.FC = () => {
  const t = useT(), x = 430 - t * 62, n = jepit(t * 1.6);
  return (
    <Frame><Kam laju={0.04} fy={920} dx={34}>
      <GangSamping k="mp" y={960} g={300 - t * 20} m="pagi" mulai={3} />
      <g transform="translate(880 450) rotate(-3)"><rect x={-118} y={-96} width={236} height={210} rx={8} fill="#fbf4e0" stroke="#5e3d1e" strokeWidth={8} /><Logo x={0} y={8} w={172} color="#8c2f3a" /></g>
      <path d={`M${x + 130} 1246H${x + 130 - 330 * n}`} stroke="#fad146" strokeWidth={16} strokeDasharray="34 24" /><path d={`M${x + 170 - 330 * n} 1212L${x + 124 - 330 * n} 1246L${x + 170 - 330 * n} 1280`} stroke="#fad146" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Orang b={SB} x={x} y={1180} s={0.9} tenang mata={[0.8, 0.4]} hadap={0.9} langkah={t * 5} tangan={[{ tuju: [-250, -560 + S(t * 5) * 6], tgn: 'buka', arah: -1 }, { tuju: [250, -560 - S(t * 5) * 6], tgn: 'buka', arah: 1 }]} />
      <Angsa x={860} y={1180} s={0.8} flip sosor={0.1} mangap={0.35 + S(t * 6) * 0.2} />
    </Kam></Frame>
  );
};
/* ---------- 13 ---------- */
export const Sarangnya: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.06} fy={900} dx={-24}>
      <GangSamping k="sr" y={880} g={640} m="pagi" mulai={3} />
      <Rumpun k="sra" n={26} x={[40, 1040]} y={[900, 960]} h={[120, 330]} c={['#3f7a35', '#8fb552', '#2c5e30', '#a9c768']} />
      <Jerami x={500} y={1190} w={400} h={96} k="srj" n={150} />
      {[[300, 1150, -14], [392, 1174, 8], [640, 1172, -6], [726, 1150, 16]].map(([x, y, r], i) => <Telur key={i} x={x} y={y} s={1.15} r={r} />)}
      <Angsa x={490} y={1172} s={1.5} bayang={false} duduk sosor={0.1 + S(t * 3) * 0.05} mangap={0.2 + 0.6 * naik(t, 0.9, 0.3)} />
      <g>{range(40).map((i) => <path key={i} d={`M${130 + i * 19} ${1236 + S(i) * 26}q${rnd(`sj${i}`, -30, 30)}-20 ${rnd(`sk${i}`, 40, 100)} ${rnd(`sl${i}`, -22, 8)}`} stroke={['#d9b765', '#c59d4a', '#eed590'][i % 3]} strokeWidth={8} strokeLinecap="round" fill="none" />)}</g>
    </Kam></Frame>
  );
};
/** dobel beneran: kepala kedua nongol dari belakang */
export const Dobel: React.FC = () => {
  const t = useT(), u = pop(t, kata('13B', 'dobel', 0.7) - 0.08);
  return (
    <Frame><Kam laju={0.09} fy={760} dx={20} goyang={u > 0 && u < 1 ? 5 : 0}>
      <rect width={1080} height={1920} fill="#7a2f22" />{range(18).map((i) => <path key={i} d="M0 0L-110-1700H110Z" transform={`translate(540 860) rotate(${i * 20 + t * 14})`} fill={i % 2 ? '#c4533a' : '#e07b3c'} />)}
      <g transform={`translate(${540 + 210 * jepit(u)} ${730 - 150 * jepit(u)}) scale(${Math.max(0.01, u) * 2.6})`}><AngsaDepan x={0} y={420} s={1} kp={[S(t * 8) * 5, -400]} sk={1.4} mangap={0.9} bayang={false} tanpaKaki /></g>
      <g transform={`translate(${540 - 170 * jepit(u)} 790) scale(3)`}><AngsaDepan x={0} y={420} s={1} kp={[S(t * 9 + 1) * 5, -400]} sk={1.4} mangap={0.8 + S(t * 11) * 0.2} bayang={false} tanpaKaki /></g>
    </Kam></Frame>
  );
};
/* ---------- 14 ---------- */
export const Selamat: React.FC = () => {
  const t = useT(), u = naik(t, 0.1, 0.3);
  return (
    <Frame><Kam laju={0.075} fy={760} dx={-32}>
      <GangSamping k="sl" y={1240} g={420} m="sore" mulai={4} />
      <Orang b={SA} x={520} y={2060} s={1.86} bayang={false} basah mulut="senyum" mata={[0, 0]} r={-2} tangan={[{ tuju: [-104, -330], tgn: 'buka' }, { siku: [130, -424], tuju: [112, -500 - 40 * u], tgn: 'jempol', atas: true, tegak: true }]}>
        <g fill="#4d5a3c" opacity={0.85}><path d="M-60-520q20-16 40 2q14 22-10 34q-34 0-30-36ZM20-420q26-12 38 10q0 26-26 22q-26-8-12-32ZM-46-380q16-10 26 6q-2 18-20 14Z" /><path d="M-40-640q14-10 24 2q4 14-12 16q-16-4-12-18ZM22-690q12-6 18 4q-2 12-14 10Z" /></g>
        <g transform="translate(12 -748) rotate(14)" stroke="#2c5e30" strokeWidth={1.500}><path d="M0 6C-36 6-52-8-46-24C-26-32-2-20 4 2Z" fill="#7fb34a" /><path d="M4 6C12-20 34-30 48-18C48 0 26 12 8 8Z" fill="#5b9440" /></g>
      </Orang>
    </Kam></Frame>
  );
};
/** sandal sebelah di tengah gang, diintip dari balik tembok */
export const SandalSisa: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.05} fy={940} dy={-24} dx={16}>
      <Gang k="ss" h={720} m="sore" mulai={2} got={-1} />
      <ellipse cx={520} cy={1140} rx={330} ry={44} fill="url(#bay)" />
      <Sandal x={520} y={1080} s={2.9} r={-12} />
      {range(3).map((i) => { const a = t * 5 + i * 2.1; return <g key={i} transform={`translate(${520 + S(a) * 190} ${910 + S(a * 1.7) * 50}) rotate(${S(a) * 30})`}><ellipse rx={9} ry={6} fill="#26221e" /><ellipse cx={-6} cy={-7} rx={9} ry={4} fill="#dfe9ea" opacity={0.8} /><ellipse cx={6} cy={-7} rx={9} ry={4} fill="#dfe9ea" opacity={0.8} /></g>; })}
    </Kam></Frame>
  );
};
export const NggakBerani: React.FC = () => {
  const t = useT(), u = naik(t, 0.15, 0.4), kd = t % 1.1 > 0.95;
  return (
    <Frame><Kam laju={0.055} fy={880} dx={30}>
      <GangSamping k="nb" y={960} g={1240} m="sore" mulai={2} />
      <g transform="translate(560 330) rotate(-2)"><Papan x={0} y={0} s={0.95} r={0} /></g>
      <Angsa x={700} y={1130} s={1.16} flip duduk sosor={0.03} mangap={0.1} kedip={kd} /><Sandal x={600} y={1196} s={1.05} r={-6} />
      <g transform={`translate(${-190 + u * 150} 0)`}><Orang b={SB} x={96} y={1190} s={1.02} r={12} bayang={false} mulut="datar" tenang mata={[0.9, 0.6]} hadap={0.7} tangan={turun} /></g>
      <g transform={`translate(${-150 + u * 150} 0)`}><Orang b={SA} x={150} y={1500} s={1.06} r={9} bayang={false} basah mulut="meringis" mata={[0.9, 0.5]} hadap={0.7} tangan={turun} copot={1} /></g>
      <path d="M-300-300H96V2300H-300Z" fill="#8ecfc0" /><path d="M58-300H96V2300H58Z" fill="#4c8a7e" /><path d="M-300 1100H96V2300H-300Z" fill="#4c8a7e" opacity={0.7} />
    </Kam></Frame>
  );
};
/* ---------- 15 ---------- */
export const Ketemu: React.FC = () => {
  const t = useT();
  return (
    <Frame><Kam laju={0.09} fy={800} dx={-18}>
      <Gang k="kt" h={620} mulai={5} />
      <AngsaDepan x={540} y={1130 + t * 14} s={1.05 + t * 0.08} sayap={0} kp={[S(t * 3) * 6, -420]} sk={1.1} mangap={0.05} fase={t * 6} />
      <g transform="translate(150 455) rotate(-3) skewY(8)"><rect x={-92} y={-78} width={184} height={166} rx={8} fill="#5e3a1e" /><Logo x={0} y={4} w={134} color="#fbeecb" /></g>
    </Kam></Frame>
  );
};
export const Pilih: React.FC = () => {
  const t = useT(), a = pop(t, 0.02), b = pop(t, kata('15B', 'apa', 0.7) - 0.05);
  return (
    <Frame><Kam laju={-0.05} fy={860} dx={10}>
      <GangSamping k="pl" y={900} g={200} mulai={0} />
      <path d="M-200-200H520L560 1920H-200Z" fill="#e8833a" opacity={0.2} /><path d="M520-200H1280V1920H560Z" fill="#2f9188" opacity={0.2} /><path d="M520-200L560 1920" stroke="#fff6dc" strokeWidth={18} />
      <g transform={`translate(270 1240) scale(${a})`}><Lari b={SA} x={0} y={0} s={0.98} flip fase={t * 13} mulut="teriak" /><Debu x={110} y={0} t={t} arah={1} /></g>
      <g transform={`translate(812 1240) scale(${Math.max(0.001, b)})`}><Bentang x={0} y={0} s={0.94} mulut="senyum" /></g>
      <Angsa x={530} y={1290} s={0.5} sosor={0} mangap={0.1} kedip={t % 1.2 > 1.05} />
    </Kam></Frame>
  );
};
/* cadangan supaya impor tidak hilang */
export const _alat = { Kepala, KepalaAngsa, BentangBelakang, ayunBelakang, FPS };
