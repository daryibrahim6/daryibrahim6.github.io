// Proyek magang. Aturan brief mentor: tanpa data internal, data klien, kode sumber, kredensial, atau foto layar
// sistem internal; yang boleh: masalah, peran, stack, proses, pelajaran, hasil dalam angka, "atau demo data dummy".
// 11 Des 2026 (pilihan Dary): dua foto layar berdata uji fiktif ditampilkan, yaitu beranda publik dan dashboard klien.
// Panel admin tidak ditampilkan (paling dekat ke "sistem internal"), begitu juga dashboard konsultan karena data ujinya
// memakai nama tokoh publik sebagai nama klien.
// Angka dicek 6 Des 2026 dari CHANGELOG dan keluaran test. Jumlah commit dan nomor versi tidak ditampilkan lagi
// (9 Des 2026): angka kuantitas, bukan hasil, dan konsep git dibuang atas permintaan Dary.

export const proyek = {
  nama: "KonsulExpert",
  // 11 Des (izin mentor menyebut nama "sewajarnya"): disebut sebagai produk perusahaan yang ikut dikembangkan, bukan
  // produk milik sendiri; tanpa alamat server, data asli, kode sumber, atau detail keamanan.
  ringkas:
    "Marketplace konsultasi online yang dikembangkan tim PT BeOne Optima Solusi, dan saya ikut membangunnya selama magang. Klien mencari ahli, memilih jadwal, membayar, lalu bertemu lewat video call.",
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
  // Foto layar dari server uji lokal (data seed fiktif, tanpa email atau nomor asli), dikecilkan ke WebP 1200 dan 640 px.
  foto: [
    {
      src: "/proyek/beranda",
      alt: "Beranda KonsulExpert: judul Setiap masalah punya ahlinya, tombol Cari konsultan, dan kartu contoh konsultan dengan harga mulai Rp 250.000.",
      ket: "beranda publik",
    },
    {
      src: "/proyek/dashboard-klien",
      alt: "Dashboard klien KonsulExpert: sapaan Selamat sore, Budi, pengingat pembayaran yang belum selesai, dan ringkasan booking, konsultasi selesai, tugas, serta saldo dompet.",
      ket: "dashboard klien",
    },
  ],
  // Sketsa alur digambar sendiri dengan HTML dan CSS (melengkapi dua foto layar di atas).
  alur: ["Cari konsultan", "Pilih paket dan jadwal", "Bayar", "Sesi video", "Laporan dan ulasan"],
};
