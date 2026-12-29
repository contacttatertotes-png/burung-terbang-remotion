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

### `src/kucing/`
| File | Isi |
|---|---|
| `tubuh.tsx` | Badan tanpa sambungan: `Tubuh`, `Depan`, `Belakang`, `lengan`, `tangan`, `tabung`, `jalur`, `lengkung` |
| `Orang.tsx` | `Orang` (berdiri, `sila`, `jas`, `kaki={null}` untuk setengah badan), `Kepala` (`kacamata`) |
| `Kucing.tsx` | `KucingDuduk` (`belakang`), `KucingJalan`, `KepalaKucing` (`ngeong`, `lid`, `pupil`, `bayangan` di mata) |
| `Hewan.tsx` | `Monyet`, `KepalaMonyet`, `Beo` |
| `Tembus.tsx` | Badan transparan `Tembus` (`biru`, `merah`), `OtakDepan`, `Kabel`, `PitaSuara`, `Paru` |
| `Tempat.tsx` | Kamar malam, Pojok, KasurAtas, Teras, Genteng, Biru (rontgen), Balon, Bunyi, PapanTulis |
| `Benda.tsx` | `Hantu` (pocong), Buku, Bola, Toples untuk mengisi bagian bawah layar |
| `Shots.tsx` | `kam` (kamera), `Bahaya` dan `Merahkan` (efek merah), `Miring`, `MukaMalam` (adegan looping) |

### `src/kakiseribu/`
| File | Isi |
|---|---|
| `Shots.tsx` | `Nyerong` (tembok dan lantai miring perspektif), `S6` dan `S8` (contoh setengah badan di balik pagar dan meja), loop di `S1A`/`S12B` |
| `Tangan.tsx` | `Tadah`, `LenganTadah` (telapak menengadah). Tangan lain di `src/kucing/tubuh.tsx`: `genggam`, `tapak`, `bawah` |
| `Serangga.tsx` | `KakiSeribu` (`gulung`, `polos` untuk siluet, `muka`), `MukaKelabang` (`nengok`, `taring`, `bisa`), kelabang utuh |
| `Latar.tsx` | Tembok, dapur, celah pintu, tanah banjir, pojok kamar mandi, `Semak` |

## Badan tanpa sambungan
Tinta semua bagian digambar dulu, baru semua isinya, jadi garis hanya tersisa di tepi luar. Anggota badan yang lewat di depan badan digaris lagi, tapi garisnya mulai dari nol di pangkal (bahu, paha) dan menebal pelan. Bayangannya juga menipis ke pangkal. Titik bahu ditaruh di dalam badan; kalau terlalu tinggi muncul tonjolan.
Jangan menggambar lengan sebagai grup terpisah di atas badan: garis pangkalnya pasti kelihatan.

## Badan transparan
`<Tembus batas={y} organ={...}>karakter</Tembus>`. `batas` turun dari kepala, jadi badan di-scan dari atas. Urutannya: siluet polos dengan tepi terang, muka asli sangat redup (0,13), lalu organ paling depan. Taruh otak di atas mata dan biarkan jalur otak ke leher bersih dari gigi atau hidung yang terang. Biru untuk penjelasan, merah untuk yang rusak atau bahaya.

## Efek merah
`Bahaya` membungkus satu adegan: gambarnya dibuat satu warna merah, berdenyut, dan guncang sedikit. `o` naik mendadak di kata kunci lalu turun. Bentuknya sudah dicocokkan dengan referensi anjing-kucing. 2–3 kali per episode.

## Looping
Adegan pertama dan terakhir memakai komponen yang sama (`MukaMalam`) dengan waktu `t`. Semua geraknya nol di t = 0. Adegan terakhir memakai `t = f - len + 1`, dan semua tambahan (pantulan, kedip) sudah hilang sebelum itu.

## Lihat tokoh tanpa Chrome
`bash <skill>/scripts/pratinjau.sh <file.tsx> <hasil.png>`: file itu meng-`export default` sebuah `<svg>`. Aman dijalankan selama VoxCPM2 bekerja.

Hewan baru digambar di file sendiri dengan pola `SnakeHead`: satu komponen, ekspresi lewat props. Baju karakter pakai warna gelap atau sedang; kaos putih membuat subtitle tidak terbaca.

## boardData.ts
Satu panel: `no`, `lokasi`, `line` (nomor baris VO), `shot`, `rep` (frame untuk panel), `show` (potongan subtitle yang tampil di panel), `subs` ([Indonesia, Inggris][]), `kamera`, `gerak`, `transisi`, `sfx`.

- Semua `subs` satu baris VO digabung harus berisi semua katanya, berurutan. Waktunya dihitung dari jumlah kata.
- Idealnya 2–4 kata per potongan, supaya muat satu baris.
- `early: true` membuat panel mulai begitu kata sebelumnya habis. Pakai untuk reaksi (kegigit lalu teriak) atau panel yang terlalu pendek.
- Panel di bawah 1,2 detik terasa lewat begitu saja, jadi jangan taruh informasi penting di situ. Kalau terlalu pendek, pindahkan satu potongan subtitle dari panel sebelah.

Komposisi storyboard harus lebih panjang dari `rep` terbesar, karena `Freeze` dibatasi durasi komposisi.

## Cover
Contoh `src/kakiseribu/Cover.tsx`, `src/kucing/Cover.tsx`, dan `src/ular/Cover.tsx`. Judul tiga baris: situasi, larangan atau kejutan (kuning), alasan. Lebar baris maksimal sekitar 890 px. Subjek di y 1080–1480, area logo dan judul bersih dari hiasan.
