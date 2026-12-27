import type { Panel } from '../ular/boardData';
import * as S from './Shots';

type Q = [string, string][];
const p = (no: string, line: number, shot: Panel['shot'], lokasi: string, rep: number, subs: Q, show: number, kamera: string, gerak: string, sfx: string, transisi = 'Hard cut', early?: boolean): Panel => ({ no, line, shot, lokasi, rep, subs, show, kamera, gerak, sfx, transisi, early });

export const BOARD: Panel[] = [
  p('1A', 1, S.S1A, 'Dapur', 40, [['Kucing oren kamu', 'Your orange cat'], ['jatuhin gelas kopi dari meja', 'pushes a coffee glass off the table']], 1, 'Depan, zoom pelan', 'Kucing dorong gelas pakai satu kaki sampai jatuh, matanya tetap ke kamu', 'Gelas geser di kayu, pecah', 'Sambungan dari 13B (looping)'),
  p('1B', 1, S.S1B, 'Muka dari dekat', 34, [['sambil natap mata kamu', 'while staring right at you']], 0, 'Super close-up, miring, zoom masuk', 'Pupilnya mengecil jadi garis', 'Hening, dengkur pelan', 'Hard cut', true),
  p('2', 2, S.S2, 'Ruang tamu, sudut nyerong', 60, [['Kamu pikir yaudah', 'You think fine'], ['omelin aja biar kapok', "I'll scold it so it learns"]], 1, 'Nyerong, geser pelan', 'Kamu nunjuk sambil ngomel, kucingnya natap datar', 'Omelan kartun, telunjuk whoosh'),
  p('3A', 3, S.S3A, 'Close-up, layar merah', 88, [['Jangan', "Don't"], ['soalnya buat dia', 'because to a cat'], ['diomelin itu tetap perhatian', 'scolding is still attention']], 2, 'Miring, layar merah lalu normal', 'Merah bahaya, lalu tanda serunya berubah jadi hati', 'Alarm pendek, pop hati, dengkur'),
  p('3B', 3, S.S3B, 'Tembok kalender', 40, [['Besok diulangin lagi', 'Tomorrow it does it again']], 0, 'Nyerong ke kiri', 'Senin disobek jadi Selasa, gelas jatuh lagi', 'Kertas sobek, gelas geser, pecah', 'Hard cut', true),
  p('4', 4, S.S4, 'Foto tersangka', 58, [['Tapi kenapa si oren', 'But why are orange cats'], ['yang terkenal nakal', 'the notorious ones']], 1, 'Depan, zoom pelan', 'Kucing pegang papan nama tersangka, lampu merah biru', 'Jepretan kamera, sirene jauh'),
  p('5', 5, S.S5, 'Halaman, sepuluh kucing', 110, [['Ternyata sekitar', 'Turns out about'], ['delapan dari sepuluh', 'eight in ten'], ['kucing oren itu jantan', 'orange cats are male']], 2, 'Lebar, zoom pelan', 'Sepuluh kucing muncul, delapan biru, dua pink', 'Pop beruntun, ngeong pendek'),
  p('6A', 6, S.S6A, 'Badan tembus pandang', 70, [['Soalnya gen warna oren', 'The gene for orange fur'], ['ada di kromosom X', 'sits on the X chromosome']], 1, 'Zoom masuk ke badan', 'Kromosom X di badan kucing nyala oren', 'Sapuan pindai, ting'),
  p('6B', 6, S.S6B, 'Diagram jantan dan betina', 100, [['jantan cukup punya satu', 'males need just one'], ['betina harus punya dua', 'females need two']], 1, 'Depan, layar dibagi dua', 'Jantan langsung oren dengan satu, betina baru oren penuh setelah dua', 'Ting satu kali, ting dua kali'),
  p('7A', 7, S.S7A, 'Genteng malam, lalu layar merah', 112, [['Nah jantan yang belum steril', 'Unneutered males'], ['emang lebih suka keluyuran', 'really do roam more'], ['berantem', 'fight']], 2, 'Geser ikut kucing', 'Jalan santai di genteng, ketemu kucing lain, layar merah dan saling teriak', 'Jangkrik, genteng keinjak, kucing berantem'),
  p('7B', 7, S.S7B, 'Teras, sudut nyerong', 34, [['dan pipis sembarangan', 'and pee everywhere']], 0, 'Nyerong, geser', 'Kucing pipisin sepatu, bagian itu disensor kotak-kotak', 'Air mancur kecil, bip sensor', 'Hard cut', true),
  p('8', 8, S.S8, 'Dinding cat', 46, [['Jadi belum tentu warnanya', "So it's not really the color"], ['yang bikin nakal', 'making them naughty']], 0, 'Depan, geser', 'Rol cat ngubah kucing oren jadi abu, gelasnya tetap jatuh', 'Rol cat, gelas pecah'),
  p('9A', 9, S.S9A, 'Klinik hewan', 30, [['Kamu bawa dia steril', 'You get him neutered']], 0, 'Nyerong, zoom pelan', 'Kamu taruh keranjang di meja, kucingnya ngintip curiga', 'Keranjang ditaruh, ngeong pelan', 'Hard cut', true),
  p('9B', 9, S.S9B, 'Peta komplek dari atas', 34, [['dan keluyurannya', 'and his wandering'], ['jauh berkurang', 'drops a lot']], 0, 'Tegak dari atas, miring', 'Lingkaran jelajahnya mengecil sampai sekitar rumah', 'Langkah kecil, lingkaran menyusut'),
  p('10', 10, S.S10, 'Dari lantai ke atas', 50, [['Tapi gelas kamu tetap jatuh', 'But your glass still falls'], ['soalnya dia bosan', "because he's bored"]], 0, 'Dari bawah, zoom ke muka', 'Gelas jatuh ke arah kamera, kucingnya nguap', 'Suara jatuh, pecah, nguap'),
  p('11', 11, S.S11, 'Halaman, sudut nyerong', 50, [['Jadi kamu ajak main tiap hari', 'So you play with him every day'], ['biar tenaganya habis', 'to burn off his energy']], 0, 'Nyerong, geser pelan', 'Kucing lompat nangkep bulu mainan, baterainya habis, langsung tidur', 'Lonceng mainan, boing, baterai habis'),
  p('12', 12, S.S12, 'Meja, dekat', 50, [['Dan sekarang gelas kamu aman', 'And now your glass is safe']], 0, 'Close-up, zoom masuk', 'Kucing tidur, gelas bersinar', 'Dengkur, ting'),
  p('13A', 13, S.S13A, 'Ruang tamu, malam', 62, [['Tapi pas kamu asyik main HP', "But while you're glued to your phone"]], 0, 'Nyerong, geser', 'Kamu senyum ke HP, kucing nongol di belakang meja', 'Ketukan HP, langkah pelan'),
  p('13B', 13, S.S13B, 'Dapur', 34, [['dia naik meja lagi', "he's back on the table"], ['terus', 'and then']], 0, 'Depan, sama dengan 1A', 'Kucing lompat ke meja, kakinya nempel di gelas', 'Lompatan, hening', 'Nyambung ke 1A (looping)', true),
];
