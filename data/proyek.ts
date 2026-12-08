// Proyek magang. Aturan brief mentor: tanpa data internal, data klien, kode sumber, kredensial, atau foto layar
// sistem kantor. Yang boleh: masalah, peran, stack, proses, pelajaran, dan hasil dalam angka.
// Angka dicek 6 Des 2026 dari riwayat git, CHANGELOG, dan keluaran test; versi dan commit dicek ulang 8 Des 2026.
import { totalCommit } from "./perjalanan";

// Versi terakhir yang dirilis ke server dev (0.3.28, 7 Des 2026). Satu sumber untuk Hero dan bagian Proyek.
export const versiTerakhir = "0.3.28";

export const proyek = {
  nama: "KonsulExpert",
  ringkas: "Marketplace konsultasi online: klien mencari ahli, memilih jadwal, membayar, lalu bertemu lewat video call.",
  masalah: [
    "Orang yang butuh psikolog, konsultan pajak, atau konsultan hukum sulit membandingkan ahli, harga, dan jam kosong di satu tempat.",
    "Konsultan butuh cara mengatur jadwal, menerima pembayaran, dan menjalankan sesi tanpa berpindah-pindah aplikasi.",
    "Admin harus bisa memverifikasi konsultan, menengahi masalah sesi, dan mencairkan dana dengan jejak yang bisa diperiksa.",
  ],
  peran: [
    "Fullstack Developer Intern: dari desain alur, database, API, tampilan, sampai test dan rilis.",
    "Setiap perubahan masuk lewat merge request yang direview dan di-merge mentor.",
    "Menulis dokumen untuk mentor dan pengembang berikutnya: blueprint, alur data (DFD), checklist test, dan catatan serah terima.",
  ],
  stack: [
    { grup: "Aplikasi", isi: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"] },
    { grup: "Data", isi: ["PostgreSQL", "Prisma ORM"] },
    { grup: "Realtime dan sesi", isi: ["Socket.IO", "Jitsi (video call)"] },
    { grup: "Pembayaran", isi: ["Duitku (sandbox)", "webhook idempoten"] },
    { grup: "Kualitas", isi: ["Vitest", "Playwright", "axe-core", "ESLint"] },
    { grup: "Rilis", isi: ["GitLab CI/CD", "Docker"] },
  ],
  proses: [
    { langkah: "Bedah", isi: "Satu alur dibedah dari sudut pengguna dan kode; setiap temuan dicatat dengan prioritas P0 (uang, data, akses) sampai P2." },
    { langkah: "Test merah", isi: "Sebelum memperbaiki bug, tulis test yang gagal karena bug itu." },
    { langkah: "Perbaiki", isi: "Perbaikan sekecil mungkin, lalu cari pola yang sama di seluruh aplikasi dan pasang penjaga otomatis." },
    { langkah: "Test hijau", isi: "Unit test, test database, dan test end-to-end lulus; baru sesudah itu merge request dibuat." },
    { langkah: "Rilis", isi: "Versi naik, catatan rilis per peran ditulis, mentor review dan merge, lalu dicek ulang di server." },
  ],
  hasil: [
    { angka: totalCommit.toLocaleString("id-ID"), label: "commit selama magang" },
    { angka: `0.2.1 → ${versiTerakhir}`, label: "rilis bertahap lewat merge request" },
    { angka: "23", label: "alur aplikasi diaudit ulang berkala" },
    { angka: "4.700+", label: "unit test (Vitest)" },
    { angka: "1.000+", label: "skenario end-to-end (Playwright)" },
    { angka: "3", label: "peran pengguna: klien, konsultan, admin" },
  ],
  // Diagram alur dibuat sendiri dengan HTML dan CSS, bukan foto layar aplikasi.
  alur: ["Cari konsultan", "Pilih paket dan jadwal", "Bayar", "Sesi video", "Laporan dan ulasan"],
};
