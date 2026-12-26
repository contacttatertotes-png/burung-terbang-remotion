# Gambar dan gerak

## Gaya
- Garis tinta tebal `INK` 9–13 px, warna datar dengan satu bayangan dan satu highlight, vignette di semua adegan.
- Karakter realistis-komik: mata setengah merem saat santai, mata bulat besar saat panik.
- Adegan ganti tiap 1–4 detik, kebanyakan hard cut. Zoom pelan terus jalan supaya tidak pernah diam. Efek kuat (kilat merah, guncang, blur) disimpan untuk momen puncak.
- Close-up pakai latar blur. Blur cukup satu lapis; blur bertumpuk membuat render dua kali lebih lama.
- Campur sudut: samping, depan, dari atas (`TanahAtas`), dan miring 5 derajat dengan skala minimal 1.2.

## Perlengkapan di `src/ular/`
| File | Isi |
|---|---|
| `lib.tsx` | `INK`, `iv` (interpolate), `blink`, `shake`, `Puff` |
| `Yard.tsx` | `Layer` (parallax), `Yard`, `Foreground`, `Vignette` |
| `Loc.tsx` | Warung, Dapur, Lab, Klinik, RuangTamu, PosDamkar, Sawah, Bambu, Hutan, TanahAtas |
| `Man.tsx` | `ManHead` (`ibu`, `muda`, `hat`, `panic`), `ManFull` (`walk`), `Bust`, `Hand` |
| `Snake.tsx` | `SnakeHead`, `KepalaAtas`, `SnakeBody` |
| `Watermark.tsx` | `Logo`, `PapanGantung`, `Kalender`, `Pigura` |
| `Subtitle.tsx` | Posisi dan ukuran sudah dikalibrasi ke foto pemilik, jangan digeser |

Hewan baru digambar di file sendiri dengan pola `SnakeHead`: satu komponen, ekspresi lewat props. Baju karakter pakai warna gelap atau sedang; kaos putih membuat subtitle tidak terbaca.

## boardData.ts
Satu panel: `no`, `lokasi`, `line` (nomor baris VO), `shot`, `rep` (frame untuk panel), `show` (potongan subtitle yang tampil di panel), `subs` ([Indonesia, Inggris][]), `kamera`, `gerak`, `transisi`, `sfx`.

- Semua `subs` satu baris VO digabung harus berisi semua katanya, berurutan. Waktunya dihitung dari jumlah kata.
- Idealnya 2–4 kata per potongan, supaya muat satu baris.
- `early: true` membuat panel mulai begitu kata sebelumnya habis. Pakai untuk reaksi (kegigit lalu teriak) atau panel yang terlalu pendek.
- Panel di bawah 1,2 detik terasa lewat begitu saja, jadi jangan taruh informasi penting di situ.

Komposisi storyboard harus lebih panjang dari `rep` terbesar, karena `Freeze` dibatasi durasi komposisi.

## Cover
Contoh `src/ular/Cover.tsx`. Judul tiga baris: situasi, larangan atau kejutan (kuning), alasan. Lebar baris maksimal sekitar 890 px. Subjek di y 1080–1480, area logo dan judul bersih dari hiasan.
