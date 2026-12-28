import React from 'react';
import * as S from './Adegan';

export type Panel = { no: string; line: number; shot: React.FC; loc: string; subs: [string, string][]; show: number; cam: string; act: string; sfx: string; rep: number };
/** frame yang dipotret buat storyboard */
const REP: Record<string, number> = {"1A": 14, "1B": 20, "1C": 20, "2A": 20, "2B": 26, "2C": 20, "3A": 20, "3B": 34, "4A": 30, "4B": 34, "5A": 20, "5B": 30, "6A": 20, "6B": 46, "7A": 20, "7B": 57, "7C": 18, "8A": 24, "8B": 20, "8C": 20, "9A": 20, "9B": 34, "9C": 20, "10A": 24, "10B": 20, "10C": 20, "11A": 28, "11B": 20, "12A": 26, "12B": 8};
const p = (no: string, line: number, shot: React.FC, loc: string, subs: [string, string][], show: number, cam: string, act: string, sfx: string): Panel => ({ no, line, shot, loc, subs, show, cam, act, sfx, rep: REP[no] ?? 12 });
export const BOARD: Panel[] = [
  p("1A", 1, S.HutanLoop, "Hutan pegunungan", [["Di hutan Jawa", "In the forests of Java"], ["beneran ada ular", "there really is a snake"]], 1, "Zoom masuk, nyambung dari 12", "Ular aslinya merayap di batang tumbang", "Hutan, daun digeser"),
  p("1B", 1, S.Bergerigi, "Hutan", [["yang punggungnya bergerigi", "with a jagged back"]], 0, "Makro punggung", "Punggung bergerigi lewat depan kamera", "Sisik gesek"),
  p("1C", 1, S.PersisNaga, "Ruang candi", [["persis kayak naga", "just like a dragon's"]], 0, "Depan, cahaya obor", "Bayangannya jadi naga", "Obor, auman jauh"),
  p("2A", 2, S.Namanya, "Taman", [["Namanya", "It's called"], ["Ular Naga Jawa", "the Javan dragon snake"]], 1, "Medium", "Kamu nunjuk papan nama, papan channel", "Ketukan kayu"),
  p("2B", 2, S.Wujudnya, "Hutan", [["dan wujudnya sering bikin orang", "and its looks often give people"]], 0, "Close-up muka panik", "Kalem lalu kaget liat ular", "Teriak pendek"),
  p("2C", 2, S.Merinding, "Pos ronda malam", [["langsung merinding", "instant goosebumps"]], 0, "Makro lengan", "Bulu tangan berdiri", "Gemetar"),
  p("3A", 3, S.PadaNanya, "Pos ronda malam", [["Banyak yang langsung nanya", "Many people ask right away"]], 0, "Medium, dua orang", "Tanda tanya nongol, kalender channel", "Pop beda-beda"),
  p("3B", 3, S.Berbisa, "Lab", [["ular seseram ini", "is a snake this scary"], ["berbisa mematikan nggak sih", "deadly venomous"]], 1, "Medium, efek merah", "Jarum meteran bisa naik", "Alarm, jarum"),
  p("4A", 4, S.Tampangnya, "Panggung wayang", [["Tapi ternyata", "But it turns out"], ["di balik tampang sangarnya", "behind that fierce look"]], 1, "Close-up muka", "Topeng galak copot, mukanya malu", "Topeng jatuh"),
  p("4B", 4, S.NggakBerbisa, "Lab", [["ular ini sama sekali", "this snake"], ["nggak berbisa", "isn't venomous at all"]], 1, "Close-up samping", "Tetes bisa dicoret, gelasnya nol", "Cap, kaca"),
  p("5A", 5, S.Kecil, "Terasering pagi", [["Ukurannya juga kecil", "It's also small"]], 0, "Lebar", "Kamu nunduk, ularnya mungil", "Padi, burung"),
  p("5B", 5, S.SelenganKamu, "Meja kayu", [["cuma sekitar", "only about"], ["sepanjang lengan kamu", "as long as your arm"]], 1, "Dari atas", "Ular dijejerin sama lengan dan penggaris", "Penggaris, geser"),
  p("6A", 6, S.PalingKocak, "Aula silat", [["Tapi yang paling kocak", "But the funniest part"]], 0, "Depan", "Ular pasang kuda-kuda", "Gong kecil, kain"),
  p("6B", 6, S.PasKaget, "Kali sore", [["justru jurus bertahan hidupnya", "is its survival move"], ["pas kaget", "when startled"]], 1, "Medium, efek merah", "Kelapa jatuh, ularnya kaget", "Bruk, cipratan"),
  p("7A", 7, S.BukanGigit, "Halaman candi", [["Bukannya menggigit", "Instead of biting"]], 0, "Close-up samping", "Gigitan ke jari dicoret", "Kertak, cap"),
  p("7B", 7, S.LangsungKaku, "Terasering siang", [["pas disentuh badannya", "touch it and its body"], ["malah langsung kaku", "goes stiff right away"]], 1, "Samping", "Disentuh, badan langsung lurus", "Colek, kaku"),
  p("7C", 7, S.KayakRanting, "Pohon", [["kayak ranting kayu", "like a twig"]], 0, "Samping", "Burung nangkring dikira ranting", "Kepak, cuit"),
  p("8A", 8, S.PuraMati, "Taman sore", [["Jadi dia pura-pura mati", "So it plays dead"]], 0, "Close-up rendah", "Lidah melet, sebelah mata ngintip", "Hening, plop"),
  p("8B", 8, S.BauNggakEnak, "Hutan malam", [["sambil ngeluarin", "while letting out"], ["bau nggak enak", "a nasty smell"]], 1, "Medium", "Asap bau, musang mual", "Desis gas"),
  p("8C", 8, S.MusuhPergi, "Hutan malam", [["biar musuhnya pergi", "so predators leave"]], 0, "Dari belakang", "Musang kabur, ular melek lagi", "Kaki lari"),
  p("9A", 9, S.Gagah, "Candi sore", [["Meski kelihatan gagah", "It may look mighty"]], 0, "Rendah ke atas", "Ular berjubah di atas batu", "Jubah berkibar"),
  p("9B", 9, S.Pemalu, "Hutan", [["aslinya ular ini", "but really this snake"], ["super pemalu", "is super shy"]], 1, "Close-up muka", "Ngumpet di balik daun, pipi merah", "Daun"),
  p("9C", 9, S.GampangStres, "Taman", [["dan gampang stres", "and easily stressed"]], 0, "Medium", "Dikepung kamera HP", "Jepretan"),
  p("10A", 10, S.KeluarMalam, "Hutan malam", [["Dia cuma keluar malam hari", "It only comes out at night"]], 0, "Lebar, malam", "Ular keluar dari balik batu", "Jangkrik"),
  p("10B", 10, S.SungaiJernih, "Dasar kali", [["di sungai jernih", "in clear streams"]], 0, "Bawah air", "Ular berenang bareng ikan", "Gelembung"),
  p("10C", 10, S.CariKatak, "Kali malam", [["buat cari katak kecil", "to hunt small frogs"]], 0, "Medium", "Katak kecil kaget", "Katak, kecipak"),
  p("11A", 11, S.HutanRusak, "Hutan gundul", [["Makanya kalau hutannya rusak", "So if its forest is destroyed"]], 0, "Lebar, efek merah", "Pohon tumbang, ular kabur", "Kayu patah, bruk"),
  p("11B", 11, S.SusahDitemuin, "Hutan gundul malam", [["ular unik ini", "this unique snake"], ["bakal makin susah ditemuin", "will get even harder to find"]], 1, "Medium", "Nyari pake senter, papan channel", "Klik senter"),
  p("12A", 12, S.CumaDongeng, "Kamar", [["Jadi kalau kamu pikir", "So if you think"], ["naga cuma dongeng", "dragons are just a fairy tale"]], 1, "Depan", "Buku dongeng naga", "Halaman kertas"),
  p("12B", 12, S.IngatAja, "Hutan pegunungan", [["ingat aja", "just remember"]], 0, "Nyambung ke 1A", "Buku turun, ular aslinya nongol", "Buku ditutup"),
];
