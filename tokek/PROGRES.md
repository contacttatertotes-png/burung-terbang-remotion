# Progres: tokek (digigit jangan ditarik)

Centang hanya yang sudah dicek beneran, bukan yang baru dikerjakan.

## Tahap 1
- [x] Naskah dikunci, fakta dicek (penutup "Jadi lain kali ingat ya..." untuk loop, sesuai naskah pemilik)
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

- Naskah 12 baris dari pemilik, dipakai persis, tanpa pesan lain. Storyboard dan VO dulu, render penuh setelah disetujui.
- Loop: baris 12 nyambung ke baris 1 lewat satu gambar terus jalan (Halaman di Adegan.tsx): telunjuk goyang "ingat ya", lalu disamber tokek pas kata "digigit".
- Rekaman VO: 11, 12, 01, 02, 03 satu tarikan (PA), 04-07 (PB), 08-10 (PC), seed 5, 7, 101.
- Gambar tokek baru di src/tokek.tsx (samping, atas, depan, tangan close-up).
- VO: PA=7, PB=7 (04, 05), PD=11 (06, 07), PC=7. Total 49,8 detik, 30 adegan. "congkel" di detik 20,9 kebaca alat sebagai "congel" di semua rekaman termasuk yang direkam ulang, minta pemilik dengar.
- Watermark di adegan 18 (papan) dan 19 (kalender). Zoom 4,5 persen per detik, sambungan loop di gambar mulus.
- Menunggu persetujuan pemilik buat render penuh.
- "Vo aman": VO dikunci, jangan disentuh lagi.
- "Di beberapa yang ada manusia dan tokek perbandingannya nggak realistis, tokeknya kaya gede banget" (beres, dicek di 30 panel dan zoom): tokek asli 25-35 cm, orang 170 cm. Skala tokek = 0,2 x skala orang di SEMUA adegan. Kamera yang didekatkan.
- "Benerin yang menurut kamu kurang" (beres, dicek di panel dan zoom): gigitan samping kebanyakan (6, 14, 28 ganti sudut), pose 12 dan 24 mirip (24 jadi patung).
- Pemilik setuju ("Produksi"), lanjut render penuh.
- Final digabung dan dicek: petir detik 30 diturunin, bunyi mirip omongan di adegan 7 diganti.
- [x] Koreksi pemilik (setelah final): "scene akhir pas kakinya nempel di lantai kakinya kaya tidak pas ke lantai, kaya ngaplek". Telapak harus rata menapak lantai, berlaku di semua adegan tokek berdiri.
