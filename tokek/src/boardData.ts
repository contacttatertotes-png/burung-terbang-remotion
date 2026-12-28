import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; line: number; shot: React.FC; loc: string; subs: [string, string][]; show: number; cam: string; act: string; sfx: string; rep: number };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = {"1A": 36, "1B": 34, "2A": 14, "2B": 26, "2C": 20, "3A": 24, "3B": 24, "3C": 36, "4A": 16, "4B": 18, "4C": 14, "5A": 16, "5B": 16, "5C": 28, "6A": 34, "6B": 20, "6C": 40, "7A": 44, "7B": 24, "7C": 18, "8A": 46, "8B": 36, "9A": 42, "9B": 24, "10A": 46, "10B": 18, "11A": 26, "11B": 40, "11C": 32, "12A": 16};
const p = (no: string, line: number, shot: React.FC, loc: string, subs: [string, string][], show: number, cam: string, act: string, sfx: string): Panel => ({ no, line, shot, loc, subs, show, cam, act, sfx, rep: REP[no] ?? 12 });
export const BOARD: Panel[] = [
  p("1A", 1, S.LoopTokek, "Rak kayu", [["Kalau jari kamu", "If your finger"], ["digigit tokek", "gets bitten by a gecko"]], 1, "Makro samping, nyambung dari 12", "Tokek nyamber telunjuk", ""),
  p("1B", 1, S.JanganTarik, "Teras", [["jangan pernah", "never ever"], ["ditarik paksa", "yank it out"]], 1, "Medium samping", "Kamu narik, tokek nempel di dinding, dicoret", ""),
  p("2A", 2, S.SemuaOrang, "Kampung", [["Masalahnya hampir", "The problem is almost"]], 0, "Lebar", "Tiga orang, semua digigit tokek", ""),
  p("2B", 2, S.LangsungPanik, "Dapur", [["semua orang langsung panik", "everyone panics right away"]], 0, "Close-up muka, efek merah", "Kalem lalu panik", ""),
  p("2C", 2, S.NarikKuat, "Pohon", [["dan refleks narik", "and by reflex pulls"], ["sekuat tenaga", "as hard as they can"]], 1, "Samping", "Tarik tambang, tokek molor", ""),
  p("3A", 3, S.BegituDitarik, "Meja kayu dari atas", [["Begitu ditarik", "The moment you pull"]], 0, "Makro", "Jari ditarik, tokek ketarik", ""),
  p("3B", 3, S.RahangKuat, "Tempat latihan", [["rahang tokek yang super kuat", "the gecko's super strong jaws"]], 0, "Depan", "Gigit barbel", ""),
  p("3C", 3, S.KayakTang, "Layar dibagi dua", [["langsung ngunci jari kamu", "lock onto your finger"], ["kayak tang", "like pliers"]], 1, "Makro, dua gambar", "Tang dan tokek menjepit bareng", ""),
  p("4A", 4, S.MakinPanik, "Jalan sore", [["Kamu makin panik", "You panic even more"]], 0, "Samping, kamera ikut", "Lari keliling", ""),
  p("4B", 4, S.GoyangKencang, "Dapur", [["terus goyangin tangan", "and start shaking your hand"], ["kencang-kencang", "really hard"]], 0, "Medium", "Tangan dikibasin", ""),
  p("4C", 4, S.BiarJatuh, "Kampung pagi", [["biar dia jatuh", "to make it fall off"]], 0, "Makro dari bawah tangan", "Tokek keayun, pusing", ""),
  p("5A", 5, S.BukannyaLepas, "Ruang jingga", [["Bukannya lepas", "But instead of letting go"]], 0, "Close-up", "Kamu melongo, tokek nyengir", ""),
  p("5B", 5, S.MakinTakut, "Latar ungu", [["tokeknya malah makin takut", "the gecko gets even more scared"]], 0, "Close-up muka tokek", "Gemetar, keringetan", ""),
  p("5C", 5, S.GigitKencang, "Ruang", [["dan gigit lebih kencang lagi", "and bites down even harder"]], 0, "Makro, efek merah", "Rahangnya makin nutup", ""),
  p("6A", 6, S.Congkel, "Dapur pagi", [["Kalau kamu nekat", "If you dare"], ["congkel mulutnya", "to pry its mouth open"]], 1, "Makro", "Sendok nyelip di mulut", ""),
  p("6B", 6, S.GigiTajam, "Latar toska", [["gigi kecilnya yang tajam", "its tiny sharp teeth"]], 0, "Makro gigi", "Gigi berkilau", ""),
  p("6C", 6, S.JariLecet, "Kampung", [["malah bikin jari kamu lecet", "will just scrape your finger"]], 0, "Makro jari", "Lecet lalu diplester", ""),
  p("7A", 7, S.Mitos, "Pos ronda malam", [["Makanya di Indonesia", "That's why in Indonesia"], ["muncul mitos", "there's a myth"]], 1, "Lebar", "Ngobrol, muncul balon cerita, papan channel", ""),
  p("7B", 7, S.NungguLepas, "Ruang sore", [["katanya gigitan tokek", "people say a gecko's bite"], ["baru lepas", "only lets go"]], 1, "Medium", "Nunggu berhari-hari, kalender channel", ""),
  p("7C", 7, S.PasPetir, "Hujan malam", [["pas ada petir", "when thunder strikes"]], 0, "Medium rendah", "Petir nyambar, tokek lepas", ""),
  p("8A", 8, S.NggakBeracun, "Lab", [["Padahal tokek itu", "But geckos"], ["nggak beracun sama sekali", "aren't venomous at all"]], 1, "Medium", "Botol racun dicoret", ""),
  p("8B", 8, S.NggakNunggu, "Jendela malam", [["dan jelas nggak nunggu petir", "and they're not waiting for thunder"]], 0, "Close-up depan", "Petir nyambar, tokek cuek", ""),
  p("9A", 9, S.SimpelBanget, "Dapur pagi", [["Cara lepasinnya justru", "Getting it off is actually"], ["simpel banget", "super simple"]], 1, "Medium", "Lampu ide nyala", ""),
  p("9B", 9, S.CukupDiam, "Taman pagi", [["cukup diam", "just stay still"], ["jangan ditarik", "and don't pull"]], 0, "Close-up", "Merem tenang, tokek ikut tenang", ""),
  p("10A", 10, S.JanganGantung, "Ruang", [["Tapi jangan dibiarin", "But don't leave it"], ["gantung di atas", "hanging up high"]], 1, "Lebar", "Tokek nggantung jauh dari lantai", ""),
  p("10B", 10, S.TakutJatuh, "Lantai dari atas", [["soalnya dia masih takut jatuh", "because it's still scared of falling"]], 0, "Tegak lurus dari atas", "Kakinya ngibas, lantai jauh", ""),
  p("11A", 11, S.TurunPelan, "Teras pagi", [["Turunin tangan kamu", "Lower your hand"], ["pelan-pelan", "slowly"]], 1, "Medium", "Tangan turun pelan", ""),
  p("11B", 11, S.KakiNempel, "Lantai teras", [["sampai kakinya nempel di lantai", "until its feet touch the floor"]], 0, "Makro rendah", "Kakinya napak", ""),
  p("11C", 11, S.Kebuka, "Teras", [["nanti mulutnya kebuka sendiri", "and its mouth will open by itself"]], 0, "Makro", "Mulut kebuka, jari lepas", ""),
  p("12A", 12, S.IngatYa, "Rak kayu", [["Jadi lain kali", "So next time"], ["ingat ya", "remember this"]], 1, "Nyambung ke 1A", "Telunjuk goyang di depan tokek", ""),
];
