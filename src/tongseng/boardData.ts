import type { Panel } from '../ular/boardData';
import * as S from './Shots';

type Q = [string, string][];
const p = (no: string, line: number, shot: Panel['shot'], lokasi: string, rep: number, subs: Q, show: number, kamera: string, gerak: string, sfx: string, transisi = 'Hard cut', early?: boolean): Panel => ({ no, line, shot, lokasi, rep, subs, show, kamera, gerak, sfx, transisi, early });

export const BOARD: Panel[] = [
  p('1', 1, S.S1, 'Depan pintu, siang', 40, [['Kamu ditawarin tongseng anjing', "You're offered dog stew"], ['sama temen kamu', 'by your friend']], 0, 'Depan, zoom pelan', 'Temen kamu nyengir bawa panci, tutupnya goyang kena uap', 'Kuah mendidih, tutup panci klotek', 'Sambungan dari 12B (looping)'),
  p('2A', 2, S.S2A, 'Meja makan, layar merah', 24, [['Jangan dimakan dulu', "Don't eat it yet"]], 0, 'Close-up, zoom masuk', 'Sendok udah di depan mulut, muka panik, layar merah bahaya', 'Alarm pendek, dentuman'),
  p('2B', 2, S.S2B, 'Halaman, siang', 80, [['soalnya anjing itu', 'because dogs are'], ['penular utama rabies', 'the main spreader of rabies'], ['di Indonesia', 'in Indonesia']], 1, 'Geser pelan, agak nyerong', 'Anjing ramah berubah: mata merah, mulut berbusa, virus nyebar', 'Geraman, virus muncul'),
  p('3A', 3, S.S3A, 'Dapur', 30, [['Kamu pikir yaudah', 'You think fine'], ['masak aja', 'just cook it']], 1, 'Nyerong, zoom pelan', 'Kamu ngaduk panci sambil pede', 'Api kompor, sendok kayu'),
  p('3B', 3, S.S3B, 'Di dalam kuah', 40, [['sampai mendidih', 'until it boils'], ['biar virusnya mati', 'so the virus dies']], 0, 'Di dalam panci', 'Kuah mendidih, virus rabies panik', 'Gelembung besar'),
  p('4', 4, S.S4, 'Di dalam kuah', 64, [['Dan bener', "And you're right"], ['kalau matang', 'when fully cooked'], ['virusnya emang mati', 'the virus does die']], 2, 'Nerusin 3B', 'Virusnya mati satu-satu jadi abu-abu, ada lingkaran malaikatnya', 'Pop satu-satu, ting', 'Nyambung, tanpa potongan'),
  p('5A', 5, S.S5A, 'Warung', 66, [['Tapi ternyata', 'But it turns out'], ['yang paling bahaya', 'the most dangerous part'], ['bukan pas makan', "isn't eating it"]], 2, 'Depan meja, geser pelan', 'Kamu bengong lihat mangkuk, tanda tanya muncul', 'Suasana warung, nada tanya'),
  p('5B', 5, S.S5B, 'Dapur, layar merah', 30, [['tapi pas motong', "it's cutting it"]], 0, 'Nyerong ke talenan', 'Pisau turun pas kata motong, virus loncat, layar merah', 'Pisau hantam talenan, dentuman'),
  p('6A', 6, S.S6A, 'Sawah, Vietnam', 60, [['Di Vietnam ada orang', 'In Vietnam someone'], ['yang diduga kena rabies', 'likely caught rabies']], 1, 'Nyerong, geser pelan', 'Orang bercaping mulai keringetan dan pusing', 'Angin sawah, jangkrik siang'),
  p('6B', 6, S.S6B, 'Lapak, kilas balik', 24, [['habis motong anjing', 'after butchering a dog']], 0, 'Medium, warna kilas balik', 'Dia motong daging di talenan', 'Pisau pelan di talenan'),
  p('6C', 6, S.S6C, 'Sawah', 46, [['padahal gak ngerasa', 'without ever feeling'], ['digigit', 'a bite']], 1, 'Close-up, zoom pelan', 'Dia ngecek tangannya sendiri, gak ada bekas gigitan', 'Kain, nada tanya'),
  p('7', 7, S.S7, 'Close-up telapak, ke merah', 72, [['Soalnya virusnya bisa masuk', 'Because the virus can get in'], ['lewat luka kecil', 'through a small cut'], ['di tangan', 'on your hand']], 1, 'Close-up, zoom pelan', 'Virus masuk satu-satu lewat luka kecil, lalu jalan di dalam lengan', 'Slurp kecil, detak jantung'),
  p('8', 8, S.S8, 'Warung', 58, [['Kamu pikir yaudah', 'You think fine'], ['beli yang udah dipotong aja', 'just buy it pre-cut']], 1, 'Nyerong, geser pelan', 'Kamu nyodorin daging bungkusan sambil pede', 'Plastik, suasana warung'),
  p('9A', 9, S.S9A, 'Halaman, malam', 66, [['Tapi hewan bertaring itu', 'But animals with fangs'], ['makan hewan lain', 'eat other animals']], 1, 'Depan, zoom masuk', 'Anjing muncul dari belakang tikus, mulut kebuka lebar', 'Jangkrik, geraman'),
  p('9B', 9, S.S9B, 'Badan transparan', 110, [['jadi cacing dan racun', 'so worms and toxins'], ['dari mangsanya', 'from their prey'], ['bisa numpuk di badannya', 'can build up in their bodies']], 2, 'Depan, zoom pelan', 'Badan anjing jadi transparan, cacing dan racunnya numpuk', 'Sapuan pindai, bunyi lengket'),
  p('10', 10, S.S10, 'Papan menu warung', 76, [['Makanya hewan bertaring', "That's why fanged animals"], ['gak disaranin', "aren't recommended"], ['buat dimakan', 'as food']], 2, 'Depan papan, geser pelan', 'Anjing, kucing, ular dicoret satu-satu, hewannya malah seneng', 'Coretan spidol tiga kali'),
  p('11', 11, S.S11, 'Ruang tamu', 24, [['Jadi kamu tolak', 'So you say no'], ['dan sekarang kamu aman', "and now you're safe"]], 0, 'Depan, geser pelan', 'Kamu angkat telapak tangan, pancinya mundur, lalu anjingnya nongol seneng', 'Whoosh kecil, anjing ngos-ngosan'),
  p('12A', 12, S.S12A, 'Sofa, sore', 24, [['Tapi besoknya', 'But the next day']], 0, 'Lebih dekat, agak nyerong', 'Ada yang ngetok, kamu dan anjing nengok barengan', 'Ketukan pintu', 'Hard cut', true),
  p('12B', 12, S.S12B, 'Lubang pintu', 34, [['temen kamu dateng lagi', 'your friend comes back'], ['bawa panci', 'with a pot'], ['terus', 'and then']], 0, 'Ngintip dari lubang pintu', 'Si temen nyengir bawa panci, lubangnya membuka penuh balik ke awal', 'Kuah mendidih nyambung ke awal', 'Nyambung ke adegan 1'),
];
