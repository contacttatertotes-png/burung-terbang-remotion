import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; line: number; shot: React.FC; loc: string; subs: [string, string][]; show: number; cam: string; act: string; sfx: string; rep: number };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = { '1A': 50, '1B': 50, '2A': 40, '2B': 14, '3A': 30, '3B': 30, '4A': 36, '4B': 20, '4C': 16, '5A': 38, '5B': 34, '5C': 20, '6A': 24, '6B': 40, '7A': 24, '7B': 44, '8A': 36, '8B': 24, '8C': 20, '9A': 26, '9B': 50, '10A': 22, '10B': 24, '10C': 34, '11A': 38, '11B': 26, '12': 20 };
const p = (no: string, line: number, shot: React.FC, loc: string, subs: [string, string][], show: number, cam: string, act: string, sfx: string): Panel => ({ no, line, shot, loc, subs, show, cam, act, sfx, rep: REP[no] ?? 12 });
export const BOARD: Panel[] = [
  p("1A", 1, S.CepatMati, "Halaman pagi", [["Ini alasan kenapa", "This is why"], ["kelinci cepat mati", "rabbits die so easily"]], 1, "Zoom masuk, nyambung dari 12", "Kelinci oleng lalu rebah", "Bruk kecil"),
  p("1B", 1, S.TelatMakan, "Ruang tengah", [["bahkan cuma gara-gara", "even just from"], ["telat makan setengah hari", "eating half a day late"]], 1, "Medium depan", "Jarum jam muter, mangkuk kosong", "Detik jam cepat"),
  p("2A", 2, S.NgiraGampang, "Teras siang", [["Banyak orang ngira", "Many people think"], ["pelihara kelinci itu gampang", "keeping a rabbit is easy"]], 1, "Medium, dua orang", "Kamu acungin jempol, papan channel", "Papan berderit"),
  p("2B", 2, S.KasihWortel, "Dapur siang", [["tinggal kasih wortel", "just give it carrots"], ["sama pelet", "and pellets"]], 0, "Close-up tangan", "Kasih wortel, tuang pelet", "Kriuk, pelet jatuh"),
  p("3A", 3, S.TapiFaktanya, "Halaman", [["Tapi faktanya", "But the truth is"], ["perut kelinci itu", "a rabbit's gut"]], 1, "Zoom masuk ke perut", "Perut kebuka, isinya mesin", "Zoom, klik"),
  p("3B", 3, S.KayakMesin, "Dalam perut", [["kayak mesin", "is like a machine"], ["yang wajib jalan terus", "that must never stop"]], 1, "Makro dalam perut", "Roda gigi muter, rumput masuk", "Roda gigi"),
  p("4A", 4, S.BukanWortel, "Papan gambar", [["Makanan utamanya", "Its main food"], ["bukan wortel", "isn't carrots"]], 1, "Papan, depan", "Wortel dicoret", "Cap, dug"),
  p("4B", 4, S.RumputKering, "Tumpukan rumput", [["tapi rumput kering berserat", "but hay full of fiber"]], 0, "Close-up depan", "Kelinci ngunyah rumput", "Kunyah, gemerisik"),
  p("4C", 4, S.SepanjangHari, "Padang", [["sepanjang hari", "all day long"]], 0, "Lebar samping", "Siang jadi malam, tetap ngunyah", "Burung lalu jangkrik"),
  p("5A", 5, S.KebanyakanWortel, "Dapur pagi", [["Kalau kebanyakan wortel", "Too many carrots"], ["yang manis", "which are sweet"]], 0, "Depan", "Wortel numpuk, gula melayang", "Wortel jatuh satu-satu"),
  p("5B", 5, S.Kembung, "Kamar mandi", [["perutnya gampang kembung", "and its belly bloats fast"]], 0, "Makro samping", "Perut menggembung", "Karet melar"),
  p("5C", 5, S.PenuhAngin, "Halaman sore", [["dan penuh angin", "and fills with gas"]], 0, "Rendah, lebar", "Kelinci melayang kayak balon", "Angin, balon"),
  p("6A", 6, S.SakitBanget, "Dalam kandang", [["Karena sakit banget", "Because it hurts so much"]], 0, "Close-up muka, efek merah", "Mata merem nahan sakit", "Dentum, napas"),
  p("6B", 6, S.GakMauMakan, "Dalam kandang", [["kelinci jadi langsung", "the rabbit suddenly"], ["nggak mau makan", "refuses to eat"]], 1, "Samping, tangan kamu", "Kelinci buang muka", "Rumput digoyang"),
  p("7A", 7, S.PasGakMakan, "Ruang malam", [["Padahal pas dia nggak makan", "But when it doesn't eat"]], 0, "Lebar", "Makanan utuh, kelinci ngebelakangin", "Jangkrik, jam"),
  p("7B", 7, S.MakinMampet, "Dalam perut", [["pencernaannya", "its digestion"], ["malah makin mampet", "gets even more blocked"]], 1, "Makro dalam perut, efek merah", "Roda gigi berhenti, pipa mampet", "Mesin mati"),
  p("8A", 8, S.SatuDuaHari, "Kalender", [["Kalau dibiarin", "Leave it"], ["satu dua hari", "for a day or two"]], 1, "Zoom masuk", "Tanggal dicoret, kalender channel", "Coretan spidol"),
  p("8B", 8, S.MakinBengkak, "Teras sore", [["perutnya makin bengkak", "its belly swells more"]], 0, "Medium, dua orang nunduk", "Perut makin besar", "Karet melar, kain"),
  p("8C", 8, S.AkhirnyaMati, "Halaman malam", [["sampai akhirnya mati", "until it finally dies"]], 0, "Lebar, malam", "Kelinci tidur selamanya, kamu nunduk", "Jangkrik sepi"),
  p("9A", 9, S.BikinKaget, "Halaman", [["Yang paling bikin kaget", "The most shocking part"]], 0, "Close-up muka panik", "Kalem lalu kaget", "Teriak pendek"),
  p("9B", 9, S.JagoNyembunyiin, "Panggung", [["kelinci itu jago banget", "rabbits are really good"], ["nyembunyiin rasa sakit", "at hiding pain"]], 1, "Depan", "Pakai topeng senyum", "Tirai, topeng"),
  p("10A", 10, S.HewanMangsa, "Padang", [["Sebagai hewan mangsa", "As a prey animal"]], 0, "Lebar dari samping", "Elang lewat di atas", "Kepak sayap"),
  p("10B", 10, S.PuraAnteng, "Padang", [["dia tetap pura-pura anteng", "it keeps acting calm"]], 0, "Close-up depan", "Muka kalem, keringetan", "Kunyah pelan, tetes"),
  p("10C", 10, S.BiarGakDiincar, "Mata elang", [["biar nggak diincar musuh", "so predators don't target it"]], 0, "Dari mata elang", "Bidikan bingung milih", "Bidikan, bip"),
  p("11A", 11, S.BaruSadar, "Ruang pagi", [["Pas kamu baru sadar", "By the time you notice"], ["dia lemas", "it's weak"]], 1, "Dari balik bahu kamu", "Kelinci terkulai di kandang", "Kayu, kain"),
  p("11B", 11, S.UdahTerlambat, "Jam pasir", [["sering kali udah terlambat", "it's often too late"]], 0, "Close-up benda", "Pasir habis", "Pasir turun"),
  p("12", 12, S.KamuTahu, "Halaman pagi", [["Jadi sekarang kamu tahu kan", "So now you know"]], 0, "Zoom masuk, nyambung ke 1A", "Kamu nunjuk kelinci", "Burung, daun"),
];
