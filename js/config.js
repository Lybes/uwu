/* =====================================================================
   config.js — SEMUA ISI WEBSITE ADA DI SINI.
   Ubah teks, tanggal, foto, surat, dan kuis di file ini saja.
   Aturan: jaga tanda kutip "..." dan koma di akhir tiap baris.
   ===================================================================== */
const CONFIG = {

  /* ---------- Nama & tanggal ---------- */
  couple: { him: "Dzaki", her: "Gyvana" },
  dates: {
    start: "2025-12-07T00:00:00+07:00",      // awal hitung hari (jadian), zona WIB
    range: "7 Desember 2025 – 7 Desember 2026"
  },

  /* ---------- Layar pembuka (tombol "Buka kado") ---------- */
  gate: {
    date: "7 Desember 2026",
    title: "Ada sesuatu\nuntukmu, Gyvana",     // \n = baris baru
    note: "Nyalakan suara ya, biar lengkap.",
    button: "Buka kado ♥"
  },

  /* ---------- Bagian paling atas ---------- */
  hero: {
    badge: "365",
    title: "Happy 365 Days, sayang",
    hint: "Gulir ke bawah, ada cerita kita ↓",
    photo: "assets/photos/couple.jpg",
    photoAlt: "Dzaki dan Gyvana berswafoto"
  },

  /* ---------- Judul tiap bagian ---------- */
  text: {
    counter:  { title: "Sudah selama ini bersama", sub: "Dihitung sejak 7 Desember 2025, dan angkanya terus bertambah." },
    timeline: { title: "Perjalanan kita",          sub: "Dari secangkir kopi sampai hari ini." },
    globe:    { title: "Dunia kecil kita",         sub: "Putar bola ini dengan jarimu, lalu sentuh sebuah foto untuk melihatnya lebih dekat." },
    letter:   { title: "Surat untukmu",            sub: "Ada pesan kecil yang sudah lama ingin kusampaikan.", open: "Buka surat", close: "Tutup surat" },
    quiz:     { title: "Seberapa kenal kita?",     sub: "Lima pertanyaan tentang kita berdua. Ayo jawab!" },
    footer: "Dibuat dengan cinta, 7 Desember 2026 ♥",
    todoLabel: "edit di config.js → events"
  },

  /* ---------- Timeline ----------
     photo: opsional. todo: true menampilkan label "belum diisi". */
  events: [
    { date: "29 November 2025", title: "First date",
      text: "Kopi Wonomakmur, Karangannyar. Awal dari semuanya.",
      photo: "assets/photos/couple.jpg" },
    { date: "7 Desember 2025", title: "Resmi jadian",
      text: "Delapan hari setelah first date, kita memutuskan untuk jalan bareng." },
    { date: "24 Maret 2026", title: "Foto Boot Pertama", todo: false,
      text: "Pertama kali kita foto boot dan di hari ini aku bener bener happy bisa ngenterin kamu ke solo", 
      photo: "assets/photos/fotoboo.jpeg"},
    { date: "11 Juli 2026", title: "Salah satu momen luar biasa", todo: false,
      text: "Moment paling luarbiasa sih pas kita kemalang, dan aku makasih banget iku pertamakali juga aku liat napis iso se exsited itu.",
      photo: "assets/photos/moment luarbiasa.jpeg" },
    { date: "7 Desember 2026", title: "365 hari",
      text: "Satu tahun penuh. Terima kasih sudah bertahan dan tumbuh bareng." }
  ],

  /* ---------- Bola foto ----------
     Taruh foto di assets/photos/ lalu tulis namanya di sini.
     Orientasi (tegak/mendatar) dikenali otomatis. */
  globe: { speed: 0.2, tilt: -13 },            // speed: 0 = tidak berputar sendiri
  photos: [
    "assets/photos/couple.jpg",
    "assets/photos/solo.jpg",
    "assets/photos/foto-01.jpg",
    "assets/photos/foto-02.jpg",
    "assets/photos/foto-03.jpg",
    "assets/photos/foto-04.jpg",
    "assets/photos/foto-05.jpg",
    "assets/photos/foto-06.jpg",
    "assets/photos/foto-07.jpg",
    "assets/photos/foto-08.jpg",
    "assets/photos/foto-09.jpg",
    "assets/photos/foto-10.jpg",
    "assets/photos/foto-11.jpg",
    "assets/photos/foto-12.jpg",
    "assets/photos/foto-13.jpg",
    "assets/photos/fotoboo.jpeg",
    "assets/photos/image.jpeg",
    "assets/photos/moment luarbiasa.jpeg"
  ],

  /* ---------- Surat ---------- */
  letter: {
    to: "Untuk Gyvana Hafizah Syan,",
    paragraphs: [
      "Hari ini genap 365 hari sejak kita resmi bersama. Rasanya baru kemarin kita kenal, canggung, malu-malu, dan sama-sama belum tahu bakal sejauh ini.",
      "Terima kasih sudah jadi orang yang mau dengerin keluh kesah ku, yang bikin hari biasa terasa spesial. Terima kasih juga sudah sabar sama aku di hari-hari yang tidak mudah.",
      "[Tulis di sini hal yang paling kamu syukuri darinya, satu kebiasaan kecilnya yang kamu suka, dan harapanmu untuk tahun kedua.]",
      "Semoga 365 hari ini cuma pembuka. Aku masih ingin lihat kamu tertawa di banyak hari berikutnya."
    ],
    sign: "Dari yang selalu sayang kamu,\nDzaki Lybes Novma"
  },

  /* ---------- Kuis ----------
     answer = nomor jawaban benar, dihitung dari 0 (0 = pilihan pertama).
     ok = pesan saat jawaban benar. Jumlah soal bebas. */
  quiz: {
    questions: [
      { q: "Di mana first date kita?",
        options: ["Kopi Wonomakmur, Karangannyar", "Alun-alun Magetan", "Telaga Sarangan", "Bioskop"],
        answer: 0, ok: "Benar! Tempat segalanya dimulai." },
      { q: "Kapan first date kita?",
        options: ["15 November 2025", "29 November 2025", "1 Desember 2025", "7 Desember 2025"],
        answer: 1, ok: "Tepat sekali!" },
      { q: "Kapan kita resmi jadian?",
        options: ["29 November 2025", "1 Desember 2025", "7 Desember 2025", "14 Februari 2026"],
        answer: 2, ok: "Betul, 7 Desember 2025." },
      { q: "Hari ini kita sudah bersama berapa hari?",
        options: ["300 hari", "365 hari", "400 hari", "1.000 hari"],
        answer: 1, ok: "Satu tahun penuh!" },
      { q: "Siapa yang paling sayang di antara kita?",
        options: ["Dzaki", "Gyvana", "Dua-duanya sama besar"],
        answer: 2, ok: "Jawaban paling aman dan paling benar." }
    ],
    // [skor minimal, pesan] — urutkan dari kecil ke besar
    results: [
      [0, "Hmm, ayo ingat-ingat lagi kenangan kita!"],
      [3, "Lumayan! Masih ada yang terlewat."],
      [5, "Sempurna! Kita memang saling kenal."]
    ],
    wrong: "Hampir! Jawaban yang benar sudah ditandai hijau.",
    closing: "Apa pun skornya, kamu tetap juara di hatiku.",
    labels: { question: "Pertanyaan", of: "dari", next: "Lanjut", finish: "Lihat hasil", again: "Main lagi" }
  },

  /* ---------- Lagu ----------
     Taruh file MP3 di assets/music/ lalu isi nama filenya. Kosongkan "" jika tanpa lagu. */
  music: { file: "assets/music/Nadhif Basalamah - kota ini tak sama tanpamu.mp3" }
};
