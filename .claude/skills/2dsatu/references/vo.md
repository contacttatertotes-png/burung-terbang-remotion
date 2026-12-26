# VO suara pemilik (VoxCPM2)

## Urutan
1. `<py> scripts/gen_vo.py kerja/<ep> <owner_v2.wav> 42,7` (background; sekitar 20–30 detik per baris di CPU 4 inti).
2. `<py> scripts/qa_vo.py kerja/<ep> s42 s7`
3. Pilih take per baris di `kerja/<ep>/pick.json`: `{"default":"s42","04":"s7","jeda":{"04":0.4}}`

## Setelan yang dikunci
Style "VO Seru" sudah ada di `gen_vo.py`. cfg 2.0, 10 langkah, tanpa denoise, tanpa normalize. Variasi ekspresi diatur lewat style atau tanda baca naskah, bukan rekaman baru.

## Cara memilih take
- `beda` harus kosong. Ejaan setara (misalnya "ke gigit") boleh, kata yang berubah tidak.
- `f0` antar baris berdekatan. Dalam episode ular baris lain sekitar 120–190 Hz, dan dua baris di 192 dan 226 Hz terasa meloncat. Kalau ada yang loncat, ulangi baris itu saja: `gen_vo.py ... 19,101,5,23 04,12`.
- `ekor_mentah` di bawah 0.1 artinya ujung kata mungkin terpotong. Lihat apakah energinya turun halus sebelum dipakai.

## Jeda
Setelah baris 1: 0,5 detik. Baris lain 0,20–0,40 (bawaan 0,25). Jangan mempercepat atau melambatkan suara; atur durasi lewat jeda saja.

## Masalah yang pernah muncul
- Unduhan model macet: `HF_HUB_DISABLE_XET=1`.
- Error `jit.script`: pakai torch 2.11.0, bukan yang lebih baru.
- Model terunduh sebagian membuat generate gagal: ulangi `setup.sh`.
