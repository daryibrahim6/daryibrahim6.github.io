// Semua teks pribadi ada di sini supaya mudah diubah tanpa menyentuh komponen.
// Sumber: jawaban Dary lewat pilihan ganda 6 Des 2026, portfolio lama (Feb 2026), dan laporan magang.

export const profil = {
  nama: "Dary Ibrahim Akram",
  // Ditulis untuk perekrut supaya tetap berlaku sesudah magang selesai; jabatan resmi magang ada di `peranMagang`.
  peran: "Fullstack Developer",
  peranMagang: "Fullstack Developer Intern",
  // Kalimat sikap berukuran besar di pembuka "Tentang saya" (ide dari hellomomo.co, ditulis sendiri).
  sikap: "Belum dites, belum selesai.",
  // Tulisan di balik polaroid (easter egg: foto bisa dibalik). Ide "hari pertama lawan hari terakhir" dari brief mentor.
  balikFoto: ["1 Juli 2026: hari pertama.", "12 Desember 2026: hari terakhir.", "Di antaranya: 6 bab di bawah."],
  kalimatSatu:
    "Senang mengurai masalah rumit jadi langkah kecil, lalu membuktikan setiap langkahnya dengan test.",
  // Potongan kalimatSatu yang diberi stabilo di Hero. Harus persis bagian dari kalimatSatu; bila tidak, tanpa stabilo.
  sorot: "membuktikan setiap langkahnya dengan test",
  kampus: "Politeknik Negeri Indramayu",
  prodi: "D4 Sistem Informasi Kota Cerdas",
  perusahaan: "PT BeOne Optima Solusi",
  periodeMagang: "1 Juli sampai 12 Desember 2026",
  // Foto diri wajib di Hero (brief mentor). Berkas public/foto-diri.webp: foto pilihan Dary, diganti 13 Des ke versi
  // yang matanya menatap kamera; dikecilkan ke 512x640 (4:5, dua kali ukuran tampil) tanpa metadata, plus ukuran 800
  // dan 1000 untuk layar lebar dan foto-bulat.webp untuk Kontak. Bila null, Hero menampilkan inisial.
  foto: "/foto-diri.webp" as string | null,
  kontak: {
    email: "daryibrahimakram@gmail.com",
    linkedin: "https://www.linkedin.com/in/dary-ibrahim-akram/",
    github: "https://github.com/daryibrahim6",
  },
};

// Bagian "Tentang saya". Ditulis apa adanya; jangan menambah klaim yang tidak bisa Dary jelaskan saat demo.
export const tentang = {
  latar: [
    "Mahasiswa D4 Sistem Informasi Kota Cerdas di Politeknik Negeri Indramayu sejak 2023.",
    "Sebelum magang, lebih banyak di sisi tampilan: membangun web dengan React dan Next.js, memimpin tim kecil untuk DonorDermayu (sistem alur kerja donor darah PMI Indramayu), dan mencoba computer vision (deteksi helm dengan YOLOv8).",
  ],
  kenapaProgramming:
    "Saya memilih programming karena senang memecahkan masalah. Masalah yang rumit saya urai jadi langkah-langkah kecil; rasanya seperti teka-teki, bedanya jawabannya bisa langsung dipakai orang.",
  minat: ["Sistem web yang dipakai banyak orang", "Pengujian otomatis", "Keamanan aplikasi", "Aksesibilitas"],
};
