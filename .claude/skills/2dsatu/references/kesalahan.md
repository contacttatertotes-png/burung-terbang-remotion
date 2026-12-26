# Kesalahan yang sudah pernah terjadi

Baca sampai habis sebelum mulai episode, dan cek lagi sebelum setiap kiriman. Kalau pemilik mengoreksi sesuatu yang baru, ikuti bagian "Mencatat koreksi baru" di bawah.

## Dikoreksi langsung oleh pemilik

| Yang salah | Yang benar |
|---|---|
| Kekurangan langsung dibenahi tanpa tanya | Kirim storyboard, VO, dan daftar kekurangan dulu, lalu tunggu |
| Subtitle memakai tanda baca | Tanpa tanda baca di dua baris itu |
| Watermark belum ada di versi pertama | Jadi benda di adegan sejak storyboard |
| SFX kurang variatif, banyak bagian sepi | Sekitar 2 bunyi per detik, latar beda tiap lokasi, bunyi mengikuti gerakan |
| VO kurang kencang | VO paling depan, SFX turun otomatis saat ada suara |
| Caption dibuat 50–100 kata | 50–100 **karakter** di luar hashtag |
| Caption memakai emoji | Tanpa emoji |
| Skill dikirim sebagai `.zip` | Kirim sebagai `.skill`, supaya pemilik tinggal menambahkannya dari kartu file. `.zip` cuma cadangan kalau dia harus upload manual lewat Safari di iPhone |
| Skill dikirim tanpa video referensi dan catatan kesalahan | Semua bahan ikut dibungkus |

## Dari produksi 2Ddua (episode lebah)

Tercatat di skill 2Ddua sebagai koreksi pemilik yang sama, jadi berlaku juga di sini:
- **Kamera terlalu diam** membuat versi pertama ditolak. Geser dan zoom harus terasa, dan sudutnya beragam.
- **Badan tidak utuh** paling sering dikeluhkan: tangan buntung, siku patah, badan kepanjangan, tangan yang memegang alat tidak kelihatan. Zoom semua adegan yang ada orangnya.
- **VO per kalimat terdengar putus-putus dan datar.** Rekam per paragraf dengan arahan akting.
- **Terjemahan Inggris kata per kata.** Terjemahkan maksudnya.
- **Hashtag** harus tentang isi video, bukan shorts, reels, atau nama channel.

## Ditemukan sendiri waktu mengerjakan episode ular

**Gambar**
- Kaos putih dan tanah terang menelan subtitle. Baju warna gelap atau sedang, dan bayangan halus di belakang teks.
- Subtitle menimpa ular di tiga adegan. Subjek di atas y 1330.
- Rambut menembus kerudung dan helm. Muka ibu cuma muka bapak tanpa kumis. Tanda X menutup mata ular. Alat penjepit menutup muka petugas.
- Orang "berjalan" tapi cuma bergeser. Pakai `walk`.
- Naskah bilang "banyak orang" tapi yang digambar satu orang. Cocokkan jumlah dan isi gambar dengan kata.
- Hampir semua sudut dari samping. Rencanakan variasi sudut sejak `boardData.ts`.
- Panel di bawah 1,2 detik lewat begitu saja, termasuk watermark di dalamnya.
- Belum sempurna di versi final: tangan di adegan suntikan dan pungut kepala masih menunjuk, belum menggenggam. Jangan diulang.

**Waktu**
- Subtitle muncul satu frame sebelum potongan adegan. Sudah ditangani `join_vo.py`; tetap cek frame sebelum dan sesudah potongan.

**Suara**
- Nada dua baris VO meloncat (192 dan 226 Hz, yang lain 120–190). Bandingkan `f0` sebelum storyboard dikirim.
- Bunyi gigitan menutup kata "nyaplok". Bunyi keras digeser dari kata penting.
- Klip `hiss-*` dan setrum lama ternyata tidak terdengar seperti namanya. Cek dengan `tag_sfx.py`.

**Teknis**
- `download.pytorch.org` diblokir. `setup.sh` sudah memakai PyPI saja.
- Whisper bisa gagal membuka mp4 langsung. Ubah ke wav 16 kHz mono dulu.

**Cara melapor**
- Jangan bilang "sudah sama persis dengan referensi" tanpa mengukur. Sebut juga yang masih beda.
- Lu tidak bisa mendengar. Sebut detik yang perlu didengar pemilik.

## Mencatat koreksi baru

Folder skill yang terpasang tidak menyimpan perubahan antar sesi, jadi koreksi hilang kalau cuma diingat.
1. Tulis koreksinya ke `CLAUDE.md` project hari itu juga, lalu commit. Sesi berikutnya di repo itu langsung membacanya.
2. Di akhir episode, kalau ada koreksi baru, salin skill ke folder sementara, perbarui file ini dan aturan di `SKILL.md`, bungkus utuh sebagai `.skill` (rekaman suara dan bahan referensi ikut), dan kirim ke pemilik untuk dipasang ulang.
