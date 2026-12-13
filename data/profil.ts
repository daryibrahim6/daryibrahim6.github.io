import type { Bahasa } from "./isi";

// Semua teks pribadi ada di sini supaya mudah diubah tanpa menyentuh komponen.
// Sumber: jawaban Dary lewat pilihan ganda 6 Des 2026, portfolio lama (Feb 2026), dan laporan magang.
// 14 Des 2026 (pilihan Dary): versi Inggris di /en. Yang sama di kedua bahasa ada di `profil`; teks per bahasa ada di
// `teksProfil` dan `tentang`. Gaya teks: polos, fakta yang bisa dibuktikan, tanpa kata besar (permintaan Dary 14 Des).

export const profil = {
  nama: "Dary Ibrahim Akram",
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

export type TeksProfil = {
  // Ditulis untuk perekrut supaya tetap berlaku sesudah magang selesai; jabatan resmi magang ada di `peranMagang`.
  peran: string;
  peranMagang: string;
  // Kalimat besar di pembuka "Tentang saya". 14 Des (pilihan Dary): "Belum dites, belum selesai." diganti kalimat diri
  // pilihan Dary, karena testing bukan identitas utamanya.
  sikap: string;
  // Tulisan di balik polaroid (easter egg: foto bisa dibalik). Ide "hari pertama lawan hari terakhir" dari brief mentor.
  balikFoto: string[];
  // Kalimat pembuka di Hero. 14 Des (pilihan Dary "testing disebut sekali saja, kalimat pembuka diganti"): diambil dari
  // jawaban Dary bahwa yang paling ia nikmati adalah belajar hal baru.
  kalimatSatu: string;
  // Potongan kalimatSatu yang diberi stabilo di Hero. Harus persis bagian dari kalimatSatu; bila tidak, tanpa stabilo.
  sorot: string;
  kampus: string;
  prodi: string;
  perusahaan: string;
  periodeMagang: string;
};

export const teksProfil: Record<Bahasa, TeksProfil> = {
  id: {
    peran: "Fullstack Developer",
    peranMagang: "Fullstack Developer Intern",
    sikap: "Saya membuat aplikasi web dari basis data sampai tampilan.",
    balikFoto: ["1 Juli 2026: hari pertama.", "12 Desember 2026: hari terakhir.", "Di antaranya: 6 bab di bawah."],
    kalimatSatu: "Mahasiswa Sistem Informasi di Politeknik Negeri Indramayu yang senang belajar hal baru.",
    sorot: "senang belajar hal baru",
    kampus: "Politeknik Negeri Indramayu",
    prodi: "D4 Sistem Informasi Kota Cerdas",
    perusahaan: "PT BeOne Optima Solusi",
    periodeMagang: "1 Juli sampai 12 Desember 2026",
  },
  en: {
    peran: "Fullstack Developer",
    peranMagang: "Fullstack Developer Intern",
    sikap: "I build web apps from the database to the screen.",
    balikFoto: ["July 1, 2026: first day.", "December 12, 2026: last day.", "In between: the 6 chapters below."],
    kalimatSatu: "Information Systems student at Politeknik Negeri Indramayu who likes learning new things.",
    sorot: "likes learning new things",
    kampus: "Politeknik Negeri Indramayu",
    prodi: "Smart City Information Systems (D4, applied bachelor's degree)",
    perusahaan: "PT BeOne Optima Solusi",
    periodeMagang: "July 1 to December 12, 2026",
  },
};

type Tentang = {
  latar: string[];
  kenapaProgramming: string;
  minat: string[];
};

// Bagian "Tentang saya". Ditulis apa adanya; jangan menambah klaim yang tidak bisa Dary jelaskan saat demo.
// 14 Des: minat "Pengujian otomatis" diganti "Belajar teknologi baru" (jawaban Dary: yang paling dinikmati adalah
// belajar hal baru; testing cukup disebut sekali, di daftar skill).
export const tentang: Record<Bahasa, Tentang> = {
  id: {
    latar: [
      "Mahasiswa D4 Sistem Informasi Kota Cerdas di Politeknik Negeri Indramayu sejak 2023.",
      "Sebelum magang, lebih banyak di sisi tampilan: membangun web dengan React dan Next.js, memimpin tim kecil untuk DonorDermayu (sistem alur kerja donor darah PMI Indramayu), dan mencoba computer vision (deteksi helm dengan YOLOv8).",
    ],
    kenapaProgramming:
      "Saya memilih programming karena senang memecahkan masalah. Masalah yang rumit saya urai jadi langkah-langkah kecil; rasanya seperti teka-teki, bedanya jawabannya bisa langsung dipakai orang.",
    minat: ["Sistem web yang dipakai banyak orang", "Belajar teknologi baru", "Keamanan aplikasi", "Aksesibilitas"],
  },
  en: {
    latar: [
      "Smart City Information Systems student (D4, applied bachelor's degree) at Politeknik Negeri Indramayu since 2023.",
      "Before the internship I worked mostly on the front end: building websites with React and Next.js, leading a small team on DonorDermayu (a blood donation workflow system for PMI Indramayu), and trying computer vision (helmet detection with YOLOv8).",
    ],
    kenapaProgramming:
      "I chose programming because I like solving problems. I break a hard problem into small steps. It feels like a puzzle, except people can use the answer right away.",
    minat: ["Web systems used by many people", "Learning new technology", "Application security", "Accessibility"],
  },
};
