// Dua gambar adegan "semut rangrang". Jalankan: node src/rangrang/gambar.mjs  -> out/rangrang-1.png, -2.png
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const b64 = (p) => fs.readFileSync(path.join(akar, 'public', p)).toString('base64');
const INK = '#1c1210';
let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
const n = (v) => +v.toFixed(1);

// ---------- alat bentuk ----------
/** anggota badan: titik [x,y,jari2] -> garis tepi halus */
function limb(p, k = 1, dx = 0, dy = 0) {
  const q = []; // titik dihaluskan
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
    for (let k = 0; k < 10; k++) { const t = k / 10; q.push([0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); }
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
/** beberapa bentuk digabung jadi satu siluet: garis luar dulu, isi belakangan */
const gabung = (ds, isi, w = 6) => `<g stroke="${INK}" stroke-width="${w * 2}" stroke-linejoin="round" fill="${INK}">${ds.map((d) => `<path d="${d}"/>`).join('')}</g><g fill="${isi}">${ds.map((d) => `<path d="${d}"/>`).join('')}</g>`;
const garis = (d, w = 4, c = INK, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const K = { base: '#d8986a', gelap: '#b97850', terang: '#ebb88f' };

// ---------- kepala: rambut jambul rapi, alis tebal, muka bersih ----------
function kepala({ panik }) {
  const muka = 'M-116 -70C-122 -10 -116 50 -100 92C-84 132 -34 176 18 180C62 180 98 138 110 92C122 48 126 -10 120 -72C112 -140 60 -158 0 -158C-66 -158 -112 -130 -116 -70Z';
  const rambut = 'M-120 22C-136 -20 -146 -78 -138 -128C-134 -176 -104 -206 -66 -216C-40 -246 14 -262 62 -254C112 -254 150 -222 152 -178C156 -140 142 -100 124 -56C122 -84 114 -104 98 -118C62 -112 10 -122 -30 -138C-54 -124 -78 -110 -92 -84C-98 -56 -100 -20 -104 24Z';
  const mata = (x, y, w, h, px, py, r) => { const d = `M${x - w} ${y + 3}C${x - w * .6} ${y - h} ${x + w * .5} ${y - h * 1.1} ${x + w} ${y - 1}C${x + w * .55} ${y + h * .85} ${x - w * .5} ${y + h * .9} ${x - w} ${y + 3}Z`; const id = `m${Math.round(x)}${panik ? 1 : 2}`;
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#fffdf7"/><g clip-path="url(#${id})"><circle cx="${x + px}" cy="${y + py}" r="${r}" fill="#3a1f12"/><circle cx="${x + px}" cy="${y + py}" r="${r * .55}" fill="#0c0706"/><circle cx="${x + px + r * .35}" cy="${y + py - r * .4}" r="${r * .28}" fill="#fff"/><path d="M${x - w} ${y - h * 1.1}H${x + w}V${y - h * .5}H${x - w}Z" fill="#7a4630" opacity=".22"/></g>${garis(d, 4)}${garis(`M${x - w - 3} ${y + 3}C${x - w * .6} ${y - h - 1} ${x + w * .5} ${y - h * 1.1 - 1} ${x + w + 3} ${y - 1}`, 8)}`; };
  const alis = panik
    ? ['M-74 -66C-56 -92 -22 -96 8 -80C10 -74 9 -68 6 -62C-20 -74 -48 -72 -72 -54Z', 'M50 -80C74 -96 100 -88 116 -62C116 -56 114 -52 112 -50C96 -68 74 -72 52 -62Z']
    : ['M-74 -42C-52 -64 -20 -72 10 -72C12 -66 11 -58 8 -53C-20 -54 -48 -46 -72 -30Z', 'M48 -72C74 -72 100 -62 116 -40C116 -34 114 -31 112 -29C96 -46 74 -54 50 -53Z'];
  const mulut = panik
    ? `<path d="M-22 88C-8 70 62 68 80 84C90 112 70 154 32 156C-6 156 -28 118 -22 88Z" fill="#5c1418"/><path d="M-6 138C14 120 48 120 64 134C54 150 42 155 32 156C14 156 2 148 -6 138Z" fill="#d6605f"/><path d="M-19 86C-6 72 60 70 77 83L74 98C50 92 10 93 -16 101Z" fill="#fffdf7"/>${garis('M-22 88C-8 70 62 68 80 84C90 112 70 154 32 156C-6 156 -28 118 -22 88Z', 5)}`
    : `<path d="M-34 90C0 98 56 98 90 80C86 112 62 132 32 132C0 132 -24 116 -34 90Z" fill="#fffdf7"/>${garis('M-26 106C6 116 56 114 84 98', 3, '#7d6a62')}${[-6, 14, 34, 54, 72].map((x) => garis(`M${x} 95L${x + 1} 130`, 2, '#a5958c')).join('')}<path d="M-34 90C0 98 56 98 90 80C86 112 62 132 32 132C0 132 -24 116 -34 90Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${garis('M8 146C24 151 42 150 54 144', 4, '#8c5236')}`;
  return `<g>
  <path d="M-108 -14C-142 -36 -156 -6 -146 24C-140 52 -122 60 -106 46Z" fill="${K.base}" stroke="${INK}" stroke-width="6"/>${garis('M-134 0C-126 -8 -118 0 -122 14C-126 22 -122 30 -116 32', 4, '#8c5236')}
  <path d="${muka}" fill="${K.base}" stroke="${INK}" stroke-width="7"/><clipPath id="mk${panik ? 1 : 2}"><path d="${muka}"/></clipPath>
  <g clip-path="url(#mk${panik ? 1 : 2})"><path d="M-130 -90C-84 -60 -92 60 -56 108C-26 148 10 168 60 172L20 200L-140 160Z" fill="${K.gelap}" opacity=".55"/><path d="M-120 -160H130V-92C80 -96 0 -104 -40 -116C-70 -100 -84 -80 -92 -40L-120 -30Z" fill="${K.gelap}" opacity=".6"/>
  <path d="M-96 70C-70 132 -20 158 26 160C70 158 100 116 114 66L130 200H-120Z" fill="#6a4638" opacity=".13"/><ellipse cx="88" cy="34" rx="22" ry="14" fill="${K.terang}" opacity=".75"/><ellipse cx="-44" cy="38" rx="24" ry="14" fill="${K.terang}" opacity=".5"/></g>
  <path d="${rambut}" fill="#1d1614" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-128 -60C-126 -30 -122 0 -116 16L-106 18C-104 -20 -100 -52 -94 -78C-104 -70 -118 -62 -128 -60Z" fill="#4a352c"/>
  ${garis('M-30 -140C-6 -190 50 -222 110 -214M4 -128C32 -168 80 -190 132 -178M44 -118C68 -144 104 -156 140 -148M-60 -122C-62 -170 -30 -212 24 -232M-100 -92C-116 -134 -100 -176 -66 -196', 5, '#54433c')}
  ${garis('M-8 -196C18 -220 54 -234 92 -232', 7, '#7b675e', .8)}
  ${mata(-32, -14, 36, panik ? 33 : 21, panik ? 14 : -15, panik ? -9 : 5, panik ? 14 : 16)}${mata(80, -16, 30, panik ? 32 : 20, panik ? 11 : -13, panik ? -9 : 5, panik ? 13 : 15)}
  ${alis.map((d) => `<path d="${d}" fill="#17100e" stroke="#17100e" stroke-width="3" stroke-linejoin="round"/>`).join('')}
  ${garis('M44 -22C52 4 62 22 64 38C64 54 44 58 30 52', 5)}${garis('M12 40C4 46 8 56 20 54M62 40C70 44 68 52 60 54', 4)}${garis('M34 57C42 59 50 58 54 56', 3, '#8c5236')}
  ${mulut}${panik ? garis('M-44 72C-50 88 -48 104 -42 116M98 68C102 80 102 92 98 102', 4, '#8c5236') : garis('M-28 56C-50 68 -54 88 -46 106M86 52C102 62 104 76 100 92', 5, '#8c5236')}
  ${garis(panik ? 'M-30 -108C0 -116 50 -116 84 -106' : 'M4 -44C2 -36 4 -30 8 -24', 3, '#8c5236')}
  <path d="M-88 -52C-100 -34 -100 -20 -88 -18C-76 -20 -78 -36 -88 -52Z" fill="#bfe8fb" stroke="${INK}" stroke-width="3"/></g>`;
}
const logo = (x, y, w, id) => `<g transform="translate(${x} ${y}) scale(${w / 803}) translate(-736.5 -697)"><mask id="${id}" maskUnits="userSpaceOnUse" x="335" y="288" width="803" height="818"><image href="data:image/jpeg;base64,${b64('brand/logo-sato.jpg')}" width="1408" height="1408"/></mask><rect x="335" y="288" width="803" height="818" fill="#f4efe2" mask="url(#${id})"/></g>`;

// ---------- semut rangrang ----------
/** besar, dari samping, hadap kanan. panjang ~400 */
function semut(marah = 1) {
  const kaki = (d, w = 11) => garis(d, w + 8) + garis(d, w, '#d9661a');
  const O = '#ee8126', G = '#c65812';
  return `<g>
  ${kaki('M20 6L70 -78L122 82L150 88', 9)}${kaki('M-14 6L-50 -80L-84 88L-60 96', 9)}
  <path d="M-196 -10C-206 -66 -140 -92 -92 -64C-58 -44 -50 -14 -66 12C-92 44 -182 44 -196 -10Z" fill="${O}" stroke="${INK}" stroke-width="7"/><path d="M-192 0C-150 30 -96 24 -62 -6C-60 12 -74 26 -92 30C-140 42 -186 32 -192 0Z" fill="${G}"/>${garis('M-166 -68C-178 -40 -176 2 -160 26M-128 -76C-142 -40 -138 6 -122 32', 5, '#8f3b0a')}<ellipse cx="-128" cy="-52" rx="26" ry="9" fill="#ffc07a" opacity=".8" transform="rotate(-8 -128 -52)"/>
  <path d="M-64 0C-56 -28 -40 -28 -34 -6L-30 10L-62 14Z" fill="${G}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M-40 4C-34 -30 0 -36 22 -30C52 -50 88 -48 96 -26C98 0 72 22 36 24C4 28 -34 26 -40 4Z" fill="${O}" stroke="${INK}" stroke-width="7"/><path d="M-36 8C0 18 60 14 92 -14C88 6 66 20 36 21C6 24 -28 22 -36 8Z" fill="${G}"/>${garis('M24 -30C20 -12 26 6 34 14', 4, '#8f3b0a')}
  ${kaki('M52 8L128 -60L196 34L218 28')}${kaki('M20 14L34 -58L36 96L62 104')}${kaki('M-12 14L-84 -66L-136 96L-112 106')}
  <path d="M92 -34C90 -86 134 -112 176 -98C214 -86 222 -50 206 -24C190 0 150 6 120 -4C102 -10 92 -18 92 -34Z" fill="${O}" stroke="${INK}" stroke-width="7"/><path d="M96 -28C130 -10 180 -16 210 -44C210 -16 184 0 156 1C126 2 100 -8 96 -28Z" fill="${G}"/>
  <path d="M196 -30C226 -44 262 -36 268 -8C252 -20 238 -18 226 -10Z" fill="#7a2c0a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M182 -10C200 14 236 30 262 14C244 12 230 4 222 -12Z" fill="#7a2c0a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${garis('M232 -14L238 -8L244 -16M226 2L234 -2L240 8', 3)}
  <ellipse cx="164" cy="-56" rx="22" ry="26" fill="#120b09"/><ellipse cx="172" cy="-66" rx="7" ry="8" fill="#fff"/>${marah ? `<path d="M138 -88L176 -90L194 -60L140 -72Z" fill="${O}"/>${garis('M134 -76L194 -56', 9)}` : ''}
  ${kaki('M182 -88L214 -164L286 -150', 6)}${kaki('M162 -96L176 -178L246 -190', 6)}</g>`;
}
/** kecil, dari atas, hadap kanan. panjang ~70 */
const semutKecil = (x, y, a, s = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${n(s * 100) / 100})">${garis('M6 0L14 -20L26 -26M2 0L0 -24L-6 -32M-2 0L-14 -20L-28 -24M6 0L14 20L26 26M2 0L0 24L-6 32M-2 0L-14 20L-28 24', 4)}${garis('M26 -5L36 -16L46 -14M26 5L36 16L46 14', 3)}<path d="M32 -7Q44 -8 43 -1L36 -2ZM32 7Q44 8 43 1L36 2Z" fill="#5a1f06" stroke="${INK}" stroke-width="2"/><g stroke="${INK}" stroke-width="3.5"><ellipse cx="-21" rx="15" ry="11" fill="#f08a2c"/><ellipse cx="4" rx="11" ry="6.5" fill="#e06d1a"/><ellipse cx="24" rx="11" ry="10.5" fill="#f08a2c"/></g>${garis('M-26 -9Q-22 0 -26 9M-17 -10Q-13 0 -17 10', 2, '#a44a0c')}<circle cx="27" cy="-6.5" r="3" fill="#120b09"/><circle cx="27" cy="6.5" r="3" fill="#120b09"/></g>`;

// ---------- pohon mangga ----------
const daun = (x, y, a, l, c = '#3f7d2c', w = 5) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})"><path d="M0 0C${l * .2} ${-l * .17} ${l * .7} ${-l * .16} ${l} 0C${l * .7} ${l * .14} ${l * .2} ${l * .16} 0 0Z" fill="${c}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/><path d="M0 0C${l * .2} ${l * .16} ${l * .7} ${l * .14} ${l} 0Z" fill="#1d4717" opacity=".35"/>${garis(`M${l * .06} 0H${l * .9}` + [.25, .4, .55, .7].map((k) => `M${l * k} 0L${l * (k + .09)} ${-l * .075}M${l * k} 0L${l * (k + .09)} ${l * .07}`).join(''), w * .5, '#a9cf78', .75)}</g>`;
const mangga = (x, y, s, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${garis('M0 -150C-6 -120 2 -100 0 -78', 9)}<path d="M-6 -82C40 -96 78 -58 76 0C74 56 34 96 -14 88C-58 80 -76 34 -66 -14C-58 -54 -36 -76 -6 -82Z" fill="#f0a82c" stroke="${INK}" stroke-width="6"/><path d="M-6 -79C40 -92 74 -56 73 0C50 -44 0 -50 -62 -14C-54 -54 -34 -74 -6 -79Z" fill="#7fae3a" opacity=".75"/><path d="M73 6C68 56 32 92 -14 85C-40 80 -56 64 -62 44C-20 74 46 60 73 6Z" fill="#d9641f" opacity=".6"/><ellipse cx="-32" cy="-28" rx="9" ry="22" fill="#fff3c4" opacity=".75" transform="rotate(24 -32 -28)"/></g>`;
const dahan = (p) => gabung([limb(p)], '#7a5230', 6) + `<path d="${limb(p, .5, 0, 7)}" fill="#4f3118" opacity=".55"/>`;
const HIJAU = ['#3f7d2c', '#4f9135', '#2f6a26', '#5da03e'];
const rumpun = (x, y, jml, l, a0, a1, w) => Array.from({ length: jml }, (_, i) => daun(x + rnd() * 24 - 12, y + rnd() * 24 - 12, a0 + (a1 - a0) * (i / (jml - 1)) + rnd() * 10, l * (.8 + rnd() * .35), HIJAU[i % 4], w)).join('');

const defs = (b) => `<defs><linearGradient id="langit" x2="0" y2="1"><stop offset="0" stop-color="#0a70e6"/><stop offset=".36" stop-color="#2a90f2"/><stop offset=".72" stop-color="#eef7ff"/></linearGradient><linearGradient id="hutan" x2="0" y2="1"><stop offset="0" stop-color="#8fcf86"/><stop offset=".5" stop-color="#d9efae"/><stop offset=".8" stop-color="#4f8f3c"/><stop offset="1" stop-color="#24511f"/></linearGradient><radialGradient id="vig" cx=".5" cy=".42" r=".72"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#04101c" stop-opacity=".68"/></radialGradient><radialGradient id="sub"><stop offset="0" stop-color="#080502" stop-opacity=".62"/><stop offset=".5" stop-color="#080502" stop-opacity=".42"/><stop offset="1" stop-color="#080502" stop-opacity="0"/></radialGradient><filter id="b1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${b}"/></filter><filter id="b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="26"/></filter></defs>`;
const subtitle = (id, en) => `<ellipse cx="540" cy="1385" rx="540" ry="145" fill="url(#sub)"/><g text-anchor="middle" font-family="InterSub" font-weight="700" style="filter:drop-shadow(0 2px 5px rgba(0,0,0,.65))"><text x="540" y="1375" font-size="57" letter-spacing="-1.6" fill="#fdfefb">${id}</text><text x="540" y="1433" font-size="38.5" letter-spacing="-.9" fill="#e8d596">${en}</text></g>`;
const VIG = '<rect width="1080" height="1920" fill="url(#vig)"/>';

// ---------- badan ----------
const KAOS = '#24476b';
/** tangan mekar, telapak menghadap kamera; (0,0) = pergelangan, jari ke atas */
const jari = [[[-34, -92, 18], [-62, -140, 16], [-84, -186, 13]], [[-12, -104, 19], [-22, -164, 17], [-30, -220, 13]], [[14, -104, 19], [22, -164, 17], [30, -216, 13]], [[38, -90, 17], [60, -136, 15], [80, -176, 12]], [[-34, -34, 24], [-84, -64, 19], [-122, -98, 14]]];
const tangan = () => { const d = [limb([[0, 30, 37], [0, -10, 44], [2, -62, 56], [2, -84, 54]]), ...jari.map((j) => limb(j))];
  return gabung(d, K.base, 6) + `<path d="${limb([[8, 10, 24], [16, -40, 30], [16, -70, 28]])}" fill="${K.terang}" opacity=".5"/>` + garis('M-40 -44C-16 -40 -4 -20 -8 6M-34 -70C-6 -58 26 -62 48 -76', 4, '#9a5d3d') + jari.slice(0, 4).map((j) => garis(`M${j[1][0] - 9} ${j[1][1] + 3}L${j[1][0] + 9} ${j[1][1] - 1}`, 3, '#9a5d3d')).join(''); };

function adegan1() {
  sd = 11;
  const lengan = [[768, 1010, 58], [806, 966, 62], [842, 900, 56], [832, 800, 58], [800, 690, 48], [776, 600, 37]];
  const pasukan = [];
  const taruh = (a, b, r, jml, s) => { for (let i = 0; i < jml; i++) { const t = (i + .5) / jml, g = (i % 2 ? 1 : -1) * r * (.25 + rnd() * .6); const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; pasukan.push(semutKecil(a[0] + (b[0] - a[0]) * t + nx * g, a[1] + (b[1] - a[1]) * t + ny * g, Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3 + rnd() * 50 - 25, s * (.9 + rnd() * .25))); } };
  taruh([768, 500], [776, 610], 48, 7, .86); taruh([776, 610], [832, 800], 46, 11, .9); taruh([834, 810], [820, 930], 44, 6, .86); taruh([800, 960], [700, 1060], 36, 4, .8);
  taruh([740, 420], [728, 350], 6, 2, .66); taruh([786, 410], [800, 340], 6, 2, .66); taruh([690, 470], [660, 440], 6, 1, .62);
  const badan = 'M250 1010C300 990 340 972 372 950L520 950C570 985 640 1000 690 1010C740 1030 752 1090 730 1150C700 1200 684 1320 672 1460C664 1600 672 1760 690 1920H216C230 1760 226 1600 212 1450C200 1300 170 1200 176 1120C180 1050 206 1022 250 1010Z';
  return defs(5) + `<rect width="1080" height="1920" fill="url(#langit)"/>
  <g transform="translate(-54 -70) scale(1.1)" filter="url(#b1)"><path d="M0 1240C200 1170 420 1200 600 1220S940 1180 1080 1210V1500H0Z" fill="#4e7f35"/><g fill="#3a6a2b">${[60, 170, 960, 1050, 860].map((x, i) => `<ellipse cx="${x}" cy="${1190 - (i % 2) * 30}" rx="105" ry="88"/>`).join('')}</g><path d="M0 1310H1080V1560H0Z" fill="#b58a4c"/><path d="M0 1500C300 1470 800 1480 1080 1510V1920H0Z" fill="#5d802e"/></g>
  ${dahan([[1130, 60, 62], [940, 150, 46], [760, 176, 34], [560, 130, 24], [380, 150, 13]])}${dahan([[960, 140, 26], [900, 220, 18], [860, 290, 11]])}
  ${rumpun(400, 146, 7, 215, 70, 270, 5)}${rumpun(600, 130, 6, 200, 40, 150, 5)}
  ${mangga(500, 370, .82, 6)}
  ${[[700, 178, 172], [620, 150, 188], [800, 168, 170]].map((a) => semutKecil(a[0], a[1], a[2], .74)).join('')}
  ${mangga(896, 420, 1.12, -6)}${rumpun(880, 220, 5, 180, 20, 140, 5)}${rumpun(1040, 90, 7, 240, 60, 200, 5)}
  ${semutKecil(872, 372, 120, .74)}${semutKecil(926, 440, 200, .74)}
  ${gabung([limb([[252, 1096, 72], [196, 1260, 66], [150, 1420, 60], [142, 1600, 56], [150, 1780, 46], [158, 1960, 42]])], K.base)}
  ${gabung([limb([[440, 850, 70], [446, 930, 76], [450, 1000, 92]])], K.gelap)}
  <path d="${badan}" fill="${KAOS}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M250 1010C206 1022 180 1050 176 1120C170 1200 200 1300 212 1450C226 1600 230 1760 216 1920H345C290 1700 300 1300 250 1010Z" fill="#152d47" opacity=".6"/>
  <path d="M356 960C390 1030 510 1030 536 958L510 946C486 996 414 996 384 946Z" fill="#1a3552" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M384 946C414 996 486 996 510 946Z" fill="${K.base}"/>
  ${garis('M690 1190C650 1220 630 1260 622 1300M700 1330C650 1350 600 1400 580 1470M240 1500C280 1520 310 1560 330 1610', 5, '#122439')}
  ${logo(462, 1180, 190, 'lg1')}
  <path d="${limb([[262, 1074, 84], [222, 1180, 82], [196, 1290, 76]])}" fill="${KAOS}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="${limb([[240, 1100, 60], [196, 1200, 58], [168, 1290, 46]])}" fill="#152d47" opacity=".5"/>
  ${gabung([limb(lengan)], K.base)}<path d="${limb(lengan.slice(1), .5, 16, 6)}" fill="${K.gelap}" opacity=".55"/><path d="${limb(lengan.slice(2), .3, -20, 0)}" fill="${K.terang}" opacity=".6"/>
  <g transform="translate(772 590) rotate(-4)">${tangan()}</g>${garis('M800 905C812 896 822 892 834 894', 4, '#9a5d3d')}
  <path d="M600 1010C650 985 700 940 744 936C790 944 836 990 842 1030C800 1070 762 1120 734 1160C700 1180 640 1130 610 1080Z" fill="${KAOS}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M842 1030C800 1070 762 1120 734 1160C716 1170 690 1160 664 1138C730 1110 780 1040 800 975C822 992 838 1012 842 1030Z" fill="#152d47" opacity=".55"/><path d="M606 1012L612 1078L650 1120" stroke="${KAOS}" stroke-width="12" fill="none"/>
  <g transform="translate(442 742) rotate(5) scale(1.13)">${kepala({ panik: true })}</g>
  ${pasukan.join('')}
  ${semutKecil(646, 640, 70, .8)}${semutKecil(934, 720, 110, .8)}${semutKecil(660, 830, 95, .74)}
  ${garis('M664 566L626 570M884 560L922 548M890 620L930 626', 9, '#ffe27a')}
  ${VIG}` + subtitle('tiba-tiba tangan kamu dikeroyok', 'suddenly ants swarm your hand');
}

function adegan2() {
  sd = 23;
  // sarang: bola daun ditumpuk, disatukan benang putih
  const lem = (d) => garis(d, 26, '#fffef2', .5) + garis(d, 10, '#fffef8', .95);
  const helai = [
    ['M130 700C250 560 520 540 690 640C760 700 770 800 720 880C560 780 300 760 110 860C96 800 100 740 130 700Z', '#4f9135', 'M130 760C300 650 540 650 722 780'],
    ['M100 830C250 740 420 760 520 850C560 960 520 1090 420 1180C260 1160 120 1060 92 940C88 900 90 860 100 830Z', '#3f7d2c', 'M120 850C260 890 380 1000 430 1160'],
    ['M500 830C590 770 690 780 762 850C772 980 700 1110 580 1190C520 1204 450 1200 396 1180C500 1090 540 960 500 830Z', '#5da03e', 'M740 850C690 960 600 1090 440 1184'],
  ];
  const urat = ['M250 690L230 640M340 662L330 600M440 655L446 588M540 670L566 610M630 706L668 660M240 696L270 770M350 664L380 742M470 656L500 760M590 686L630 800', 'M190 868L240 800M260 906L340 806M330 970L440 860M388 1050L500 960M220 886L160 980M300 942L230 1060M370 1030L330 1130', 'M700 922L600 840M660 990L556 920M600 1068L510 1010M690 950L740 950M640 1026L690 1050M570 1100L610 1140'];
  const badan = 'M600 1000C640 950 720 930 756 900L890 900C930 930 1010 950 1090 990V1920H560C590 1600 560 1300 600 1000Z';
  return defs(3.2) + `<rect width="1080" height="1920" fill="url(#hutan)"/>
  <g filter="url(#b2)"><g fill="#2f6a26"><ellipse cx="60" cy="260" rx="260" ry="180"/><ellipse cx="960" cy="150" rx="280" ry="170"/><ellipse cx="80" cy="1300" rx="300" ry="190"/><ellipse cx="1010" cy="1250" rx="200" ry="200"/></g><g fill="#f4f7c4"><circle cx="400" cy="360" r="90"/><circle cx="620" cy="240" r="60"/><circle cx="240" cy="560" r="60"/></g><g fill="#eea632"><circle cx="150" cy="430" r="52"/><circle cx="1000" cy="330" r="46"/></g></g>
  <g filter="url(#b1)">${gabung([limb([[822, 800, 62], [824, 880, 66], [824, 950, 84]])], K.gelap)}<path d="${badan}" fill="${KAOS}" stroke="${INK}" stroke-width="7"/><path d="M740 908C770 980 880 980 908 906L886 896C860 944 786 944 762 896Z" fill="#1a3552" stroke="${INK}" stroke-width="6"/><path d="M762 896C786 944 860 944 886 896Z" fill="${K.base}"/>${logo(850, 1120, 170, 'lg2')}
  <g transform="translate(812 690) rotate(-5) scale(1.08)">${kepala({ panik: false })}</g></g>
  ${dahan([[-60, 470, 50], [90, 520, 42], [250, 580, 32], [400, 630, 20]])}
  ${rumpun(70, 500, 5, 230, 190, 330, 6)}
  <g>${daun(180, 1050, 150, 250, '#2f6a26', 6)}${daun(640, 1110, 40, 230, '#2f6a26', 6)}${daun(400, 1150, 100, 200, '#3f7d2c', 6)}
  <path d="M130 780L740 780L720 1000L420 1120L130 900Z" fill="#1b3d15"/>
  ${helai.map(([d, c, u], i) => `<path d="${d}" fill="${c}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>${garis(u, 7, '#b7d987')}${garis(urat[i], 3.5, '#a9cf78', .65)}`).join('')}
  <path d="M92 940C120 1060 260 1160 420 1180C520 1200 560 1200 580 1190C700 1110 772 980 762 850C740 960 640 1080 480 1110C300 1120 160 1040 92 940Z" fill="#12330f" opacity=".32"/>
  ${lem('M106 850C240 760 420 756 512 838C590 772 690 776 758 846')}${lem('M512 838C556 960 520 1090 404 1180')}
  ${garis(Array.from({ length: 13 }, (_, i) => { const t = i / 12, x = 130 + 370 * t, y = 836 - 74 * Math.sin(Math.PI * Math.min(1, t * 1.05)); return `M${n(x - 12)} ${n(y - 26)}L${n(x + 12)} ${n(y + 26)}`; }).join('') + Array.from({ length: 11 }, (_, i) => { const t = i / 10, x = 526 + 14 * Math.sin(t * 3) - 104 * t * t, y = 860 + 300 * t; return `M${n(x - 28)} ${n(y - 8)}L${n(x + 28)} ${n(y + 8)}`; }).join('') + Array.from({ length: 7 }, (_, i) => { const x = 550 + i * 32, y = 816 - 32 * Math.sin((i / 6) * 3); return `M${x - 8} ${n(y - 22)}L${x + 8} ${n(y + 24)}`; }).join(''), 4, '#fffef8', .95)}</g>
  <ellipse cx="380" cy="640" rx="210" ry="20" fill="#12330f" opacity=".4" transform="rotate(4 380 640)"/>
  <g transform="translate(360 520) rotate(-9) scale(1.12)">${semut(1)}</g>
  <g transform="translate(250 985) rotate(-16) scale(.58)">${semut(1)}</g>
  <g transform="translate(610 940) rotate(-28) scale(.5)">${semut(1)}</g>
  ${[[180, 730, 20], [600, 760, -30], [420, 900, -50], [440, 1090, -80], [640, 1070, -60], [140, 910, 60], [330, 1110, 200], [120, 524, 18]].map((a) => semutKecil(...a, .95)).join('')}
  ${VIG}` + subtitle('Itu semut rangrang', 'Those are weaver ants');
}

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const br = await chromium.launch();
await Promise.all([adegan1, adegan2].map(async (f, i) => {
  const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.setContent(`<style>@font-face{font-family:InterSub;font-weight:700;src:url(data:font/woff2;base64,${b64('fonts/inter-latin-700.woff2')})}body{margin:0}</style><svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${f()}</svg>`);
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(akar, `out/rangrang-${i + 1}.png`) });
}));
await br.close();
