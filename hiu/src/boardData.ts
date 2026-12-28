import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; line: number; shot: React.FC; loc: string; subs: [string, string][]; show: number; cam: string; act: string; sfx: string; rep: number };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = {"1A": 30, "1B": 14, "1C": 18, "2A": 20, "2B": 20, "3A": 20, "3B": 18, "3C": 24, "4A": 22, "4B": 22, "4C": 16, "5A": 16, "5B": 16, "5C": 18, "6A": 34, "6B": 16, "6C": 18, "7A": 16, "7B": 16, "7C": 16, "8A": 30, "9A": 16, "9B": 24, "9C": 28, "10A": 24, "10B": 16, "10C": 16, "11A": 16, "11B": 18, "11C": 24, "12A": 12};
const p = (no: string, line: number, shot: React.FC, loc: string, subs: [string, string][], show: number, cam: string, act: string, sfx: string): Panel => ({ no, line, shot, loc, subs, show, cam, act, sfx, rep: REP[no] ?? 12 });
export const BOARD: Panel[] = [
  p("1A", 1, S.LoopHiu, "Laut cerah", [["Kalau hiu putih", "If a great white shark"], ["berhenti berenang", "stops swimming"]], 1, "Depan, nyambung dari 12", "Berenang ke arah kamera lalu mendadak diam", "Air, hentakan"),
  p("1B", 1, S.Tenggelam, "Laut dalam", [["dia bisa tenggelam", "it can sink"]], 0, "Samping", "Badannya turun, ekornya lemas", "Gelembung"),
  p("1C", 1, S.HabisNapas, "Laut malam", [["dan kehabisan napas", "and run out of breath"]], 0, "Close-up, efek merah", "Megap-megap, mukanya pucat", "Alarm, gelembung"),
  p("2A", 2, S.SantaiAja, "Terumbu karang", [["Padahal ikan lain", "Meanwhile other fish"], ["santai aja diam melayang", "just chill and hover"]], 1, "Samping", "Ikan pakai kacamata hitam, minum kelapa", "Es, pop"),
  p("2B", 2, S.TetapNapas, "Ruang tamu", [["dan mereka tetap bisa bernapas", "and still breathe just fine"]], 0, "Medium", "Kamu lihat ikan di akuarium, poster logo", "Akuarium"),
  p("3A", 3, S.TubuhHiu, "Lab", [["Tapi tubuh hiu putih", "But a great white's body"]], 0, "Medium", "Layar pemindai", "Mesin, bip"),
  p("3B", 3, S.DuaHal, "Laut ungu", [["punya dua hal", "has two things"]], 0, "Depan", "Angka 1 dan 2 muncul", "Pop, ding"),
  p("3C", 3, S.NggakBolehDiam, "Jalan bawah laut", [["yang bikin dia nggak boleh diam", "that keep it from ever staying still"]], 0, "Samping", "Ngebut lewat rambu dilarang berhenti", "Desing"),
  p("4A", 4, S.PerutHiu, "Laut hijau", [["Pertama perut hiu", "First a shark's belly"]], 0, "Makro", "Perutnya dilihat pakai kaca pembesar", "Kaca"),
  p("4B", 4, S.TanpaKantong, "Gambar rontgen", [["nggak punya kantong udara pelampung", "has no built-in air bag"]], 0, "Samping, rontgen", "Tempatnya kosong, dicoret", "Cap"),
  p("4C", 4, S.KayakIkan, "Laut senja", [["kayak ikan biasa", "like regular fish do"]], 0, "Close-up", "Kantong udara di perut ikan", "Balon"),
  p("5A", 5, S.EkorBerhenti, "Laut hijau toska", [["Begitu ekornya berhenti gerak", "The moment its tail stops"]], 0, "Makro ekor", "Kibasannya mendadak berhenti", "Kibasan, rem"),
  p("5B", 5, S.Melorot, "Laut dalam", [["badannya langsung melorot", "its body slides right down"]], 0, "Kamera ikut turun", "Angka kedalaman naik terus", "Siulan jatuh"),
  p("5C", 5, S.DasarLaut, "Dasar laut", [["ke dasar laut", "to the seafloor"]], 0, "Rendah", "Mendarat di pasir, pusing", "Gedebuk"),
  p("6A", 6, S.DuoHiu, "Layar dibagi dua", [["Kedua hiu putih", "Second great whites"], ["dan hiu martil", "and hammerheads"]], 1, "Depan, dua hiu", "Muncul gantian", "Hentakan"),
  p("6B", 6, S.NggakBisaPompa, "Dermaga siang", [["nggak bisa memompa air", "can't pump water"]], 0, "Medium", "Kamu mompa, airnya nggak keluar", "Pompa besi"),
  p("6C", 6, S.LewatInsang, "Laut", [["lewat insangnya", "through their gills"]], 0, "Makro insang", "Insangnya diam, dicoret", "Cap"),
  p("7A", 7, S.TerusMaju, "Laut dari atas", [["Mereka wajib terus maju", "So they have to keep moving forward"]], 0, "Tegak lurus dari atas", "Berenang meliuk bareng", "Air deras"),
  p("7B", 7, S.BukaMulut, "Laut hijau", [["sambil buka mulut sedikit", "with their mouths slightly open"]], 0, "Close-up depan", "Air masuk ke mulut", "Sedotan air"),
  p("7C", 7, S.AirMengalir, "Laut cerah", [["biar air tetap mengalir", "so the water keeps flowing"]], 0, "Samping", "Air masuk mulut keluar insang", "Aliran"),
  p("8A", 8, S.CaraTidur, "Kasur bawah laut", [["Terus gimana cara mereka tidur", "So how do they sleep"]], 0, "Medium", "Hiu pakai topi tidur, matanya melek", "Kasur, tanya"),
  p("9A", 9, S.Istirahat, "Laut ungu malam", [["Mereka istirahat", "They rest"]], 0, "Samping", "Topi tidur, zzz", "Kotak musik"),
  p("9B", 9, S.IkutArus, "Laut malam", [["sambil meluncur pelan ikut arus laut", "while gliding slowly with the current"]], 0, "Lebar", "Meluncur di arus bareng ikan kecil", "Arus pelan"),
  p("9C", 9, S.MataTerbuka, "Laut dalam", [["dengan mata tetap terbuka", "with their eyes still open"]], 0, "Close-up", "Matanya melotot", "Ding"),
  p("10A", 10, S.HiuDasar, "Celah karang", [["Beda sama hiu dasar laut", "Unlike bottom-dwelling sharks"]], 0, "Rendah", "Hiu cokelat rebahan, papan channel", "Pasir"),
  p("10B", 10, S.BisaDiam, "Dasar laut", [["yang masih bisa diam", "which can stay still"]], 0, "Samping", "Dua ekor tidur, kepiting lewat", "Kepiting"),
  p("10C", 10, S.SambilPompa, "Laut senja", [["sambil memompa air", "while pumping water"]], 0, "Makro", "Mulut dan insang gantian buka", "Pompa"),
  p("11A", 11, S.BuatHiuPutih, "Dermaga senja", [["Jadi buat hiu putih", "So for a great white"]], 0, "Medium, dua orang", "Lihat sirip lewat", "Ombak"),
  p("11B", 11, S.BerhentiGerak, "Laut dalam", [["berhenti gerak itu", "stopping"]], 0, "Samping", "Baterainya tinggal sedikit", "Bip lemah"),
  p("11C", 11, S.NyawaTerancam, "Laut malam", [["bisa bikin nyawanya terancam", "can put its life in danger"]], 0, "Samping, efek merah", "Nyangkut di jaring", "Tali, alarm"),
  p("12A", 12, S.JanganHeran, "Laut cerah", [["Makanya jangan heran", "So don't be surprised"]], 0, "Nyambung ke 1A", "Berenang mendekat ke kamera", "Air"),
];
