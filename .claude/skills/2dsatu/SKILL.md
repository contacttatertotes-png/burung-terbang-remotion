---
name: 2dsatu
description: 2Dsatu, alur produksi lengkap video animasi 2D vertikal channel "Sato Means Animal" (YouTube Shorts dan FB Pro), dari naskah sampai siap upload. Mencakup gambar SVG orisinal di Remotion, VO suara clone pemilik lewat VoxCPM2, storyboard, subtitle dua bahasa, SFX CC0, mix, cover, dan caption plus hashtag. Pakai skill ini setiap kali pemilik channel mengirim naskah atau ide konten hewan, atau menyebut 2Dsatu, 2D satu, Sato Means Animal, "bikin konten kayak yang ular", storyboard, VO, subtitle, SFX, cover, atau caption untuk channel ini, walaupun nama skill tidak disebut dan walaupun yang diminta cuma satu bagian.
---

# 2Dsatu

Bikin video 2D vertikal 1080x1920, 30 fps, sekitar 45–60 detik. Contohnya di `assets/template/src/`: `kakiseribu/` (paling baru, patokan sudut nyerong, tempo tenang, bentuk tangan, dan setengah badan), `kucing/` (badan nyatu, badan transparan, efek merah, looping), dan `ular/` (perlengkapan dasar). Balas pemilik pakai bahasa Indonesia santai (gw/lu), singkat, dan tanpa istilah teknis yang tidak perlu.

## Sebelum mulai

Baca ini di setiap episode, walaupun yang diminta cuma satu bagian. Pemilik minta hasilnya konsisten dan kesalahan lama tidak terulang.
1. `references/kesalahan.md`: semua koreksi pemilik dan kesalahan yang pernah terjadi.
2. `references/referensi.md`: gaya tiga video referensi beserta angkanya. Lalu lihat `assets/referensi/lembar-*.jpg` dan `assets/contoh-jadi/lembar-*.jpg` dengan mata sendiri.
3. `CLAUDE.md` project, yang bisa berisi koreksi lebih baru dari skill ini.

Setelah episode selesai, catat koreksi baru dengan cara di akhir `kesalahan.md`.

## Aturan pemilik

Ini hasil koreksi langsung dari pemilik. Kalau pesan terbarunya bertentangan, ikuti pesan terbaru dan catat perubahannya di `CLAUDE.md` project.

- **Persetujuan dulu.** Kirim storyboard, VO, dan daftar kekurangan menurut lu sendiri. Jangan membenahi kekurangan itu dan jangan render penuh sebelum disetujui. Pemilik mau memutuskan dulu apa yang diubah.
- **Gambar orisinal dari kode.** Konten dimonetisasi, jadi jangan ambil gambar, potongan video, atau suara dari video referensi. Referensi cuma untuk gaya.
- **Lokasi ganti-ganti** selama sesuai naskah, supaya penonton tidak bosan.
- **Watermark jadi bagian adegan:** papan gantung, kalender, pigura, tulisan di baju, dan sejenisnya. Bukan tempelan di pojok, tidak harus selalu muncul. Taruh di 2–3 adegan yang tampil minimal 2 detik.
- **Subtitle dua baris:** atas Indonesia, bawah Inggris, tanpa tanda baca. Tanda hubung kata ulang dan apostrof Inggris tetap, karena itu ejaan.
- **Gaya karakter jangan diganti.** Gambar ulang yang lebih realistis pernah ditolak. Kemiripan dengan referensi dikejar lewat sudut nyerong: `nengok` di kepala, `serong` di badan, `Nyerong` di latar.
- **Tempo tenang:** rata-rata di atas 2 detik per adegan, kamera pelan, supaya penonton tidak pusing.
- **Orang setengah badan,** bagian bawah ditutup meja, pagar, atau kasur. Badan penuh nyerong dan bersila sudah dua kali ditolak. Bentuk tangan harus cocok dengan yang dikerjakan, dan semua tangan di-zoom sebelum kirim.
- **Cover:** logo putih kiri atas, tiga baris judul di tengah (baris 2 kuning), subjek besar di bawahnya. Tanda baca boleh.
- **Caption:** 50–100 karakter di luar hashtag, tanpa emoji, plus 5 hashtag tentang isi video (bukan shorts, reels, atau nama channel). Hitung karakternya pakai kode, jangan dikira-kira.
- **Badan karakter utuh dan nyatu:** bahu, leher, paha, dan sayap tidak boleh kelihatan sambungannya, untuk orang maupun binatang. Pakai `src/kucing/tubuh.tsx`. Tangan, ekor, dan badan tidak terpotong pinggir layar, dan arah badan cocok dengan arah hadapnya.
- **Looping:** frame terakhir sama persis dengan frame pertama, ekor VO pendek (`"ekor": 0.8` di `pick.json`), latar suaranya menyambung.
- **Efek merah bahaya** 2–3 kali per episode di momen puncak: seluruh layar jadi merah, berdenyut, guncang sedikit.
- **Isi badan (otak, tenggorokan, dan lainnya)** ditunjukkan dengan karakternya sendiri yang jadi transparan, bukan gambar anatomi terpisah.
- **Volume** sama dengan 2ddua: -14 LUFS. `mix.py` sudah disetel.
- **Tanpa musik**, kecuali pemilik minta.
- **SFX variatif**, mengikuti gerakan, dan VO tetap paling depan.

## Suara pemilik itu privat

Rekaman referensi ada di `assets/suara/owner_v2.wav` pada skill yang tersimpan di akun pemilik, atas izin pemilik supaya tidak perlu upload ulang. Salinan skill di repo sengaja tidak punya file itu. Urutan mencari: folder skill ini, lalu `find / -name '*owner_v2.wav' -not -path '/proc/*'` (skill akun biasanya di `~/.claude/skills/`), lalu upload sesi. Kalau tetap tidak ada, minta pemilik upload file yang sama; jangan minta rekaman baru.

Folder `assets/referensi/` dan `assets/contoh-jadi/` juga cuma ada di skill akun pemilik: isinya video orang lain, bahan pribadi, dan suara pemilik. Jangan masuk repo.

Jangan commit, unggah, atau membagikan rekaman itu, dan jangan mengolahnya (denoise, loudnorm, limit). Hasil VO juga tidak masuk repo. Kalau membungkus ulang skill ini, ikutkan rekamannya hanya di file yang dikirim langsung ke pemilik. Skill ini cuma untuk channel milik pemilik suara itu sendiri.

## Siapkan project

1. Kalau repo sudah punya `src/ular/`, pakai itu. Kalau belum, salin isi `assets/template/` ke folder project lalu `npm install`.
2. Baca `CLAUDE.md` project kalau ada.
3. Pasang alat audio di luar repo: `bash <skill>/scripts/setup.sh <alat>`. Jalankan di background karena unduhannya besar. Butuh akses ke `huggingface.co` dan `us.aws.cdn.hf.co`; kalau ditolak jaringan, minta pemilik mengizinkan host itu.
4. Siapkan folder kerja `kerja/<episode>/` (tidak ikut commit).

Semua script dijalankan dari folder project. `<py>` = `<alat>/env/bin/python`, dan set `HF_HOME=<alat>/hf HF_HUB_OFFLINE=1` setelah alat terpasang.

## Tahap 1: storyboard dan VO

VO dan gambar bisa dikerjakan berselang, tapi **jangan jalankan VoxCPM2 bersamaan dengan Remotion atau Chrome**: VoxCPM2 makan sekitar 12 GB RAM dan mesin bisa mati. Selama VO jalan, tulis kode gambar.

1. **Naskah.** Pakai teks pemilik persis, satu baris per kalimat: `kerja/<ep>/lines.txt` berisi `01<TAB>teks`. Kalau ada fakta yang berisiko salah (medis, keselamatan), bilang ke pemilik, jangan diam-diam diubah.
2. **VO.** Baca `references/vo.md`. Rekam per paragraf.
3. **Adegan.** Baca `references/gambar.md`. Buat `src/<ep>/` berisi `boardData.ts`, `Shots*.tsx`, `Board.tsx`, `Film.tsx`, `Cover.tsx` dengan mencontoh `src/kakiseribu/`, dan daftarkan komposisinya di `src/Root.tsx`. Pakai ulang perlengkapan dari `src/ular/` dan `src/kucing/`. Selama VO jalan, tokoh bisa dilihat tanpa Chrome dengan `pratinjau.sh` (cara di `references/gambar.md`).
4. **Kunci waktu ke kata.** `bash <skill>/scripts/dump_board.sh src/<ep>/boardData.ts kerja/<ep>` lalu `<py> <skill>/scripts/join_vo.py kerja/<ep> src/<ep>/filmData.ts`. Cek tiap potongan subtitle cocok dengan kata di kanannya.
5. **Render panel dan PDF.** `bash <skill>/scripts/storyboard.sh kerja/<ep> <CompStoryboard> "<Judul>" out/storyboard-<ep>.pdf`. Lihat sendiri `kerja/<ep>/hal*.jpg`, zoom tiap tokoh, dan perbaiki yang jelas rusak.
6. **Kirim** PDF, preview VO (`ffmpeg -i kerja/<ep>/vo.wav -b:a 192k out/vo_<ep>.mp3`), dan daftar kekurangan bernomor, yang terpenting di atas. Tutup dengan satu pertanyaan persetujuan, lalu berhenti.

## Tahap 2: setelah disetujui

1. Benahi yang disetujui. Cek dengan `stills.js`, termasuk frame tepat sebelum dan sesudah potongan adegan.
2. Kunci gerakan penting ke kata lewat `HIT` di `filmData.ts` (contoh: gigitan jatuh di kata "nyaplok").
3. Susun SFX. Baca `references/suara.md`, tulis `audio/cues_<ep>.py` mencontoh `audio/cues_kakiseribu.py`.
4. `bash <skill>/scripts/final.sh kerja/<ep> <Comp> audio/cues_<ep>.py out/<ep>-final.mp4 <alat>` di background. Kalau cuma audio yang berubah, awali dengan `REMIX=1`.
5. Cek: jalankan `<py> <skill>/scripts/ukur_gerak.py out/<ep>-final.mp4` dan bandingkan dengan tabel di `references/referensi.md`, lihat `kerja/<ep>/cek*.jpg`, pastikan tidak ada frame hitam, beku, atau senyap, lalu jalankan `cek_audio.py` untuk memastikan semua kata masih terdengar di atas SFX.
6. Kirim videonya. Sebut detik yang perlu didengar pemilik, karena lu cuma bisa mengukur suara, tidak bisa mendengarnya.
7. Buat cover (`npx remotion still src/index.ts <CompCover> out/cover-<ep>.png`) dan caption.
8. Commit kode kalau project pakai git. Video, VO, dan folder kerja tidak ikut.

## Daftar cek sebelum kirim gambar

- Subtitle terbaca di semua adegan dan tidak menimpa subjek.
- Subjek utama ada di atas y 1330. Sepertiga bawah layar tertutup judul dan tombol Shorts.
- Subtitle tidak muncul satu frame lebih awal dari gambarnya.
- Rambut tidak menembus kerudung, helm, atau peci. Tangan yang memegang alat kelihatan.
- Karakter beda benar-benar beda muka. Yang jalan, kakinya melangkah.
- Semua adegan yang ada orangnya sudah di-zoom: tidak ada tangan buntung atau siku patah.
- Isi gambar cocok dengan katanya, termasuk jumlah orang.
- Sudut frame tidak bocor di shot miring.
- Frame pertama dan terakhir tiap adegan juga dilihat, bukan cuma frame storyboard: di situ badan paling sering terpotong karena kamera bergeser.
- Tidak ada garis atau tonjolan di bahu, leher, dan paha.
- Frame terakhir film sama dengan frame 0 (bandingkan dua `remotion still` dengan `ffmpeg -lavfi ssim`, harus 1.0).
