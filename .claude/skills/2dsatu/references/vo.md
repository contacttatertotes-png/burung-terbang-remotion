# VO suara pemilik (VoxCPM2)

## Per paragraf (cara yang dipakai)

Episode ular direkam per kalimat. Setelah itu pemilik menilai cara itu putus-putus dan datar, jadi sekarang satu paragraf sekali rekam.

1. Tulis `kerja/<ep>/para.json`: `{"P1":{"baris":["01","02"],"gaya":"animated storyteller, dramatic, wide pitch variation, emphasizes key words","teks":"..."}}`. `teks` sama persis dengan baris-barisnya; tanda baca boleh ditambah untuk mengatur jeda dan tekanan. Semua baris terpakai, berurutan. `gaya` disesuaikan isi: tegang, mengejek, menjelaskan, hangat.
2. `<py> scripts/vo_para.py gen kerja/<ep> <owner_v2.wav> 7,42,101` (background, sekitar 1 menit per paragraf)
3. `<py> scripts/vo_para.py cek kerja/<ep> 7,42,101`
4. `<py> scripts/vo_rakit.py kerja/<ep> vF P1=101 P2=7 ...` memilih take dan menulis `pick.json`. Jeda di atas 0,24 detik dipendekkan; suaranya tidak disentuh.
5. `join_vo.py` seperti biasa. Kalau ada `para.json`, jeda tambahan cuma dipasang antar paragraf.

`beda` harus kosong. `ekspresi` makin besar makin hidup (episode lebah sekitar 14, narator referensi 16–21). `f0` antar paragraf berdekatan.
Teriakan pendek dan pertanyaan penutup direkam bareng kalimat sebelumnya, supaya emosinya nyambung.

### Suara pecah
Pemilik pernah menolak VO yang "kaya pecah". Penyebabnya arahan akting yang berteriak ("urgent", "sharp warning", "tense countdown") dan banyak tanda seru: suaranya mentok batas model dan puncaknya rata. Tulis `natural clear speech, relaxed medium volume` di `gaya`, dan pilih take dengan `MENTOK` sekecil mungkin (keluar dari `cek`, di atas sekitar 12 jangan dipakai).

### Kata yang dibaca aneh
Bunyi hewan dan kata tidak baku ("ngeong", "meong", "ngerontgen") sering dibaca terlalu cepat atau melompat nadanya, walaupun `beda` kosong. Pengenal suara tidak menangkap ini.
- Tulis dengan ejaan bunyi hanya di `para.json`: `ngéong`, `Méong`. Cadangan yang juga terbaca jelas: `ngeyong`. `lines.txt` tetap ejaan asli.
- Ukur kata itu: lamanya minimal sekitar 0,28 detik, dan nadanya dekat dengan `f0` paragrafnya. Di episode kucing, take yang ditolak 0,22 detik dengan nada 204 Hz di paragraf 164 Hz; yang disetujui 0,28 detik dengan nada 126 di paragraf 131.
- Kirim satu cadangan ejaan lain ke pemilik kalau ragu.

### Nada antar paragraf
Pilih kumpulan take yang `f0`-nya paling berdekatan, bukan take terbaik satu per satu. Episode kucing yang disetujui: 129, 136, 141, 146, 131.
Setiap paragraf boleh memakai seed atau ejaan berbeda; taruh hasil `cek`-nya sebagai `clean/p<nama>` lalu pilih dengan `P1=<nama>`.

## Per kalimat (cara lama, untuk mengulang episode ular)
1. `<py> scripts/gen_vo.py kerja/<ep> <owner_v2.wav> 42,7` (background; sekitar 20–30 detik per baris di CPU 4 inti).
2. `<py> scripts/qa_vo.py kerja/<ep> s42 s7`
3. Pilih take per baris di `kerja/<ep>/pick.json`: `{"default":"s42","04":"s7","jeda":{"04":0.4}}`

## Setelan yang dikunci
Style "VO Seru" sudah ada di `gen_vo.py`. cfg 2.0, 10 langkah (per paragraf 16), tanpa denoise, tanpa normalize. Variasi ekspresi diatur lewat style atau tanda baca naskah, bukan rekaman baru.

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
