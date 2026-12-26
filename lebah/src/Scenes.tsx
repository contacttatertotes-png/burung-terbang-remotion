import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Awan, Bee, BeeKecil, Hand, Head, Kelapa, KUNING, Kuas, Limb, Look, MERAH, range, Rimbun, rnd, Rumput, Subtitle, Warung } from './kit';

const Frame: React.FC<{ id: string; en: string; children: React.ReactNode }> = ({ id, en, children }) => (
  <AbsoluteFill style={{ background: '#5fb0c9', isolation: 'isolate' }}>
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="langit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4c9fd0" /><stop offset=".6" stopColor="#a9d6e2" /><stop offset="1" stopColor="#f6ecc8" /></linearGradient>
        <linearGradient id="air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc0c9" /><stop offset=".35" stopColor="#3f97a8" /><stop offset="1" stopColor="#22677f" /></linearGradient>
        <linearGradient id="tanah" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5c95b" /><stop offset="1" stopColor="#5e9a3a" /></linearGradient>
        <radialGradient id="bay"><stop offset="0" stopColor="#21421a" stopOpacity=".6" /><stop offset="1" stopColor="#21421a" stopOpacity="0" /></radialGradient>
        <radialGradient id="vin" cy=".45" r=".78"><stop offset=".6" stopColor="#14202a" stopOpacity="0" /><stop offset="1" stopColor="#14202a" stopOpacity=".42" /></radialGradient>
      </defs>
      {children}
      <rect width={1080} height={1920} fill="url(#vin)" />
    </svg>
    <Kuas />
    <Subtitle id={id} en={en} />
  </AbsoluteFill>
);

/** Langit sampai barisan pohon jauh. h = garis cakrawala. */
const Jauh: React.FC<{ h: number }> = ({ h }) => (
  <g>
    <rect width={1080} height={h + 40} fill="url(#langit)" />
    <path d={`M-40 ${h}L250 ${h - 235}Q290 ${h - 262} 332 ${h - 236}L720 ${h}Z`} fill="#8fb4c4" />
    <path d={`M300 ${h - 252}Q316 ${h - 250} 332 ${h - 236}L720 ${h}H400Q370 ${h - 120} 300 ${h - 252}Z`} fill="#789fb2" />
    <path d={`M560 ${h}L860 ${h - 140}L1140 ${h}Z`} fill="#a7c6cd" />
    {range(17).map((i) => { const r = rnd(`j${i}`, 38, 62); return <g key={i}><circle cx={i * 70 - 20} cy={h - 14} r={r} fill="#7fae8d" /><circle cx={i * 70 - 28} cy={h - 26} r={r * 0.72} fill="#99c49b" /></g>; })}
  </g>
);

const Ombak: React.FC<{ y: [number, number]; n: number; k: string }> = ({ y, n, k }) => (
  <g strokeLinecap="round" fill="none">
    {range(n).map((i) => { const u = i / n, b = y[0] + (y[1] - y[0]) * u ** 1.3, a = rnd(`${k}${i}`, -60, 1040), L = rnd(`${k}l${i}`, 40, 130) * (0.6 + u); return <path key={i} d={`M${a} ${b}q${L / 2} ${-5 - u * 5} ${L} 0`} stroke={i % 3 ? '#a9dbe0' : '#1f6076'} strokeWidth={3 + u * 4} opacity={0.6} />; })}
  </g>
);

const Orang: React.FC<{ l: Look; x: number; y: number; s: number; baju: [string, string]; celana: [string, string]; flip?: boolean; pose: 'angkat' | 'joran'; id: string }> = ({ l, x, y, s, baju, celana, flip, pose, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={130} ry={24} fill="url(#bay)" />
    <g transform={flip ? 'scale(-1 1)' : undefined}>
      {/* kaki: celana pendek, sandal */}
      <Limb d="M-34-250C-44-170-46-90-46-18" w={34} c={l.skin} dark={l.skinD} />
      <Limb d="M34-250C52-180 60-90 62-18" w={34} c={l.skin} dark={l.skinD} />
      <path d="M-74-10Q-70-24-46-22Q-26-22-26-4Q-26 6-50 6Q-76 6-74-10ZM40-10Q42-24 64-22Q90-20 92-8Q90 6 64 6Q38 6 40-10Z" fill={l.skin} />
      <path d="M-78 4H-24M38 4H94" stroke="#3b2c28" strokeWidth={9} strokeLinecap="round" /><path d="M-66-4L-50-18L-36-4M50-4L66-18L80-4" stroke="#c23f36" strokeWidth={5} fill="none" />
      <path d="M-66-292H62L82-130Q56-120 26-128L2-232L-18-126Q-48-118-76-128Z" fill={celana[0]} />
      <path d="M14-292H62L82-130Q56-120 26-128L10-200Z" fill={celana[1]} />
      {/* badan */}
      <Limb d="M0-478V-440" w={42} c={l.skinD} dark={l.skinD} />
      {pose === 'joran' && <><Limb d="M66-428C112-392 122-352 84-324" w={40} c={baju[0]} dark={baju[1]} /><Limb d="M108-356C98-318 60-306 24-316" w={28} c={l.skin} dark={l.skinD} /></>}
      <path d="M-34-466Q0-446 34-466Q78-458 84-420L70-276Q0-262-70-276L-84-420Q-78-458-34-466Z" fill={baju[0]} />
      <path d="M22-460L34-466Q78-458 84-420L70-276Q50-270 20-268Q44-360 22-460Z" fill={baju[1]} />
      <path d="M-34-466Q0-436 34-466" stroke={baju[1]} strokeWidth={8} fill="none" />
      <path d="M-52-300Q-30-310-20-330M-60-390Q-44-380-36-360" stroke={baju[1]} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      {pose === 'angkat' ? (
        <>
          <Limb d="M-74-506C-92-545-98-575-100-612" w={27} c={l.skin} dark={l.skinD} /><Limb d="M-68-430C-108-446-106-480-88-512" w={42} c={baju[0]} dark={baju[1]} />
          <Limb d="M100-500C116-540 118-570 118-604" w={27} c={l.skin} dark={l.skinD} /><Limb d="M66-432C112-446 116-476 104-506" w={40} c={baju[1]} dark={baju[1]} />
          <Hand x={-101} y={-626} r={-12} c={l.skin} d={l.skinD} /><Hand x={119} y={-618} r={12} c={l.skin} d={l.skinD} flip />
        </>
      ) : (
        <>
          <path d="M10-300L-214-640" stroke="#7a5a2c" strokeWidth={9} strokeLinecap="round" /><path d="M10-300L-44-382" stroke="#4a3216" strokeWidth={13} strokeLinecap="round" />
          <path d="M-214-640C-250-420-262-180-236 90" stroke="#f4f6ee" strokeWidth={2.5} fill="none" />
          <Limb d="M-66-428C-108-396-112-360-82-332" w={42} c={baju[0]} dark={baju[1]} /><Limb d="M-98-362C-88-326-44-308-6-314" w={28} c={l.skin} dark={l.skinD} />
          <ellipse cx={4} cy={-312} rx={20} ry={17} fill={l.skin} /><path d="M-8-318q10-6 24-2M-8-309q10-6 24-2" stroke={l.skinD} strokeWidth={3} fill="none" />
        </>
      )}
      <g transform="translate(0 -532) rotate(-4) scale(.87)"><Head id={id} l={l} mouth="teriak" look={[-0.75, 0.85]} jambul={pose === 'angkat'} /></g>
    </g>
  </g>
);

/** Sarang lebah madu setengah lingkaran, retak, masih nempel di patahan dahan */
const Sarang: React.FC = () => {
  const bentuk = 'M-150-96C-60-112 70-112 152-94C176-20 120 78 20 92C-80 100-176 20-150-96Z';
  return (
    <g>
      <ellipse cx={0} cy={92} rx={210} ry={34} fill="url(#bay)" />
      <g transform="rotate(-11)">
        <clipPath id="srg"><path d={bentuk} /></clipPath>
        <path d={bentuk} fill="#7a4715" transform="translate(12 10)" />
        <g clipPath="url(#srg)">
          <rect x={-190} y={-130} width={380} height={250} fill="#e0a13a" />
          {range(9).flatMap((r) => range(12).map((c) => { const x = -178 + c * 33 + (r % 2) * 16.5, y = -104 + r * 28; return <path key={`${r}-${c}`} d={`M${x} ${y - 16}l14 8v16l-14 8l-14-8v-16Z`} fill={['#b8701d', '#9c5a14', '#c98426', '#f3c45c'][Math.floor(rnd(`h${r}${c}`, 0, 3.6))]} />; }))}
          <path d="M60-130C130-60 90 60-20 120H200V-130Z" fill="#5f330c" opacity={0.38} />
        </g>
        <path d="M-20-108L4-66L-22-34L14 6L-2 38" stroke="#4a260a" strokeWidth={8} fill="none" strokeLinejoin="round" />
        <path d="M-108 34C-108 66-104 82-98 92C-90 80-90 66-90 46M-40 84C-42 108-36 118-30 122C-24 112-24 100-24 86" fill="#f6b52e" />
        <path d="M-236-104C-140-132 60-134 250-100L276-116L262-90L280-74L246-72C80-100-120-100-226-74L-250-88Z" fill="#7a5636" /><path d="M-226-74C-120-100 80-100 246-72L252-86C80-116-120-112-240-90Z" fill="#573a22" />
        <Rimbun k="dhn" x={-206} y={-122} w={62} h={42} n={8} daun={12} c={['#2f6a35', '#4f8f3b', '#86b84c']} />
      </g>
    </g>
  );
};

export const Hook: React.FC = () => (
  <Frame id="Sarang lebah *jatuh*" en="A beehive just *fell*">
    <Jauh h={700} />
    <Awan x={300} y={330} s={1} /><Awan x={900} y={410} s={0.72} />
    {/* sawah */}
    <path d="M0 694H1080V900H0Z" fill="#b9cf62" />
    {range(6).map((i) => <path key={i} d={`M0 ${712 + i * 26}Q540 ${700 + i * 30} 1080 ${714 + i * 25}`} stroke={i % 2 ? '#8db04a' : '#d8e08a'} strokeWidth={7 + i} fill="none" />)}
    <Kelapa k="k1" x={420} y={790} s={0.72} pucat /><Kelapa k="k3" x={18} y={860} s={1.2} /><Kelapa k="k4" x={700} y={775} s={0.58} pucat />
    <path d="M0 850C300 826 760 822 1080 846V1200H0Z" fill="url(#tanah)" />
    <Rimbun k="smk" x={985} y={800} w={150} h={110} c={['#2f6a35', '#4b8a3d', '#7fb04a']} />
    <Warung x={620} y={905} s={0.62} />
    <path d="M590 906C520 960 640 1010 560 1120L720 1120C730 1010 640 970 690 906Z" fill="#d6b578" opacity={0.9} />
    <Rumput k="r1" n={60} x={[0, 1080]} y={[880, 1130]} h={[14, 34]} c={['#4f8a34', '#c3d873', '#6fa442']} />
    {/* kolam */}
    <path d="M0 1168C160 1138 330 1186 540 1164S900 1140 1080 1172V1920H0Z" fill="#6b4a2a" />
    <path d="M0 1192C160 1162 330 1210 540 1188S900 1164 1080 1196V1920H0Z" fill="url(#air)" />
    <Ombak k="om" n={34} y={[1225, 1880]} />
    <Rumput k="r2" n={26} x={[-10, 190]} y={[1190, 1240]} h={[70, 170]} c={['#3c7a34', '#8fb84d', '#2d6230']} />
    <Rumput k="r3" n={22} x={[930, 1090]} y={[1190, 1240]} h={[60, 150]} c={['#3c7a34', '#8fb84d', '#2d6230']} />
    {/* orang */}
    <Orang id="a" l={KUNING} x={222} y={1130} s={0.98} baju={['#f2b92d', '#cf8f1c']} celana={['#5b6f86', '#435468']} pose="angkat" flip />
    <Orang id="b" l={MERAH} x={862} y={1130} s={0.98} baju={['#cf3f38', '#9e2b2a']} celana={['#6a5a48', '#4e4134']} pose="joran" />
    {/* sarang jatuh: garis gerak, debu, lebah berhamburan */}
    <g stroke="#fff6d8" strokeWidth={8} strokeLinecap="round" opacity={0.8}><path d="M470 640V850M548 560V830M624 660V860" /></g>
    <g fill="#ecd6a4">{range(16).map((i) => { const a = (i / 15) * Math.PI; return <circle key={i} cx={562 - Math.cos(a) * rnd(`db${i}`, 165, 240)} cy={1130 - Math.sin(a) * rnd(`dc${i}`, 5, 60)} r={rnd(`dr${i}`, 14, 34)} opacity={0.62} />; })}</g>
    <g transform="translate(556 1036)"><Sarang /></g>
    {range(24).map((i) => { const x = rnd(`la${i}`, 350, 740), y = rnd(`lr${i}`, 440, 940); return x > 480 && x < 725 && y > 650 && y < 800 ? null : <BeeKecil key={i} x={x} y={y} s={rnd(`ls${i}`, 0.75, 1.25)} r={rnd(`lt${i}`, -40, 40)} />; })}
    <Bee k="b1" x={420} y={850} s={0.95} r={14} /><Bee k="b2" x={690} y={862} s={0.9} r={-12} flip /><Bee k="b3" x={548} y={590} s={0.9} r={18} />
    {/* dahan tempat sarang tadi */}
    <path d="M1090 120C900 130 760 190 610 196L604 176L622 170L608 156C760 150 900 70 1090 40Z" fill="#6b4a2e" /><path d="M1090 120C900 130 760 190 610 196L612 184C760 176 900 116 1090 96Z" fill="#4c321d" />
    <path d="M604 156l22 14l-16 8l18 18" fill="#e3c08a" stroke="#e3c08a" strokeWidth={6} />
    <Rimbun k="d1" x={930} y={20} w={290} h={150} c={['#2b5f34', '#43833a', '#7cb04a']} n={16} daun={70} />
    <Rimbun k="d2" x={90} y={-20} w={230} h={120} c={['#2b5f34', '#43833a', '#7cb04a']} daun={50} />
  </Frame>
);

export const Nongol: React.FC = () => (
  <Frame id="Lebahnya *masih* di situ" en="The bees are *still* there">
    <Jauh h={560} />
    <Awan x={230} y={190} s={1.15} /><Awan x={860} y={120} s={0.8} />
    <Kelapa k="n1" x={450} y={650} s={0.8} pucat /><Kelapa k="n2" x={70} y={760} s={1.25} />
    <path d="M0 575C300 556 760 556 1080 572V900H0Z" fill="url(#tanah)" />
    <Rimbun k="nn" x={1010} y={520} w={170} h={150} c={['#2f6a35', '#4b8a3d', '#7fb04a']} />
    <Warung x={792} y={752} s={1.0} tutup>
      <rect x={-160} y={-200} width={190} height={120} fill="#54403a" />
      <g transform="translate(-32 -128) scale(.72)">
        <path d="M-70 110Q-74 66-30 62H30Q74 66 70 110Z" fill="#cf3f38" /><rect x={-17} y={46} width={34} height={28} fill={MERAH.skinD} />
        <Head id="w" l={MERAH} mouth="senyum" look={[-0.9, 0.7]} />
      </g>
    </Warung>
    <Rumput k="nr" n={70} x={[0, 1080]} y={[785, 860]} h={[18, 46]} c={['#4f8a34', '#c3d873', '#6fa442']} />
    <path d="M0 846C200 820 380 866 560 850S900 826 1080 856V1920H0Z" fill="#6b4a2a" />
    <path d="M0 872C200 846 380 892 560 876S900 852 1080 882V1920H0Z" fill="url(#air)" />
    <Ombak k="no" n={40} y={[920, 1880]} />
    <Rumput k="ns" n={30} x={[-20, 170]} y={[890, 960]} h={[100, 230]} c={['#3c7a34', '#8fb84d', '#2d6230']} />
    <Rumput k="nt" n={18} x={[960, 1100]} y={[880, 930]} h={[70, 150]} c={['#3c7a34', '#8fb84d', '#2d6230']} />
    {/* riak dan bayangan kepala di air */}
    <g fill="none" stroke="#d9f2f2">{[[400, 74, 5, 0.45], [300, 54, 7, 0.65], [212, 36, 9, 0.9]].map(([a, b, w, o], i) => <ellipse key={i} cx={540} cy={1232} rx={a} ry={b} strokeWidth={w} opacity={o} />)}</g>
    <ellipse cx={540} cy={1250} rx={190} ry={34} fill="#17495a" opacity={0.6} />
    <clipPath id="atasair"><path d="M0 0H1080V1228Q900 1228 700 1232Q540 1262 380 1232Q200 1228 0 1228Z" /></clipPath>
    <g clipPath="url(#atasair)">
      <rect x={478} y={1170} width={124} height={120} fill={KUNING.skinD} /><rect x={478} y={1170} width={70} height={120} fill={KUNING.skin} />
      <path d="M340 1290Q350 1216 470 1206Q540 1238 610 1206Q730 1216 740 1290Z" fill="#dba427" /><path d="M600 1210L610 1206Q730 1216 740 1290H610Z" fill="#b67d18" />
      <g transform="translate(540 1042) rotate(-3) scale(2.35)">
        <Head id="n" l={KUNING} mouth="ngap" look={[-0.35, -1]} wet />
        {/* eceng gondok nyangkut di kepala */}
        <g transform="translate(22 -86) rotate(12)"><path d="M0 4C-26 0-34-14-24-24C-10-30 6-14 6 2Z" fill="#8cc152" /><path d="M4 4C6-20 24-30 36-22C40-8 22 6 8 6Z" fill="#6aa53c" /><path d="M0 2L-20-18M8 3L30-16" stroke="#dff0a0" strokeWidth={2} /></g>
        <g fill="#d5f1f5" stroke="#6fb0c0" strokeWidth={1}>{[[-36, 10, 1], [38, 24, 1.1], [-30, 46, 0.9], [30, -30, 0.8], [-6, -34, 0.8]].map(([a, b, s], i) => <path key={i} transform={`translate(${a} ${b}) scale(${s})`} d="M0-8C5-1 5 6 0 6S-5-1 0-8Z" />)}</g>
      </g>
    </g>
    <path d="M334 1234Q540 1282 746 1234" stroke="#eefafa" strokeWidth={9} fill="none" strokeLinecap="round" />
    <g fill="#e4f6f7">{range(18).map((i) => { const k = i < 9 ? -1 : 1; return <circle key={i} cx={540 + k * rnd(`tx${i}`, 170, 300)} cy={rnd(`ty${i}`, 1040, 1215)} r={rnd(`tr${i}`, 4, 11)} />; })}</g>
    {/* kawanan nunggu, semua madep ke kepala */}
    {range(26).map((i) => { const x = rnd(`mx${i}`, 60, 1020), y = rnd(`my${i}`, 250, 690); return x > 560 && y > 360 ? null : <BeeKecil key={i} x={x} y={y} s={rnd(`ms${i}`, 0.9, 1.6)} r={rnd(`mr${i}`, -30, 30)} flip={x < 540} />; })}
    <Bee k="B1" x={196} y={720} s={1.75} r={30} flip /><Bee k="B2" x={392} y={560} s={1.35} r={38} flip />
    <Bee k="B3" x={566} y={748} s={1.35} r={-48} /><Bee k="B4" x={880} y={880} s={1.9} r={-24} /><Bee k="B5" x={170} y={1010} s={1.45} r={4} flip />
  </Frame>
);
