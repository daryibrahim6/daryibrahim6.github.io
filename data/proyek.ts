// Proyek magang. Aturan brief mentor: tanpa data internal, data klien, kode sumber, kredensial, atau foto layar
// sistem kantor. Yang boleh: masalah, peran, stack, proses, pelajaran, dan hasil dalam angka.
// Angka dicek 6 Des 2026 dari CHANGELOG dan keluaran test. Jumlah commit dan nomor versi tidak ditampilkan lagi
// (9 Des 2026): angka kuantitas, bukan hasil, dan konsep git dibuang atas permintaan Dary.

export const proyek = {
  nama: "KonsulExpert",
  ringkas: "Marketplace konsultasi online: klien mencari ahli, memilih jadwal, membayar, lalu bertemu lewat video call.",
  // Satu masalah per peran pengguna; `siapa` ditampilkan sebagai label tulisan tangan.
  masalah: [
    {
      siapa: "Klien",
      isi: "Orang yang butuh psikolog, konsultan pajak, atau konsultan hukum sulit membandingkan ahli, harga, dan jam kosong di satu tempat.",
    },
    {
      siapa: "Konsultan",
      isi: "Butuh cara mengatur jadwal, menerima pembayaran, dan menjalankan sesi tanpa berpindah-pindah aplikasi.",
    },
    {
      siapa: "Admin",
      isi: "Harus bisa memverifikasi konsultan, menengahi masalah sesi, dan mencairkan dana dengan jejak yang bisa diperiksa.",
    },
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
    { angka: "23", label: "alur aplikasi diaudit ulang secara berkala" },
    { angka: "4.700+", label: "unit test (Vitest)" },
    { angka: "1.000+", label: "skenario end-to-end (Playwright)" },
  ],
  // Sketsa alur digambar sendiri dengan HTML dan CSS, bukan foto layar aplikasi (aturan brief mentor).
  alur: ["Cari konsultan", "Pilih paket dan jadwal", "Bayar", "Sesi video", "Laporan dan ulasan"],
};
