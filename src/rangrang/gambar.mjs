// Dua gambar adegan "semut rangrang" (gaya garis tipis, badan proporsional, latar kabur).
// Jalankan: NODE_PATH=$(npm root -g) node src/rangrang/gambar.mjs  -> out/rangrang-1.png, -2.png
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { INK, K, garis, bentuk, kepala } from './muka.mjs';
const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const b64 = (p) => fs.readFileSync(path.join(akar, 'public', p)).toString('base64');
let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
const n = (v) => +v.toFixed(1);
const G = 3.2; // tebal garis dasar

/** anggota badan dari titik [x,y,jari2] */
function limb(p, k = 1, dx = 0, dy = 0) {
  const q = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
    for (let m = 0; m < 10; m++) { const t = m / 10; q.push([0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); }
  }
  q.push(p[p.length - 1]);
  const L = [], R = [];
  q.forEach((o, i) => {
    const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, r = o[2] * k;
    L.push([o[0] + dx + nx * r, o[1] + dy + ny * r]); R.unshift([o[0] + dx - nx * r, o[1] + dy - ny * r]);
  });
  const e = q[q.length - 1][2] * k, s = q[0][2] * k, f = (v) => v.map((o) => `${n(o[0])} ${n(o[1])}`).join('L');
  return `M${f(L)}A${n(e)} ${n(e)} 0 0 0 ${n(R[0][0])} ${n(R[0][1])}L${f(R)}A${n(s)} ${n(s)} 0 0 0 ${n(L[0][0])} ${n(L[0][1])}Z`;
}
const gabung = (ds, isi, w = G) => `<g stroke="${INK}" stroke-width="${w * 2}" stroke-linejoin="round" fill="${INK}">${ds.map((d) => `<path d="${d}"/>`).join('')}</g><g fill="${isi}">${ds.map((d) => `<path d="${d}"/>`).join('')}</g>`;
const lembut = (d, c, o, b) => `<path d="${d}" fill="${c}" opacity="${o}" style="filter:blur(${b}px)"/>`;

// ---------- semut rangrang ----------
/** dari samping, hadap kanan, panjang ~420. Ramping, kaki panjang, garis tipis */
function semut(w = 5) {
  const O = '#d9732b', T = '#f3a65c', D = '#9c4212';
  const kaki = (d, l = 1) => garis(d, 9 * l + w * 1.6) + garis(d, 9 * l, '#c8611f') + garis(d, 3 * l, T, .7);
  const kakiJauh = (d) => garis(d, 8 + w * 1.6) + garis(d, 8, '#94431a');
  return `<g>
  ${kakiJauh('M40 6L84 -66L136 70L160 82')}${kakiJauh('M14 8L6 -72L2 88L22 98')}${kakiJauh('M-10 8L-62 -66L-104 84L-86 96')}
  ${bentuk('M-206 -2C-216 -44 -170 -72 -124 -60C-88 -52 -66 -28 -64 -4C-72 22 -112 42 -154 36C-184 32 -202 18 -206 -2Z', O, [['M-210 4C-160 34 -100 26 -60 -10L-60 60H-210Z', D, .75, 8], ['M-186 -40C-160 -62 -116 -56 -96 -40C-120 -36 -160 -28 -186 -40Z', T, .95, 5], ['M-160 -70L-148 -70L-138 44L-152 44ZM-122 -66L-112 -64L-100 40L-114 42Z', D, .4, 3]], w)}
  ${bentuk('M-66 6C-64 -22 -48 -30 -42 -10L-36 8Z', D, [], w)}
  ${bentuk('M-44 4C-40 -20 -14 -24 8 -20C24 -40 58 -46 76 -30C92 -16 90 6 72 14C40 24 -34 26 -44 4Z', O, [['M-46 6C0 14 60 12 90 -14L90 40H-46Z', D, .75, 6], ['M20 -28C36 -40 58 -38 68 -28C54 -22 34 -20 20 -28Z', T, .95, 4]], w)}${garis('M16 -20C12 -6 18 8 26 16M-14 -18C-16 -6 -12 10 -6 18', w * .7, '#7a3210')}
  ${kaki('M50 10L112 -52L176 60L204 62')}${kaki('M20 14L44 -62L54 96L78 104')}${kaki('M-14 14L-72 -52L-136 100L-114 110')}
  ${bentuk('M76 -30C74 -72 108 -96 146 -90C182 -86 202 -60 196 -34C190 -8 156 2 122 -4C96 -8 78 -16 76 -30Z', O, [['M74 -26C110 -4 160 -8 200 -44L200 20H74Z', D, .75, 7], ['M100 -76C118 -90 146 -88 160 -78C144 -70 116 -66 100 -76Z', T, .95, 5]], w)}
  ${bentuk('M182 -26C210 -46 246 -42 262 -14C240 -26 224 -22 206 -10Z', '#6a2609', [], w * .85)}${bentuk('M172 -10C190 12 224 24 250 8C230 8 212 0 200 -14Z', '#6a2609', [], w * .85)}
  ${bentuk('M140 -66C152 -76 170 -70 172 -52C172 -38 158 -32 148 -38C138 -46 134 -58 140 -66Z', '#140c09', [], w * .7)}<ellipse cx="160" cy="-60" rx="5" ry="4" fill="#fff" opacity=".9"/>
  ${garis('M152 -84L192 -152L262 -146', 6 + w * 1.4)}${garis('M152 -84L192 -152L262 -146', 6, '#c8611f')}${garis('M132 -88L150 -164L216 -186', 6 + w * 1.4)}${garis('M132 -88L150 -164L216 -186', 6, '#c8611f')}</g>`;
}
/** dari atas, hadap kanan, panjang ~70 */
const semutKecil = (x, y, a, s = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${n(s * 100) / 100})">${garis('M6 0L15 -20L29 -27M2 0L0 -24L-7 -34M-2 0L-15 -20L-31 -25M6 0L15 20L29 27M2 0L0 24L-7 34M-2 0L-15 20L-31 25M27 -5L38 -17L50 -14M27 5L38 17L50 14', 2.6, '#6e2f0e')}<g stroke="${INK}" stroke-width="1.8"><ellipse cx="-22" rx="15" ry="9" fill="#dd7a30"/><ellipse cx="4" rx="12" ry="5" fill="#cc6420"/><ellipse cx="25" rx="10" ry="9" fill="#dd7a30"/></g><ellipse cx="-24" cy="-3" rx="8" ry="3" fill="#f7b877" opacity=".9"/><circle cx="28" cy="-6" r="2.4" fill="#120b09"/><circle cx="28" cy="6" r="2.4" fill="#120b09"/>${garis('M34 -4L41 -1M34 4L41 1', 2.4, '#4a1a06')}</g>`;

// ---------- mangga ----------
const daun = (x, y, a, l, c = '#4d7f33', w = G) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})">${bentuk(`M0 0C${l * .18} ${-l * .13} ${l * .62} ${-l * .14} ${l} ${l * .02}C${l * .68} ${l * .12} ${l * .2} ${l * .13} 0 0Z`, c, [[`M0 0C${l * .3} ${l * .02} ${l * .7} ${l * .01} ${l} 0L${l} ${l * .2}H0Z`, '#1f4416', .55, 3], [`M${l * .2} ${-l * .07}C${l * .4} ${-l * .11} ${l * .6} ${-l * .1} ${l * .8} ${-l * .04}L${l * .5} ${-l * .03}Z`, '#8fbf5e', .6, 4]], w)}${garis(`M${l * .03} 0Q${l * .5} ${-l * .015} ${l * .94} ${l * .015}`, w * .6, '#b3cf83', .8)}${garis([.2, .34, .48, .62, .76].map((k) => `M${n(l * k)} 0L${n(l * (k + .08))} ${n(-l * .06)}M${n(l * k)} 0L${n(l * (k + .08))} ${n(l * .06)}`).join(''), w * .35, '#b3cf83', .55)}</g>`;
const mangga = (x, y, s, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${garis('M-4 -170C-8 -130 -4 -100 -2 -78', 9)}${garis('M-4 -170C-8 -130 -4 -100 -2 -78', 4, '#6d5630')}${bentuk('M-6 -82C40 -96 78 -58 76 0C74 56 34 96 -14 88C-58 80 -76 34 -66 -14C-58 -54 -36 -76 -6 -82Z', '#eda83a', [['M-90 -110H100V-10C40 -40 -10 -40 -80 0Z', '#7ea43c', .85, 14], ['M90 -30C80 60 20 100 -60 80L-20 120H100Z', '#c8561d', .75, 12], ['M-44 -40C-34 -60 -20 -60 -16 -48C-18 -30 -34 -6 -44 -8C-52 -16 -50 -30 -44 -40Z', '#fff6d0', .8, 4]], G / s)}</g>`;
const HIJAU = ['#4d7f33', '#5a9140', '#3f6f2b', '#6aa048'];
const rumpun = (x, y, jml, l, a0, a1) => Array.from({ length: jml }, (_, i) => daun(x + rnd() * 20 - 10, y + rnd() * 20 - 10, a0 + (a1 - a0) * (i / Math.max(1, jml - 1)) + rnd() * 12 - 6, l * (.8 + rnd() * .35), HIJAU[i % 4])).join('');
const dahan = (p) => bentuk(limb(p), '#80593a', [[limb(p, .7, 0, p[0][2] * .5), '#4a2f1b', .7, 6], [limb(p, .25, 0, -p[0][2] * .45), '#a88058', .7, 4]], G);

// ---------- latar ----------
const defs = `<defs><linearGradient id="langit" x2="0" y2="1"><stop offset="0" stop-color="#0068e4"/><stop offset=".3" stop-color="#0675ee"/><stop offset=".62" stop-color="#7fbbf8"/><stop offset=".9" stop-color="#f4f9ff"/></linearGradient><linearGradient id="langit2" x2="0" y2="1"><stop offset="0" stop-color="#3f87e7"/><stop offset=".55" stop-color="#96c1fd"/><stop offset="1" stop-color="#e9f3ff"/></linearGradient><radialGradient id="vig" cx=".5" cy=".5" r=".5" gradientTransform="translate(-.12 -.06) scale(1.24 1.12)"><stop offset=".45" stop-color="#001024" stop-opacity="0"/><stop offset="1" stop-color="#001024" stop-opacity=".52"/></radialGradient></defs>`;
const VIG = '<rect width="1080" height="1920" fill="url(#vig)"/>';
/** jalur rumput kabur seperti sapuan kuas */
const rumput = (y, t, jml, b, warna) => `<g style="filter:blur(${b}px)">${Array.from({ length: jml }, () => { const x = -40 + rnd() * 1160, h = t * (.5 + rnd() * .7), yy = y + rnd() * t; return garis(`M${n(x)} ${n(yy)}q${n(rnd() * 10 - 5)} ${n(-h * .6)} ${n(rnd() * 22 - 11)} ${n(-h)}`, 3 + rnd() * 4, warna[Math.floor(rnd() * warna.length)], .9); }).join('')}</g>`;
const kata = (t, y = 1300) => `<text x="540" y="${y}" text-anchor="middle" font-family="Mont" font-weight="900" font-size="68" fill="#fff" stroke="#0b0b0b" stroke-width="9" stroke-linejoin="round" paint-order="stroke" style="filter:drop-shadow(2px 5px 2px rgba(0,0,0,.55))">${t}</text>`;
const tulisan = (x, y, a, s, c) => `<g transform="translate(${x} ${y}) rotate(${a})" font-family="Marker" font-size="${s}" fill="${c}" text-anchor="middle"><text>Sato</text><text y="${s * .95}">Means</text><text y="${s * 1.9}">Animal</text></g>`;

// ---------- adegan 1: badan utuh, tangan megang mangga ----------
function adegan1() {
  sd = 11;
  const lengan = [[566, 706, 40], [640, 640, 38], [694, 570, 31], [716, 520, 34], [752, 440, 28], [776, 372, 19]];
  const semutL = []; const tr = (i, f) => { const a = lengan[i], b = lengan[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  for (let i = 0; i < 30; i++) { const u = 1.1 + (i / 30) * 3.85, [x, y, r, a] = tr(Math.floor(u), u % 1), g = (((i * 5) % 7) / 6 - .5) * 1.7 * r; semutL.push(semutKecil(x - Math.sin(a) * g, y + Math.cos(a) * g, a * 57.3 + (rnd() * 70 - 35) + (i % 4 ? 180 : 0), .44 + rnd() * .1)); }
  const KAOS = '#3d4148', GEL = '#22252b';
  const sepatu = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${bentuk('M-40 -44C-26 -52 10 -54 20 -44C32 -24 66 -14 94 -2C108 6 110 18 106 26H-44C-52 6 -50 -26 -40 -44Z', '#f2efe9', [['M-60 6C0 14 60 6 120 14V50H-60Z', '#a9a49c', .7, 5]], G / s)}${garis('M16 -44C10 -28 -8 -22 -36 -26M32 -26L18 -10M46 -18L32 -2M60 -12L48 4', 2.4)}${bentuk('M-48 20C0 26 60 22 108 20C112 34 104 42 92 42H-36C-48 42 -52 32 -48 20Z', '#8d8b88', [], G / s)}</g>`;
  return defs + `<rect width="1080" height="1400" fill="url(#langit)"/>
  <rect y="1236" width="1080" height="500" fill="#4c6a33"/><g style="filter:blur(7px)"><path d="M-40 1228C200 1218 500 1236 1120 1224V1330H-40Z" fill="#46672e"/></g>${rumput(1260, 60, 260, 7, ['#3c5c28', '#567a37', '#66803a', '#42612c'])}
  <g style="filter:blur(6px)"><path d="M-40 1322C240 1304 640 1332 1120 1312V1770H-40Z" fill="#b57f47"/><path d="M-40 1400C300 1390 700 1412 1120 1398M-40 1560C300 1572 760 1546 1120 1564M-40 1660C400 1650 800 1672 1120 1656" stroke="#96653a" stroke-width="8" fill="none" opacity=".55"/></g>
  ${rumput(1722, 78, 620, 3, ['#7d8a2c', '#93a03a', '#67792a', '#a5ab48', '#586c25'])}<path d="M-20 1764H1100V1940H-20Z" fill="#5d702e" style="filter:blur(10px)"/>
  ${lembut('M300 1556C420 1528 640 1528 760 1556C700 1586 380 1586 300 1556Z', '#3d2410', .6, 9)}
  ${dahan([[1140, 40, 52], [980, 120, 40], [830, 150, 27], [660, 128, 17], [520, 142, 8]])}
  ${rumpun(540, 140, 5, 180, 60, 230)}${rumpun(700, 140, 4, 170, 60, 140)}${rumpun(1010, 110, 6, 210, 50, 170)}
  ${mangga(610, 330, .62, 5)}${mangga(958, 372, .7, -4)}
  ${/* jari di belakang mangga */ gabung([limb([[792, 338, 13], [822, 300, 12], [838, 264, 10]]), limb([[782, 336, 13], [798, 280, 12], [806, 246, 10]])], K.base)}
  ${mangga(800, 282, .74, 3)}
  ${gabung([limb(lengan), limb([[772, 382, 20], [784, 356, 26], [794, 338, 26]]), limb([[776, 356, 14], [754, 322, 12], [750, 288, 10]]), limb([[806, 340, 13], [838, 328, 11], [860, 304, 9]]), limb([[800, 346, 13], [834, 346, 11], [860, 330, 9]])], K.base)}
  ${lembut(limb(lengan.slice(2), .45, 13, 6), K.gelap, .75, 5)}${lembut(limb(lengan.slice(2), .25, -12, -4), K.terang, .8, 4)}${garis('M706 556C716 548 726 546 734 550M724 500C738 470 750 446 758 424M778 372C786 368 792 368 798 372', 2.2, K.pekat)}
  ${rumpun(860, 150, 4, 150, 50, 130)}
  ${sepatu(610, 1508, .92)}
  ${bentuk('M462 1000C540 985 604 1000 612 1030C628 1110 624 1200 622 1262C632 1330 640 1410 640 1470C640 1492 590 1494 584 1474C566 1400 542 1320 532 1262C516 1180 500 1100 462 1060Z', '#bdb6ab', [['M470 1000C500 1100 540 1220 560 1300L600 1480H500L440 1000Z', '#8c857b', .75, 9]], G)}${bentuk('M586 1466C604 1474 624 1474 640 1466L638 1488C622 1494 604 1494 588 1488Z', '#a69f94', [], G)}
  ${sepatu(400, 1522, 1)}
  ${bentuk('M398 994C460 1010 520 1010 574 996C578 1080 560 1180 532 1256C506 1330 470 1410 450 1484C440 1502 388 1498 382 1480C388 1400 396 1330 404 1262C392 1180 384 1080 398 994Z', '#d3ccc2', [['M390 990C400 1100 412 1180 424 1262C410 1340 400 1420 396 1500H360V990Z', '#9d968b', .75, 9], ['M480 1240C500 1220 530 1220 540 1230L520 1290C500 1280 484 1270 480 1240Z', '#a59e93', .5, 8]], G)}${bentuk('M382 1478C404 1488 430 1490 450 1482L446 1504C426 1510 402 1508 384 1500Z', '#b9b2a7', [], G)}
  ${garis('M412 1262C436 1274 470 1272 496 1258M430 1240C448 1250 470 1250 486 1242M520 1012C516 1050 520 1080 536 1104M416 1448C426 1440 440 1442 448 1452', 2.2, '#6d675e')}
  ${tulisan(470, 1106, 8, 32, '#26231f')}
  ${bentuk('M430 590C436 640 432 668 410 690C450 730 530 730 560 692C536 676 526 650 526 604Z', K.base, [['M420 600C460 660 500 660 540 610L540 660C500 700 450 690 420 650Z', K.pekat, .7, 8]], G)}
  ${bentuk('M414 676C392 690 366 704 354 740C362 800 378 860 382 900C388 940 386 980 388 1018C450 1036 530 1034 584 1014C590 960 594 900 604 850C616 800 622 740 606 700C590 688 570 682 556 678C530 716 446 716 414 676Z', KAOS, [['M340 700C380 800 420 900 410 1040H340Z', GEL, .85, 14], ['M520 800C560 820 600 800 620 770L600 1040H560C570 960 560 880 520 800Z', GEL, .45, 14], ['M470 740C510 730 560 740 580 760C560 790 500 790 470 740Z', '#5b616b', .7, 14]], G)}
  ${garis('M414 676C446 718 530 718 556 678M424 688C456 730 524 730 548 690', 2.6)}${garis('M596 860C570 880 540 888 510 886M592 930C560 956 520 962 480 956M400 960C430 974 460 976 480 972M446 780C452 800 462 812 476 818', 2.4, '#16181c')}
  ${bentuk('M560 700C578 676 602 656 620 642C642 648 664 668 672 690C650 720 626 744 604 758C584 752 566 730 560 700Z', KAOS, [['M600 760C640 740 660 710 670 680L690 700L620 780Z', GEL, .8, 7]], G)}
  ${gabung([limb([[374, 770, 38], [340, 860, 34], [318, 930, 29], [326, 990, 30], [350, 1070, 23], [362, 1118, 17]]), limb([[360, 1110, 17], [370, 1140, 23], [380, 1158, 21]]), limb([[374, 1136, 11], [402, 1150, 10], [420, 1176, 8]]), limb([[384, 1160, 10], [398, 1190, 9], [404, 1216, 7]]), limb([[376, 1164, 10], [382, 1198, 9], [382, 1226, 7]]), limb([[366, 1160, 10], [364, 1192, 9], [358, 1216, 7]])], K.base)}
  ${lembut(limb([[340, 850, 34], [304, 930, 29], [312, 990, 30], [338, 1070, 20]], .45), K.gelap, .8, 6)}${garis('M326 934C334 944 342 948 352 946M336 1000C346 1030 356 1056 362 1080', 2.2, K.pekat)}
  ${bentuk('M372 700C346 714 330 750 324 800C318 830 310 856 304 880C326 902 356 910 382 906C394 860 410 800 416 760C414 730 396 700 372 700Z', KAOS, [['M340 720C320 780 310 840 300 890L340 906C340 850 350 780 372 720Z', GEL, .75, 8]], G)}
  <g transform="translate(488 520) rotate(-9) scale(.31)">${kepala('kaget', 8.5)}</g>
  ${semutL.join('')}${[[804, 300, 100, .46], [776, 262, 60, .44], [830, 278, 140, .42], [762, 146, 178, .5], [820, 158, 176, .5], [880, 142, 170, .5], [700, 132, 182, .48], [664, 418, 80, .44], [842, 470, 110, .44], [610, 566, 100, .42]].map((a) => semutKecil(...a)).join('')}
  ${VIG}${kata('dikeroyok')}`;
}

// ---------- adegan 2: close-up, semut di sarang vs muka ----------
function adegan2() {
  sd = 29;
  const KAOS = '#3d4148', GEL = '#1f2228';
  // sarang: daun-daun panjang ditarik rapat, celahnya ditutup benang putih
  const lem = (d, w) => garis(d, w, '#f6f4e6', .5).replace('/>', ' style="filter:blur(5px)"/>') + garis(d, w * .45, '#fffef6', .75).replace('/>', ' style="filter:blur(2px)"/>');
  const jala = (pts) => garis(pts.map(([x, y, a, l]) => { const c = Math.cos(a) * l, s = Math.sin(a) * l; return `M${n(x - c)} ${n(y - s)}Q${n(x + rnd() * 8 - 4)} ${n(y + rnd() * 8 - 4)} ${n(x + c)} ${n(y + s)}`; }).join(''), 1.8, '#fffef6', .95);
  const lembar = (d, c, tulang, cabang) => `${bentuk(d, c, [[d.replace(/^M/, 'M'), '#24501b', .0, 0]], G * 1.15)}${garis(tulang, 4, '#b9d489', .9)}${garis(cabang, 1.8, '#b9d489', .6)}`;
  const cab = (x0, y0, x1, y1, k, s = 1) => Array.from({ length: 11 }, (_, i) => { const t = (i + 1) / 12, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, a = Math.atan2(y1 - y0, x1 - x0), l = k * Math.sin(Math.PI * (t * .85 + .1)); return `M${n(x)} ${n(y)}q${n(Math.cos(a - .5 * s) * l * .5)} ${n(Math.sin(a - .5 * s) * l * .5)} ${n(Math.cos(a - .9) * l)} ${n(Math.sin(a - .9) * l)}M${n(x)} ${n(y)}q${n(Math.cos(a + .5) * l * .5)} ${n(Math.sin(a + .5) * l * .5)} ${n(Math.cos(a + .9) * l)} ${n(Math.sin(a + .9) * l)}`; }).join('');
  return defs + `<rect width="1080" height="1920" fill="url(#langit2)"/>
  <g style="filter:blur(24px)"><path d="M-60 -60H1140V180C1000 260 900 150 760 200C600 260 520 120 360 170C220 230 100 180 -60 260Z" fill="#3f7030"/><path d="M-60 -60H1140V80C900 150 500 60 -60 140Z" fill="#26501f"/><circle cx="930" cy="250" r="42" fill="#e6a23a"/><circle cx="610" cy="230" r="34" fill="#e6a23a"/><path d="M-60 1500C300 1430 800 1450 1140 1500V1980H-60Z" fill="#5d7f38"/></g>
  ${bentuk('M640 960C636 1050 628 1120 590 1160C640 1260 860 1260 960 1130C930 1080 924 1010 930 900Z', K.base, [['M620 960C700 1080 860 1060 950 900V1050C860 1180 720 1180 620 1080Z', K.pekat, .75, 20]], G * 1.4)}${garis('M700 1130C690 1160 684 1190 686 1220M846 1060C830 1120 800 1170 762 1206', 3, K.pekat)}
  ${bentuk('M604 1140C520 1170 440 1200 410 1290C380 1400 372 1600 360 1960H1140V1200C1080 1160 1000 1130 944 1104C910 1220 700 1260 604 1140Z', KAOS, [['M960 1120C1000 1300 960 1600 980 1960H1140V1150Z', GEL, .85, 30], ['M480 1240C580 1220 700 1300 760 1400C680 1440 520 1420 480 1240Z', '#5b616b', .55, 34], ['M360 1500C420 1600 440 1800 440 1960H340Z', GEL, .7, 26]], G * 1.4)}
  ${garis('M604 1140C700 1260 910 1220 944 1104M584 1150C690 1286 926 1244 964 1114', 4)}${garis('M1000 1340C960 1420 950 1540 962 1680M470 1520C500 1600 510 1700 500 1800M640 1620C700 1650 780 1650 850 1610', 3.4, '#14161a')}
  ${tulisan(700, 1500, -3, 62, '#e9e4d8')}
  <g transform="translate(748 760) rotate(4) scale(-1.02 1.02)">${kepala('nyengir', 4.2)}</g>
  ${dahan([[-60, 400, 40], [60, 470, 34], [190, 520, 25], [300, 580, 14]])}${rumpun(60, 470, 4, 210, 200, 320)}
  <g>${daun(120, 1120, 140, 230, '#3f6f2b')}${daun(330, 1150, 62, 210, '#4d7f33')}${daun(220, 1170, 100, 190, '#3f6f2b')}
  <path d="M40 700C140 600 380 600 460 740C500 900 460 1080 330 1180C200 1230 60 1130 20 960C0 860 0 760 40 700Z" fill="#1b3514"/>
  ${lembar('M196 566C300 560 420 620 462 740C492 860 486 1010 400 1130C372 1160 340 1184 306 1194C350 1040 350 900 300 780C268 700 230 630 196 566Z', '#5a9140', 'M230 590C340 700 430 860 344 1160', cab(270, 640, 400, 1040, 74))}
  ${lembar('M206 560C130 580 50 640 10 740C-20 860 0 1000 70 1100C96 1130 128 1156 160 1170C120 1040 130 900 176 780C200 700 214 620 206 560Z', '#4d7f33', 'M196 590C80 720 30 920 116 1130', cab(170, 640, 60, 1000, 64))}
  ${lembar('M202 562C262 640 330 760 346 900C352 1010 330 1120 296 1198C250 1216 200 1206 156 1172C120 1060 124 920 160 800C180 710 196 640 202 562Z', '#6aa048', 'M206 600C252 800 262 1000 230 1190', cab(214, 660, 240, 1120, 84))}
  ${lembut('M-10 960C80 1130 260 1160 480 960C460 1100 380 1190 300 1210C180 1220 40 1140 -10 960Z', '#12300d', .5, 22)}${lembut('M150 640C200 600 330 620 380 700C300 680 220 690 150 640Z', '#a9d071', .55, 18)}
  ${lem('M206 580C254 650 326 770 340 900C346 1010 326 1110 296 1190', 34)}${lem('M200 590C190 660 172 730 154 800C124 900 116 1050 156 1168', 30)}
  ${jala(Array.from({ length: 46 }, (_, i) => { const t = i / 45, x = 206 + 140 * Math.sin(t * 2.0) - 32 * t * t, y = 590 + 600 * t; return [x, y, rnd() * 1 - .5, 16 + rnd() * 14]; }))}${jala(Array.from({ length: 40 }, (_, i) => { const t = i / 39, x = 200 - 78 * Math.sin(t * 2.3) + 14 * t, y = 600 + 560 * t; return [x, y, rnd() * 1 - .5, 14 + rnd() * 12]; }))}</g>
  ${lembut('M110 640C200 610 380 640 440 690C340 700 180 690 110 640Z', '#12300d', .55, 9)}
  <g transform="translate(276 556) rotate(6) scale(.98)">${semut(3.6)}</g>
  <g transform="translate(128 900) rotate(-52) scale(.46)">${semut(6)}</g><g transform="translate(396 960) rotate(-70) scale(.44)">${semut(6)}</g>
  ${[[250, 760, -80], [92, 780, -60], [240, 1010, 100], [320, 1090, -100], [430, 800, -110], [60, 1010, 70], [170, 1120, -30], [60, 456, 24], [150, 496, 22], [380, 1130, 120]].map((a) => semutKecil(...a, .72)).join('')}
  ${VIG}${kata('rangrang')}`;
}

const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch();
await Promise.all([adegan1, adegan2].map(async (f, i) => {
  const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.setContent(`<style>@font-face{font-family:Mont;font-weight:900;src:url(data:font/woff2;base64,${b64('fonts/montserrat-latin-900-normal.woff2')})}@font-face{font-family:Marker;src:url(data:font/woff2;base64,${b64('fonts/permanent-marker-latin-400-normal.woff2')})}body{margin:0}</style><svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${f()}</svg>`);
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(akar, `out/rangrang-${i + 1}.png`) });
}));
await br.close();
