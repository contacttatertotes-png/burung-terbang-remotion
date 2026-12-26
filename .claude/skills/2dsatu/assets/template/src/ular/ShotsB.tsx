import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame } from 'remotion';
import { blink, INK, iv, Puff, Pt, ribbon } from './lib';
import { Bust, Hand, ManFull, ManHead } from './Man';
import { Shadow, Tint } from './ShotsA';
import { bodyPts, KepalaAtas, SnakeBody, SnakeHead } from './Snake';
import { Bambu, Dapur, TanahAtas, Hutan, Klinik, Lab, PosDamkar, RuangTamu, Sawah, Warung } from './Loc';
import { Kalender, PapanGantung, Pigura } from './Watermark';
import { Foreground, Layer, Vignette, Yard } from './Yard';

const push = (f: number, n: number, a = 1, b = 1.07) => iv(f, [0, n], [a, b], Easing.linear);
const pop = (f: number, at: number) => iv(f, [at, at + 7], [0, 1], Easing.out(Easing.back(2.2)));

const Cross: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${k * s})`} strokeLinecap="round">
    <path d="M-130 -130L130 130M130 -130L-130 130" stroke={INK} strokeWidth={82} />
    <path d="M-130 -130L130 130M130 -130L-130 130" stroke="#e5331f" strokeWidth={58} />
    <path d="M-130 -142L-30 -42M130 -142L30 -42" stroke="#ff7d66" strokeWidth={12} />
  </g>
);

const Kerudung = (
  <g strokeLinejoin="round">
    <path fillRule="evenodd" fill="#2f8f8a" stroke={INK} strokeWidth={11}
      d="M0 -380C-250 -380 -292 -130 -274 50C-262 250 -350 360 -450 470Q0 720 450 470C350 360 262 250 274 50C292 -130 250 -380 0 -380ZM0 -226C146 -226 190 -110 190 30C186 200 92 306 0 308C-92 306 -186 200 -190 30C-190 -110 -146 -226 0 -226Z" />
    <path d="M190 -250C250 -120 224 120 250 260C280 350 360 420 430 470Q300 540 170 570C210 420 214 300 200 160Z" fill="#1d6561" />
    <path d="M-120 330Q0 420 140 330M-200 380Q-40 500 120 450M-190 -230C-120 -320 60 -350 140 -290" stroke="#1d6561" strokeWidth={9} fill="none" />
  </g>
);

const Peci = (
  <g strokeLinejoin="round">
    <path d="M-206 -60L-204 -190H-170L-184 -70ZM206 -60L204 -190H170L184 -70Z" fill="#2b2420" stroke={INK} strokeWidth={8} />
    <path d="M-210 -168L-186 -366Q0 -404 186 -366L210 -168Q0 -222 -210 -168Z" fill="#25282c" stroke={INK} strokeWidth={12} />
    <path d="M-150 -340Q-60 -362 20 -362" stroke="#5b626a" strokeWidth={12} fill="none" strokeLinecap="round" />
  </g>
);

const Helm = (
  <g strokeLinejoin="round">
    <path d="M-236 -150C-250 -420 250 -420 236 -150Z" fill="#d8321f" stroke={INK} strokeWidth={12} />
    <path d="M90 -350C190 -310 236 -240 236 -150H130C140 -230 130 -300 90 -350Z" fill="#9c1f14" />
    <path d="M-30 -356Q0 -372 30 -356L22 -160H-22Z" fill="#f0c33a" stroke={INK} strokeWidth={8} />
    <path d="M-296 -148Q0 -226 296 -148Q306 -112 276 -112Q0 -176 -276 -112Q-306 -112 -296 -148Z" fill="#b82717" stroke={INK} strokeWidth={11} />
    <path d="M-62 -290H62V-226Q56 -190 0 -172Q-56 -190 -62 -226Z" fill="#f6d95c" stroke={INK} strokeWidth={9} />
    <path d="M0 -276C26 -250 30 -226 0 -204C-30 -226 -20 -244 0 -276Z" fill="#d8321f" />
  </g>
);

/** kepala ular di tanah, dipakai beberapa shot */
const HeadOnGround: React.FC<{ x: number; y: number; s: number } & React.ComponentProps<typeof SnakeHead>> = ({ x, y, s, ...p }) => (
  <g>
    <Shadow x={x + 70 * s} y={y + 98 * s} rx={390 * s} ry={30 * s} />
    <ellipse cx={x - 262 * s} cy={y + 88 * s} rx={100 * s} ry={20 * s} fill="#8f2219" />
    <g transform={`translate(${x} ${y}) scale(${s})`}><SnakeHead {...p} /></g>
  </g>
);

/** 2: banyak orang ngira aman */
export const S2: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 100) };
  const nod = (o: number) => Math.sin(f * 0.18 + o) * 4;
  const k = pop(f, 14);
  const orang = (x: number, y: number, o: number, bust: React.ReactNode, head: React.ReactNode) => (
    <g transform={`translate(${x} ${y}) scale(.7)`}>
      <g transform="translate(0 390)">{bust}</g>
      <g transform={`translate(0 ${nod(o)}) rotate(${nod(o + 1)})`}>{head}</g>
    </g>
  );
  return (
    <AbsoluteFill>
      <Warung f={f} cam={{ x: 0, y: 0, z: cam.z * 1.08 }} blur={7} />
      <Layer cam={cam} depth={0.8} blur={1}><PapanGantung f={f} /></Layer>
      <Layer cam={cam} depth={1}>
        {orang(196, 880, 0, <Bust cloth="#8c3f5c" />, <ManHead ibu stache={false} hat={Kerudung} px={0.7} py={-0.5} lid={blink(f, [40])} />)}
        {orang(888, 860, 2, <Bust cloth="#3d6b4a" />, <ManHead muda stache={false} hat={Peci} px={-0.7} py={-0.5} lid={blink(f, [26, 70])} />)}
        {orang(540, 960, 4, <Bust />, <ManHead px={0.3} py={-0.6} lid={Math.max(0.42, blink(f, [30]))} />)}
        <g transform={`translate(700 330) scale(${k * 0.92})`}>
          <Puff sw={10} base="#e3e7ea" light="#ffffff" c={[[-190, 0, 110], [-90, -80, 130], [70, -90, 140], [190, -20, 120], [100, 70, 130], [-70, 80, 130]]} />
          <rect x={-190} y={-110} width={370} height={210} rx={90} fill="#fff" />
          <g transform="translate(-46 6) scale(.46)"><SnakeHead lid={1} /></g>
          <path d="M80 70L122 116L210 6" stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M80 70L122 116L210 6" stroke="#43b04a" strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <circle cx={620} cy={580} r={27 * k} fill="#fff" stroke={INK} strokeWidth={9} />
        <circle cx={580} cy={640} r={16 * k} fill="#fff" stroke={INK} strokeWidth={8} />
      </Layer>
      <Vignette />
    </AbsoluteFill>
  );
};

const Scan: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 48%, #15457e, #071633 75%)' }}>
    <svg viewBox="0 0 1080 1920">
      {[...Array(13)].map((_, i) => (<path key={i} d={`M${i * 90} 0V1920`} stroke="#6fb4ff" strokeWidth={2} opacity={0.13} />))}
      {[...Array(23)].map((_, i) => (<path key={i} d={`M0 ${i * 90}H1080`} stroke="#6fb4ff" strokeWidth={2} opacity={0.13} />))}
      <rect y={((f * 16) % 2100) - 150} width={1080} height={150} fill="#7fc4ff" opacity={0.1} />
    </svg>
  </AbsoluteFill>
);
const glow = { filter: 'drop-shadow(0 0 14px #ffd23c)' };

/** 3a: refleks, saraf di kepala masih nyala */
export const S3a: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 70, 1, 1.09) };
  const tw = Math.max(0, Math.sin(f * 0.42)) ** 6;
  const p = `translate(400 960) scale(1.32)`;
  const nerve = 'M-262 4C-180 -10 -90 -70 10 -92M10 -92C70 -60 90 -20 60 60M10 -92C120 -40 230 -30 350 -30M60 60C150 76 250 70 340 46M-90 -56C-60 0 -40 40 0 62';
  return (
    <AbsoluteFill>
      <Scan f={f} />
      <Layer cam={cam} depth={1}>
        <g transform={p} style={{ filter: 'hue-rotate(105deg) saturate(.7) brightness(.72)' }}><SnakeHead open={0.05 + tw * 0.28} pupil={0.12} lookX={0.3} /></g>
        <g transform={`${p} rotate(${-tw * 11})`} style={glow} fill="none" strokeLinecap="round">
          <path d={nerve} stroke="#ffcf3a" strokeWidth={11} />
          <path d={nerve} stroke="#fff8d0" strokeWidth={5} strokeDasharray="26 60" strokeDashoffset={-f * 11} />
          <g transform="translate(12 -96)" strokeWidth={6} stroke={INK}>
            <Puff sw={6} base="#e58f9a" light="#f7b7bd" c={[[-34, 0, 26], [0, -14, 30], [34, -2, 25], [6, 14, 24]]} />
          </g>
        </g>
        {tw > 0.3 && [0, 1, 2].map((i) => (<path key={i} d={`M${1000 + i * 26} ${860 + i * 14}q34 90 0 180`} stroke="#ffe48a" strokeWidth={10} fill="none" strokeLinecap="round" opacity={tw} />))}
      </Layer>
      <Vignette k={1.1} />
    </AbsoluteFill>
  );
};

/** 3b: berjam-jam (siang -> malam) */
export const S3b: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 60, z: push(f, 70, 1.05, 1.14) };
  const n = iv(f, [4, 32], [0, 1]);
  return (
    <AbsoluteFill>
      <Sawah f={f * 5} cam={cam} n={n} />
      <Layer cam={cam} depth={1}>
        <HeadOnGround x={470} y={1160} s={0.95} open={0.04 + 0.1 * Math.max(0, Math.sin(f * 0.6)) ** 4} pupil={0.5} lid={0.15} />
        <g transform="translate(620 560)" strokeLinecap="round">
          <circle r={176} fill={INK} /><circle r={160} fill="#c9973a" /><circle r={134} fill="#fff8e4" stroke={INK} strokeWidth={8} />
          {[...Array(12)].map((_, i) => (<path key={i} transform={`rotate(${i * 30})`} d={`M0 -118V${i % 3 ? -106 : -96}`} stroke={INK} strokeWidth={i % 3 ? 7 : 12} />))}
          <path transform={`rotate(${40 + f * 7})`} d="M0 14V-62" stroke={INK} strokeWidth={15} />
          <path transform={`rotate(${f * 84})`} d="M0 18V-98" stroke={INK} strokeWidth={9} />
          <circle r={13} fill="#d8321f" stroke={INK} strokeWidth={6} />
        </g>
      </Layer>
      <AbsoluteFill style={{ background: '#5c78c8', mixBlendMode: 'multiply', opacity: n * 0.42 }} />
      <Foreground f={f} cam={cam} h={210} />
      <Vignette k={1.1} />
    </AbsoluteFill>
  );
};

/** 5: ibu nanya */
export const S5: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 100) };
  const talk = 0.24 + 0.16 * Math.max(0, Math.sin(f * 0.75));
  return (
    <AbsoluteFill>
      <Dapur f={f} cam={{ x: 0, y: 0, z: cam.z * 1.08 }} blur={7} />
      <Layer cam={cam} depth={1}>
        <g transform="translate(540 1220)"><Bust cloth="#c65a78">{[...Array(16)].map((_, i) => (<circle key={i} cx={-420 + (i % 8) * 120} cy={360 + Math.floor(i / 8) * 170 + (i % 2) * 70} r={20} fill="#f3c5a8" opacity={0.8} />))}</Bust></g>
        <g transform={`translate(540 800) rotate(${5 + Math.sin(f * 0.12) * 2}) scale(1.06)`}><ManHead ibu stache={false} hat={Kerudung} panic={talk} px={-0.5} py={0.3} lid={blink(f, [22, 60])} /></g>
        {[[190, 420, -16, 8], [900, 330, 14, 14], [960, 640, 22, 20]].map(([x, y, r, at], i) => (
          <text key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${pop(f, at)})`} textAnchor="middle" fontFamily="InterSub" fontWeight={700} fontSize={220 - i * 40} fill="#f7c948" stroke={INK} strokeWidth={26} strokeLinejoin="round" style={{ paintOrder: 'stroke' }}>?</text>
        ))}
      </Layer>
      <Vignette />
    </AbsoluteFill>
  );
};

const Label: React.FC<{ x: number; y: number; w: number; t: string; to: Pt; k: number }> = ({ x, y, w, t, to, k }) => (
  <g opacity={k}>
    <path d={`M${x} ${y}L${to[0]} ${to[1]}`} stroke={INK} strokeWidth={14} /><path d={`M${x} ${y}L${to[0]} ${to[1]}`} stroke="#fff3c4" strokeWidth={6} />
    <circle cx={to[0]} cy={to[1]} r={12} fill="#fff3c4" stroke={INK} strokeWidth={6} />
    <rect x={x - w / 2} y={y - 44} width={w} height={84} rx={16} fill="#fff3c4" stroke={INK} strokeWidth={9} />
    <text x={x} y={y + 14} textAnchor="middle" fontFamily="InterSub" fontWeight={700} fontSize={42} fill={INK}>{t}</text>
  </g>
);

/** 6: kantong bisa + taring */
export const S6: React.FC<{ k1?: number; k2?: number }> = ({ k1 = 18, k2 = 28 }) => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 100, 1, 1.08) };
  const open = iv(f, [0, 16], [0.1, 0.72], Easing.out(Easing.back(1.4)));
  const pulse = 1 + Math.sin(f * 0.3) * 0.05;
  const drop = (f % 34) / 34;
  const duct = 'M70 -52C130 -14 230 -34 300 -20C330 -14 342 4 340 34';
  return (
    <AbsoluteFill>
      <Lab f={f} cam={{ x: 0, y: 0, z: cam.z * 1.1 }} blur={9} />
      <AbsoluteFill style={{ background: '#08161d', opacity: 0.35 }} />
      <Layer cam={cam} depth={1}>
        <g transform="translate(360 1010) scale(1.4)">
          <SnakeHead open={open} pupil={0.2} lid={0.1} overlay={
            <g strokeLinecap="round" strokeLinejoin="round">
              <path d={duct} stroke={INK} strokeWidth={26} fill="none" /><path d={duct} stroke="#c8f04a" strokeWidth={14} fill="none" style={{ filter: 'drop-shadow(0 0 10px #c8f04a)' }} />
              <g transform={`translate(-4 -72) scale(${pulse})`} style={{ filter: 'drop-shadow(0 0 16px #c8f04a)' }}>
                <path d="M-88 6C-96 -40 -20 -58 40 -40C88 -26 96 12 70 26C20 46 -76 46 -88 6Z" fill="#a9d62e" stroke={INK} strokeWidth={9} />
                <path d="M-66 -6C-50 -34 10 -40 40 -24" stroke="#eaff9c" strokeWidth={11} fill="none" />
              </g>
            </g>} />
          <path transform={`translate(330 ${-58 + drop * drop * 330}) scale(${0.7 + drop * 0.5})`} d="M0 -24C16 0 18 20 0 22C-18 20 -16 0 0 -24Z" fill="#c8f04a" stroke={INK} strokeWidth={6} opacity={drop < 0.85 ? 1 : 0} />
        </g>
        <Label x={290} y={560} w={330} t="Kantong bisa" to={[306, 868]} k={iv(f, [k1, k1 + 6], [0, 1])} />
        <Label x={850} y={420} w={200} t="Taring" to={[812, 760]} k={iv(f, [k2, k2 + 6], [0, 1])} />
      </Layer>
      <Vignette k={1.2} />
    </AbsoluteFill>
  );
};

/** 7: ibarat mungut suntikan */
export const S7: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 90, 1, 1.09) };
  const r = iv(f, [0, 40], [0, 1], Easing.out(Easing.cubic));
  return (
    <AbsoluteFill>
      <Klinik f={f} cam={{ x: 0, y: 0, z: cam.z * 1.05 }} blur={9} />
      <Layer cam={cam} depth={0.6} blur={1}><Kalender /></Layer>
      <Layer cam={cam} depth={1}>
        <Shadow x={520} y={1180} rx={430} ry={34} />
        <g transform="translate(560 1080) rotate(-5)" strokeLinejoin="round" strokeLinecap="round">
          <path d="M-240 0H-470" stroke={INK} strokeWidth={17} /><path d="M-240 0H-466" stroke="#d6dee2" strokeWidth={7} />
          <path d="M-290 -26H-226V26H-290Z" fill="#e9eef0" stroke={INK} strokeWidth={9} />
          <path d="M170 -18H380V18H170Z" fill="#cfd8dc" stroke={INK} strokeWidth={9} />
          <rect x={372} y={-74} width={36} height={148} rx={14} fill="#e9eef0" stroke={INK} strokeWidth={10} />
          <rect x={-228} y={-74} width={420} height={148} rx={20} fill="#e8f4f6" stroke={INK} strokeWidth={12} />
          <path d={`M-216 ${-22 + Math.sin(f * 0.2) * 5}Q-60 ${-34 - Math.sin(f * 0.2) * 8} 118 -24V62H-216Z`} fill="#a9d62e" style={{ filter: 'drop-shadow(0 0 14px #c8f04a)' }} />
          <rect x={114} y={-66} width={38} height={132} rx={8} fill="#39474d" stroke={INK} strokeWidth={8} />
          {[...Array(8)].map((_, i) => (<path key={i} d={`M${-190 + i * 38} -66v${i % 2 ? 22 : 36}`} stroke={INK} strokeWidth={6} />))}
          <path d="M-200 -50H90" stroke="#fff" strokeWidth={12} opacity={0.8} />
          <rect x={204} y={-96} width={24} height={192} rx={10} fill="#e9eef0" stroke={INK} strokeWidth={9} />
          <path transform={`translate(-474 ${10 + (f % 30) * 4})`} d="M0 -22C15 0 17 18 0 20C-17 18 -15 0 0 -22Z" fill="#c8f04a" stroke={INK} strokeWidth={6} opacity={(f % 30) < 26 ? 1 : 0} />
        </g>
        <g transform={`translate(${900 - 330 * r} ${540 + 400 * r}) rotate(-50) scale(.94)`}><Hand curl={Math.sin(f * 0.3)} /></g>
      </Layer>
      <Vignette k={1.1} />
    </AbsoluteFill>
  );
};

/** 8: badan menggeliat, bapak kaget */
export const S8: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: iv(f, [0, 80], [0, 70], Easing.linear), z: push(f, 80, 1.02, 1.12) };
  const j = f < 26 ? Math.abs(Math.sin((f / 13) * Math.PI)) * 90 * (1 - f / 40) : 0;
  return (
    <AbsoluteFill style={{ transform: 'rotate(-5deg) scale(1.2)' }}>
      <Sawah f={f} cam={cam} />
      <Layer cam={cam} depth={1}>
        <Shadow x={770} y={1246} rx={220 - j} ry={24} />
        <g transform={`translate(770 ${1240 - j}) scale(.94)`}><ManFull f={f} lid={0} panic={iv(f, [2, 8], [0, 1])} golok={false} armL={62 + Math.sin(f * 0.9) * 9} armR={-74 - Math.sin(f * 0.9) * 9} px={-0.6} /></g>
        <Shadow x={330} y={1212} rx={250} ry={24} />
        <ellipse cx={128} cy={1206} rx={64} ry={20} fill="#8f2219" />
        <g transform="translate(150 1168) scale(.92)"><SnakeBody f={f * 1.7} /></g>
        {[0, 1, 2].map((i) => (<path key={i} d={`M${210 + i * 130} ${1010 - i * 14}q34 -30 68 0`} stroke="#fff3cf" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.4 + 0.5 * Math.sin(f * 0.5 + i)} />))}
      </Layer>
      <Foreground f={f} cam={cam} h={90} />
      <Vignette />
    </AbsoluteFill>
  );
};

/** 9: saraf badan masih kirim sinyal */
export const S9: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 70, 1, 1.08) };
  const pts = bodyPts(f);
  const d = 'M' + pts.map((p) => p.join(' ')).join('L');
  return (
    <AbsoluteFill>
      <Scan f={f} />
      <Layer cam={cam} depth={1}>
        <g transform="translate(110 1000) scale(2)">
          <g style={{ filter: 'hue-rotate(105deg) saturate(.7) brightness(.72)' }}><SnakeBody f={f} /></g>
          <g style={glow} fill="none" strokeLinecap="round">
            <path d={d} stroke="#ffcf3a" strokeWidth={8} />
            {pts.filter((_, i) => i % 6 === 3 && i < 56).map(([x, y], i) => (<path key={i} d={`M${x} ${y}l-9 -22M${x} ${y}l9 22`} stroke="#ffcf3a" strokeWidth={4} />))}
            {[0, 1, 2].map((i) => { const p = pts[Math.floor((f * 1.6 + i * 20) % 60)]; return <circle key={i} cx={p[0]} cy={p[1]} r={12} fill="#fffbe0" />; })}
          </g>
        </g>
      </Layer>
      <Vignette k={1.1} />
    </AbsoluteFill>
  );
};

const Golok: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-20 0C-60 -150 -70 -330 -40 -520C40 -490 96 -380 88 -250L50 0Z" fill="#c4ccd0" stroke={INK} strokeWidth={14} />
    <path d="M-30 -30C-60 -170 -60 -330 -36 -470" stroke="#f4f8fa" strokeWidth={18} fill="none" />
    <rect x={-34} y={-6} width={92} height={230} rx={26} fill="#6b3f22" stroke={INK} strokeWidth={14} />
    <path d="M-20 60H44M-20 120H44M-20 180H44" stroke={INK} strokeWidth={8} opacity={0.6} />
  </g>
);

/** 10a: jangan penggal ular */
export const S10a: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 60) };
  const sw = Math.sin(f * 0.12) * 8;
  const neck: Pt[] = [...Array(30)].map((_, i) => { const t = i / 29; return [330 + Math.sin(t * 5.2) * 70 * (1 - t * 0.4) - t * 90 + sw * t, 1190 - t * 370]; });
  const tone = (w: number, c: string, dy = 0) => [[1210, 235, 62], [1150, 190, 50], [1096, 140, 38]].map(([y, rx, ry]) => (<ellipse key={y} cx={350} cy={y + dy} rx={rx} ry={ry} fill="none" stroke={c} strokeWidth={w} />));
  return (
    <AbsoluteFill>
      <Hutan f={f} cam={{ x: 0, y: 40, z: cam.z * 1.08 }} blur={7} />
      <Layer cam={cam} depth={1}>
        <Shadow x={370} y={1264} rx={330} ry={36} />
        {[[1210, 235, 62], [1150, 190, 50], [1096, 140, 38]].map(([y, rx, ry]) => (
          <g key={y} fill="none">
            <ellipse cx={350} cy={y} rx={rx} ry={ry} stroke={INK} strokeWidth={88} />
            <ellipse cx={350} cy={y} rx={rx} ry={ry} stroke="#5d9a38" strokeWidth={70} />
            <ellipse cx={350} cy={y - 14} rx={rx} ry={ry} stroke="#86bd4e" strokeWidth={18} />
          </g>
        ))}
        <path d={ribbon(neck, () => 40)} fill="#5d9a38" stroke={INK} strokeWidth={18} strokeLinejoin="round" />
        <path d={ribbon(neck, () => 40)} fill="#5d9a38" /><path d={ribbon(neck, () => 40, 0.3, 1)} fill="#e6dc9a" /><path d={ribbon(neck, () => 40, -0.85, -0.45)} fill="#86bd4e" />
        <g transform={`translate(${330 + sw} 800) scale(.62)`}><SnakeHead cut={false} tongue={Math.max(0, Math.sin(f * 0.5))} pupil={0.4} lookX={0.5} /></g>
        <g transform={`translate(890 760) rotate(${-38 + Math.sin(f * 0.2) * 4})`}><Golok /></g>
        <Cross x={790} y={560} k={pop(f, 14)} s={1.15} />
      </Layer>
      <Vignette />
    </AbsoluteFill>
  );
};

/** 10b: jangan pungut pakai tangan, kamera dari atas */
export const S10b: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 70, 1.02, 1.12) };
  const r = iv(f, [0, 16], [0, 1], Easing.out(Easing.cubic));
  return (
    <AbsoluteFill>
      <TanahAtas cam={cam} />
      <Layer cam={cam} depth={1}>
        <ellipse cx={360} cy={1190} rx={96} ry={62} fill="#8f2219" />
        <g transform={`translate(372 800) rotate(${8 + Math.sin(f * 0.5) * 1.2})`}><KepalaAtas pupil={0.3} /></g>
        <g transform={`translate(${880 - 270 * r + Math.sin(f * 0.5) * 3} ${330 + 300 * r}) rotate(-42) scale(.92)`}><g transform="translate(18 46)" opacity={0.3} style={{ filter: 'brightness(0) blur(8px)' }}><Hand /></g><Hand /></g>
        <Cross x={840} y={520} k={pop(f, 18)} s={1.15} />
      </Layer>
      <Vignette />
    </AbsoluteFill>
  );
};

/** 11a: jaga jarak */
export const S11a: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 50, 1.06, 1) };
  const x = iv(f, [0, 22], [640, 860]);
  const k = iv(f, [18, 30], [0, 1]);
  return (
    <AbsoluteFill>
      <Yard f={f} cam={cam} />
      <Layer cam={cam} depth={1}>
        <HeadOnGround x={150} y={1190} s={0.42} pupil={0.4} />
        <Shadow x={x} y={1236} rx={190} ry={22} />
        <g transform={`translate(${x} ${1230 }) scale(.82)`}><ManFull f={f} lid={0} panic={0.35} golok={false} armL={10} armR={-6} walk={iv(f, [20, 26], [1, 0])} /></g>
        <g opacity={k} strokeLinecap="round" fill="none">
          {[[INK, 24], ['#f7c948', 12]].map(([c, w]) => (<g key={c} stroke={c as string} strokeWidth={w as number}><path d={`M370 1090H${370 + 270 * k}`} strokeDasharray="34 30" /><path d={`M400 1056L362 1090L400 1124M${610} 1056L648 1090L610 1124`} strokeLinejoin="round" /></g>))}
        </g>
      </Layer>
      <Foreground f={f} cam={cam} h={210} />
      <Vignette />
    </AbsoluteFill>
  );
};

/** 11b: telepon damkar */
export const S11b: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 60) };
  const talk = 0.3 + 0.2 * Math.max(0, Math.sin(f * 0.8));
  return (
    <AbsoluteFill>
      <RuangTamu f={f} cam={{ x: 0, y: 0, z: cam.z * 1.06 }} blur={7} />
      <Layer cam={cam} depth={0.6} blur={1}><Pigura /></Layer>
      <Layer cam={cam} depth={1}>
        <g transform="translate(500 1220)"><Bust /></g>
        <g transform={`translate(500 800) rotate(${4 + Math.sin(f * 0.2)}) scale(1.1)`}><ManHead panic={talk} px={0.3} py={0} f={f} /></g>
        <g transform="translate(776 850) rotate(9)" strokeLinejoin="round" strokeLinecap="round">
          <path d="M10 130C40 260 110 460 230 620L420 520C300 400 200 260 150 90Z" fill="#c98d5a" stroke={INK} strokeWidth={12} />
          <rect x={-46} y={-190} width={104} height={330} rx={22} fill="#2d3338" stroke={INK} strokeWidth={11} />
          <path d="M34 -166V110" stroke="#5b666e" strokeWidth={9} />
          <path d="M60 -60C130 -70 180 0 160 110C150 170 60 180 20 140Z" fill="#c98d5a" stroke={INK} strokeWidth={11} />
          {[-34, 20, 74, 124].map((y) => (<rect key={y} x={-62} y={y} width={136} height={50} rx={25} fill="#c98d5a" stroke={INK} strokeWidth={10} />))}
        </g>
        {[0, 1, 2].map((i) => (<path key={i} d={`M${880 + i * 38} ${640 - i * 26}q44 40 40 104`} stroke="#fff3cf" strokeWidth={13} fill="none" strokeLinecap="round" opacity={(f * 0.12 + 3 - i) % 3 < 1.6 ? 1 : 0.25} />))}
      </Layer>
      <Vignette />
    </AbsoluteFill>
  );
};

/** 11c: petugas damkar + penjepit */
export const S11c: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 60) };
  const w = Math.sin(f * 0.14);
  return (
    <AbsoluteFill>
      <PosDamkar f={f} cam={{ x: 0, y: 0, z: cam.z * 1.06 }} blur={6} />
      <Layer cam={cam} depth={1}>
        <g transform="translate(690 1170) scale(.92)"><Bust cloth="#d9782a">
          <path d="M-130 60L-20 300V1100M130 60L20 300" stroke={INK} strokeWidth={9} fill="none" />
          <path d="M-552 560L-330 560V640H-560ZM552 560H330V640H560ZM-330 440H330V510H-330Z" fill="#f4ec9a" stroke={INK} strokeWidth={8} />
        </Bust></g>
        <g transform={`translate(690 790) rotate(${w * 1.5}) scale(.92)`}><ManHead hat={Helm} stache={false} px={-0.8} py={0.55} lid={Math.max(0.3, blink(f, [20]))} /></g>
        <g transform={`rotate(${w * 1.4} 200 1620)`} strokeLinejoin="round" strokeLinecap="round">
          <path d="M196 1130V1960" stroke={INK} strokeWidth={38} /><path d="M196 1130V1960" stroke="#b9c3c8" strokeWidth={20} />
          <g transform="translate(176 1000) scale(.52)"><SnakeHead open={0.22 + w * 0.1} pupil={0.3} /></g>
          <path d="M196 1140C96 1124 66 1040 96 936M196 1140C290 1124 300 1040 262 936" stroke={INK} strokeWidth={36} fill="none" /><path d="M196 1140C96 1124 66 1040 96 936M196 1140C290 1124 300 1040 262 936" stroke="#d8321f" strokeWidth={18} fill="none" />
        </g>
        <path d="M300 1572C420 1580 570 1620 680 1710C730 1770 700 1860 610 1860C500 1840 390 1770 300 1738Z" fill="#d9782a" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
        <path d="M262 1566L330 1546L356 1732L290 1742Z" fill="#f4ec9a" stroke={INK} strokeWidth={9} />
        <path d="M290 1580C250 1560 170 1560 146 1590C120 1630 130 1720 160 1738C200 1756 270 1750 300 1728Z" fill="#3a3f45" stroke={INK} strokeWidth={12} />
        {[1600, 1638, 1676].map((y) => (<path key={y} d={`M140 ${y}H226`} stroke={INK} strokeWidth={9} strokeLinecap="round" />))}
      </Layer>
      <Vignette />
    </AbsoluteFill>
  );
};

/** 12a: jari bengkak */
export const S12a: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 60, 1, 1.1) };
  const p = 0.5 + 0.5 * Math.sin(f * 0.35);
  return (
    <AbsoluteFill>
      <Bambu f={f} cam={{ x: 0, y: 120, z: cam.z * 1.35 }} blur={12} />
      <Layer cam={cam} depth={1}>
        {[0, 1, 2].map((i) => { const t = ((f / 36 + i / 3) % 1); return <circle key={i} cx={360} cy={910} r={90 + t * 330} fill="none" stroke="#ff5a3c" strokeWidth={14} opacity={(1 - t) * 0.6} />; })}
        <g transform={`translate(190 900) rotate(-4) scale(1.32)`}>
          <Hand curl={p} />
          <clipPath id="jari"><path d="M26 -31C-10 -30 -12 26 22 32C90 40 170 44 256 56L330 70L330 -80L262 -46C180 -44 100 -38 26 -31Z" /></clipPath>
          <g clipPath="url(#jari)">
            <ellipse cx={130} cy={4} rx={190} ry={76} fill="#b3264a" opacity={0.42 + p * 0.2} />
            <ellipse cx={116} cy={0} rx={96} ry={50} fill="#6d1c5c" opacity={0.42} />
          </g>
          {[96, 140].map((x) => (<g key={x}><circle cx={x} cy={-6} r={11} fill="#5a0f14" stroke={INK} strokeWidth={4} /><path d={`M${x} 2q3 14 -1 24`} stroke="#c0291d" strokeWidth={7} strokeLinecap="round" /></g>))}
        </g>
      </Layer>
      <Tint />
      <AbsoluteFill style={{ background: '#d3150c', mixBlendMode: 'multiply', opacity: p * 0.25 }} />
      <Vignette k={1.25} />
    </AbsoluteFill>
  );
};

/** 12b: lari ke IGD */
export const S12b: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 60, 1, 1.08) };
  const x = iv(f, [0, 40], [980, 700], Easing.out(Easing.quad));
  const on = 0.75 + 0.25 * Math.sin(f * 0.5);
  return (
    <AbsoluteFill>
      <Yard f={f} cam={{ ...cam, y: -60 }} house={false} mood="night" />
      <Layer cam={cam} depth={1}>
        <path d="M-200 1130H1300V2300H-200Z" fill="#8b9197" stroke={INK} strokeWidth={8} />
        <path d="M-200 1130H1300V1176H-200Z" fill="#c9ced2" stroke={INK} strokeWidth={8} />
        {[0, 1, 2, 3].map((i) => (<path key={i} d={`M${60 + i * 300} 1560h170l-30 46h-170Z`} fill="#e9ecee" opacity={0.7} />))}
        <g strokeLinejoin="round">
          <rect x={-120} y={420} width={1010} height={716} fill="#eef1ea" stroke={INK} strokeWidth={12} />
          <path d="M740 426H884V1130H740Z" fill="#c3cbc9" />
          <rect x={-150} y={384} width={1070} height={58} fill="#4d8f86" stroke={INK} strokeWidth={11} />
          {[30, 690].map((a) => (<g key={a}><rect x={a} y={690} width={130} height={170} fill="#8fc3d6" stroke={INK} strokeWidth={10} /><path d={`M${a + 65} 690v170M${a + 16} 730l40 -30`} stroke={INK} strokeWidth={6} /></g>))}
          <rect x={214} y={740} width={420} height={396} fill="#bfe0ea" stroke={INK} strokeWidth={12} />
          <path d="M424 740V1136M250 860L330 770M460 900L570 780" stroke={INK} strokeWidth={8} opacity={0.75} />
          <path d="M160 700H690L650 748H200Z" fill="#4d8f86" stroke={INK} strokeWidth={10} />
          <rect x={214} y={486} width={420} height={180} rx={20} fill="#d8321f" stroke={INK} strokeWidth={13} style={{ filter: `drop-shadow(0 0 ${34 * on}px #ff5a3c)` }} />
          <text x={424} y={626} textAnchor="middle" fontFamily="InterSub" fontWeight={700} fontSize={140} fill="#fff" letterSpacing={6}>IGD</text>
        </g>
        <path fillRule="evenodd" d="M-600 -400H1700V2400H-600ZM214 740H634V1136H214ZM214 486H634V666H214Z" fill="#0c1638" opacity={0.5} />
        <path d="M214 1136H634L800 1560H60Z" fill="#ffe9a8" opacity={0.3} />
        <Shadow x={x} y={1282} rx={190} ry={22} />
        <g transform={`translate(${x} 1276) rotate(-5) scale(.72)`}><ManFull f={f} lid={0} panic={0.8} golok={false} armL={58} armR={-20 + Math.sin(f * 0.4) * 16} bandage walk={1} /></g>
        {[0, 1, 2].map((i) => (<path key={i} d={`M${x + 210} ${940 + i * 90}h${120 - i * 20}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.7} />))}
      </Layer>
      <Vignette />
    </AbsoluteFill>
  );
};

/** 13: mata ular, close-up ekstrem */
export const S13: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, z: push(f, 100, 1, 1.14) };
  const pu = iv(f, [10, 16], [92, 26]);
  const lid = blink(f, [44]);
  const sc: React.ReactNode[] = [];
  for (let r = 0; r < 17; r++)
    for (let c = 0; c < 9; c++) {
      const x = -60 + c * 150 + (r % 2) * 75;
      const y = 1960 - r * 128;
      sc.push(<g key={`${r}-${c}`}><path d={`M${x - 82} ${y - 60}Q${x} ${y - 130} ${x + 82} ${y - 60}Q${x + 72} ${y + 60} ${x} ${y + 96}Q${x - 72} ${y + 60} ${x - 82} ${y - 60}Z`} fill={(r * 3 + c * 5) % 4 ? '#5d9a38' : '#4b842f'} stroke={INK} strokeWidth={9} /><path d={`M${x - 52} ${y - 58}Q${x} ${y - 100} ${x + 46} ${y - 62}`} stroke="#86bd4e" strokeWidth={13} fill="none" strokeLinecap="round" /></g>);
    }
  const EYE = 'M120 850C230 600 470 520 640 560C840 600 940 740 970 850C880 1050 720 1130 560 1130C380 1130 200 1040 120 850Z';
  return (
    <AbsoluteFill style={{ background: '#2c4a1c' }}>
      <Layer cam={cam} depth={1}>
        {sc}
        <path d={EYE} fill={INK} stroke={INK} strokeWidth={70} strokeLinejoin="round" /><path d={EYE} fill="#3f7429" stroke="#3f7429" strokeWidth={44} strokeLinejoin="round" />
        <defs>
          <clipPath id="big"><path d={EYE} /></clipPath>
          <radialGradient id="ig" gradientUnits="userSpaceOnUse" cx={545} cy={840} r={440}><stop offset="0" stopColor="#fff08a" /><stop offset=".5" stopColor="#f2b41c" /><stop offset="1" stopColor="#8d4a08" /></radialGradient>
        </defs>
        <g clipPath="url(#big)">
          <rect y={450} width={1080} height={760} fill="url(#ig)" />
          {[...Array(44)].map((_, i) => { const a = (i / 44) * Math.PI * 2; return <path key={i} d={`M${545 + Math.cos(a) * 130} ${840 + Math.sin(a) * 190}L${545 + Math.cos(a) * (330 + (i % 3) * 60)} ${840 + Math.sin(a) * (260 + (i % 3) * 40)}`} stroke="#a4600c" strokeWidth={6} opacity={0.5} />; })}
          <path d={`M545 520Q${545 + pu * 2} 840 545 1160Q${545 - pu * 2} 840 545 520Z`} fill="#120a05" />
          <g transform="translate(790 960) scale(.2)" opacity={0.62}><ManFull f={f} lid={0} panic={1} golok={false} armL={60} armR={-60} /></g>
          <ellipse cx={360} cy={700} rx={92} ry={50} fill="#fff" opacity={0.85} transform="rotate(-28 360 700)" /><circle cx={470} cy={640} r={20} fill="#fff" opacity={0.8} />
          <path d="M80 850C230 560 470 500 640 540C840 580 960 740 990 850C860 700 700 640 560 640C380 640 220 720 80 850Z" fill="#1a0d05" opacity={0.42} />
          {lid > 0 && <rect y={440} width={1080} height={740 * lid} fill="#3f7429" stroke={INK} strokeWidth={14} />}
        </g>
        <path d={EYE} fill="none" stroke={INK} strokeWidth={18} />
        <path d="M40 800C190 500 480 410 690 460C880 510 1010 660 1060 830C940 690 800 610 640 585C440 560 220 640 40 800Z" fill="#4b842f" stroke={INK} strokeWidth={17} strokeLinejoin="round" />
        <path d="M170 650C320 520 520 480 700 510C820 540 900 600 950 670" stroke="#86bd4e" strokeWidth={22} fill="none" strokeLinecap="round" />
      </Layer>
      <AbsoluteFill style={{ background: '#6b5a9a', mixBlendMode: 'multiply', opacity: 0.45 }} />
      <Vignette k={1.3} />
    </AbsoluteFill>
  );
};
