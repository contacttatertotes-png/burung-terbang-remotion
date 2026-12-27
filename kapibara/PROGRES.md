# Progres: kapibara dan buaya

Centang hanya yang sudah dicek beneran, bukan yang baru dikerjakan.

## Tahap 1
- [x] Naskah dikunci, fakta dicek (penutup "eh..." untuk loop, bukan pertanyaan, sesuai naskah pemilik)
- [x] VO suara pemilik dipilih dan dirakit (P1=42 P2=101 P3=7 P4=101 P5=101; pakai audio/rapikan_kata.py lalu audio/vo_gabung_loop.py, BUKAN vo_gabung.py)
- [x] Semua adegan digambar, minimal lima angle, watermark di 2 adegan (3 badan perahu, 17 papan)
- [x] Dibandingkan berdampingan dengan referensi dan episode lebah
- [x] Semua orang di semua adegan di-zoom (tangan, siku, bahu, pinggul, kaki, mata)
- [x] Terjemahan Inggris dibaca ulang
- [x] Storyboard bernomor dan VO dikirim
- [x] Disetujui pemilik

## Tahap 2
- [x] SFX variatif, semua klip dicek bunyinya
- [x] Render dan mix selesai
- [x] Kamera diukur dan masuk target
- [x] Lembar gambar video jadi dilihat sendiri
- [x] Video, cover, dan caption dikirim bersama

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
- Adegan 17 "masa cowo sama cowo yg nikah, ganti": pengantin wanita harus jelas perempuan (muka, rambut, badan, baju): SUDAH
- Adegan 26 "masih aneh": jangan sudut dari belakang lagi, ganti sudut samping kayak adegan 3, dua orang ada di perahu: SUDAH
- "benerin yg menurut km kurang": baju pengantin lengan panjang, cek kecepatan kamera: SUDAH
- Ukuran draf: kamera pas target, tapi objek kurang gerak (tengah 1%, target 4-7%). Napas, goyang pohon, perahu ombak, daun jatuh ditambah: SUDAH
- Gerakan objek sekarang diukur pakai `bash ukur.sh <skill>` (draf kecil, 1 menit) sebelum storyboard dikirim.
- Logo di badan perahu ada di adegan 3 dan 26, papan di 17.
- Storyboard disetujui ("Produksi"). Tahap 2 jalan: film.sh, audio/cues.py baru, mix nyambung ujung ke awal.
- Mix episode loop: `audio/mix_loop.py` (bukan mix.py skill), cek dulu pakai `audio/cek_cues.py`. Adegan 18 dan 20 dirapikan di tahap final (moncong betina ketutup, air belang): SUDAH
