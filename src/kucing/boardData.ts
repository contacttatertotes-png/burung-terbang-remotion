import type { Panel } from '../ular/boardData';
import * as S from './Shots';

type Q = [string, string][];
const p = (no: string, line: number, shot: Panel['shot'], lokasi: string, rep: number, subs: Q, show: number, kamera: string, gerak: string, sfx: string, transisi = 'Hard cut', early?: boolean): Panel => ({ no, line, shot, lokasi, rep, subs, show, kamera, gerak, sfx, transisi, early });

export const BOARD: Panel[] = [
  p('1A', 1, S.S1A, 'Kamar, jam 2 malam', 9, [['Jam dua malam', "It's 2 a.m."]], 0, 'Close-up depan, zoom masuk', 'Kucing ngeong ke kamera, jam merah kedip', 'Ngeong keras, jangkrik, detik jam', 'Sambungan dari 13C (looping)'),
  p('1B', 1, S.S1B, 'Kasur dari atas', 10, [['kucing kamu', 'and your cat'], ['ngeong terus', "won't stop meowing"]], 1, 'Tegak dari atas, miring', 'Kucing duduk di dada, ngadep muka kamu', 'Ngeong bertubi, kasur berderit'),
  p('1C', 1, S.S1C, 'Kamar', 14, [['Kamu tanya kenapa', 'You ask it why']], 0, 'Dari balik kepala kucing, geser', 'Kamu duduk, dua tangan bertanya', 'Selimut kesibak'),
  p('1D', 1, S.S1D, 'Kamar', 37, [['jawabnya cuma', 'and all it says is'], ['Meong', 'Meow']], 1, 'Close-up ekstrem, miring, zoom masuk', 'Muka datar, mulut buka sedikit di kata meong', 'Hening, lalu meong pendek'),
  p('2A', 2, S.S2A, 'Kamar, mood merah', 16, [['Kamu kesel', "You're so annoyed"]], 0, 'Close-up, zoom cepat', 'Mata kedutan, urat kesel muncul', 'Geraman pelan, gitar tegang pendek'),
  p('2B', 2, S.S2B, 'Ruang tamu', 24, [['jadi kamu ajarin dia ngomong', 'you teach it to talk']], 0, 'Wide, geser kanan', 'Kamu nunjuk huruf A I U E O, kucing duduk di bangku', 'Ketukan tongkat di papan'),
  p('3A', 3, S.S3A, 'Ruang tamu, kilat merah', 12, [['Jangan', "Don't bother"], ['soalnya sampai pagi pun', 'even by morning']], 0, 'Close-up miring, guncang', 'Layar merah bahaya, jari nunjuk, kucing natap kosong', 'Alarm pendek, rekaman berhenti'),
  p('3B', 3, S.S3B, 'Ruang tamu, malam ke pagi', 30, [['dia gak bakal bisa', "it still won't manage"]], 0, 'Zoom mundur', 'Matahari naik, kamu ketiduran, kucing masih melek', 'Ayam berkokok, dengkuran'),
  p('4', 4, S.S4, 'Dapur', 30, [['Kamu pikir', 'You figure'], ['bentuk mulutnya yang salah', 'its mouth is the wrong shape']], 1, 'Close-up, zoom masuk', 'Pipi kucing ditarik dua tangan', 'Karet melar, gigi klik'),
  p('5A', 5, S.S5A, 'Klinik penelitian', 28, [['Tapi waktu ilmuwan', 'But when scientists'], ['ngerontgen monyet', 'X-rayed monkeys']], 1, 'Medium, geser kanan', 'Ilmuwan nunjuk layar, garis pindai jalan', 'Dengung mesin, bip'),
  p('5B', 5, S.S5B, 'Tembus pandang', 20, [['mulut sama tenggorokannya', 'the mouth and throat']], 0, 'Close-up samping, zoom dan geser', 'Rahang dan lidah gerak, saluran suara nyala', 'Sapuan pindai'),
  p('5C', 5, S.S5C, 'Lab', 22, [['ternyata sanggup', 'turned out to be'], ['buat ngomong', 'capable of speech']], 1, 'Close-up, zoom mundur', 'Ilmuwan kaget, tengkorak kepantul di kacamata', 'Napas ketahan, kacamata klik'),
  p('6A', 6, S.S6A, 'Lab', 30, [['Jadi apa yang kurang', "So what's missing"]], 0, 'Medium depan, geser', 'Monyet angkat tangan, tanda tanya muncul', 'Dua pop, suara monyet kecil'),
  p('6B', 6, S.S6B, 'Latar ungu', 14, [['Otaknya', 'The brain']], 0, 'Zoom cepat ke otak', 'Otak muncul di atas kepala', 'Whoosh, dentang'),
  p('7A', 7, S.S7A, 'Kamar, badan transparan', 36, [['Otak kamu punya', 'Your brain has'], ['jalur langsung', 'a direct line']], 1, 'Depan, turun dari otak ke leher', 'Kamu di-scan jadi transparan, kabel nyala dari otak ke pita suara', 'Listrik nyambung'),
  p('7B', 7, S.S7B, 'Kamar, leher dari dekat', 26, [['ke pita suara', 'to your vocal cords'], ['kayak kabel', 'like a cable']], 1, 'Close-up leher, miring, geser turun', 'Sinyal sampai, pita suara bergetar jadi suara', 'Colokan masuk, dengung'),
  p('8A', 8, S.S8A, 'Hutan, merah bahaya, badan transparan', 46, [['Di monyet', 'In monkeys'], ['kabel langsung itu gak ada', "that direct line isn't there"]], 1, 'Depan, zoom masuk', 'Monyet di-scan juga, colokannya menggantung dan memercik', 'Korslet kecil'),
  p('8B', 8, S.S8B, 'Hutan', 26, [['jadi suaranya susah', 'so their sounds'], ['dibentuk jadi kata', "can't easily become words"]], 1, 'Medium, geser', 'Monyet teriak, balonnya isi coretan', 'Teriakan monyet, serangga hutan'),
  p('9', 9, S.S9, 'Halaman warung', 32, [['Tapi kok burung beo bisa', 'Then how can mynas do it']], 0, 'Close-up samping, geser', 'Beo miringin kepala, bilang halo', 'Suara burung, papan berderit'),
  p('10A', 10, S.S10A, 'Tembus pandang', 34, [['Ternyata otaknya punya', 'Their brains have'], ['bagian khusus', 'a special region']], 1, 'Makro kepala, zoom masuk', 'Satu titik otak nyala', 'Ting, dengung naik'),
  p('10B', 10, S.S10B, 'Warung', 20, [['buat niru suara', 'for copying sounds']], 0, 'Medium, geser kiri', 'Beo niru gelombang dari radio', 'Radio kresek, lalu ditiru'),
  p('11A', 11, S.S11A, 'Teras', 18, [['Jadi kamu nyerah', 'So you give up']], 0, 'Depan, turun', 'Kamu duduk bersila, tangan di lutut, kepala nunduk lemes', 'Embusan napas'),
  p('11B', 11, S.S11B, 'Halaman, siang', 26, [['terus merhatiin kucing kamu', 'and just watch your cat']], 0, 'Dari balik kepala, ikut kucing', 'Kucing jalan santai lewat', 'Langkah pelan, ayam jauh'),
  p('12A', 12, S.S12A, 'Genteng, malam', 40, [['Ternyata kucing dewasa', 'Turns out adult cats'], ['jarang ngeong', 'rarely meow'], ['ke sesama kucing', 'at each other']], 1, 'Wide, zoom mundur dan geser', 'Dua kucing saling lihat, diam', 'Angin, jangkrik, ekor kibas'),
  p('12B', 12, S.S12B, 'Dapur', 38, [['Ngeongnya kebanyakan', 'They mostly meow'], ['buat manusia', 'for humans']], 1, 'Medium, miring, zoom mundur', 'Kucing dongak, ngeong ke kamu yang bawa makanan', 'Ngeong manja, mangkuk'),
  p('13A', 13, S.S13A, 'Pojok kamar', 18, [['Terus kalau dia ngeong', 'So when it meows']], 0, 'Dari belakang, zoom masuk', 'Kucing ngeong ke pojok gelap', 'Ngeong bergema'),
  p('13B', 13, S.S13B, 'Pojok kamar', 33, [['ke pojok kamar yang kosong', 'at an empty corner']], 0, 'Zoom makin cepat ke pojok', 'Awalnya kosong, lalu pocong nongol bareng kilat merah', 'Drone rendah, dentuman kaget'),
  p('13C', 13, S.S13C, 'Kamar, jam 2 malam', 38, [['dia ngomong sama siapa', 'who is it talking to']], 0, 'Close-up depan, sama dengan 1A', 'Pocong kepantul di mata kucing, kedip, hilang', 'Bisikan, hening, jangkrik lagi', 'Nyambung ke 1A (looping)'),
];
