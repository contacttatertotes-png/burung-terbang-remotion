# Progres: kapibara dan buaya

Centang hanya yang sudah dicek beneran, bukan yang baru dikerjakan.

## Tahap 1
- [x] Naskah dikunci, fakta dicek (penutup "eh..." untuk loop, bukan pertanyaan, sesuai naskah pemilik)
- [x] VO suara pemilik dipilih dan dirakit (P1=42 P2=101 P3=7 P4=101 P5=101; pakai audio/rapikan_kata.py lalu audio/vo_gabung_loop.py, BUKAN vo_gabung.py)
- [x] Semua adegan digambar, minimal lima angle, watermark di 2 adegan (3 badan perahu, 17 papan)
- [x] Dibandingkan berdampingan dengan referensi dan episode lebah
- [x] Semua orang di semua adegan di-zoom (tangan, siku, bahu, pinggul, kaki, mata)
- [x] Terjemahan Inggris dibaca ulang
- [ ] Storyboard bernomor dan VO dikirim
- [ ] Disetujui pemilik

## Tahap 2
- [ ] SFX variatif, semua klip dicek bunyinya
- [ ] Render dan mix selesai
- [ ] Kamera diukur dan masuk target
- [ ] Lembar gambar video jadi dilihat sendiri
- [ ] Video, cover, dan caption dikirim bersama

## Koreksi pemilik
Format: nomor adegan, kata pemilik, status (belum / beres dan sudah dicek).

- Naskah 13 baris dari pemilik, dipakai persis. "Produksi ini. SB DAN VO DULU." Jangan render video dulu.
- "di bikin looping ya. Pastiin smooh loopingnya": baris 13 nyambung ke baris 1 (VO satu tarikan napas, gambar frame terakhir = frame pertama, suara latar juga harus nyambung waktu mix). Penutupnya "eh..." bukan pertanyaan, itu maunya pemilik.
- Cara kerja loop: `Belokan` di Adegan.tsx dipakai adegan 28 (13B) dan adegan 1 (1A), waktunya disambung lewat AKHIR. Waktu mix: SFX jangan fade in/out di ujung, ambience dan ekor bunyi harus nyambung ke awal, panjang audio pas 1128 frame. Cek beda frame 1127 ke 0 harus setara frame biasa.
- "Vo aman": VO DIKUNCI, jangan diubah.
- Adegan 8 "dagu/mulutnya kaya gak nyambung": SUDAH
- Adegan 10 "makan ikan tapi ikannya diluar mulut": SUDAH
- Adegan 26 dan 11 "orang ama perahunya aneh" (4 dan 5 pakai perahu sama, ikut diganti): SUDAH
- Adegan 12 "kapibaranya kecilin lagi terus di atas badan buaya, kaya lagi naik buaya": SUDAH
- "benerin yg menurut kamu kurang": latar sungai bervariasi, adegan 14 dan 18 kependekan, pengantin Betawi: SUDAH
- Adegan jadi 27 (14 dan 15 lama digabung): nomor lama 16-28 sekarang 15-27. Pengantin Betawi di adegan 17. Loop: adegan 27 ke 1.
