# Aturan produksi Sato Means Animal

Alur lengkap, script, dan template ada di skill `2dsatu` (`.claude/skills/2dsatu/`). Pakai itu untuk setiap episode baru.

- **Watermark:** logo `public/brand/logo-sato.jpg` jadi bagian dari gambar (`src/ular/Watermark.tsx`), misalnya papan gantung, kalender, pigura, atau tulisan di baju. Bukan overlay di pojok. Tidak harus muncul terus.
- **Subtitle:** dua baris lewat `src/ular/Subtitle.tsx`, atas Indonesia (putih), bawah Inggris (kuning pucat). Tanpa tanda baca.
- **Lokasi:** ganti-ganti selama sesuai skrip.
- **Gambar:** semua orisinal, digambar dari kode. Jangan ambil aset dari video referensi.
- **Alur:** kirim storyboard, VO, dan daftar kekurangan dulu. Tunggu persetujuan sebelum membenahi atau render penuh.
- **Suara pemilik:** privat. Jangan commit atau unggah rekaman referensi. Rekamannya cuma ada di skill `2dsatu` di akun pemilik, bukan di repo. Jangan jalankan VoxCPM2 bersamaan dengan Remotion.
- **Cover:** composition `UlarCover` (`src/ular/Cover.tsx`). Logo putih kiri atas, tiga baris judul Poppins 800 di tengah (baris 2 kuning), subjek besar di bawahnya. Tanda baca boleh di cover.
- **Caption:** 50 sampai 100 karakter di luar hashtag, plus 5 hashtag. Tanpa emoji.
- **Sebelum mulai:** baca `references/kesalahan.md` dan `references/referensi.md` di skill `2dsatu`. Koreksi baru dari pemilik langsung ditulis di file ini.
- **VO:** rekam per paragraf dengan arahan akting, bukan per kalimat.
- **Kamera dan badan:** kamera harus terasa hidup, sudut beragam, dan tangan atau badan orang tidak boleh terpotong.
- **Bahan pribadi:** video referensi, panduan VO, dan contoh jadi cuma ada di skill akun pemilik. Jangan commit.
- **Kirim skill:** format `.skill`, bukan `.zip`.
- **Volume:** VO disetel sama dengan 2Ddua, -14 LUFS (`mix.py`), puncak di bawah -1,5 dBTP.
- **Looping:** video dibuat looping. Frame terakhir sama persis dengan frame pertama (posisi, ekspresi, kamera), ekor VO pendek, dan suara latarnya nyambung.
- **Badan nyatu:** orang dan binatang tidak boleh kelihatan sambungannya (bahu, leher, paha, sayap). Gambar lewat `src/kucing/tubuh.tsx`: tinta semua bagian dulu, baru isinya. Gaya tetap garis tinta tebal 2Dsatu.
- **Badan transparan:** pakai `src/kucing/Tembus.tsx`. Siluet polos dengan garis tepi terang, ciri muka sangat redup, organ paling depan tanpa ditimpa apa pun. Jangan tumpuk badan setengah transparan di atas organ.
- **Efek merah bahaya:** tiap episode ada, 2 sampai 3 kali di momen puncak (`Bahaya` di `src/kucing/Shots.tsx`): seluruh layar jadi merah, berdenyut, guncang sedikit.
- **Pose:** arah kaki dan badan harus cocok dengan arah hadap tokoh. Hindari sudut dari atas dan jongkok yang badannya jadi gepeng. Cek pose satu-satu sebelum dikirim.
- **VO kata "ngeong":** tulis dengan ejaan bunyi di teks VO dan dengarkan ulang, jangan cuma percaya pengenal suara.
- **Tempo potongan:** jangan ganti adegan terlalu cepat, penonton bisa pusing. Rata-rata di atas 2 detik per adegan, sekitar 17 adegan untuk 43 detik, gerak kamera pelan. Gabungkan beberapa potongan kalimat dalam satu adegan yang isinya berubah.
- **Gaya karakter:** pakai karakter dan gaya 2Dsatu yang lama (`src/ular/Man.tsx`, `src/kucing/`). Pernah dicoba gambar ulang lebih realistis dan ditolak. Yang ditiru dari referensi: sudut nyerong. Kepala pakai `nengok`, badan pakai `serong`, tembok dan lantai pakai `Nyerong` di `src/kakiseribu/Shots.tsx`.
- **Badan penuh:** hindari orang bersila atau berdiri penuh kalau posenya nyerong. Pakai setengah badan di balik meja atau pagar (contoh `S6` dan `S8` di `src/kakiseribu/Shots.tsx`).
- **Tangan:** jenisnya harus cocok dengan yang dikerjakan (`genggam`, `tapak`, `bawah`, `Tadah`). Zoom semua tangan satu-satu sebelum storyboard dikirim.
- **VO jangan pecah:** arahan akting tidak berteriak, dan pilih take dengan angka `MENTOK` kecil dari `vo_para.py cek`.
- **Rangka orang:** pakai `Setengah` di `src/tongseng/Orang.tsx`: badan ramping, lengan keluar dari bahu, dua ruas dengan siku bulat. Jangan pakai `Bust` lebar lalu lengannya ditempel di dada, hasilnya badan kegedean dan tangan kelihatan cacat. Bagian bawah badan selalu ketutup meja, sofa, atau pagar.
- **Suara hewan utama:** harus jelas kedengeran sepanjang episode, bukan cuma tempelan. Ratakan dulu volumenya (contoh `_rata` di `audio/cues_lalat.py`), karena rekaman aslinya sering naik turun, lalu ukur di adegan yang penting.
- **Karakter hewan jangan dipakai ulang:** tiap episode hewannya digambar baru (bentuk kepala, mata, badan, ekor), walaupun jenis hewannya sama. Contoh: kucing gembul di `src/oren/Kucing.tsx`, bukan kucing dari `src/kucing/`. Gaya garis tebal 2Dsatu tetap.
