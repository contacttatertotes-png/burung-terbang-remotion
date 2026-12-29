# Kesalahan yang sudah pernah terjadi

Baca sampai habis sebelum mulai episode, dan cek lagi sebelum setiap kiriman. Kalau pemilik mengoreksi sesuatu yang baru, ikuti bagian "Mencatat koreksi baru" di bawah.

## Dikoreksi langsung oleh pemilik

| Yang salah | Yang benar |
|---|---|
| Kekurangan langsung dibenahi tanpa tanya | Kirim storyboard, VO, dan daftar kekurangan dulu, lalu tunggu |
| Subtitle memakai tanda baca | Tanpa tanda baca di dua baris itu |
| Watermark belum ada di versi pertama | Jadi benda di adegan sejak storyboard |
| SFX kurang variatif, banyak bagian sepi | Sekitar 2 bunyi per detik, latar beda tiap lokasi, bunyi mengikuti gerakan |
| VO kurang kencang (ular), lalu diminta sama dengan 2ddua (kucing) | -14 LUFS, VO paling depan, SFX turun otomatis saat ada suara |
| Caption dibuat 50–100 kata | 50–100 **karakter** di luar hashtag |
| Caption memakai emoji | Tanpa emoji |
| Skill dikirim sebagai `.zip` | Kirim sebagai `.skill`, supaya pemilik tinggal menambahkannya dari kartu file. `.zip` cuma cadangan kalau dia harus upload manual lewat Safari di iPhone |
| Skill dikirim tanpa video referensi dan catatan kesalahan | Semua bahan ikut dibungkus |

### Episode kucing

| Yang salah | Yang benar |
|---|---|
| Sambungan tangan ke bahu dan organ lain kelihatan | Semua tinta dulu, baru isinya (`tubuh.tsx`) |
| Video tidak looping | Frame akhir = frame awal, latar suara menyambung |
| Otak digambar sebagai anatomi terpisah | Karakternya sendiri yang jadi transparan |
| Badan transparan ditumpuk di atas organ, jadinya tabrakan | Siluet polos bergaris tepi terang, ciri muka sangat redup, organ paling depan tanpa ditimpa (`Tembus.tsx`) |
| Kucing di dada orang kakinya seperti menghadap depan | Tampak belakang memakai pose belakang (`KucingDuduk belakang`), bukan pose depan yang mukanya dihapus |
| Orang jongkok dan kucing dilihat dari atas badannya gepeng, terlihat cacat | Pakai pose yang bentuknya jelas: berdiri, duduk bersila (`Orang sila`), duduk tampak depan |
| Tidak ada efek merah bahaya | 2–3 kali di momen puncak (`Bahaya`, `Merahkan`) |
| Naskah menyinggung hantu tapi tidak ada yang muncul | Tunjukkan. Pojoknya kosong dulu, lalu pocongnya nongol |
| "Ngeong" di VO terdengar aneh | Katanya terpotong (0,2 detik) dan nadanya meloncat. Tulis `ngéong` di teks VO dan ukur (lihat `vo.md`) |

### Episode kaki seribu

| Yang salah | Yang benar |
|---|---|
| VO terdengar pecah | Arahan akting tidak berteriak, pilih take dengan `MENTOK` kecil (lihat `vo.md`) |
| Ganti adegan terlalu cepat | Rata-rata di atas 2 detik per adegan, kamera pelan |
| Hampir semua muka dan adegan tampak lurus dari depan, tidak seperti referensi | Tambah sudut nyerong: `nengok` di kepala, `serong` di badan, `Nyerong` di latar |
| Karakter digambar ulang jadi lebih realistis supaya mirip referensi | Ditolak. Karakter dan gaya lama tetap, cuma sudutnya yang ditambah |
| Tangan cacat: jari seperti sosis ditumpuk, jempol tidak jelas, pergelangan patah, mengepal padahal lagi ngelap | Pakai `tgn`: `genggam` (pegang batang), `tapak` (nekan, ngelap, istirahat di lutut), `bawah` (menyangga kertas, jempolnya digambar di atas kertas), `Tadah` di `src/kakiseribu/Tangan.tsx` (telapak menengadah). Zoom semua tangan di awal, tengah, dan akhir adegan sebelum kirim |
| Badan penuh berdiri nyerong atau bersila: kaki buntung, lutut kotak, siku benjol (ditolak dua kali) | Pakai setengah badan dekat (`Separo`, atau `Bust` + `Kepala nengok`), bagian bawah ditutup benda yang wajar: meja, pagar tanaman, kasur |
| Organ cacat: badan terpotong melayang, siku lancip, pergelangan kotak | Gambar badan sampai kaki, lihat tiap adegan yang ada orangnya di ukuran besar sebelum kirim |

Ditemukan sendiri di produksi final episode ini:
- Frame terakhir kepotong waktu digabung suara, jadi loop loncat satu frame. `mix.py` sekarang memakai panjang gambar. Tetap cek: jumlah frame file final = `FILM_FRAMES`, dan frame terakhir = frame 0.
- Lengan kelabang di warung kelihatan lepas dari badan dan garpunya cuma nempel. Lengan digambar di belakang badan, dan tiap alat ditutup jari yang menggenggam.
- Daun yang beterbangan menutup mata kaki seribu. Partikel digambar di belakang muka.

## Dari produksi 2Ddua (episode lebah)

Tercatat di skill 2Ddua sebagai koreksi pemilik yang sama, jadi berlaku juga di sini:
- **Kamera terlalu diam** membuat versi pertama ditolak. Geser dan zoom harus terasa, dan sudutnya beragam.
- **Badan tidak utuh** paling sering dikeluhkan: tangan buntung, siku patah, badan kepanjangan, tangan yang memegang alat tidak kelihatan. Zoom semua adegan yang ada orangnya.
- **VO per kalimat terdengar putus-putus dan datar.** Rekam per paragraf dengan arahan akting.
- **Terjemahan Inggris kata per kata.** Terjemahkan maksudnya.
- **Hashtag** harus tentang isi video, bukan shorts, reels, atau nama channel.

## Ditemukan sendiri waktu mengerjakan episode kucing

- Badan terpotong di frame pertama 12A dan 12B, padahal frame storyboard-nya bagus. Kamera yang bergeser lebar butuh ruang di kedua sisi.
- Kelopak mata beo berupa kotak yang keluar dari matanya. Kelopak harus dipotong ke bentuk mata; cek frame waktu kedip.
- Subtitle adegan lama terbawa beberapa frame ke adegan baru. Sudah ditangani di `src/kucing/Film.tsx`; contek dari situ.
- Klip `177-cat` terdengar seperti decitan dan `178-cat` seperti ayam. Yang benar kucing: `cat-1`, `cat-2`, `cat-3`. `monkey-1` agak mirip burung.
- Kain yang digambar ulang di atas selimut memakai `clipPath` meninggalkan garis rambut. Beri `opacity={0.999}` pada grupnya.
- Looping sempat selisih satu frame: waktu di adegan akhir `t = f - len + 1`, supaya frame terakhir tepat t = 0.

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
