# Progres: tokek (digigit jangan ditarik)

Centang hanya yang sudah dicek beneran, bukan yang baru dikerjakan.

## Tahap 1
- [ ] Naskah dikunci, fakta dicek (penutup "Jadi lain kali ingat ya..." untuk loop, sesuai naskah pemilik)
- [ ] VO suara pemilik dipilih dan dirakit (rakit_alami.py, rapikan_kata.py, lalu vo_gabung_loop.py, BUKAN vo_gabung.py)
- [ ] Semua adegan digambar, minimal lima angle, watermark di 2-3 adegan
- [ ] Dibandingkan berdampingan dengan referensi dan episode sebelumnya
- [ ] Semua orang di semua adegan di-zoom (tangan, siku, bahu, pinggul, kaki, mata)
- [ ] Terjemahan Inggris dibaca ulang
- [ ] Storyboard bernomor dan VO dikirim, tunggu persetujuan
- [ ] Disetujui pemilik

## Tahap 2
- [ ] SFX variatif, semua klip dicek bunyinya
- [ ] Render dan mix selesai
- [ ] Kamera diukur dan masuk target
- [ ] Lembar gambar video jadi dilihat sendiri
- [ ] Video, cover, dan caption dikirim bersama

## Koreksi pemilik
Format: nomor adegan, kata pemilik, status (belum / beres dan sudah dicek).

- Naskah 12 baris dari pemilik, dipakai persis, tanpa pesan lain. Storyboard dan VO dulu, render penuh setelah disetujui.
- Loop: baris 12 nyambung ke baris 1 lewat satu gambar terus jalan (Halaman di Adegan.tsx): telunjuk goyang "ingat ya", lalu disamber tokek pas kata "digigit".
- Rekaman VO: 11, 12, 01, 02, 03 satu tarikan (PA), 04-07 (PB), 08-10 (PC), seed 5, 7, 101.
- Gambar tokek baru di src/tokek.tsx (samping, atas, depan, tangan close-up).
