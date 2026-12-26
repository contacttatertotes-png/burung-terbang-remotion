import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; lokasi: string; line: number; early?: boolean; shot: React.FC; rep: number; subs: [string, string][]; show: number; kamera: string; gerak: string; transisi: string; sfx: string };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = { '1A': 30, '1B': 22, '1C': 20, '2B': 23, '2C': 14, '3A': 22, '3B': 40, '4B': 15, '5B': 34, '6A': 28, '6B': 36, '7A': 26, '7B': 32, '10B': 32, '8A': 30, '8B': 14, '9A': 46, '9B': 14, '10A': 26, '11A': 32, '11B': 14, '12A': 34, '12B': 24, '13A': 34, '13B': 24 };
const p = (no: string, line: number, shot: React.FC, lokasi: string, subs: [string, string][], show: number, kamera: string, gerak: string, sfx: string, transisi = 'Hard cut'): Panel => ({ no, line, shot, lokasi, subs, show, kamera, gerak, sfx, transisi, rep: REP[no] ?? 14 });

export const BOARD: Panel[] = [
  p('1A', 1, S.JalanSendiri, 'Jalan setapak hutan', [['Kamu lagi jalan sendirian', "You're walking alone"], ['di hutan', 'in the jungle']], 0, 'Depan, zoom 7%/dtk', 'Jalan santai, ada mata di semak', 'Langkah, serangga hutan', 'Buka langsung (hook)'),
  p('1B', 1, S.TibaTiba, 'Hutan', [['tiba-tiba', 'when suddenly'], ['ada burung', 'a bird']], 1, 'Medium, goyang', 'Kasuari muncul dari semak', 'Semak meledak, pekik'),
  p('1C', 1, S.Ngejar, 'Hutan', [['gede banget', 'a massive one'], ['ngejar kamu', 'starts chasing you']], 1, 'Samping, ikut lari', 'Dikejar', 'Lari, kaki berat'),
  p('2A', 2, S.Namanya, 'Air terjun', [['Ternyata namanya kasuari', "It's called a cassowary"]], 0, 'Close-up depan', 'Kepala miring-miring', 'Dengung rendah kasuari'),
  p('2B', 2, S.Raksasa, 'Pegunungan Papua, honai', [['burung raksasa dari Papua', 'a giant bird from Papua']], 0, 'Samping, banding tinggi', 'Garis ukur naik', 'Meteran ditarik'),
  p('2C', 2, S.NggakTerbang, 'Hutan', [['yang nggak bisa terbang', "that can't fly"]], 0, 'Samping', 'Loncat, sayap mungil ngepak', 'Kepak kecil, burung lewat'),
  p('3A', 3, S.JanganRemehin, 'Hutan sore', [['Tapi jangan remehin', "But don't underestimate it"]], 0, 'Makro kepala, zoom 10%/dtk', 'Mata nyipit', 'Dengus'),
  p('3B', 3, S.Ngebut, 'Hutan', [['di hutan dia bisa', 'in the jungle it can'], ['lari ngebut banget', 'run crazy fast']], 1, 'Depan, lari ke kamera', 'Makin deket, debu', 'Derap kaki, ranting patah'),
  p('4A', 4, S.AduLari, 'Lintasan lari di hutan', [['Jadi kalau kamu', 'So if you'], ['adu lari sama dia', 'race against it']], 1, 'Depan, garis start', 'Siap-siap, saling lirik', 'Peluit'),
  p('4B', 4, S.Kalah, 'Garis finis', [['kamu bakal kalah', "you're going to lose"]], 0, 'Samping, ikut lari', 'Kasuari lewat finis duluan', 'Wus, sorak'),
  p('5A', 5, S.Senjata, 'Dari bawah kaki kasuari', [['Tapi senjata aslinya', 'But its real weapon']], 0, 'Kamera nempel tanah', 'Kaki raksasa melangkah', 'Injakan berat'),
  p('5B', 5, S.JariDalam, 'Makro kaki', [['ada di jari kaki', 'is on its foot'], ['bagian dalam', 'on the inner toe']], 1, 'Makro kaki', 'Panah nunjuk, cakar nyala', 'Ding'),
  p('6A', 6, S.CakarPanjang, 'Makro kaki', [['Di situ ada cakar panjang', "There's a long claw there"]], 0, 'Samping plus kaca pembesar', 'Kaca pembesar nongol di atas cakar, cakar kilap', 'Kaca, sring'),
  p('6B', 6, S.MiripBelati, 'Papan kayu', [['yang bentuknya', 'shaped just'], ['mirip pisau belati', 'like a dagger']], 1, 'Papan', 'Cakar sama dengan belati', 'Belati ditarik'),
  p('7A', 7, S.Nendang, 'Hutan', [['Jadi sekali dia nendang', 'So a single kick']], 0, 'Samping, goyang', 'Loncat, nendang batang pohon', 'Hantaman, serpihan'),
  p('7B', 7, S.Parah, 'Hutan', [['lukanya bisa parah banget', 'can cause terrible injuries']], 0, 'Medium close-up', 'Bekas cakar di pohon, dia gemeteran', 'Kayu retak, nelen ludah'),
  p('8A', 8, S.DoyanNyerang, 'Hutan pagi', [['Tapi apa dia doyan', 'But does it actually like'], ['nyerang orang', 'attacking people']], 1, 'Close-up muka', 'Mikir, tanda tanya', 'Hmm, burung'),
  p('8B', 8, S.Pemalu, 'Hutan pagi', [['Sebenarnya dia pemalu', "It's actually shy"]], 0, 'Samping', 'Ngintip dari balik pohon, sembunyi lagi', 'Daun gesek pelan'),
  p('9A', 9, S.JadiGalak, 'Hutan jadi latar merah', [['Masalahnya', 'The problem is'], ['dia bisa berubah galak', 'it can turn aggressive']], 1, 'Close-up depan', 'Kalem lalu mendadak galak', 'Pekik, bum'),
  p('9B', 9, S.DikasihMakan, 'Kampung panggung sore', [['gara-gara sering', 'because people keep'], ['dikasih makan', 'feeding it']], 1, 'Samping', 'Pisang dilempar, dimakan', 'Plok, telan'),
  p('10A', 10, S.Berani, 'Halaman kampung', [['Dia jadi berani', 'So it gets bold']], 0, 'Depan', 'Nyamperin meja', 'Langkah berat, piring'),
  p('10B', 10, S.Nagih, 'Halaman kampung', [['lalu nagih makanan', 'and starts demanding food'], ['ke manusia', 'from humans']], 0, 'Medium close-up', 'Nyodorin paruh ke muka orang', 'Paruh klek-klek'),
  p('11A', 11, S.JanganLempar, 'Dari mata kamu', [['Jadi jangan pernah', 'So never ever'], ['lempar makanan', 'throw it food']], 1, 'Dari mata sendiri', 'Tangan megang pisang, X merah', 'Buzzer'),
  p('11B', 11, S.NiatBaik, 'Kampung pagi', [['walaupun niat kamu baik', 'even if you mean well']], 0, 'Medium', 'Pisang dimasukin lagi ke tas', 'Kain tas'),
  p('12A', 12, S.MundurPelan, 'Pantai', [['Kalau ketemu', 'If you meet one'], ['mundur pelan-pelan', 'back away slowly']], 1, 'Samping', 'Mundur, panah putus-putus', 'Langkah pelan'),
  p('12B', 12, S.JagaJarak, 'Pantai dari atas', [['dan jaga jarak', 'and keep your distance']], 0, 'Tegak lurus dari atas', 'Garis jarak makin panjang', 'Tik tik'),
  p('13A', 13, S.DikasihMBG, 'Halaman sekolah', [['Kira-kira kalau dikasih MBG', 'If we gave it a free school lunch']], 0, 'Samping, zoom 7%/dtk', 'Nyodorin ompreng', 'Ompreng'),
  p('13B', 13, S.TetepGalak, 'Halaman sekolah', [['dia bakalan tetep', 'would it still'], ['galak gak ya', 'be this grumpy']], 1, 'Mundur 5%/dtk', 'Pakai celemek, ngelirik', 'Satu dengus'),
];
