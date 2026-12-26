# SFX dan mix

Pemilik pernah bilang SFX kurang variatif. Setelah diukur, video referensinya punya bunyi baru 0,6–1 kali per detik, latar suara tidak pernah kosong, dan bunyinya harfiah mengikuti gambar.

## Menyusun cues
Contoh lengkap: `audio/cues_ular.py`. File itu dijalankan `mix.py`, jadi `put`, `amb`, `P`, `W`, `nxt`, dan `T` sudah tersedia.
- `amb(klip, panel, db)`: satu latar per lokasi, beda antar lokasi.
- `put(klip, waktu, db, pan)`: `K` keras, `M` sedang, `L` pelan. `peak=True` menaruh puncak bunyi tepat di waktu itu.
- `W['4A:nyaplok']` = waktu kata, `P['4A']` = awal panel.
- Targetnya sekitar 2 bunyi per detik dan jarang mengulang klip yang sama. Sebar kiri-kanan mengikuti posisi benda.
- Bunyi keras jangan jatuh tepat di atas kata penting. Majukan sedikit, atau taruh di jeda.

## Pilih klip dengan bukti
Nama file bisa menipu: klip `hiss-*` terbaca sebagai angin atau cambuk, sedangkan `spray-1` justru terbaca sebagai desis ular. Cek dulu dengan `<py> scripts/tag_sfx.py <alat>/sfx '^(roar-|spray-)'`.

## Lisensi
Hanya klip CC0 dari tiga paket di `setup.sh`. Jangan membuat noise sintetis; setelah dikeraskan jadinya mendesis.

## Mix
`mix.py` mengatur VO (potong nada rendah 70 Hz, kompresor 2.5:1, sedikit kejernihan) dan menurunkan SFX otomatis saat ada suara. Target sekitar -8,5 LUFS dengan puncak di bawah -1,5 dBTP, hasil permintaan pemilik supaya VO lebih kencang. Panduan awalnya -9,5.
Kalau VO kurang maju, ubah `FXREL` (makin besar makin pelan SFX-nya) sebelum menaikkan `TARGET`. Lewat dari -8,5 limiter mulai merusak suara. Di episode lebah, -8,5 dengan VO per paragraf terdengar tertekan dan dipakai -14 (`TARGET, FXREL = -14.0, 7.5`). Kalau gejala itu muncul, turunkan `TARGET` dan sampaikan ke pemilik.
