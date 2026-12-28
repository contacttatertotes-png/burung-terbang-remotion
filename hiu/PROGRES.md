# Progres: hiu (hiu putih nggak boleh diam)

Centang hanya yang sudah dicek beneran, bukan yang baru dikerjakan.

## Tahap 1
- [x] Naskah dikunci, fakta dicek (penutup "Makanya jangan heran..." untuk loop, sesuai naskah pemilik)
- [x] VO suara pemilik dipilih dan dirakit (rakit_alami.py, rapikan_kata.py, lalu vo_gabung_loop.py, BUKAN vo_gabung.py)
- [x] Semua adegan digambar, minimal lima angle, watermark di 2-3 adegan
- [x] Dibandingkan berdampingan dengan referensi dan episode sebelumnya
- [x] Semua orang di semua adegan di-zoom (tangan, siku, bahu, pinggul, kaki, mata)
- [x] Terjemahan Inggris dibaca ulang
- [x] Storyboard bernomor dan VO dikirim, tunggu persetujuan
- [x] Disetujui pemilik

## Tahap 2
- [x] SFX variatif, semua klip dicek bunyinya
- [x] Render dan mix selesai
- [x] Kamera diukur dan masuk target
- [x] Lembar gambar video jadi dilihat sendiri
- [x] Video, cover, dan caption dikirim bersama

## Koreksi pemilik
Format: nomor adegan, kata pemilik, status (belum / beres dan sudah dicek).

- Naskah 12 baris dari pemilik, dipakai persis. Pesannya "Produksi": storyboard dan VO dulu, render penuh setelah disetujui.
- Loop: baris 12 "Makanya jangan heran..." nyambung ke baris 1 "Kalau hiu putih berhenti berenang". Satu gambar terus jalan (Halaman di Adegan.tsx).
- Fakta: "ikut arus" kurang pas, hiu putih yang direkam sambil istirahat berenang pelan MELAWAN arus. Kasih tahu pemilik, naskah tetap punya dia.
- Rekaman VO: 11, 12, 01, 02 satu tarikan (PA), 03-07 (PB), 08-10 (PC).
- VO: PA=5 PB=7 PC=101 lewat audio/rakit_alami.py, total 47,9 detik, 27 adegan, rata-rata 1,77 detik. Watermark di 2B dan 10A. "gimana" di baris 08 agak lebur, minta pemilik dengar detik 31.
- Menunggu persetujuan pemilik, termasuk "ikut arus" tetap atau diganti "melawan arus".
- Adegan 4, "ikan lain diem aja santai melayang, di vo pas ngomong diem kayanya kurang jelas" (beres, diperiksa di rekaman dan gambar jadinya): rekam ulang PA.
- "Benerin yang menurut kamu kurang" (beres, diperiksa di rekaman dan gambar jadinya): "gimana" di baris 08 lebur, adegan 2 kependekan, hiu dari depan kebanyakan, kaca pembesar nggak membesarkan, adegan 20 dan 21 mirip, jaring kurang jelas, "ikut arus" jadi "melawan arus" (fakta). Rekaman lama di kerja/para_lama.
- VO sekarang gabungan kerja/clean/pG: 11,12,01 seed 5 lama; 02 seed 5 baru; 03-07 seed 7 lama; 08,09 seed 7 baru; 10 seed 101 lama. Total 49,4 detik, 27 adegan. "diam" 0,34 detik dan ada jeda 0,38 detik sesudahnya.
- Menunggu persetujuan pemilik buat render penuh.
- Pemilik setuju ("Ok aman produksi"), lanjut render penuh.
- Video jadi: 49,4 detik, 168 bunyi (162 jenis), -14,1 LUFS. Ujung sirip hiu martil yang ngintip di adegan 13 dan tanda tanya yang nempel ekor di adegan 11 sudah dirender ulang (tambal.sh).
