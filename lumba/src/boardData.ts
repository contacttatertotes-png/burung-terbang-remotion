import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; line: number; shot: React.FC; loc: string; subs: [string, string][]; show: number; cam: string; act: string; sfx: string; rep: number };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = {"1A": 14, "1B": 20, "2A": 32, "2B": 20, "3A": 20, "3B": 30, "3C": 20, "4A": 32, "4B": 14, "4C": 20, "5A": 34, "5B": 20, "5C": 16, "6A": 28, "6B": 20, "6C": 20, "6D": 20, "7A": 26, "7B": 20, "7C": 20, "8A": 22, "8B": 24, "8C": 34, "9A": 20, "9B": 24, "10A": 40, "11A": 30, "11B": 20, "11C": 14, "11D": 20, "12A": 20, "12B": 4};
const p = (no: string, line: number, shot: React.FC, loc: string, subs: [string, string][], show: number, cam: string, act: string, sfx: string): Panel => ({ no, line, shot, loc, subs, show, cam, act, sfx, rep: REP[no] ?? 12 });
export const BOARD: Panel[] = [
  p("1A", 1, S.LoopManis, "Laut cerah", [["Kamu masih kira", "You still think"], ["lumba-lumba itu", "dolphins are"]], 1, "Zoom masuk, nyambung dari 12", "Muka manis, senyum ke kamera", "Gelembung, laut"),
  p("1B", 1, S.PalingBaik, "Dermaga siang", [["hewan laut yang paling baik", "the kindest sea animals"], ["dan ramah", "and the friendliest"]], 0, "Medium", "Kamu ngelus lumba-lumba", "Kecipak, camar"),
  p("2A", 2, S.SelaluSenyum, "Galeri foto", [["Wajahnya memang", "Sure their faces"], ["kelihatan selalu senyum", "always seem to smile"]], 1, "Depan, empat bingkai", "Senang sedih marah lapar, mukanya sama", "Bingkai, pop"),
  p("2B", 2, S.PintarBanget, "Kelas", [["dan mereka terkenal pintar banget", "and they're famous for being super smart"]], 0, "Medium, dua tokoh", "Lumba-lumba pakai toga, poster logo di tembok", "Kapur, cipratan"),
  p("3A", 3, S.LautLepas, "Laut senja", [["Tapi di laut lepas", "But out in the open sea"]], 0, "Lebar", "Tiga sirip membelah ombak", "Ombak, angin"),
  p("3B", 3, S.KelakuanAsli, "Bawah laut", [["kelakuan asli mereka", "their real behavior"]], 0, "Close-up muka", "Senyumnya berubah licik", "Hentakan"),
  p("3C", 3, S.KayakPreman, "Kapal karam malam", [["justru sering kayak preman", "is often downright thuggish"]], 0, "Rendah ke atas", "Geng kacamata hitam, kalung emas", "Rantai, derit kapal"),
  p("4A", 4, S.Senggol, "Terumbu karang", [["Lumba-lumba sering menyenggol", "Dolphins often nudge"]], 0, "Samping", "Moncong nyenggol ikan buntal", "Pantulan karet"),
  p("4B", 4, S.Lempar, "Permukaan laut", [["dan melempar ikan buntal", "and toss pufferfish"]], 0, "Samping, rendah", "Buntal dilempar ke udara", "Cipratan, siulan jatuh"),
  p("4C", 4, S.KayakBola, "Lapangan dasar laut", [["bareng gengnya kayak bola", "with their gang like a ball"]], 0, "Lebar", "Oper-operan di depan gawang", "Tendangan, peluit"),
  p("5A", 5, S.Mengembung, "Laut senja", [["Tiap ikan buntal itu", "Every time the pufferfish"], ["mengembung", "puffs up"]], 1, "Makro", "Buntal mengembung mendadak", "Balon ditiup"),
  p("5B", 5, S.Racun, "Laut dalam", [["dan keluarin racun", "and releases toxin"]], 0, "Depan, efek merah", "Awan racun hijau", "Desis, alarm"),
  p("5C", 5, S.MakinSemangat, "Panggung bawah laut", [["mereka malah makin semangat", "they get even more excited"]], 0, "Rendah, lampu sorot", "Gengnya sorak sorai", "Tamborin, confetti"),
  p("6A", 6, S.Katanya, "Dermaga malam", [["Katanya sih", "Rumor has it"], ["racunnya dipakai", "they use the toxin"]], 1, "Medium, dua orang", "Bisik-bisik, papan channel", "Jangkrik, kayu"),
  p("6B", 6, S.MabukBareng, "Pusaran warna", [["buat mabuk-mabukan bareng", "to get drunk together"]], 0, "Dari atas, muter", "Empat lumba-lumba keliyengan", "Pusaran"),
  p("6C", 6, S.Ngambang, "Laut siang", [["sampai mereka ngambang santai", "until they're just floating around"]], 0, "Lebar", "Telentang di pelampung", "Ombak pelan"),
  p("6D", 6, S.NgeHigh, "Dunia khayal", [["kayak lagi nge-high", "like they're high"]], 0, "Close-up muka", "Mata muter, lidah melet", "Kilau, dengung"),
  p("7A", 7, S.NggakCumaItu, "Laut mendung", [["Nggak cuma itu", "And that's not all"]], 0, "Close-up muka panik", "Kalem lalu kaget liat gengnya", "Teriak pendek"),
  p("7B", 7, S.Ngeroyok, "Laut dari atas", [["mereka juga suka ngeroyok", "they also like to gang up"]], 0, "Tegak lurus dari atas", "Dikepung muter", "Air diaduk"),
  p("7C", 7, S.LebihKecil, "Laut hijau", [["hewan laut yang lebih kecil", "on smaller sea animals"]], 0, "Samping, beda ukuran", "Pesut kecil gemetar", "Detak jantung"),
  p("8A", 8, S.Menabrak, "Laut dalam", [["Mereka menabrak", "They ram them"]], 0, "Samping, efek merah", "Ditabrak sampai mental", "Benturan"),
  p("8B", 8, S.PukulEkor, "Laut mendung", [["dan mukul pakai ekornya", "and smack them with their tails"]], 0, "Rendah", "Ekor gede nampar, pesut terbang", "Tamparan, cipratan"),
  p("8C", 8, S.NggakDimakan, "Meja makan laut", [["padahal hewannya", "yet the animals"], ["nggak dimakan", "don't even get eaten"]], 1, "Agak dari atas", "Piring dicoret, ditinggal pergi", "Piring, cap"),
  p("9A", 9, S.Selucu, "Kamar", [["Kenapa hewan selucu ini", "Why would an animal this cute"]], 0, "Medium", "Meluk boneka lumba-lumba", "Kain, kotak musik"),
  p("9B", 9, S.SenakalItu, "Kantor polisi", [["bisa senakal itu", "be this naughty"]], 0, "Depan", "Difoto jadi tersangka", "Jepretan kamera"),
  p("10A", 10, S.OtakPintar, "Lab", [["Ternyata justru karena", "It turns out it's because"], ["otak lumba-lumba terlalu pintar", "dolphin brains are too smart"]], 1, "Medium", "Layar pemindai, otaknya gede", "Mesin, bip"),
  p("11A", 11, S.MakinPintar, "Laut malam", [["Makin pintar otaknya", "The smarter the brain"]], 0, "Close-up", "Otaknya makin gede", "Karet melar"),
  p("11B", 11, S.Bosan, "Dasar laut", [["makin besar juga rasa bosan", "the greater the boredom"]], 0, "Samping", "Rebahan, jam muter", "Detik jam, menguap"),
  p("11C", 11, S.Iseng, "Dermaga siang", [["iseng", "the mischief"]], 0, "Medium", "Nyembur kamu dari air", "Semburan"),
  p("11D", 11, S.Berkuasa, "Singgasana", [["dan ingin berkuasanya", "and the urge to dominate"]], 0, "Rendah ke atas", "Pakai mahkota, buntal nunduk", "Terompet"),
  p("12A", 12, S.SisiGelap, "Terang dan gelap", [["Jadi setelah tahu", "So now that you know"], ["sisi gelapnya", "their dark side"]], 1, "Close-up", "Separuh manis, separuh jahat", "Dengung rendah"),
  p("12B", 12, S.Masa, "Laut cerah", [["masa", "do"]], 0, "Nyambung ke 1A", "Sisi gelap kesapu terang", "Desir naik"),
];
