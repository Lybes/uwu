# Website Anniversary 365 Hari

## Struktur
- `js/config.js` — SEMUA isi: nama, tanggal, timeline, surat, kuis, daftar foto, lagu. Ini yang sering kamu edit.
- `js/app.js` — logika (hitung hari, bola foto, kuis). Biasanya tidak perlu disentuh.
- `css/style.css` — tampilan. Warna ada di bagian paling atas (`--rose`, `--bg`, dst).
- `assets/photos/` — foto. `assets/music/` — taruh MP3 di sini.
- `index.html` — kerangka halaman.
- `build.py` — menggabungkan semuanya jadi satu file `dist/anniversary.html`.

## Cara edit
1. Edit `js/config.js`, simpan.
2. Buka `index.html` di browser untuk melihat hasilnya.

## Tambah foto
Salin foto ke `assets/photos/`, lalu tambahkan satu baris di `photos` dalam `config.js`:
`"assets/photos/nama-foto.jpg",`. Perkecil dulu fotonya (sisi terpanjang sekitar 900 px) supaya ringan.

## Tambah lagu
Salin MP3 ke `assets/music/lagu.mp3`, lalu isi `music: { file: "assets/music/lagu.mp3" }`.

## Jadikan satu file
Jalankan `python build.py`. Hasilnya `dist/anniversary.html`.
