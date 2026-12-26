// Dua gambar adegan "semut rangrang" (gaya garis tipis, badan proporsional, latar kabur).
// Jalankan: NODE_PATH=$(npm root -g) node src/rangrang/gambar.mjs  -> out/rangrang-1.png, -2.png
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { INK, K as K0, garis, bentuk as bentukHalus } from './muka.mjs';
import { samping, S } from './samping.mjs';
const K = { ...K0, base: S.kulit, gelap: S.bayang, pekat: S.garis, terang: S.terang };
/** warna datar: tepi bayangan hampir tegas */
const bentuk = (d, c, by = [], w, g) => bentukHalus(d, c, by.map(([p, q, o, b]) => [p, q, o, b * .12]), w, g);
const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const b64 = (p) => fs.readFileSync(path.join(akar, 'public', p)).toString('base64');
let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
const n = (v) => +v.toFixed(1);
const G = 2.8; // tebal garis dasar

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

let nk = 0;
/** isi (bayangan lembut) dipotong mengikuti bentuk ds */
const klip = (ds, isi) => { const id = `k${++nk}`; return `<clipPath id="${id}">${ds.map((d) => `<path d="${d}"/>`).join('')}</clipPath><g clip-path="url(#${id})">${isi}</g>`; };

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
const defs = `<defs><linearGradient id="langit" x2="0" y2="1"><stop offset="0" stop-color="#0068e4"/><stop offset=".3" stop-color="#0675ee"/><stop offset=".62" stop-color="#7fbbf8"/><stop offset=".9" stop-color="#f4f9ff"/></linearGradient><linearGradient id="langit2" x2="0" y2="1"><stop offset="0" stop-color="#4a90ec"/><stop offset=".5" stop-color="#86b7fd"/><stop offset="1" stop-color="#f4f8ff"/></linearGradient><radialGradient id="vig" cx=".5" cy=".5" r=".5" gradientTransform="translate(-.12 -.06) scale(1.24 1.12)"><stop offset=".45" stop-color="#001838" stop-opacity="0"/><stop offset="1" stop-color="#001838" stop-opacity=".42"/></radialGradient><radialGradient id="vig2" cx=".5" cy=".5" r=".5" gradientTransform="translate(-.12 -.06) scale(1.24 1.12)"><stop offset=".45" stop-color="#3a3000" stop-opacity="0"/><stop offset="1" stop-color="#3a3000" stop-opacity=".55"/></radialGradient></defs>`;
const VIG = '<rect width="1080" height="1262" fill="url(#vig)"/><g/>'.replace('height="1262" fill="url(#vig)"', 'height="1920" fill="url(#vig)" clip-path="inset(0 0 660px 0)"').replace('<g/>', '<rect width="1080" height="1920" fill="url(#vig2)" clip-path="inset(1260px 0 0 0)"/>');
const VIG2 = '<rect width="1080" height="1920" fill="url(#vig)" opacity=".7"/>';
/** jalur rumput kabur seperti sapuan kuas */
const rumput = (y, t, jml, b, warna) => `<g style="filter:blur(${b}px)">${Array.from({ length: jml }, () => { const x = -40 + rnd() * 1160, h = t * (.5 + rnd() * .7), yy = y + rnd() * t; return garis(`M${n(x)} ${n(yy)}q${n(rnd() * 10 - 5)} ${n(-h * .6)} ${n(rnd() * 22 - 11)} ${n(-h)}`, 3 + rnd() * 4, warna[Math.floor(rnd() * warna.length)], .9); }).join('')}</g>`;
const kata = (t, y = 1300) => `<text x="540" y="${y}" text-anchor="middle" font-family="Mont" font-weight="900" font-size="68" fill="#fff" stroke="#0b0b0b" stroke-width="9" stroke-linejoin="round" paint-order="stroke" style="filter:drop-shadow(2px 5px 2px rgba(0,0,0,.55))">${t}</text>`;
const tulisan = (x, y, a, s, c) => `<g transform="translate(${x} ${y}) rotate(${a})" font-family="Marker" font-size="${s}" fill="${c}" text-anchor="middle"><text>Sato</text><text y="${s * .95}">Means</text><text y="${s * 1.9}">Animal</text></g>`;

// ---------- adegan 1: badan utuh, tangan megang mangga ----------
function adegan1() {
  sd = 11;
  const lengan = [[560, 716, 36], [630, 648, 33], [688, 574, 26], [712, 518, 30], [750, 440, 24], [776, 374, 16]];
  const semutL = []; const tr = (i, f) => { const a = lengan[i], b = lengan[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  for (let i = 0; i < 30; i++) { const u = 1.1 + (i / 30) * 3.85, [x, y, r, a] = tr(Math.floor(u), u % 1), g = (((i * 5) % 7) / 6 - .5) * 1.7 * r; semutL.push(semutKecil(x - Math.sin(a) * g, y + Math.cos(a) * g, a * 57.3 + (rnd() * 70 - 35) + (i % 4 ? 180 : 0), .44 + rnd() * .1)); }
  const KAOS = '#3d4148', GEL = '#22252b';
  const sepatu = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${bentuk('M-40 -44C-26 -52 10 -54 20 -44C32 -24 66 -14 94 -2C108 6 110 18 106 26H-44C-52 6 -50 -26 -40 -44Z', '#f2efe9', [['M-60 6C0 14 60 6 120 14V50H-60Z', '#a9a49c', .7, 5]], G / s)}${garis('M16 -44C10 -28 -8 -22 -36 -26M32 -26L18 -10M46 -18L32 -2M60 -12L48 4', 2.4)}${bentuk('M-48 20C0 26 60 22 108 20C112 34 104 42 92 42H-36C-48 42 -52 32 -48 20Z', '#8d8b88', [], G / s)}</g>`;
  return defs + `<rect width="1080" height="1400" fill="url(#langit)"/>
  <rect y="1262" width="1080" height="660" fill="#4e6b30"/><path d="M0 1262H1080" stroke="#26351c" stroke-width="3"/>${rumput(1290, 34, 900, 5, ['#48652c', '#5b7a38', '#6b8040', '#3f5a27'])}
  <g style="filter:blur(5px)"><path d="M-40 1346C240 1336 640 1354 1120 1340V1800H-40Z" fill="#b57f47"/><path d="M-40 1424C300 1416 700 1432 1120 1420M-40 1598C300 1608 760 1590 1120 1602" stroke="#94632f" stroke-width="6" fill="none" opacity=".5"/></g>
  ${rumput(1806, 46, 1500, 2.5, ['#8f9430', '#a9ab3c', '#7a8429', '#bdb848', '#8a8f2e'])}<path d="M-20 1838H1100V1960H-20Z" fill="#8c9032" style="filter:blur(9px)"/>
  ${lembut('M300 1556C420 1528 640 1528 760 1556C700 1586 380 1586 300 1556Z', '#3d2410', .6, 9)}
  ${dahan([[1140, 40, 52], [980, 120, 40], [830, 150, 27], [660, 128, 17], [520, 142, 8]])}
  ${rumpun(540, 140, 5, 180, 60, 230)}${rumpun(700, 140, 4, 170, 60, 140)}${rumpun(1010, 110, 6, 210, 50, 170)}
  ${mangga(610, 330, .62, 5)}${mangga(958, 372, .7, -4)}
  ${/* jari di belakang mangga */ gabung([limb([[792, 338, 13], [822, 300, 12], [838, 264, 10]]), limb([[782, 336, 13], [798, 280, 12], [806, 246, 10]])], K.base)}
  ${mangga(800, 282, .74, 3)}
  ${gabung([limb(lengan), limb([[772, 382, 20], [784, 356, 26], [794, 338, 26]]), limb([[776, 356, 14], [754, 322, 12], [750, 288, 10]]), limb([[806, 340, 13], [838, 328, 11], [860, 304, 9]]), limb([[800, 346, 13], [834, 346, 11], [860, 330, 9]])], K.base)}
  ${klip([limb(lengan)], lembut(limb(lengan, .5, 15, 8), K.gelap, .85, 5) + lembut(limb(lengan, .25, -12, -5), K.terang, .8, 4))}${garis('M706 556C716 548 726 546 734 550M724 500C738 470 750 446 758 424M778 372C786 368 792 368 798 372', 2.2, K.pekat)}
  ${rumpun(860, 150, 4, 150, 50, 130)}
  ${sepatu(610, 1508, .92)}
  ${bentuk(limb([[512, 1040, 62], [544, 1130, 57], [580, 1250, 41], [594, 1340, 40], [614, 1470, 24]]), '#bdb6ab', [[limb([[480, 1040, 50], [512, 1130, 46], [554, 1250, 28], [566, 1340, 28], [596, 1480, 14]]), '#8c857b', .8, 9]], G)}${bentuk('M588 1456C606 1464 624 1462 638 1452L641 1482C626 1490 606 1492 594 1486Z', '#a69f94', [], G)}
  ${sepatu(392, 1522, 1)}
  ${bentuk(limb([[486, 1030, 80], [476, 1130, 68], [458, 1255, 47], [432, 1350, 46], [402, 1480, 26]]), '#d3ccc2', [[limb([[436, 1030, 50], [424, 1130, 40], [416, 1255, 24], [388, 1350, 24], [372, 1490, 16]]), '#9d968b', .8, 9], ['M452 1236C478 1216 510 1226 512 1246C500 1284 470 1290 450 1270Z', '#a59e93', .55, 8], ['M500 1040C530 1060 540 1120 530 1180L560 1100L560 1020Z', '#a59e93', .5, 9]], G)}${bentuk('M376 1466C394 1478 414 1480 431 1470L426 1502C408 1508 388 1506 374 1498Z', '#b9b2a7', [], G)}
  ${garis('M414 1262C434 1276 466 1276 490 1262M426 1238C446 1250 474 1250 498 1238M530 1052C524 1080 526 1104 538 1126M396 1424C408 1416 424 1420 434 1432M404 1446C414 1440 426 1444 432 1452M560 1262C576 1272 596 1270 612 1260M590 1432C602 1426 616 1428 624 1436', 2.2, '#6d675e')}
  ${tulisan(482, 1112, 5, 30, '#26231f')}
  ${bentuk('M428 540C434 600 432 644 398 670C440 716 520 722 556 690C536 670 530 640 530 590Z', K.base, [['M430 560C450 640 510 660 540 600L540 664C500 694 466 676 440 650Z', K.pekat, .7, 8]], G)}${garis('M464 636C474 660 488 680 500 696', 2.2, K.pekat)}
  ${bentuk('M414 664C390 676 366 690 356 726C362 800 392 870 402 934C406 976 400 1010 396 1046C440 1064 520 1062 570 1040C566 990 566 940 576 880C592 820 612 768 600 712C586 690 566 680 548 674C528 704 446 706 414 664Z', KAOS, [['M340 700C390 800 424 900 424 1070H340Z', GEL, .85, 14], ['M480 830C530 850 580 820 610 760L590 1060H540C548 960 530 880 480 830Z', GEL, .55, 14], ['M462 742C506 726 566 736 582 764C560 800 500 804 462 742Z', '#4c525b', .8, 12], ['M440 900C470 890 500 920 500 980C480 1000 450 960 440 900Z', '#4c525b', .6, 12]], G)}
  ${garis('M414 664C446 706 528 704 548 674M424 680C452 718 524 716 544 688', 2.6)}${garis('M578 870C552 900 520 912 488 910M572 930C540 966 500 980 456 978M570 1000C540 1022 500 1032 470 1030M404 950C420 976 440 990 462 996M440 786C448 812 462 828 482 836M588 800C576 820 560 832 542 838', 2.4, '#15171b')}${garis('M397 1036C440 1052 520 1050 569 1030', 1.8, '#15171b')}
  ${bentuk('M548 694C566 668 596 646 616 630C636 634 660 656 668 678C646 708 620 734 594 756C574 744 556 722 548 694Z', KAOS, [['M590 760C630 740 656 700 666 666L690 690L616 780Z', GEL, .85, 7]], G)}${garis('M612 640C632 646 650 662 658 680M572 700C588 698 600 690 610 680M582 724C598 720 610 710 618 700', 2, '#15171b')}
  ${gabung([limb([[374, 770, 34], [346, 860, 29], [326, 930, 24], [334, 985, 27], [354, 1060, 20], [364, 1112, 14]]), limb([[362, 1108, 14], [370, 1140, 22], [378, 1158, 20]]), limb([[374, 1132, 10], [398, 1148, 9], [410, 1176, 7]]), limb([[388, 1160, 9], [400, 1188, 8], [396, 1212, 7]]), limb([[378, 1166, 9], [384, 1200, 8], [376, 1224, 7]]), limb([[366, 1162, 9], [366, 1194, 8], [358, 1214, 7]])], K.base)}
  ${klip([limb([[374, 770, 34], [346, 860, 29], [326, 930, 24], [334, 985, 27], [354, 1060, 20], [364, 1112, 14]])], lembut(limb([[330, 850, 30], [308, 930, 16], [312, 990, 16], [336, 1070, 12]], .8), K.gelap, .85, 6) + lembut(limb([[340, 930, 8], [348, 990, 8], [362, 1060, 5]]), K.terang, .8, 4))}${garis('M328 932C336 940 344 942 352 938M344 994C350 1020 358 1044 364 1064M376 1172L380 1190M388 1166L392 1182', 2.1, K.pekat)}
  ${bentuk('M376 690C348 702 332 740 326 792C322 822 314 846 308 868C328 890 356 898 382 892C394 850 412 796 414 756C412 726 398 696 376 690Z', KAOS, [['M340 710C318 780 312 830 300 880L340 894C340 840 350 770 376 712Z', GEL, .8, 8]], G)}${garis('M311 858C332 878 358 884 384 880M396 800C380 812 366 814 352 808M400 770C386 780 374 782 362 776', 2, '#15171b')}
  <g transform="rotate(-7 480 560) translate(573 372) scale(-.158 .158)">${samping('kaget', 1.15)}</g>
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
  ${bentuk('M664 1080C672 1140 676 1180 650 1200C680 1420 940 1400 1004 1112C972 1090 950 1040 930 930Z', K.base, [['M650 1040C720 1150 860 1100 940 960L960 1040C900 1180 780 1236 664 1180Z', S.dalam, .85, 10]], G * 1.3)}${garis('M770 1190C764 1220 760 1250 762 1280M900 1080C884 1140 850 1190 812 1230', 3, K.pekat)}
  ${bentuk('M652 1192C590 1218 510 1240 470 1300C436 1360 430 1440 424 1540C414 1690 412 1820 412 1960H1140V1166C1090 1150 1040 1130 996 1106C980 1200 920 1290 830 1306C750 1312 680 1260 652 1192Z', KAOS, [['M1010 1130C1050 1300 1020 1500 1040 1700L1020 1960H1160V1140Z', GEL, .9, 10], ['M424 1560C470 1620 480 1800 470 1960H400Z', GEL, .8, 10], ['M560 1420C620 1470 740 1480 800 1440C780 1520 620 1530 560 1420Z', GEL, .5, 10]], G * 1.3)}
  ${garis('M652 1192C680 1260 750 1312 830 1306C920 1290 980 1200 996 1106M634 1200C664 1286 744 1344 836 1336C940 1318 1004 1220 1020 1118', 3.4)}${garis('M1030 1200C1072 1300 1066 1420 1040 1560M560 1330C566 1390 590 1430 640 1456M960 1380C930 1430 880 1460 820 1466M452 1620C500 1650 540 1700 556 1760M470 1500C486 1530 500 1548 524 1560M1000 1620C960 1660 900 1680 850 1684', 3, '#121418')}
  ${tulisan(730, 1580, -3, 60, '#e9e4d8')}
  <g transform="translate(506 462) scale(.46)">${samping('nyengir', .85)}</g>
  ${dahan([[-60, 400, 40], [60, 470, 34], [190, 520, 25], [300, 580, 14]])}${rumpun(60, 470, 4, 210, 200, 320)}
  <g>${daun(40, 640, 205, 150, '#3f6f2b')}${daun(400, 640, -28, 130, '#4d7f33')}
  ${[[44, 640, 68, 520, 0], [398, 640, 113, 520, 2], [100, 596, 77, 600, 1], [338, 600, 104, 590, 0], [160, 566, 84, 650, 3], [282, 570, 97, 640, 1], [222, 548, 90.5, 690, 0]].map(([x, y, a, l, c]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(1 1.3) rotate(${-a}) translate(${-x} ${-y})">${daun(x, y, a, l, HIJAU[c], G * 1.05)}</g>`).join('')}
  ${['M176 640C146 780 138 900 176 1060', 'M276 640C314 780 318 900 280 1060', 'M92 690C78 800 90 920 140 1040', 'M362 690C380 800 366 920 318 1040'].map((d, i) => lem(d, i < 2 ? 34 : 24)).join('')}
  ${[[176, 640, -52, 0], [276, 640, 60, 0], [92, 690, -30, 1], [362, 690, 34, 1]].map(([x, y, b, t2]) => jala(Array.from({ length: 34 }, (_, i) => { const t = i / 33, e = [[0, 420], [48 * -Math.sign(b), 350]][t2]; return [x + b * Math.sin(t * Math.PI) * .8 + e[0] * t, y + e[1] * t, rnd() - .5, 13 + rnd() * 15]; }))).join('')}</g>
  ${lembut('M110 650C200 630 340 640 390 680C320 700 180 690 110 650Z', '#12300d', .5, 9)}
  <g transform="translate(276 556) rotate(6) scale(.98)">${semut(3.6)}</g>
  <g transform="translate(146 870) rotate(-62) scale(.44)">${semut(6)}</g><g transform="translate(322 900) rotate(-98) scale(.42)">${semut(6)}</g>
  ${[[236, 770, -84], [72, 770, -70], [232, 1000, 98], [268, 1070, -112], [372, 770, -110], [160, 1040, 66], [222, 1160, 88], [60, 456, 24], [230, 880, -95]].map((a) => semutKecil(...a, .72)).join('')}
  ${VIG2}${kata('rangrang')}`;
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
