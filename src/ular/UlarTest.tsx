import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Caption } from './Caption';
import { blink, iv, shake } from './lib';
import { Bust, Hand, ManFull, ManHead } from './Man';
import { SnakeBody, SnakeHead } from './Snake';
import { Foreground, Layer, Vignette, Yard } from './Yard';

const Shadow: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.34 }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#1c0e05" opacity={o} style={{ filter: 'blur(9px)' }} />
);

const Tint = () => <AbsoluteFill style={{ background: 'linear-gradient(#e9b3a8, #ffb679)', mixBlendMode: 'multiply', opacity: 0.55 }} />;

/** Baris 1a: wide, kepala ular di depan */
const Shot1: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: iv(f, [0, 60], [0, -60], Easing.linear), y: iv(f, [0, 60], [0, 60], Easing.linear), z: iv(f, [0, 60], [1, 1.09], Easing.linear) };
  const tw = Math.sin(f * 0.9) * iv(f, [20, 24, 36], [0, 2.2, 0]);
  return (
    <AbsoluteFill>
      <Yard f={f} cam={cam} />
      <Layer cam={cam} depth={1}>
        <Shadow x={740} y={1262} rx={250} ry={26} />
        <g transform="translate(750 1255)"><ManFull f={f} lid={Math.max(0.42, blink(f, [16]))} /></g>
        <Shadow x={800} y={1610} rx={300} ry={26} />
        <ellipse cx={596} cy={1612} rx={70} ry={15} fill="#8f2219" />
        <g transform="translate(612 1566)"><SnakeBody f={f} /></g>
        <ellipse cx={56} cy={1586} rx={84} ry={18} fill="#8f2219" />
        <Shadow x={240} y={1590} rx={270} ry={24} />
        <g transform={`translate(232 1520) scale(.68) rotate(${tw})`}>
          <SnakeHead pupil={0.75} open={iv(f, [20, 25, 36], [0, 0.07, 0])} lid={0.18} />
        </g>
      </Layer>
      <Foreground f={f} cam={cam} h={210} />
      <Vignette />
    </AbsoluteFill>
  );
};

/** Baris 1b: close-up, tangan turun lalu kaget mundur */
const Shot2: React.FC = () => {
  const f = useCurrentFrame();
  const z = iv(f, [0, 84], [1, 1.08], Easing.linear);
  const cam = { x: 0, y: 0, z };
  const reach = iv(f, [0, 38], [0, 1], Easing.out(Easing.cubic)) - iv(f, [56, 63], [0, 0.42], Easing.out(Easing.back(1.6)));
  const hx = 1010 - 330 * reach + Math.sin(f * 0.5) * 3;
  const hy = 420 + 400 * reach + Math.cos(f * 0.43) * 3;
  const alert = iv(f, [42, 46], [0, 1]);
  return (
    <AbsoluteFill>
      <Yard f={f + 56} cam={{ x: 120, y: 150, z: z * 1.5 }} blur={11} />
      <Layer cam={cam} depth={1}>
        <Shadow x={500} y={1236} rx={520} ry={40} />
        <ellipse cx={54} cy={1222} rx={130} ry={26} fill="#8f2219" />
        <g transform={`translate(400 1106) scale(1.34) rotate(${iv(f, [54, 58, 70], [0, -3, -1])})`}>
          <SnakeHead
            pupil={1 - alert * 0.85}
            lookX={alert * 0.7}
            lid={Math.max(0.2 * (1 - alert), blink(f, [14]))}
            open={iv(f, [53, 57, 66], [0, 0.2, 0.09], Easing.out(Easing.cubic))}
          />
        </g>
        <g transform={`translate(${hx} ${hy}) rotate(-50) scale(.98)`}><Hand curl={Math.sin(f * 0.3)} /></g>
      </Layer>
      <Foreground f={f} cam={cam} h={330} blur={5} />
      <Vignette k={1.1} />
    </AbsoluteFill>
  );
};

const BITE = 80;
/** Baris 4a: jari nyentuh, lalu disambar */
const Shot3: React.FC = () => {
  const f = useCurrentFrame();
  const hit = f >= BITE;
  const sh = shake(f, BITE, 34);
  const z = iv(f, [0, 70], [1, 1.07], Easing.linear) + iv(f, [BITE - 2, BITE + 2], [0, 0.13]);
  const follow = iv(f, [BITE, BITE + 5], [0, 230], Easing.out(Easing.cubic));
  const cam = { x: follow - sh.x, y: 40 - sh.y, z };
  const pull = iv(f, [BITE + 2, BITE + 8], [0, 60], Easing.out(Easing.cubic)) + (f > BITE + 5 ? Math.sin(f * 1.9) * 9 : 0);
  const sx = 200 - iv(f, [66, 75], [0, 34]) + iv(f, [BITE - 3, BITE], [0, 290], Easing.in(Easing.quad)) + pull;
  const hx = iv(f, [0, 30, 38], [1130, 850, 752], Easing.inOut(Easing.quad)) + iv(f, [40, 50], [0, 26]) + pull + Math.sin(f * 0.6) * 2;
  const open = hit ? iv(f, [BITE, BITE + 2], [1, 0.3], Easing.out(Easing.quad)) : iv(f, [38, 41, 46, 70, 76], [0, 0.05, 0.01, 0.03, 1]);
  const s = 1.26;
  const y = 1080;
  return (
    <AbsoluteFill>
      <Yard f={f} cam={{ x: 60 + follow - sh.x, y: 190, z: z * 1.55 }} mood="dusk" blur={12} house={false} />
      <Layer cam={cam} depth={1}>
        <Shadow x={sx + 100} y={1212} rx={520} ry={38} />
        <g transform={`translate(${sx} ${y + (hit ? -16 : 0)}) scale(${s})`}>
          <SnakeHead
            open={open}
            pupil={iv(f, [38, 42], [0.9, 0.08])}
            lookX={iv(f, [6, 30], [0.2, 0.7])}
            lid={Math.max(blink(f, [12]), 0.12)}
            inMouth={<g transform={`translate(${(hx - sx) / s} ${hit ? 6 : -20}) scale(.8)`}><Hand curl={hit ? Math.sin(f * 1.7) * 2 : 0} /></g>}
          />
        </g>
        {/* riak sentuhan */}
        {f >= 37 && f < 48 && [0, 1, 2].map((i) => {
          const a = (-50 - i * 40) * (Math.PI / 180);
          const r = iv(f, [37, 47], [26, 84], Easing.out(Easing.cubic));
          return <path key={i} d={`M${742 + Math.cos(a) * r} ${1000 + Math.sin(a) * r}l${Math.cos(a) * 30} ${Math.sin(a) * 30}`} stroke="#fff3cf" strokeWidth={9} strokeLinecap="round" opacity={iv(f, [42, 48], [1, 0])} />;
        })}
        {/* garis gerak + percikan waktu nyaplok */}
        {f >= BITE - 2 && f < BITE + 5 && [0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${sx - 330 - i * 14} ${930 + i * 62}h${-190 - (i % 2) * 130}`} stroke="#ffe9c4" strokeWidth={9 - i} strokeLinecap="round" opacity={iv(f, [BITE, BITE + 5], [0.85, 0])} />
        ))}
        {hit && f < BITE + 16 && [...Array(11)].map((_, i) => {
          const t = f - BITE;
          const a = -2.9 + i * 0.27;
          const v = 17 + (i % 4) * 7;
          return <circle key={i} cx={870 + Math.cos(a) * v * t} cy={1010 + Math.sin(a) * v * t + t * t * 1.9} r={(5 + (i % 3) * 4) * (1 - t / 20)} opacity={1 - (t / 16) ** 2} fill={i % 3 ? '#fff0b8' : '#c0291d'} stroke="#24160f" strokeWidth={4} />;
        })}
      </Layer>
      <Foreground f={f} cam={cam} h={330} blur={5} />
      <Tint />
      <Vignette k={1.25} />
      <AbsoluteFill style={{ background: '#d3150c', mixBlendMode: 'multiply', opacity: iv(f, [BITE - 1, BITE + 1, BITE + 16], [0, 0.6, 0.3]) }} />
      <AbsoluteFill style={{ background: '#fff4dc', opacity: f === BITE ? 0.75 : f === BITE + 1 ? 0.3 : 0 }} />
    </AbsoluteFill>
  );
};

/** Baris 4b: reaksi */
const Shot4: React.FC = () => {
  const f = useCurrentFrame();
  const z = iv(f, [0, 7], [1.28, 1], Easing.out(Easing.cubic)) + iv(f, [7, 52], [0, 0.05], Easing.linear);
  const cam = { x: Math.sin(f * 1.9) * 5, y: Math.cos(f * 2.3) * 4, z };
  const p = iv(f, [2, 8], [0.35, 1], Easing.out(Easing.back(2)));
  const w = Math.sin(f * 0.95);
  return (
    <AbsoluteFill style={{ filter: f < 4 ? `blur(${10 - f * 3}px)` : undefined, transform: f < 4 ? 'scale(1.04)' : undefined }}>
      <Yard f={f + 140} cam={{ x: -90, y: 0, z: z * 1.35 }} mood="dusk" blur={12} />
      <Layer cam={cam} depth={1}>
        <g transform="translate(540 1120)"><Bust /></g>
        <g transform={`translate(${540 + w * 5} 690) rotate(${w * 2.2}) scale(1.22)`}><ManHead panic={p} px={-0.1} py={0.75} f={f} /></g>
        <g transform={`translate(330 ${1580 + Math.cos(f * 0.95) * 12}) rotate(${-7 + w * 4} 240 0) scale(.86)`}>
          <SnakeHead open={0.3} pupil={0.1} lookX={0.4} lid={0.1} inMouth={<g transform="translate(240 6) scale(.9)"><Hand curl={w * 2} /></g>} />
        </g>
      </Layer>
      <Tint />
      <Vignette k={1.05} />
      <AbsoluteFill style={{ background: '#d3150c', mixBlendMode: 'multiply', opacity: iv(f, [0, 12], [0.55, 0]) }} />
    </AbsoluteFill>
  );
};

export const ULAR_TEST_FRAMES = 290;

export const UlarTest: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      <Sequence durationInFrames={56}><Shot1 /></Sequence>
      <Sequence from={56} durationInFrames={84}><Shot2 /></Sequence>
      <Sequence from={140} durationInFrames={98}><Shot3 /></Sequence>
      <Sequence from={238} durationInFrames={52}><Shot4 /></Sequence>
      <Caption
        f={f}
        list={[
          { from: 0, to: 54, text: '*KEPALA ULAR* UDAH PUTUS,' },
          { from: 57, to: 137, text: 'TAPI *JANGAN* KAMU PEGANG.' },
          { from: 141, to: 168, text: 'JADI BEGITU *JARI* KAMU' },
          { from: 169, to: 194, text: 'NYENTUH *MULUTNYA*,' },
          { from: 195, to: 217, text: 'DIA BISA LANGSUNG' },
          { from: 218, to: 236, text: '*NYAPLOK.*' },
        ]}
      />
    </AbsoluteFill>
  );
};
