# SFX dan mix

Pemilik pernah bilang SFX kurang variatif. Setelah diukur, video referensinya punya bunyi baru 0,6–1 kali per detik, latar suara tidak pernah kosong, dan bunyinya harfiah mengikuti gambar.

## Menyusun cues
Contoh lengkap: `audio/cues_kucing.py` (118 bunyi, 100 jenis) dan `audio/cues_ular.py`. File itu dijalankan `mix.py`, jadi `put`, `amb`, `P`, `W`, `nxt`, dan `T` sudah tersedia.
- `amb(klip, panel, db)`: satu latar per lokasi, beda antar lokasi.
- `put(klip, waktu, db, pan)`: `K` keras, `M` sedang, `L` pelan. `peak=True` menaruh puncak bunyi tepat di waktu itu.
- `W['4A:nyaplok']` = waktu kata, `P['4A']` = awal panel.
- Targetnya sekitar 2 bunyi per detik dan jarang mengulang klip yang sama. Sebar kiri-kanan mengikuti posisi benda.
- Bunyi keras jangan jatuh tepat di atas kata penting. Majukan sedikit, atau taruh di jeda.

## Pilih klip dengan bukti
Yang ketahuan salah di episode kaki seribu: `squish-3` seperti bebek, `creak1` seperti klakson, `breath-2` kaget (napas lega pakai `breath-3`), `drip-1` baru menetes di detik 4,3 (pakai `off=4.3`). Suara kaki serangga: rangkaian `writing-*-tick` dan `tick_00*`, lihat `langkah()` di `audio/cues_kakiseribu.py`.

Nama file bisa menipu: klip `hiss-*` terbaca sebagai angin atau cambuk, sedangkan `spray-1` justru terbaca sebagai desis ular. Cek dulu dengan `<py> scripts/tag_sfx.py <alat>/sfx '^(roar-|spray-)'`. Jangan jalankan bersamaan dengan render, jadi sangat lambat.

## Lisensi
Hanya klip CC0 dari tiga paket di `setup.sh`. Jangan membuat noise sintetis; setelah dikeraskan jadinya mendesis.

## Mix
`mix.py` mengatur VO (potong nada rendah 70 Hz, kompresor 2.5:1, sedikit kejernihan) dan menurunkan SFX otomatis saat ada suara. Target -14 LUFS, puncak di bawah -1,5 dBTP, sama dengan 2ddua (permintaan pemilik di episode kucing). Target lama -8,5 bikin suara tertekan, jangan dipakai lagi.
Kalau VO kurang maju, naikkan `FXREL` (sekarang 7,5; makin besar makin pelan SFX-nya), bukan `TARGET`.

## Looping
Latar 13C dan 1A harus satu klip yang menyambung: `off` di adegan terakhir = `off` di adegan pertama dikurangi lama adegan terakhir, tanpa fade di ujung file. Contohnya di `audio/cues_kucing.py`.
