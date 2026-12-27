import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; lokasi: string; line: number; early?: boolean; shot: React.FC; rep: number; subs: [string, string][]; show: number; kamera: string; gerak: string; transisi: string; sfx: string };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = { '1A': 12, '1B': 14, '2A': 14, '2B': 22, '3A': 10, '3B': 18, '4A': 70, '4B': 26, '5A': 24, '5B': 14, '6A': 22, '7A': 20, '7C': 22, '8A': 24, '8B': 44, '8C': 20, '9A': 10, '9B': 40, '9C': 28, '10A': 56, '10B': 56, '11A': 20, '11B': 24, '12': 14, '13B': 31 };
const p = (no: string, line: number, shot: React.FC, lokasi: string, subs: [string, string][], show: number, kamera: string, gerak: string, sfx: string, transisi = 'Hard cut'): Panel => ({ no, line, shot, lokasi, subs, show, kamera, gerak, sfx, transisi, rep: REP[no] ?? 14 });

export const BOARD: Panel[] = [
  p('1A', 1, S.LiatKapibara, 'Dari mata kamu, haluan perahu', [['Kamu liat kapibara', 'You spot a capybara'], ['duduk santai', 'just chilling']], 0, 'Dari dalam perahu, lanjutan adegan terakhir', 'Perahu ngayun, kapibara ngunyah', 'Air, burung hutan', 'Nyambung dari adegan terakhir (loop)'),
  p('1B', 1, S.SebelahBuaya, 'Tepi sungai', [['di sebelah buaya', 'right next to a crocodile']], 0, 'Samping, deket', 'Kapibara di depan badan buaya', 'Napas buaya'),
  p('2A', 2, S.AtasPerahu, 'Sungai', [['Dari atas perahu', 'From your boat']], 0, 'Samping, lebar', 'Perahu lewat, nunjuk ke tepi', 'Dayung, kayu berderit'),
  p('2B', 2, S.MauTeriak, 'Di perahu', [['kamu mau teriak', 'you\'re about to yell'], ['biar kapibaranya kabur', 'so the capybara runs']], 0, 'Medium close-up depan', 'Tarik napas, tangan jadi corong', 'Tarik napas'),
  p('3A', 3, S.JanganDulu, 'Di perahu', [['Jangan dulu', 'Hold on']], 0, 'Close-up, zoom 12%/dtk', 'Temennya nyetop pake telapak tangan', 'Cap, buzzer kecil'),
  p('3B', 3, S.GakNiat, 'Tepi sungai', [['soalnya buayanya emang', 'that crocodile'], ['lagi gak niat nyerang', 'isn\'t looking for a fight']], 1, 'Depan, buaya penuh layar', 'Nguap, kupu-kupu lewat', 'Nguap, kepak kecil'),
  p('4A', 4, S.LimaPuluh, 'Tepi sungai pagi, timbangan', [['Kapibara dewasa beratnya', 'An adult capybara can weigh'], ['bisa hampir lima puluh kilo', 'almost fifty kilos']], 1, 'Samping', 'Jarum timbangan naik ke 50', 'Timbangan, per'),
  p('4B', 4, S.GigiTajam, 'Makro muka', [['dan gigi depannya', 'and its front teeth'], ['tajam banget', 'are razor sharp']], 1, 'Close-up depan', 'Mulut kebuka, gigi kilap', 'Sring'),
  p('5A', 5, S.MakanIkan, 'Bawah air', [['Jadi buayanya', 'So the crocodile'], ['mending makan ikan', 'would rather eat fish']], 1, 'Dalam air, samping', 'Berenang, nyaplok ikan', 'Gelembung, caplok'),
  p('5B', 5, S.LebihGampang, 'Permukaan sungai', [['lebih gampang', 'it\'s easier']], 0, 'Close-up depan', 'Ikan di mulut, ngelirik', 'Kunyah, cipratan'),
  p('6A', 6, S.KamuPikir, 'Di perahu', [['Kamu pikir', 'You think'], ['oh', 'oh']], 0, 'Medium close-up', 'Mikir, balon pikiran muncul', 'Pop, hmm'),
  p('6B', 6, S.Temenan, 'Dunia khayalan, pelangi', [['berarti mereka temenan', 'so they\'re friends']], 0, 'Samping', 'Kapibara mantul di punggung buaya', 'Harpa, bel kecil'),
  p('7A', 7, S.Enggak, 'Di perahu, merah', [['Ternyata enggak', 'Nope']], 0, 'Close-up muka', 'Kalem lalu panik, kepala goyang', 'Teriakan pendek, bum'),
  p('7B', 7, S.AnakKapibara, 'Tepi sungai', [['soalnya anak kapibara', 'baby capybaras']], 0, 'Samping, ikut jalan', 'Tiga anak ngikutin induknya', 'Langkah kecil, cit cit'),
  p('7C', 7, S.BisaDimakan, 'Tepi sungai, merah', [['tetap bisa dimakan', 'can still get eaten']], 0, 'Rendah, dari air', 'Mata buaya makin deket', 'Dengung rendah, air'),
  p('8A', 8, S.DatangBetina, 'Tepi sungai sore', [['Terus datang buaya betina', 'Then a female shows up']], 0, 'Samping', 'Buaya betina berbunga masuk', 'Langkah berat, kling'),
  p('8B', 8, S.NikahanBetawi, 'Tenda nikahan Betawi', [['dan kamu keinget', 'and you think of'], ['roti buaya', 'the crocodile bread'], ['di nikahan Betawi', 'at Betawi weddings']], 2, 'Depan meja', 'Sepasang roti buaya di nampan', 'Rebana, piring'),
  p('8C', 8, S.LambangSetia, 'Meja nikahan', [['lambang setia', 'a symbol of loyalty']], 0, 'Close-up', 'Dua roti hadap-hadapan, hati muncul', 'Kling'),
  p('9A', 9, S.DiAmerika, 'Rawa Louisiana', [['Di Amerika', 'In America']], 0, 'Lebar, geser', 'Dua aligator berenang', 'Katak, air rawa'),
  p('9B', 9, S.TujuhDariSepuluh, 'Rawa Louisiana', [['sampai tujuh dari sepuluh', 'up to seven in ten'], ['aligator betina', 'female alligators']], 0, 'Papan', 'Tujuh dari sepuluh nyala', 'Tik tujuh kali'),
  p('9C', 9, S.BalikLagi, 'Rawa Louisiana', [['emang balik', 'really do go back'], ['ke jantan yang sama', 'to the same male']], 1, 'Samping', 'Betina berenang ke jantan lama', 'Air, detak jantung'),
  p('10A', 10, S.BedaBapak, 'Sarang', [['Tapi telur satu sarang', 'But eggs in one nest'], ['bisa beda bapak', 'can have different dads']], 1, 'Depan, sarang', 'Tiga bapak muncul, telur gerak', 'Telur retak, pop'),
  p('10B', 10, S.GontaGanti, 'Hutan bakau sore', [['dan buaya muara malah suka', 'and saltwater crocs tend to'], ['gonta-ganti pasangan', 'keep switching partners']], 1, 'Depan', 'Ngelirik kiri terus kanan, hati retak', 'Kaca retak, kling'),
  p('11A', 11, S.MukaKalem, 'Permukaan sungai', [['Jadi jangan ketipu', 'So don\'t be fooled'], ['muka kalemnya', 'by that calm face']], 1, 'Makro muka, zoom 11%/dtk', 'Mata merem lalu melek', 'Dengus air'),
  p('11B', 11, S.Jauhin, 'Sungai dari atas', [['kamu jauhin perahunya', 'you ease the boat away'], ['pelan-pelan', 'nice and slow']], 0, 'Tegak lurus dari atas', 'Perahu menjauh', 'Dayung pelan'),
  p('12', 12, S.KamuAman, 'Di perahu', [['Dan sekarang kamu aman', 'And now you\'re safe']], 0, 'Mundur 5%/dtk', 'Ngelap keringat', 'Hembus napas, burung'),
  p('13A', 13, S.BaruBelok, 'Tikungan sungai', [['Tapi baru belok', 'But just around']], 0, 'Dari belakang kamu', 'Dayung, perahu mulai belok', 'Dayung, air'),
  p('13B', 13, S.Tikungan, 'Dari mata kamu, haluan perahu', [['di tikungan sungai', 'the river bend'], ['eh', 'wait']], 1, 'Dari dalam perahu, nyambung ke 1A', 'Semak kesibak, mereka kelihatan', 'Daun gesek, lanjut ke adegan 1'),
];
