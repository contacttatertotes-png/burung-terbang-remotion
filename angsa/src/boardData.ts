import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; lokasi: string; line: number; early?: boolean; shot: React.FC; rep: number; subs: [string, string][]; show: number; kamera: string; gerak: string; transisi: string; sfx: string };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = { '1A': 20, '1B': 24, '2': 16, '3B': 16, '4B': 34, '5B': 34, '6A': 17, '6B': 12, '6C': 10, '7': 6, '8B': 24, '9A': 26, '9B': 40, '10': 18, '11B': 32, '12B': 18, '12C': 24, '13A': 34, '13B': 32, '14A': 18, '14C': 26, '15B': 40 };
const p = (no: string, line: number, shot: React.FC, lokasi: string, subs: [string, string][], show: number, kamera: string, gerak: string, sfx: string, transisi = 'Hard cut'): Panel => ({ no, line, shot, lokasi, subs, show, kamera, gerak, sfx, transisi, rep: REP[no] ?? 14 });

export const BOARD: Panel[] = [
  p('1A', 1, S.Ngadang, 'Gang kampung', [['Ada angsa galak', 'A mean goose stood'], ['di tengah gang', 'in the middle of the alley']], 1, 'Nempel tanah, zoom 9%/dtk', 'Sayap ngembang, paruh kebuka', 'Desis angsa', 'Buka langsung (hook)'),
  p('1B', 1, S.HarusLewat, 'Gang, dari balik angsa', [['dan dua orang ini', 'and these two guys'], ['harus lewat situ', 'had to get past it']], 1, 'Dari balik angsa', 'Dua orang kaget', 'Langkah sandal berhenti'),
  p('2', 2, S.Kabur, 'Gang', [['Yang satu langsung lari', 'One of them just ran']], 0, 'Samping, ikut lari', 'Lari, angsa mulai ngejar', 'Sandal cepat, kepak'),
  p('3A', 3, S.Berhenti, 'Gang', [['Temennya malah berhenti', 'His friend stopped instead']], 0, 'Close-up, zoom 8%/dtk', 'Tangan megang sarung', 'Kain digenggam'),
  p('3B', 3, S.Lebarin, 'Gang', [['terus ngelebarin sarungnya', 'and spread his sarong wide']], 0, 'Dari bawah', 'Sarung ngembang', 'Kain mengibas'),
  p('4A', 4, S.Dodol, 'Gang', [['Lari dodol', 'Run you dummy']], 0, 'Close-up muka, zoom 10%/dtk', 'Teriak sambil nengok', 'Gema gang'),
  p('4B', 4, S.ManaBisa, 'Papan khayalan', [['Angsa mana bisa ngejar', "Geese can't chase you"]], 0, 'Papan kayu', 'Angsa jalan sepelan siput, X merah', 'Buzzer salah'),
  p('5A', 5, S.Sibuk, 'Gang, dari balik dia', [['Dia sibuk neriakin temennya', 'He was so busy yelling']], 0, 'Dari belakang', 'Tangan melambai', 'Teriakan jauh'),
  p('5B', 5, S.DiBelakang, 'Gang', [['sampai nggak sadar', "that he didn't notice"], ['angsanya udah di belakang dia', 'the goose was right behind him']], 1, 'Medium close-up', 'Kepala angsa naik dari belakang', 'Desis pelan'),
  p('6A', 6, S.Disosor, 'Gang', [['Pantatnya disosor', 'It bit him on the butt']], 0, 'Samping, goyang', 'Leher angsa nyamber, dia loncat', 'Cekit, kepak'),
  p('6B', 6, S.Copot, 'Gang', [['sandalnya copot', 'his sandal flew off']], 0, 'Samping, badan penuh', 'Dia lari kaki sebelah telanjang, sandal mental ke atas', 'Wus, plok'),
  p('6C', 6, S.Nyungsep, 'Got', [['terus dia nyungsep ke got', 'and he fell headfirst into the gutter']], 0, 'Samping, goyang', 'Kaki nendang-nendang, air muncrat', 'Byur'),
  p('7', 7, S.MasihNyosor, 'Dari dalam got', [['Angsanya masih nyosor juga', 'The goose still kept biting']], 0, 'Dari mata dia', 'Paruh maju mundur, tangan nahan', 'Honk, desis'),
  p('8A', 8, S.Nyamperin, 'Gang sore', [['Temennya nyamperin', 'His friend walked over'], ['sarungnya masih dilebarin', 'with his sarong still spread wide']], 1, 'Dari balik angsa', 'Jalan mendekat', 'Langkah pelan, kain'),
  p('8B', 8, S.Mundur, 'Gang sore', [['dan angsanya mundur', 'and the goose backed off']], 0, 'Samping', 'Angsa mundur', 'Kaki angsa, honk kecil'),
  p('9A', 9, S.JadiGini, 'Gang malam', [['Jadi gini', "Here's the thing"], ['angsa kalau ngancem itu', 'when a goose threatens you']], 1, 'Makro kepala', 'Paruh kebuka', 'Jangkrik, desis'),
  p('9B', 9, S.Ngembang, 'Gang malam', [['ngembangin sayap', 'it opens its wings'], ['biar keliatan gede', 'to look bigger']], 1, 'Depan, dari bawah', 'Sayap kebuka, panah ukuran', 'Sayap ngembang'),
  p('10', 10, S.Niru, 'Dua sisi', [['Temennya cuma niru', 'His friend just copied it']], 0, 'Layar dibagi dua', 'Ngembang barengan', 'Dua kibasan'),
  p('11A', 11, S.LariAtas, 'Gang dari atas', [['Kalau kamu lari', 'If you run']], 0, 'Tegak lurus dari atas', 'Dikejar dari belakang', 'Langkah, kepak'),
  p('11B', 11, S.SelaKaki, 'Gang, sela kaki', [['angsanya malah makin', 'the goose just gets'], ['semangat ngejar', 'more eager to chase']], 1, 'Kamera di tanah', 'Angsa ngebut di sela kaki', 'Kaki angsa cepat, honk'),
  p('12A', 12, S.Hadapin, 'Gang pagi', [['Jadi hadapin dia', 'So face it']], 0, 'Dari balik bahu', 'Saling tatap', 'Angin, burung pagi'),
  p('12B', 12, S.LebarTangan, 'Gang pagi', [['lebarin tangan', 'spread your arms']], 0, 'Medium depan', 'Tangan ngebuka', 'Kain baju'),
  p('12C', 12, S.MundurPelan, 'Gang pagi', [['terus mundur pelan-pelan', 'and back away slowly']], 0, 'Samping', 'Mundur, panah putus-putus', 'Langkah pelan'),
  p('13A', 13, S.Sarangnya, 'Sarang di pojok', [['Apalagi kalau dia lagi jagain sarang', "Especially if it's guarding a nest"]], 0, 'Medium, zoom 6%/dtk', 'Angsa ngerem telur', 'Jerami, desis'),
  p('13B', 13, S.Dobel, 'Latar merah', [['galaknya bisa dobel', 'it can be twice as mean']], 0, 'Close-up muka', 'Kepala kedua nongol', 'Dua honk'),
  p('14A', 14, S.Selamat, 'Gang sore', [['Yang nyungsep tadi selamat', 'The guy in the gutter was fine']], 0, 'Medium close-up', 'Jempol, badan kena lumpur', 'Tetesan'),
  p('14B', 14, S.SandalSisa, 'Gang sore', [['Tapi sandalnya masih di gang', 'But his sandal is still in the alley']], 0, 'Perspektif gang', 'Angsa nungguin sandal, panah nunjuk sandalnya', 'Honk pelan, angin'),
  p('14C', 14, S.NggakBerani, 'Gang sore', [['nggak ada yang berani ngambil', 'nobody dares to grab it']], 0, 'Samping, ngintip', 'Dua kepala nongol dari tembok', 'Honk kecil'),
  p('15A', 15, S.Ketemu, 'Gang', [['Kalau kamu ketemu angsa di gang', 'If you met a goose in an alley']], 0, 'Depan, zoom 9%/dtk', 'Angsa jalan ke kamera', 'Kaki angsa'),
  p('15B', 15, S.Pilih, 'Dua pilihan', [['kamu lari', 'would you run'], ['apa lebarin sarung', 'or spread your sarong']], 1, 'Mundur 5%/dtk', 'Kiri lari, kanan sarung', 'Satu honk pelan'),
];
