// Kepala tokoh utama, 3/4 hadap kanan. Tinggi muka ~560 satuan, (0,0) = tengah kepala.
export const INK = '#17100d';
export const K = { base: '#dca077', gelap: '#b8764f', pekat: '#8f5437', terang: '#f1c5a0' };
export const garis = (d, w = 4, c = INK, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
let no = 0;
/** bentuk + bayangan lembut yang terpotong di dalamnya. bayang: [path, warna, opasitas, blur] */
export function bentuk(d, isi, bayang = [], w = 4, garisTepi = INK) {
  const id = `c${++no}`;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${isi}"/><g clip-path="url(#${id})">${bayang.map(([p, c, o, b]) => `<path d="${p}" fill="${c}" opacity="${o}"${b ? ` style="filter:blur(${b}px)"` : ''}/>`).join('')}</g>${w ? garis(d, w, garisTepi) : ''}`;
}

/** mood: 'kaget' | 'nyengir'. w = tebal garis dasar dalam satuan lokal */
export function kepala(mood, w = 4) {
  const kaget = mood === 'kaget', dy = kaget ? 26 : 0; // rahang turun saat menganga
  const muka = `M-168 -120C-176 -60 -170 20 -158 80C-156 142 -146 186 -116 ${220 + dy}C-82 ${254 + dy} -36 ${280 + dy} 14 ${286 + dy}C50 ${290 + dy} 90 ${288 + dy} 112 ${264 + dy}C134 ${238 + dy} 148 ${206 + dy * .7} 156 168C160 128 172 92 172 50C172 26 164 6 162 -14C166 -36 170 -58 166 -84C162 -130 158 -160 140 -196C80 -240 -110 -240 -168 -120Z`;
  const telinga = 'M-156 -34C-178 -66 -212 -60 -214 -22C-216 16 -204 62 -182 82C-168 92 -156 84 -152 66Z';
  const mata = (x, y, a, b, h, id, mata2) => { // a,b = sudut kiri/kanan
    const hu = kaget ? h * 1.75 : h, hb = kaget ? h * 1.15 : h * .62;
    const d = `M${x + a} ${y + 5}C${x + a * .55} ${y - hu} ${x + b * .4} ${y - hu * 1.12} ${x + b} ${y}C${x + b * .6} ${y + hb} ${x + a * .5} ${y + hb * 1.15} ${x + a} ${y + 5}Z`;
    const px = x + mata2, py = y - (kaget ? 8 : 1), r = kaget ? 13 : 17.5;
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#fdfaf4"/><g clip-path="url(#${id})"><path d="M${x + a} ${y - hu}H${x + b}V${y - hu * .42}H${x + a}Z" fill="#8a6a5c" opacity=".35" style="filter:blur(4px)"/><circle cx="${px}" cy="${py}" r="${r}" fill="#3b2115" stroke="#120a07" stroke-width="3"/><circle cx="${px}" cy="${py}" r="${r * .5}" fill="#050303"/><circle cx="${px + 5}" cy="${py - 6}" r="4.2" fill="#fff"/></g>
    ${garis(`M${x + a - 4} ${y + 6}C${x + a * .55} ${y - hu - 1} ${x + b * .4} ${y - hu * 1.12 - 1} ${x + b + 3} ${y}`, w * 1.9)}${garis(`M${x + a + 6} ${y + 9}C${x + a * .5} ${y + hb * 1.15} ${x + b * .6} ${y + hb} ${x + b} ${y + 1}`, w * .7, K.pekat)}
    ${garis(`M${x + a + 2} ${y - hu * .72 - 2}C${x + a * .4} ${y - hu * 1.45} ${x + b * .4} ${y - hu * 1.5} ${x + b + 2} ${y - hu * .62}`, w * .75, K.pekat)}
    ${garis(`M${x + a * .72} ${y + hb + 11}C${x + a * .2} ${y + hb + 21} ${x + b * .4} ${y + hb + 20} ${x + b * .85} ${y + hb + 8}`, w * .7, K.pekat, .9)}`;
  };
  // alis tebal, helai searah
  const na = kaget ? -40 : 0;
  const alisD = [`M-104 ${-66 + na}C-84 ${-96 + na} -34 ${-104 + na} 26 ${-88 + na}C32 ${-80 + na} 30 ${-70 + na} 24 ${-64 + na}C-20 ${-76 + na} -64 ${-76 + na} -104 ${-66 + na}Z`, `M82 ${-88 + na}C106 ${-102 + na} 140 ${-98 + na} 162 ${-70 + na}C142 ${-78 + na} 110 ${-78 + na} 86 ${-66 + na}C80 ${-72 + na} 78 ${-82 + na} 82 ${-88 + na}Z`];
  const mulutD = kaget ? 'M4 154C24 136 48 138 64 142C82 136 104 138 122 152C130 188 118 234 78 242C32 244 0 204 4 154Z' : 'M-46 128C-8 146 34 150 66 148C100 148 130 138 150 118C150 158 122 196 74 202C24 204 -24 176 -46 128Z';
  const gigi = kaget ? `<path d="M12 158C44 148 92 148 118 158L114 178C88 170 44 170 16 180Z" fill="#fffdf6"/>${garis('M34 154V173M52 152V171M70 152V170M88 152V172M104 154V175', w * .45, '#a08b80')}<path d="M24 222C46 200 88 198 108 214C98 234 88 242 76 242C54 242 36 236 24 222Z" fill="#cf6a68"/>${garis('M66 206C64 216 66 226 70 234', w * .6, '#8f3b3d')}`
    : `<path d="M-45 129C-8 144 34 148 66 146C100 146 130 138 149 119C148 144 138 162 122 174C92 184 30 184 2 174C-22 162 -37 146 -45 129Z" fill="#fffdf6"/><path d="M4 168C30 178 92 178 122 170C110 188 94 194 74 196C46 196 22 188 4 168Z" fill="#f4e6d8"/>
      ${garis('M-22 137L-16 156M-4 142L0 166M18 146L20 173M42 148L43 176M67 148V177M91 147L89 176M112 143L108 174M130 136L124 168', w * .5, '#9b877b')}${garis('M4 168C30 178 92 178 122 170', w * .55, '#9b877b')}`;
  const bibir = kaget ? `${garis(mulutD, w * 3.4, '#b5655a')}` : `<path d="M-46 128C-8 134 22 138 48 132C58 130 64 136 72 133C84 129 118 132 150 118C130 142 100 150 66 150C34 152 -8 148 -46 128Z" fill="#b5655a"/><path d="M-16 168C20 204 104 208 134 160C130 190 108 216 72 218C34 218 2 200 -16 168Z" fill="#c4776a"/>`;
  const kumis = Array.from({ length: 54 }, (_, i) => { const t = (i % 27) / 26, x = 2 + t * 118; return `M${x.toFixed(0)} ${(116 + (i > 26 ? 7 : 0) + Math.abs(t - .52) * 14).toFixed(0)}l${t < .52 ? -3 : 3} 6`; }).join('');
  // rambut: sisi tipis (fade), atas bervolume disisir ke samping-belakang
  const rambut = 'M-172 -92C-194 -140 -192 -206 -160 -242C-146 -276 -96 -300 -42 -306C-4 -324 62 -322 104 -302C146 -292 176 -262 176 -226C182 -204 174 -170 164 -138C158 -160 150 -174 138 -184C110 -192 72 -184 36 -190C-6 -198 -50 -196 -86 -178C-112 -164 -128 -140 -134 -112Z';
  const helai = 'M-120 -172C-128 -214 -104 -262 -58 -290M-92 -184C-96 -226 -66 -272 -12 -298M-58 -196C-56 -236 -24 -278 34 -304M-24 -200C-14 -240 18 -276 74 -300M8 -198C22 -234 56 -266 108 -286M40 -194C58 -224 88 -250 136 -264M72 -190C92 -214 118 -230 156 -236M104 -190C122 -204 142 -210 166 -208M-150 -130C-168 -176 -158 -222 -130 -254';
  return `<g>
  ${bentuk(telinga, K.base, [['M-160 -40L-150 90L-186 90C-170 40 -176 -10 -200 -40Z', K.gelap, .8, 6]], w)}${garis('M-200 -30C-190 -48 -172 -42 -170 -20C-170 -4 -182 2 -180 20C-178 34 -172 40 -176 56', w * .8, K.pekat)}${garis('M-192 6C-190 34 -184 56 -174 66', w * .6, K.pekat)}
  ${bentuk(muka, K.base, [
    [`M-190 -140C-120 -80 -130 40 -112 120C-90 190 -30 ${250 + dy} 40 ${270 + dy}L120 ${276 + dy}L80 340L-200 320Z`, K.gelap, .6, 16],
    ['M-180 -250H190V-150C100 -176 -40 -186 -100 -150C-124 -130 -130 -60 -140 0L-190 0Z', K.gelap, .75, 12],
    ['M-96 -40C-70 -66 0 -68 26 -44C44 -30 50 -20 56 0C20 12 -70 24 -96 -40Z', K.gelap, .4, 9],
    ['M82 -40C104 -62 150 -56 164 -34L160 12C130 18 96 6 82 -40Z', K.gelap, .4, 8],
    ['M34 20C20 50 0 74 10 92C30 108 60 106 78 104C64 80 58 50 60 0Z', K.gelap, .5, 8],
    [`M-120 150C-80 ${226 + dy} -20 ${250 + dy} 40 ${252 + dy}C90 ${252 + dy} 124 ${220 + dy} 150 150L150 320H-130Z`, '#6b5148', .26, 12],
    ['M-8 108C20 96 100 96 126 110L128 134C96 124 30 124 -8 134Z', '#6b5148', .3, 6],
    ['M-104 36C-84 20 -40 30 -34 54C-40 84 -92 84 -104 36Z', K.terang, .75, 10],
    ['M126 38C140 28 160 34 160 52C156 74 128 70 126 38Z', K.terang, .75, 8],
    ['M66 -20C76 -10 88 30 92 56C84 62 76 50 70 34Z', K.terang, .8, 5],
    ['M-20 -156C30 -168 90 -164 120 -150C100 -120 20 -118 -20 -156Z', K.terang, .6, 12],
    ['M-150 60C-140 130 -110 190 -60 220C-90 160 -96 110 -80 70Z', K.gelap, .35, 14], ['M62 100L72 124L56 124Z', K.gelap, .6, 3],
    [`M34 ${238 + dy}C52 ${230 + dy} 82 ${230 + dy} 90 ${242 + dy}C84 ${262 + dy} 44 ${264 + dy} 34 ${238 + dy}Z`, K.terang, .5, 8],
  ], w * 1.25)}
  ${garis(kumis, w * .5, '#4b352c', .55)}
  ${bentuk('M-172 -100C-178 -60 -174 -10 -166 36L-146 40C-142 -10 -140 -60 -126 -122L-150 -140Z', 'none', [['M-190 -160H-110L-134 -90L-142 -10L-156 20L-190 0Z', '#1a1311', .85, 9]], 0)}
  ${bentuk(rambut, '#1b1513', [['M-120 -270C-60 -320 60 -330 130 -290C150 -270 60 -290 0 -270C-60 -256 -110 -220 -130 -180Z', '#4d4039', .85, 9]], w * 1.1)}${garis(helai, w * .8, '#5a4b43', .9)}${garis('M-40 -286C-6 -308 50 -314 90 -300M-20 -262C16 -286 64 -294 110 -278', w * 1.2, '#8d7a6e', .55)}
  ${garis('M-86 -178L-92 -162M-60 -190L-64 -176M-30 -195L-32 -182M0 -197V-184M34 -190L36 -178M66 -187L70 -176M98 -188L104 -177M126 -187L133 -174', w * .8, '#1b1513')}
  ${mata(-36, -22, -50, 48, 23, `ma${kaget}`, kaget ? 12 : 27)}${mata(120, -24, -32, 34, 21, `mb${kaget}`, kaget ? 8 : 15)}
  ${alisD.map((d, i) => bentuk(d, '#2a1c17', [], 0) + garis(Array.from({ length: 12 }, (_, k) => { const t = k / 11, x = i ? 88 + 58 * t : 16 - 96 * t, y = (i ? -72 - 8 * Math.sin(t * 3) + t * 5 : -70 - 11 * Math.sin(t * 2.6) + t * 6) + na; return `M${x.toFixed(0)} ${y.toFixed(0)}l${i ? 13 : -13} ${(-11 + t * 12).toFixed(0)}`; }).join(''), w * .6, '#5a4036', .8)).join('')}
  ${garis('M80 -44C82 -14 96 20 106 46C116 66 110 84 94 88C86 94 76 96 68 92', w)}${garis('M22 62C10 70 6 88 18 96C28 102 36 96 42 92', w * .95)}${garis('M42 92C50 86 60 86 68 92', w * .8)}${garis('M112 62C120 68 120 82 110 86', w * .7)}<path d="M26 90C32 82 44 84 46 92C40 98 30 98 26 90ZM80 92C86 84 98 82 102 86C98 94 88 97 80 92Z" fill="#4a241a"/>
  ${kaget ? garis('M-6 100C-34 124 -40 164 -28 204M134 102C144 120 148 150 142 176', w * .8, K.pekat) + garis('M-70 -156C-30 -168 60 -170 124 -156M-54 -138C-10 -150 60 -150 112 -140', w * .7, K.pekat, .8)
    : garis('M0 92C-30 100 -58 118 -66 152M126 86C146 94 158 108 160 128', w * .9, K.pekat) + garis('M-74 118C-84 140 -80 164 -66 178M-98 -4L-120 -14M-98 6L-124 6M-96 14L-118 24', w * .7, K.pekat, .85)}
  ${garis(`M28 ${kaget ? 262 : 226}C48 ${kaget ? 270 : 236} 78 ${kaget ? 270 : 236} 96 ${kaget ? 260 : 224}`, w * .8, K.pekat)}${garis('M64 -52C60 -44 60 -34 64 -26', w * .6, K.pekat)}
  ${kaget ? bibir : ''}<path d="${mulutD}" fill="#4a1214"/>${gigi}${kaget ? '' : bibir}${garis(mulutD, w * .9)}
  </g>`;
}
