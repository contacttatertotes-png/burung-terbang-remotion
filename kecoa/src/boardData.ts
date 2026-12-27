import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; line: number; shot: React.FC; loc: string; subs: [string, string][]; show: number; cam: string; act: string; sfx: string; rep: number };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = { '1A': 18, '1B': 14, '2A': 34, '2B': 12, '3A': 16, '3B': 18, '3C': 26, '4A': 24, '4B': 24, '5A': 16, '5B': 20, '5C': 20, '6A': 42, '6B': 18, '7A': 18, '7B': 20, '7C': 10, '8A': 20, '8B': 32, '9A': 22, '9B': 14, '9C': 20, '10A': 44, '10B': 36, '11A': 34, '11B': 20, '12A': 30, '12B': 12 };
const p = (no: string, line: number, shot: React.FC, loc: string, subs: [string, string][], show: number, cam: string, act: string, sfx: string): Panel => ({ no, line, shot, loc, subs, show, cam, act, sfx, rep: REP[no] ?? 12 });
export const BOARD: Panel[] = [
  p('1A', 1, S.Geprek, 'Lantai dari atas', [['Kamu geprek pakai sandal', 'You smash it with a flip-flop']], 0, 'Tegak lurus dari atas, nyambung dari 12B', 'Sandal turun, plak', 'Angin sandal, plak'),
  p('1B', 1, S.MasihKabur, 'Dapur siang', [['eh kecoa ini', 'and this cockroach'], ['malah masih bisa kabur', 'still runs away']], 1, 'Rendah dari lantai', 'Kecoa ngebut, kamu bengong', 'Kaki kecil cepat'),
  p('2A', 2, S.KerasLentur, 'Makro dari atas', [['Soalnya kulit luarnya', 'Because its outer shell'], ['keras tapi lentur', 'is tough but flexible']], 1, 'Makro', 'Jari ngetuk lalu neken', 'Tok tok, plastik lentur'),
  p('2B', 2, S.PelatNekuk, 'Halaman pagi', [['kayak pelat yang bisa nekuk', 'like a plate that can bend']], 0, 'Medium depan', 'Pelat ditekuk bolak-balik', 'Seng bergoyang'),
  p('3A', 3, S.Ketindih, 'Kamar mandi', [['Pas ketindih', 'When something presses down']], 0, 'Rendah dari samping', 'Kaki nginjek', 'Injak, tetes air'),
  p('3B', 3, S.Gepeng, 'Di bawah sandal', [['badannya bisa gepeng dulu', 'its body flattens first']], 0, 'Makro samping', 'Badan makin gepeng', 'Karet kegencet'),
  p('3C', 3, S.BalikLagi, 'Di bawah sandal', [['lalu balik lagi', 'then pops back'], ['tanpa pecah', 'without cracking']], 1, 'Makro samping', 'Sandal keangkat, badan mental balik', 'Per mental, ting'),
  p('4A', 4, S.NahanBeban, 'Meja makan pagi', [['Tubuhnya bahkan', 'Its body can even'], ['kuat nahan beban', 'hold up a load']], 1, 'Samping', 'Koin numpuk di punggungnya', 'Koin jatuh satu-satu'),
  p('4B', 4, S.RatusanKali, 'Halaman sore', [['ratusan kali', 'hundreds of times'], ['berat badannya sendiri', 'its own body weight']], 1, 'Zoom masuk', 'Timbangan: satu lawan segunung', 'Timbangan berderit, kerumunan kaki'),
  p('5A', 5, S.BukanCuma, 'Teras malam', [['Tapi bukan cuma soal geprek', 'And it\'s not just about smashing']], 0, 'Dari balik bahu kamu', 'Temen goyangin telunjuk, papan channel', 'Jangkrik, papan berderit'),
  p('5B', 5, S.KepalaPutus, 'Dapur sore', [['kepalanya putus pun', 'even with its head cut off']], 0, 'Makro samping, efek merah', 'Jebakan nutup, kepala mental', 'Besi jepret, dentum'),
  p('5C', 5, S.BelumMati, 'Dapur sore', [['dia belum langsung mati', 'it doesn\'t die right away']], 0, 'Close-up muka panik', 'Kecoa tanpa kepala lewat di depan muka', 'Teriak pendek, kaki kecil'),
  p('6A', 6, S.BerhentiNapas, 'Papan gambar', [['Makhluk lain pasti langsung', 'Any other creature would'], ['berhenti napas', 'stop breathing']], 1, 'Papan, depan', 'Udara mandek, paru-paru kempis', 'Napas lalu berhenti'),
  p('6B', 6, S.HabisCairan, 'Halaman malam', [['dan kehabisan cairan tubuh', 'and bleed out']], 0, 'Depan', 'Isi badan turun sampai habis', 'Air ngocor'),
  p('7A', 7, S.TapiKecoa, 'Dapur malam', [['Tapi kecoa napas lewat', 'But a cockroach breathes through']], 0, 'Makro muka, zoom masuk', 'Mata melek, ngelirik', 'Kriik, sungut gesek'),
  p('7B', 7, S.LubangKecil, 'Dapur malam', [['lubang-lubang kecil', 'tiny holes'], ['di samping badannya', 'along its sides']], 0, 'Makro samping, geser', 'Lubang buka tutup, udara keluar masuk', 'Hembusan kecil'),
  p('7C', 7, S.BukanHidung, 'Jemuran', [['bukan hidung', 'not a nose']], 0, 'Close-up', 'Hidung temen dijepit jemuran', 'Jepit, pipi kembung'),
  p('8A', 8, S.CairanPelan, 'Tembus pandang', [['Aliran cairan tubuhnya', 'Its body fluid'], ['juga pelan', 'also flows slowly']], 1, 'Samping, geser', 'Cairan jalan pelan, ada siput', 'Gelembung pelan'),
  p('8B', 8, S.LukaNutup, 'Makro leher', [['jadi lukanya', 'so the wound'], ['cepat nutup sendiri', 'seals itself fast']], 1, 'Makro', 'Luka mengecil, plester nempel', 'Lengket, plester, kling'),
  p('9A', 9, S.TanpaKepala, 'Meja makan pagi', [['Jadi tanpa kepala pun', 'So even without a head']], 0, 'Medium depan', 'Kecoa plesteran lewat, temen kaget', 'Gelas gemetar, kaki kecil'),
  p('9B', 9, S.BerhariHari, 'Jendela', [['kecoa masih bisa hidup', 'a cockroach can live'], ['berhari-hari', 'for days']], 1, 'Depan', 'Siang malam ganti cepat di jendela', 'Ayam, jangkrik, detik jam'),
  p('9C', 9, S.Semingguan, 'Kalender', [['sampai semingguan', 'even about a week']], 0, 'Zoom masuk', 'Tanggal dicoret, kalender channel', 'Coretan spidol'),
  p('10A', 10, S.TetapMati, 'Teras siang', [['Tapi ujung-ujungnya', 'But in the end'], ['dia tetap mati juga', 'it still dies']], 1, 'Medium, dua orang nunduk', 'Kecoa oleng lalu telentang', 'Oleng, bruk kecil'),
  p('10B', 10, S.GakPunyaOtak, 'Halaman sore', [['bukan karena', 'and not because'], ['nggak punya otak', 'it has no brain']], 1, 'Depan', 'Balon pikiran otak, dicoret', 'Balon, bzzt'),
  p('11A', 11, S.GakBisaMinum, 'Kamar mandi', [['Tanpa kepala dia', 'Without a head it'], ['nggak bisa minum', 'can\'t drink']], 1, 'Rendah dari samping', 'Nunduk ke genangan, nggak bisa', 'Tetes air, gagal'),
  p('11B', 11, S.Kehausan, 'Gurun (khayalan)', [['jadi akhirnya mati kehausan', 'so it finally dies of thirst']], 0, 'Lebar', 'Telentang di tanah retak', 'Angin panas, gelas kosong'),
  p('12A', 12, S.SusahMati, 'Ruang tengah malam', [['Jadi nggak heran', 'So no wonder'], ['kalau dia susah banget mati', 'it\'s so hard to kill']], 1, 'Rendah dari lantai', 'Kamu jinjit bawa sandal', 'Langkah jinjit, lantai kayu'),
  p('12B', 12, S.BahkanPas, 'Lantai dari atas', [['bahkan pas', 'even when']], 0, 'Tegak lurus dari atas, nyambung ke 1A', 'Sandal diangkat tinggi', 'Ancang-ancang, lanjut ke adegan 1'),
];
