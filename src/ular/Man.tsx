import React from 'react';
import { INK, Merged } from './lib';

const S = { base: '#c98d5a', dark: '#a96d3f', light: '#dda874', nail: '#f0cba4' };

/** Tangan menunjuk. Ujung jari = (0,0), lengan memanjang ke kanan. */
export const Hand: React.FC<{ curl?: number; arm?: boolean }> = ({ curl = 0, arm = true }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${262 + i * 62} ${70 + i * 9}) rotate(${curl * 6})`}>
        <path d="M-34 -30C-52 20 -40 78 0 80C40 80 46 20 38 -34Z" fill={S.dark} stroke={INK} strokeWidth={9} />
        <path d="M-24 44Q0 58 24 42" stroke={INK} strokeWidth={4} fill="none" opacity={0.6} />
      </g>
    ))}
    <Merged
      sw={5}
      fill={S.base}
      d={[
        'M26 -31C-10 -30 -12 26 22 32C90 40 170 44 256 56L262 -46C180 -44 100 -38 26 -31Z',
        'M236 -44C290 -88 380 -104 470 -88L590 -66V98C520 116 440 112 380 104C310 98 250 84 236 40Z',
        arm ? 'M560 -72C760 -94 1000 -118 1600 -140V190C1000 160 760 122 560 104Z' : 'M560 -66H640V98H560Z',
      ]}
    />
    {arm && <path d="M246 56C330 96 470 108 590 90C780 112 1000 146 1600 180V140C1000 108 780 78 590 58C470 72 330 62 250 30Z" fill={S.dark} opacity={0.75} />}
    <path d="M60 -26C130 -34 200 -40 262 -40C330 -84 420 -92 520 -74" stroke={S.light} strokeWidth={12} fill="none" />
    <path d="M12 -24C30 -30 52 -28 58 -24C60 -8 40 0 6 -2C2 -12 6 -20 12 -24Z" fill={S.nail} stroke={INK} strokeWidth={5} />
    <path d="M126 -32q-6 12 2 24M142 -33q-6 12 2 24" stroke={INK} strokeWidth={4} fill="none" opacity={0.6} />
    {/* jempol */}
    <path d="M470 6C410 -14 350 6 296 34C262 52 270 88 306 86C360 84 420 96 474 74" fill={S.base} stroke={INK} strokeWidth={9} />
    <path d="M276 60C284 44 306 40 316 50C314 66 294 76 280 74Z" fill={S.nail} stroke={INK} strokeWidth={4} />
    {arm && [640, 700, 770, 850, 930].map((x, i) => (
      <path key={x} d={`M${x} ${-20 + (i % 3) * 30}q14 -8 24 4`} stroke={INK} strokeWidth={4} fill="none" opacity={0.45} />
    ))}
  </g>
);

/** Kepala bapak-bapak tampak depan; pusat wajah = (0,0). panic 0..1 */
export const ManHead: React.FC<{ ibu?: boolean; muda?: boolean; /** alis menukik 0..1 */ marah?: number; /** arah hadap -1 (kiri) .. 1 (kanan), 0 = lurus ke depan */ nengok?: number; /** senyum lega 0..1 */ lega?: number; stache?: boolean; hat?: React.ReactNode; panic?: number; lid?: number; px?: number; py?: number; f?: number }> = ({
  panic = 0,
  lid = 0,
  px = 0,
  py = 0,
  f = 0,
  stache = true,
  hat,
  ibu = false,
  muda = false,
  marah = 0,
  nengok: n = 0,
  lega = 0,
}) => {
  // nyerong: ciri muka geser ke arah hadap, sisi jauh menyempit, telinga dekat maju, telinga jauh ketutup
  const N = Math.abs(n), X = 66 * n, dg = 54 * n;
  const FACE = `M-196 -140C-204 -300 204 -300 196 -140L${206 - Math.max(0, n) * 8} 70C${210 + Math.min(0, n) * 40} 214 ${126 + dg * 0.7} 322 ${dg} 324C${-126 + dg * 0.7} 322 ${-210 + Math.max(0, n) * 40} 214 ${-206 - Math.min(0, n) * 8} 70Z`;
  const rx = 56 + 12 * panic;
  const ry = 44 + 26 * panic;
  const cover = Math.max(lid, 0.42 * (1 - panic));
  const jaw = panic * 62;
  const telinga = <><path d="M-20 -62C30 -92 66 -54 54 0C46 44 14 74 -20 60Z" fill={S.base} stroke={INK} strokeWidth={11} /><path d="M0 -36C28 -48 34 -10 14 10C22 18 14 34 0 34" stroke={INK} strokeWidth={6} fill="none" /></>;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <clipPath id="fc"><path d={FACE} transform={`scale(1 ${1 + panic * 0.09})`} /></clipPath>
        <clipPath id="eL"><ellipse cx={-84} cy={-34} rx={rx} ry={ry} /></clipPath>
        <clipPath id="eR"><ellipse cx={84} cy={-34} rx={rx} ry={ry} /></clipPath>
        <clipPath id="mo"><path d={`M-78 ${170}C-70 ${146} 70 ${146} 78 ${170}C${92} ${220 + jaw} 50 ${232 + jaw * 1.3} 0 ${234 + jaw * 1.3}C-50 ${232 + jaw * 1.3} -92 ${220 + jaw} -78 170Z`} /></clipPath>
      </defs>
      {[-1, 1].filter((s) => s * n >= 0).map((s) => <g key={s} transform={`translate(${s * (214 - 84 * N)} 6) scale(${s} 1)`}>{telinga}</g>)}
      <path d={FACE} transform={`scale(1 ${1 + panic * 0.09})`} fill={S.base} stroke={INK} strokeWidth={12} />
      <g clipPath="url(#fc)">
        <path d="M96 -320C150 -100 150 120 40 360H260V-320Z" fill={S.dark} opacity={0.55} />
        {!ibu && !muda && <path d="M-180 150C-120 200 120 200 190 150V400H-190Z" fill="#8f6a4b" opacity={0.42} />}
        <ellipse cx={-150 + X} cy={90} rx={46 - Math.max(0, -n) * 16} ry={30} fill="#d9694a" opacity={0.28 + panic * 0.3} />
        <ellipse cx={150 + X * 0.6} cy={90} rx={46 - Math.max(0, n) * 16} ry={30} fill="#d9694a" opacity={0.28 + panic * 0.3} />
        <path d="M-150 -186Q-60 -204 20 -190M-120 -156Q-20 -172 90 -158" opacity={ibu || muda ? 0 : 1} stroke={S.dark} strokeWidth={7} fill="none" />
      </g>
      {/* rambut */}
      {!hat && <><path
        d="M-214 -66C-236 -180 -206 -290 -120 -326L-132 -362L-76 -340L-66 -384L-14 -348L18 -388L46 -346L104 -368L106 -326C200 -292 238 -180 214 -66L190 -84C194 -150 176 -196 140 -222L104 -196L70 -232L24 -200L-24 -234L-70 -200L-112 -230C-170 -200 -192 -150 -190 -84Z"
        fill="#2b2420" stroke={INK} strokeWidth={11}
      />
      <path d="M-160 -258C-120 -300 -60 -314 -10 -312" stroke="#5a4c42" strokeWidth={13} fill="none" /></>}
      {/* telinga dekat di depan rambut */}
      {N > 0 && <g transform={`scale(${n > 0 ? 1 : -1} 1)`}><path d={`M-214 -76C-222 -20 -218 40 -206 96L${-196 + 74 * N} 30L${-196 + 70 * N} -50Q${-196 + 62 * N} -110 -200 -150Z`} fill="#2b2420" stroke={INK} strokeWidth={11} opacity={Math.min(1, N * 4)} /><g transform={`translate(${-214 + 88 * N} 14) scale(-1 1)`}>{telinga}<path d="M-25 -46V46" stroke={S.base} strokeWidth={22} /></g></g>}
      {/* mata */}
      {[-1, 1].map((s) => {
        const top = -34 - ry;
        return (
          <g key={s} transform={n ? `translate(${X * 0.92 + s * 84} 0) scale(${s * n > 0 ? 1 - 0.3 * N : 1} 1) translate(${-s * 84} 0)` : undefined}>
            <ellipse cx={s * 84} cy={-34} rx={rx} ry={ry} fill="#fffaf0" />
            <g clipPath={`url(#${s < 0 ? 'eL' : 'eR'})`}>
              <circle cx={s * 84 + px * 26} cy={-34 + py * 20} r={22 - panic * 8} fill="#4a2c18" />
              <circle cx={s * 84 + px * 26} cy={-34 + py * 20} r={12 - panic * 4} fill="#120a06" />
              <circle cx={s * 84 + px * 26 - 6} cy={-41 + py * 20} r={4.5} fill="#fff" />
              {panic > 0.5 && (
                <path d={`M${s * 84 + s * 64} -34l${-s * 24} -8l${-s * 8} 8M${s * 84 + s * 56} -4l${-s * 20} -4`} stroke="#d0402e" strokeWidth={4} fill="none" />
              )}
              <rect x={s * 84 - 80} y={top - 10} width={160} height={10 + 2 * ry * cover} fill={S.dark} />
              <path d={`M${s * 84 - 80} ${top + 2 * ry * cover}h160`} stroke={INK} strokeWidth={8} />
            </g>
            <ellipse cx={s * 84} cy={-34} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={9} />
            {!ibu && !muda && <path d={`M${s * 84 - 42} ${ry - 16}q42 22 84 0`} stroke={S.dark} strokeWidth={7} fill="none" />}
            {ibu && [0, 1, 2].map((k) => (<path key={k} d={`M${s * (84 + rx * (0.62 + k * 0.17))} ${-34 - ry * (0.8 - k * 0.28)}l${s * 22} ${-20 + k * 7}`} stroke={INK} strokeWidth={9} />))}
            <path
              transform={`translate(${s * 88} ${-112 - panic * 44}) scale(${s} 1) translate(0 ${marah * 26}) rotate(${10 + panic * 12 - marah * 34}) scale(1 ${ibu ? 0.5 : muda ? 0.75 : 1})`}
              d="M-66 14C-40 -20 30 -28 74 -2C40 -4 -20 6 -58 30Z" fill="#2b2420" stroke={INK} strokeWidth={7}
            />
          </g>
        );
      })}
      {/* mulut */}
      <g transform={n ? `translate(${X * 1.35} 0) scale(${1 - 0.12 * N} 1)` : undefined}>
      {panic > 0.1 ? (
        <g transform={ibu ? 'translate(0 62) scale(.68)' : undefined}>
          <g clipPath="url(#mo)">
            <rect x={-120} y={120} width={240} height={260} fill="#4d1018" />
            <ellipse cx={0} cy={250 + jaw * 1.3} rx={62} ry={46} fill="#d9606a" />
            <path d="M-90 140H90V184Q0 196 -90 184Z" fill="#fff6e2" />
            {[-52, -18, 18, 52].map((x) => (<path key={x} d={`M${x} 150v36`} stroke="#b9a988" strokeWidth={4} />))}
          </g>
          <path d={`M-78 170C-70 146 70 146 78 170C92 ${220 + jaw} 50 ${232 + jaw * 1.3} 0 ${234 + jaw * 1.3}C-50 ${232 + jaw * 1.3} -92 ${220 + jaw} -78 170Z`} fill="none" stroke={INK} strokeWidth={ibu ? 24 : 10} style={{ stroke: ibu ? '#b03a4c' : INK }} />
          {ibu && <path d={`M-90 158C-70 128 -20 128 0 142C20 128 70 128 90 158`} stroke="#b03a4c" strokeWidth={14} fill="none" />}
        </g>
      ) : (
        <path d={lega > 0.02 ? `M${-62 - lega * 10} ${190 - lega * 12}Q0 ${178 + lega * 44} ${66 + lega * 10} ${196 - lega * 18}M-20 ${220 + lega * 12}Q4 ${226 + lega * 12} 26 ${220 + lega * 12}` : 'M-62 190Q0 178 66 196M-20 220Q4 226 26 220'} stroke={INK} strokeWidth={9} fill="none" />
      )}
      </g>
      {/* kumis + hidung */}
      {stache && <path transform={n ? `translate(${X * 1.15} 0) scale(${1 - 0.12 * N} 1)` : undefined} d="M0 122C-40 106 -96 128 -118 172C-80 158 -40 166 0 156C40 166 80 158 118 172C96 128 40 106 0 122Z" fill="#2b2420" stroke={INK} strokeWidth={8} />}
      <g transform={n ? `translate(${X * 1.05} 0) skewX(${n * 15})` : undefined}>
      <g transform={ibu ? 'translate(0 34) scale(.62)' : muda ? 'translate(0 14) scale(.82)' : undefined}>
      <path d="M-22 -10C-30 40 -62 62 -56 92C-50 122 -20 116 0 124C20 116 50 122 56 92C60 70 36 56 28 34" fill={S.base} stroke={INK} strokeWidth={10} />
      <path d="M-30 98q10 -10 20 2M14 100q10 -12 20 -2" stroke={INK} strokeWidth={7} fill="none" />
      <ellipse cx={-14} cy={64} rx={13} ry={9} fill={S.light} />
      </g>
      </g>
      {hat}
      {/* keringat */}
      {panic > 0.3 && !ibu &&
        [[-168, -150, 0], [172, -130, 9], [-186, 40, 15], [186, 60, 5]].map(([x, y, o], i) => {
          const t = ((f + o) % 20) / 20;
          return (
            <path key={i} transform={`translate(${x * (1 + t * 0.55)} ${y - 60 * t + 170 * t * t}) scale(${1.15 - t * 0.4}) rotate(${x > 0 ? 24 : -24})`}
              d="M0 -26C16 0 18 20 0 22C-18 20 -16 0 0 -26Z" fill="#a9e0f5" stroke={INK} strokeWidth={5} opacity={1 - t * t} />
          );
        })}
    </g>
  );
};

const Plaid = () => (
  <pattern id="plaid" width={72} height={72} patternUnits="userSpaceOnUse">
    <rect width={72} height={72} fill="#7d2f36" />
    <rect width={26} height={72} fill="#2f4a6b" opacity={0.75} />
    <rect width={72} height={26} fill="#2f4a6b" opacity={0.75} />
    <path d="M48 0V72M0 48H72" stroke="#e8d3a0" strokeWidth={4} />
  </pattern>
);

/** Badan penuh, telapak kaki di y=0 */
export const ManFull: React.FC<{ f: number; lid: number; panic?: number; golok?: boolean; armL?: number; armR?: number; px?: number; bandage?: boolean; walk?: number }> = ({ f, lid, panic = 0, golok = true, armL = 0, armR = 0, px = -0.75, bandage = false, walk = 0 }) => {
  const br = Math.sin(f * 0.11) * 4 - Math.abs(Math.sin(f * 0.55)) * 12 * walk;
  const arm = Math.sin(f * 0.09) * 3;
  const ph = f * 0.55;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs><Plaid /></defs>
      {[-62, 58].map((x, i) => (
        <g key={x} transform={walk ? `translate(${Math.sin(ph + i * Math.PI) * 46 * walk} ${-Math.max(0, Math.cos(ph + i * Math.PI)) * 40 * walk}) rotate(${Math.sin(ph + i * Math.PI) * -13 * walk} ${x} -90)` : undefined}>
          <path d={`M${x - 26} -90V-14H${x + 26}V-90Z`} fill={S.dark} stroke={INK} strokeWidth={9} />
          <path d={`M${x - 58} 4C${x - 60} -26 ${x - 20} -34 ${x + 28} -26L${x + 30} 4Z`} fill={S.base} stroke={INK} strokeWidth={8} />
          <path d={`M${x - 66} 6H${x + 40}`} stroke="#2f6fa8" strokeWidth={14} />
          <path d={`M${x - 34} -20L${x - 6} 0`} stroke="#2f6fa8" strokeWidth={9} />
        </g>
      ))}
      <g transform={`translate(0 -400) skewX(${Math.sin(ph) * 5 * walk}) translate(0 400)`}>
      <path d="M-132 -400C-150 -260 -150 -140 -136 -62Q0 -34 140 -62C150 -140 148 -260 128 -400Z" fill="url(#plaid)" stroke={INK} strokeWidth={10} />
      <path d="M40 -390C60 -280 66 -160 60 -48L140 -62C150 -140 148 -260 128 -400Z" fill="#1a0d10" opacity={0.3} />
      <path d="M-10 -388C-30 -280 -26 -160 -14 -50" stroke={INK} strokeWidth={6} fill="none" />
      </g>
      <g transform={`translate(0 ${br})`}>
        {/* golok + lengan kanan */}
        <g transform={`rotate(${-arm + armR} 150 -600)`}>
          {golok && <g transform="translate(212 -300) rotate(10)">
            <path d="M-14 24L-22 270C10 262 38 220 40 180L22 24Z" fill="#c4ccd0" stroke={INK} strokeWidth={8} />
            <path d="M-8 40L-14 250" stroke="#eef3f5" strokeWidth={9} />
            <rect x={-18} y={-54} width={42} height={84} rx={12} fill="#6b3f22" stroke={INK} strokeWidth={8} />
          </g>}
          <Merged sw={5} fill={S.base} d={['M110 -632C170 -640 206 -590 218 -500L236 -340H180L160 -470L112 -540Z', 'M174 -344C166 -290 186 -262 214 -264C244 -266 252 -300 240 -346Z']} />
          <path d="M192 -300h48M192 -282h44" stroke={INK} strokeWidth={5} />
        </g>
        {/* badan + kaos singlet */}
        <Merged sw={5} fill={S.base} d={['M-124 -632C-60 -660 60 -660 124 -632L132 -390H-136Z', 'M-48 -720H48V-630H-48Z']} />
        <path d="M-48 -664Q0 -630 48 -664V-690H-48Z" fill={S.dark} />
        <path d="M-88 -650C-92 -590 -110 -560 -132 -540L-140 -372Q0 -346 136 -372L128 -540C108 -560 92 -590 88 -650L56 -652C50 -590 -50 -590 -56 -652Z" fill="#2f4d68" stroke={INK} strokeWidth={9} />
        <path d="M40 -596C80 -520 88 -440 80 -366L136 -372L128 -540C108 -560 92 -590 88 -640Z" fill="#22394f" />
        <path d="M-60 -420q40 12 70 -4M-100 -470q14 40 4 70" stroke="#1b2e40" strokeWidth={6} fill="none" />
        {/* lengan kiri nunjuk ke kepala ular */}
        <g transform={`rotate(${arm * 1.6 + armL} -110 -600)`}>
          <Merged sw={5} fill={S.base} d={['M-104 -640C-164 -640 -196 -590 -212 -520L-262 -392L-208 -366L-150 -480L-100 -540Z']} />
          <g transform="translate(-342 -216) rotate(-60) scale(.34)">
            <Hand arm={false} />
            {/* nutup garis sambungan pergelangan */}
            <ellipse cx={632} cy={16} rx={62} ry={66} fill={S.base} />
            {bandage && <path d="M-14 -40H250V66H-14Q-34 12 -14 -40ZM40 -40V66M100 -40V66M160 -40V66" fill="#fffdf4" stroke={INK} strokeWidth={14} />}
          </g>
        </g>
        <g transform={`translate(-6 -800) rotate(${-5 + Math.sin(f * 0.08) * 2}) scale(.44)`}>
          <ManHead px={px} py={0.75 * (1 - panic * 0.6)} lid={lid} panic={panic} f={f} />
        </g>
      </g>
    </g>
  );
};

/** Bahu dan dada untuk close-up, leher di (0,0) */
export const Bust: React.FC<{ cloth?: string; children?: React.ReactNode }> = ({ cloth, children }) => cloth ? (
  <g strokeLinejoin="round">
    <Merged sw={6} fill={S.base} d={['M-120 -120H120V120H-120Z']} />
    <path d="M-120 -40Q0 100 120 -40V-120H-120Z" fill={S.dark} />
    <path d="M-124 46Q0 120 124 46C300 90 470 130 520 330L590 1100H-590L-520 330C-470 130 -300 90 -124 46Z" fill={cloth} stroke={INK} strokeWidth={12} />
    <path d="M150 130C280 240 330 420 340 1100H590L520 330C470 130 300 90 124 46Z" fill="#1a0d10" opacity={0.22} />
    {children}
  </g>
) : (
  <g strokeLinejoin="round">
    <Merged sw={6} fill={S.base} d={['M-120 -120H120V120H-120Z', 'M-120 60C-300 90 -470 130 -520 330L-560 1100H760V330C600 170 320 90 120 60Z']} />
    <path d="M-120 -40Q0 100 120 -40V-120H-120Z" fill={S.dark} />
    <path d="M-290 92C-290 260 -350 340 -400 380V1100H400V380C350 340 290 260 290 92L200 70C190 300 -190 300 -200 70Z" fill="#2f4d68" stroke={INK} strokeWidth={12} />
    <path d="M160 270C260 220 270 150 290 92C290 260 350 340 400 380V1100H220Z" fill="#22394f" />
  </g>
);
