import type { Panel } from '../ular/boardData';
import * as S from './Shots';

type Q = [string, string][];
const p = (no: string, line: number, shot: Panel['shot'], lokasi: string, rep: number, subs: Q, show: number, kamera: string, gerak: string, sfx: string, transisi = 'Hard cut', early?: boolean): Panel => ({ no, line, shot, lokasi, rep, subs, show, kamera, gerak, sfx, transisi, early });

export const BOARD: Panel[] = [
  p('1A', 1, S.S1A, 'Tembok kamar, malam', 60, [['Tiga detik', 'Three seconds'], ['Tebak yang jalan', "Guess what's crawling"], ['di tembok kamu ini', 'on your wall']], 1, 'Depan tembok, ikut senter', 'Bayangan misterius jalan di sorotan senter, stopwatch mundur 3 ke 2', 'Detik stopwatch, kaki kecil merayap', 'Sambungan dari 12B (looping)'),
  p('1B', 1, S.S1B, 'Kamar, malam', 12, [['gigit atau enggak', 'does it bite or not']], 0, 'Close-up depan', 'Kamu angkat dua papan pilihan, mata lirik kiri kanan, angka 1', 'Dua bunyi pop, bel waktu habis', 'Hard cut', true),
  p('2A', 2, S.S2A, 'Bawah pintu, malam', 40, [['Kalau gepeng', 'If it is flat'], ['dan larinya kenceng', 'and runs fast']], 1, 'Rendah ke celah pintu', 'Kelabang nyelip dari celah bawah pintu, lalu ngebut', 'Kaki tajam di ubin, whoosh'),
  p('2B', 2, S.S2B, 'Tembok, layar merah', 50, [['itu kelabang', "that's a centipede"], ['gigitannya berbisa', 'and its bite is venomous']], 1, 'Close-up muka, zoom pelan', 'Taring kebuka, racun netes, layar merah bahaya', 'Desis, tetesan, dentuman'),
  p('3A', 3, S.S3A, 'Tembok ruang tamu', 40, [['Tapi yang ini bulat', 'But this one is round'], ['pelan', 'slow']], 0, 'Samping, geser pelan', 'Kaki seribu jalan santai, disalip siput', 'Langkah pelan, siput lengket'),
  p('3B', 3, S.S3B, 'Tembok ruang tamu', 62, [['terus melingkar', 'and curls up'], ['Ini kaki seribu', 'This is a millipede']], 1, 'Close-up, zoom pelan', 'Menggulung sambil merem, lalu ngintip dan senyum', 'Gulungan, ting ceria'),
  p('4', 4, S.S4, 'Ruang tamu', 66, [['Jadi kamu lega', "So you're relieved"], ['terus kamu ambil pakai tangan', 'and pick it up by hand']], 1, 'Depan, hampir diam', 'Kamu buang napas lega, lalu telapaknya naik bawa kaki seribu', 'Embusan napas, langkah kecil di kulit'),
  p('5A', 5, S.S5A, 'Ruang tamu, layar merah', 14, [['Jangan', "Don't"]], 0, 'Kamera nerusin adegan 4', 'Layar jadi merah, kaki seribu menggulung, muka kamu panik', 'Alarm pendek, gulungan', 'Nyambung, tanpa potongan'),
  p('5B', 5, S.S5B, 'Dapur, badan transparan', 66, [['soalnya cairannya bisa bikin', 'because its fluid can make'], ['kulit kamu perih', 'your skin burn']], 1, 'Close-up telapak, zoom pelan', 'Badannya jadi transparan, kantong cairannya netes, nodanya melebar', 'Sapuan pindai, tetesan, desis panas'),
  p('6', 6, S.S6, 'Halaman, siang', 30, [['Jadi kamu angkat pakai kertas', 'So you lift it with paper'], ['terus buang ke luar', 'and toss it outside']], 0, 'Wide, geser pelan', 'Kamu bawa pakai kertas, lalu dilempar ke semak', 'Kertas, whoosh, semak'),
  p('7A', 7, S.S7A, 'Bawah pintu, pagi', 40, [['Tapi besoknya dateng lagi', "But the next day it's back"]], 0, 'Rendah ke celah pintu', 'Balik lagi, bawa dua temen', 'Langkah rame, ayam pagi'),
  p('7B', 7, S.S7B, 'Tanah dibelah, hujan', 40, [['soalnya tanah di luar', 'because the soil outside'], ['kebanjiran hujan', 'is flooded with rain']], 1, 'Potongan tanah, naik pelan', 'Lorongnya keisi air, mereka naik nyelametin diri', 'Hujan deras, gelembung'),
  p('8', 8, S.S8, 'Ruang tamu', 40, [['Jadi kamu biarin', 'So you let them stay'], ['toh gak gigit', "they don't bite anyway"]], 1, 'Medium, zoom mundur pelan', 'Kamu bersila sambil ngopi, mereka nemplok di kepala dan badan', 'Seruput, langkah kecil'),
  p('9', 9, S.S9, 'Dapur, malam ke merah', 60, [['Tapi masalahnya', "But here's the problem"], ['kelabang bisa makan', 'centipedes can eat'], ['kaki seribu', 'millipedes']], 1, 'Depan, zoom pelan', 'Mata nyala di kegelapan, lalu kelabang muncul, layar merah', 'Drone rendah, dentuman'),
  p('10', 10, S.S10, 'Warung', 90, [['Artinya', 'Which means'], ['makin banyak kaki seribu', 'the more millipedes'], ['makin banyak makanan', 'the more food'], ['buat kelabang', 'for centipedes']], 2, 'Depan meja, geser pelan', 'Kelabang pakai celemek, piring kaki seribu nambah terus', 'Garpu pisau, piring'),
  p('11A', 11, S.S11A, 'Bawah pintu, malam', 26, [['Makanya kamu tutup', 'So you seal'], ['celah pintu', 'the door gap']], 1, 'Rendah, zoom pelan', 'Karet digeser nutup celah, mata di baliknya ketutup', 'Karet geser, klik'),
  p('11B', 11, S.S11B, 'Pojok kamar', 24, [['terus keringin pojok', 'and dry the corner'], ['yang lembap', "that's damp"]], 0, 'Wide, zoom pelan', 'Kipas nyala, noda lembapnya mengecil', 'Kipas angin'),
  p('12A', 12, S.S12A, 'Kamar, malam', 44, [['Tapi malamnya', 'But that night'], ['ada lagi yang jalan', "something's crawling again"], ['di tembok', 'on the wall']], 1, 'Dari kasur ke tembok', 'Mata kebuka, bayangan lewat di atas kepala', 'Jangkrik, kaki merayap'),
  p('12B', 12, S.S12B, 'Tembok kamar, malam', 48, [['dan waktu kamu', 'and the time you have'], ['buat nebak cuma', 'to guess is only']], 1, 'Depan tembok, sama dengan 1A', 'Bayangan yang sama, stopwatch keluar lagi', 'Stopwatch klik, detik', 'Nyambung ke 1A (looping)'),
];
