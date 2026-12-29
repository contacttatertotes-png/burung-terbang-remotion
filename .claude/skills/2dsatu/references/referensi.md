# Gaya video referensi

Pemilik mau hasilnya semirip mungkin dengan tiga video ini. Yang ditiru gaya, ritme, kamera, dan cara bercerita. Karakter, gambar, potongan video, suara, dan naskahnya tidak boleh diambil, karena konten pemilik dimonetisasi.

## Bahan (`assets/referensi/`)

| File | Isi |
|---|---|
| `hyena.mp4`, `buaya.mp4`, `anjing-kucing.mp4` | Video referensi, dikecilkan ke 432x768 |
| `lembar-*.jpg` | Satu gambar per detik. **Lihat ketiganya sebelum menggambar** |
| `naskah-referensi.md` | Narasi per detik, buat ritme cerita |
| `posisi-subtitle.jpg` | Foto pemilik: posisi dan ukuran subtitle dua baris |
| `contoh-cover.jpg` | Contoh cover dari pemilik |
| `panduan-vo-asli.md` | Panduan VO dari pemilik. Path `/workspace/...` di dalamnya milik mesin lama; di sini pakai `scripts/` |

`assets/contoh-jadi/` berisi video, lembar gambar, dan cover episode kaki seribu (paling baru, jadi patokan), kucing, dan ular. Untuk dua yang pertama ada juga caption dan `para-*.json`: teks VO beserta arahan akting yang disetujui pemilik.

Kalau folder itu tidak ada (salinan skill di repo publik memang tidak punya), cari di skill yang terpasang di akun: `find / -path '*2dsatu/assets/referensi*' -not -path '/proc/*'`.

Butuh melihat gerakan lebih rinci, ambil potongannya: `ffmpeg -ss 14 -t 2 -i buaya.mp4 -vf "fps=8,scale=200:-2,tile=8x2" -frames:v 1 potongan.jpg`

## Hasil ukur

Dari `scripts/ukur_gerak.py`, angka tengah semua adegan:

| | hyena | buaya | anjing-kucing | ular (punya kita) |
|---|---|---|---|---|
| Lama satu gambar (dtk) | 2,2 | 2,1 | 2,2 | 2,3 |
| Jumlah gambar | 32 | 28 | 32 | 20 |
| Zoom (%/dtk) | 1,1 | 0,4 | 1,1 | 1,8 |
| Geser (% lebar/dtk) | 0,2 | 0,2 | 0,5 | 0,3 |
| Geser di adegan paling aktif | 5,1 | 1,0 | 5,6 | 2,1 |
| Area gambar yang bergerak (%) | 5,3 | 3,4 | 3,3 | 6,6 |

Artinya kamera referensi kebanyakan pelan, lalu sesekali bergerak jauh. Skill 2Ddua memakai target lebih tinggi (zoom 4–5, geser 2–3) karena pemilik menganggap versi pertamanya terlalu diam. Untuk 2Dsatu, jangan di bawah angka ular, dan beri 3–5 adegan dengan geseran jelas (di atas 5).

## Gaya gambar
- Garis tepi cokelat tua tebal, warna datar, satu sampai dua tingkat bayangan. Badan terdiri dari potongan yang berputar di sendinya.
- Muka datar atau sinis. Lucunya dari ekspresi tenang di situasi parah.
- Latar berlapis: langit gradien, awan, pohon, tanah, rumput gelap di depan. Di close-up latarnya blur.
- Vignette kuat. Warna mengikuti suasana: emas siang, merah bahaya, biru malam, sepia masa lalu, hijau gelap bawah air.
- Satu lokasi sering dipakai ulang dengan warna dan jarak kamera berbeda.

## Sudut dan jenis adegan yang patut ditiru idenya
- Close-up muka dari depan sebagai pembuka (hyena detik 0, anjing-kucing detik 0–2)
- Potongan air: atas dan bawah permukaan sekaligus (buaya 13–16)
- Lingkaran "X-ray" jantung atau otot (buaya 6–8, 20–21)
- Tegak lurus dari atas dengan isi perut terlihat (buaya 31–32)
- Benda pembanding, misalnya timbangan mobil lawan buaya (buaya 18–20)
- Papan penjelasan dengan orang di sampingnya (hyena 56–60)
- Dari belakang kepala hewan melihat ke jendela (anjing-kucing 18–20)
- Layar merah garis tepi untuk isi otak (anjing-kucing 21–22)
- Rumah dibelah memperlihatkan semua ruangan (anjing-kucing 57–61)

## Gerakan dan transisi
- Hampir semua potong langsung, mengikuti kalimat.
- Aksi besar cepat (terkaman sekitar 0,5 detik), lalu ditahan dengan gerakan kecil.
- Selalu ada gerakan kecil: kedip, telinga, napas, ekor, pupil, gelembung, rumput.

## Cara bercerita
- Kalimat pertama langsung klaim mengagetkan. Tidak ada salam.
- Sekitar 3,2–3,5 kata per detik, kalimat pendek 4–12 kata.
- Tiap 8–10 detik ada kait baru: "But it gets worse", "And now, the twist".
- Angka selalu diberi pembanding yang gampang dibayangkan.
- Ditutup ironi atau pembalikan, bukan rangkuman.

## Yang sengaja berbeda dari referensi
Pemilik minta ini, jadi jangan "dibetulkan" supaya sama:
- Subtitle dua baris Indonesia dan Inggris tanpa tanda baca, bukan huruf kapital dengan kata merah.
- Tanpa musik.
- Latar dan tokoh Indonesia.
- Darah dan isi perut dibuat jauh lebih halus, supaya aman untuk iklan.
