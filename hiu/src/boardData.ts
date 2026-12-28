import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; line: number; shot: React.FC; loc: string; subs: [string, string][]; show: number; cam: string; act: string; sfx: string; rep: number };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = {"1A": 30, "1B": 42, "2A": 14, "2B": 30, "3A": 50, "3B": 24, "4A": 26, "4B": 22, "4C": 16, "5A": 16, "5B": 38, "6A": 48, "6B": 16, "6C": 18, "7A": 16, "7B": 16, "7C": 16, "8A": 30, "9A": 16, "9B": 44, "9C": 34, "10A": 34, "10B": 16, "11A": 48, "11B": 24, "12A": 12, "2C": 20};
const p = (no: string, line: number, shot: React.FC, loc: string, subs: [string, string][], show: number, cam: string, act: string, sfx: string): Panel => ({ no, line, shot, loc, subs, show, cam, act, sfx, rep: REP[no] ?? 12 });
export const BOARD: Panel[] = [
  p("1A", 1, S.LoopHiu, "Laut cerah", [["Kalau hiu putih", "If a great white shark"], ["berhenti berenang", "stops swimming"]], 1, "Depan, nyambung dari 12", "Berenang ke arah kamera lalu mendadak diam", "Air, hentakan"),
  p("1B", 1, S.Tenggelam, "Laut dalam", [["dia bisa tenggelam", "it can sink"], ["dan kehabisan napas", "and run out of breath"]], 1, "Samping, efek merah", "Badannya turun, lalu pucat dan megap-megap", "Gelembung"),
  p("2A", 2, S.IkanLain, "Terumbu karang", [["Padahal ikan lain", "Meanwhile other fish"]], 0, "Lebar", "Ikan warna-warni melayang di tempat", "Gelembung"),
  p("2B", 2, S.SantaiAja, "Terumbu karang", [["santai aja diam melayang", "just chill and hover"]], 0, "Samping", "Ikan pakai kacamata hitam, minum kelapa", "Es, pop"),
  p("2C", 2, S.TetapNapas, "Ruang tamu", [["dan mereka tetap bisa bernapas", "and still breathe just fine"]], 0, "Medium", "Kamu lihat ikan di akuarium, poster logo", "Akuarium"),
  p("3A", 3, S.TubuhHiu, "Lab", [["Tapi tubuh hiu putih", "But a great white's body"], ["punya dua hal", "has two things"]], 1, "Medium", "Layar pemindai, muncul angka 1 dan 2", "Mesin, bip, pop"),
  p("3B", 3, S.NggakBolehDiam, "Jalan bawah laut", [["yang bikin dia nggak boleh diam", "that keep it from ever staying still"]], 0, "Samping", "Ngebut lewat rambu dilarang berhenti", "Desing"),
  p("4A", 4, S.PerutHiu, "Laut hijau", [["Pertama perut hiu", "First a shark's belly"]], 0, "Makro", "Perutnya dilihat pakai kaca pembesar", "Kaca"),
  p("4B", 4, S.TanpaKantong, "Gambar rontgen", [["nggak punya kantong udara", "has no built-in air bag"], ["pelampung", "to keep it afloat"]], 0, "Samping, rontgen", "Tempatnya kosong, dicoret", "Cap"),
  p("4C", 4, S.KayakIkan, "Laut senja", [["kayak ikan biasa", "like regular fish do"]], 0, "Close-up", "Kantong udara di perut ikan", "Balon"),
  p("5A", 5, S.EkorBerhenti, "Laut hijau toska", [["Begitu ekornya berhenti gerak", "The moment its tail stops"]], 0, "Makro ekor", "Kibasannya mendadak berhenti", "Kibasan, rem"),
  p("5B", 5, S.Melorot, "Laut dalam", [["badannya langsung melorot", "its body slides right down"], ["ke dasar laut", "to the seafloor"]], 1, "Kamera ikut turun", "Turun terus lalu mendarat di pasir", "Siulan jatuh, gedebuk"),
  p("6A", 6, S.DuoHiu, "Layar dibagi dua", [["Kedua hiu putih", "Second great whites"], ["dan hiu martil", "and hammerheads"]], 1, "Depan, dua hiu", "Muncul gantian", "Hentakan"),
  p("6B", 6, S.NggakBisaPompa, "Dermaga siang", [["nggak bisa memompa air", "can't pump water"]], 0, "Medium", "Kamu mompa, airnya nggak keluar", "Pompa besi"),
  p("6C", 6, S.LewatInsang, "Laut", [["lewat insangnya", "through their gills"]], 0, "Makro insang", "Insangnya diam, dicoret", "Cap"),
  p("7A", 7, S.TerusMaju, "Laut dari atas", [["Mereka wajib terus maju", "So they have to keep moving forward"]], 0, "Tegak lurus dari atas", "Berenang meliuk bareng", "Air deras"),
  p("7B", 7, S.BukaMulut, "Laut hijau", [["sambil buka mulut sedikit", "with their mouths slightly open"]], 0, "Dari dalam mulut", "Air masuk lewat sela gigi", "Sedotan air"),
  p("7C", 7, S.AirMengalir, "Laut cerah", [["biar air tetap mengalir", "so the water keeps flowing"]], 0, "Samping", "Air masuk mulut keluar insang", "Aliran"),
  p("8A", 8, S.CaraTidur, "Kasur bawah laut", [["Terus gimana cara mereka tidur", "So how do they sleep"]], 0, "Medium", "Hiu pakai topi tidur, matanya melek", "Kasur, tanya"),
  p("9A", 9, S.Istirahat, "Laut ungu malam", [["Mereka istirahat", "They rest"]], 0, "Dari atas", "Meluncur di bawah bulan, zzz", "Kotak musik"),
  p("9B", 9, S.LawanArus, "Laut malam", [["sambil meluncur pelan", "while gliding slowly"], ["melawan arus laut", "against the current"]], 1, "Lebar", "Meluncur pelan, arus dan ikan kecil lewat berlawanan", "Arus pelan"),
  p("9C", 9, S.MataTerbuka, "Laut dalam", [["dengan mata tetap terbuka", "with their eyes still open"]], 0, "Makro mata", "Ikan kecil lewat, matanya tetap melek", "Ding"),
  p("10A", 10, S.HiuDasar, "Celah karang", [["Beda sama hiu dasar laut", "Unlike bottom-dwelling sharks"], ["yang masih bisa diam", "which can stay still"]], 0, "Rendah", "Hiu cokelat rebahan, papan channel", "Pasir"),
  p("10B", 10, S.SambilPompa, "Laut senja", [["sambil memompa air", "while pumping water"]], 0, "Makro", "Mulut dan insang gantian buka", "Pompa"),
  p("11A", 11, S.BuatHiuPutih, "Dermaga senja", [["Jadi buat hiu putih", "So for a great white"], ["berhenti gerak itu", "stopping"]], 1, "Medium, dua orang", "Siripnya berhenti lalu tenggelam", "Ombak"),
  p("11B", 11, S.NyawaTerancam, "Laut malam", [["bisa bikin nyawanya terancam", "can put its life in danger"]], 0, "Samping, efek merah", "Nyangkut di jaring", "Tali, alarm"),
  p("12A", 12, S.JanganHeran, "Laut cerah", [["Makanya jangan heran", "So don't be surprised"]], 0, "Nyambung ke 1A", "Berenang mendekat ke kamera", "Air"),
];
