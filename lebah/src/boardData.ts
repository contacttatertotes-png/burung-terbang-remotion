import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; lokasi: string; line: number; early?: boolean; shot: React.FC; rep: number; subs: [string, string][]; show: number; kamera: string; gerak: string; transisi: string; sfx: string };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = { '1A': 17, '2': 24, '3': 20, '4B': 24, '5B': 32, '6': 40, '9A': 10, '9B': 34, '10A': 30, '11': 50, '12': 24, '13A': 30, '14': 26, '15A': 34, '16': 30 };
const p = (no: string, line: number, shot: React.FC, lokasi: string, subs: [string, string][], show: number, kamera: string, gerak: string, sfx: string, transisi = 'Hard cut'): Panel => ({ no, line, shot, lokasi, subs, show, kamera, gerak, sfx, transisi, rep: REP[no] ?? 14 });

export const BOARD: Panel[] = [
  p('1A', 1, S.Jatuh, 'Pinggir kolam kampung', [['Sarang lebah jatuh', 'A beehive just fell'], ['pas di depan dua orang', 'right in front of two guys']], 0, 'Wide, zoom masuk 5%/dtk', 'Sarang jatuh, mantul sekali, lebah berhamburan', 'Dahan patah, gedebuk, dengung meledak', 'Buka langsung (hook)'),
  p('1B', 1, S.Kaget, 'Pinggir kolam kampung', [['yang lagi mancing', 'who were out fishing']], 0, 'Medium close-up, zoom 6%/dtk', 'Mata melebar, tangan keangkat, lebah lewat di antara mereka', 'Dengung lewat kiri ke kanan'),
  p('2', 2, S.Nyebur, 'Kolam', [['Yang satu langsung nyebur ke kolam', 'One jumped straight into the pond']], 0, 'Wide, dorong masuk pas nyebur', 'Kaki masuk air, cipratan naik lalu jatuh, riak melebar', 'Byur besar, tetesan'),
  p('3', 3, S.KeWarung, 'Jalan ke warung', [['Temennya malah lari ke warung', 'But his friend ran to a food stall']], 0, 'Samping, geser ngikutin lari', 'Langkah lebar, debu kaki, lebah ngejar', 'Langkah cepat di tanah, dengung ngejar'),
  p('4A', 4, S.Ledek, 'Kolam', [['Nyebur bego', 'Jump in you idiot']], 0, 'Close-up, zoom 5%/dtk', 'Nunjuk sambil teriak, alis naik, riak di dada', 'Air kecipak'),
  p('4B', 4, S.Berenang, 'Khayalan bawah air', [['Lebah kan nggak bisa berenang', "Bees can't swim"]], 0, 'Bawah air, geser turun pelan', 'Lebah pakai pelampung tenggelam, X merah nimpa', 'Gelembung, buzzer salah'),
  p('5A', 5, S.Cuek, 'Jalan kampung', [['Temennya nggak nengok', "His friend didn't look back"]], 0, 'Dari depan, kamera mundur', 'Lari ke arah penonton, si oranye melambai di belakang', 'Langkah kaki, teriakan jauh'),
  p('5B', 5, S.Tutup, 'Depan warung', [['Dia masuk terus nutup pintu', 'He got in and shut the door']], 0, 'Medium, berhenti mendadak pas pintu nutup', 'Pintu nutup di kata "nutup", lebah mental, papan goyang', 'Pintu kebanting, tok tok lebah nabrak'),
  p('6', 6, S.NahanNapas, 'Dalam kolam', [['Sepuluh detik kemudian', 'Ten seconds later'], ['yang di kolam kehabisan napas', 'the one in the pond ran out of air']], 1, 'Bawah air, zoom masuk pelan', 'Pipi kembung, mata ke atas, gelembung keluar, lebah muter di atas', 'Suara teredam, gelembung, detak jantung'),
  p('7A', 7, S.DariAtas, 'Kolam dari atas', [['Kepalanya nongol', 'His head popped up']], 0, 'Tegak lurus dari atas, zoom 8%/dtk', 'Kepala muncul, riak melingkar, lebah muter ngepung', 'Air pecah, tarikan napas'),
  p('7B', 7, S.Nongol, 'Kolam', [['Dan lebahnya masih di situ', 'And the bees were still there']], 0, 'Medium close-up, zoom masuk', 'Mata naik pelan ke lebah, tetesan turun', 'Hening sebentar, dengung masuk lagi'),
  p('8A', 8, S.Makro, 'Permukaan kolam', [['Jadi gini', "Here's the thing"], ['lebah nggak perlu berenang', "bees don't need to swim"]], 1, 'Makro samping, zoom pelan', 'Lebah melayang di tempat, sayap kabur, bayangan di air', 'Dengung dekat'),
  p('8B', 8, S.Nunggu, 'Papan kayu di lapangan', [['Dia cuma perlu nunggu', 'They just have to wait']], 0, 'Frontal ke papan, zoom pelan', 'Jarum jam muter di papan, lebah sabar, orangnya makin panik', 'Tik-tok jam'),
  p('9A', 9, S.DariMata, 'Dalam kolam, dari mata korban', [['Begitu lu nongol', 'The moment you come up']], 0, 'POV dari dalam air, naik cepat ke permukaan', 'Tangan sendiri ngayuh, lingkaran langit membesar, lebah udah nunggu', 'Gelembung naik, dengung makin jelas'),
  p('9B', 9, S.Sasaran, 'Kolam', [['yang kena duluan itu muka', 'your face gets stung first']], 0, 'Close-up, dorong cepat 11%/dtk', 'Lingkaran sasaran mengunci di kata "muka", lebah nyerbu', 'Bip ngunci, dengung naik'),
  p('10A', 10, S.Sengat, 'Kulit dari dekat', [['Dan tiap sengatan', 'And every sting'], ['ninggalin bau', 'leaves a scent behind']], 1, 'Makro, geser naik ngikutin bau', 'Kantong sengat berdenyut, kabut kuning naik', 'Tusukan kecil, denyut, desis pelan'),
  p('10B', 10, S.Dipanggil, 'Kebun', [['yang manggil temen-temennya', 'that calls in the rest']], 0, 'Wide, lebah ke arah penonton', 'Kawanan belok ngikutin jalur bau dan membesar', 'Dengung menumpuk'),
  p('11', 11, S.Lurus, 'Jalan tanah', [['Jadi kalau dikejar lebah', 'So if bees are chasing you'], ['lari lurus', 'run in a straight line']], 1, 'Dari depan agak tinggi, kamera mundur', 'Lari lurus, panah kuning memanjang di kata "lurus"', 'Langkah cepat, whoosh panah'),
  p('12', 12, S.TutupMuka, 'Jalan kampung', [['Tutupin muka pake baju', 'Cover your face with your shirt']], 0, 'Medium close-up', 'Kerah ditarik ke atas hidung, mata melirik lebah', 'Gesekan kain'),
  p('13A', 13, S.RumahMobil, 'Pinggir jalan', [['Masuk rumah atau mobil', 'Get inside a house or a car']], 0, 'Wide, zoom pelan', 'Panah kuning muncul satu-satu pas "rumah" dan "mobil"', 'Pop dua kali'),
  p('13B', 13, S.DiDalam, 'Dalam rumah', [['terus tutup pintunya', 'and shut the door']], 0, 'Medium dari dalam', 'Lebah mentok di kaca, dia lega, kalender goyang', 'Tok tok di kaca, dengung teredam'),
  p('14', 14, S.Igd, 'Depan IGD', [['Kalau sesak napas', "If you have trouble breathing"], ['langsung ke IGD', 'go straight to the ER']], 1, 'Wide, geser ngikutin', 'Ditarik temennya ke pintu, tangan megang dada', 'Napas berat, pintu geser'),
  p('15A', 15, S.Selamat, 'Depan warung', [['Yang nyebur tadi selamat', 'The one who jumped in survived']], 0, 'Medium close-up', 'Muka bengkak, jempol naik, temennya nahan ketawa', 'Ting kecil'),
  p('15B', 15, S.MancingLagi, 'Kolam lama', [['Sekarang dia masih suka mancing', 'He still loves fishing']], 0, 'Medium wide, zoom pelan', 'Pelampung naik turun, kaki goyang', 'Air tenang, burung'),
  p('16', 16, S.DekatWarung, 'Kolam sebelah warung', [['Tapi milih kolam', 'But now he picks a pond'], ['yang deket warung', 'right next to a food stall']], 1, 'Wide, zoom mundur 5%/dtk', 'Dia nengok warung, seekor lebah lewat, temennya senyum', 'Satu dengung lewat, pelampung cemplung'),
];
