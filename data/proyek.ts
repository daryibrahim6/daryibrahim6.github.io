import type { Bahasa } from "./isi";

// Proyek magang. Aturan brief mentor: tanpa data internal, data klien, kode sumber, kredensial, atau foto layar
// sistem internal; yang boleh: masalah, peran, stack, proses, pelajaran, hasil dalam angka, "atau demo data dummy".
// 11 Des 2026 (pilihan Dary): dua foto layar berdata uji fiktif ditampilkan, yaitu beranda publik dan dashboard klien.
// Panel admin tidak ditampilkan (paling dekat ke "sistem internal"), begitu juga dashboard konsultan karena data ujinya
// memakai nama tokoh publik sebagai nama klien.
// Angka dicek 6 Des 2026 dari CHANGELOG dan keluaran test. Jumlah commit dan nomor versi tidak ditampilkan lagi
// (9 Des 2026): angka kuantitas, bukan hasil, dan konsep git dibuang atas permintaan Dary.
// 14 Des 2026 (pilihan Dary "testing disebut sekali saja"): cara kerja tidak lagi dua langkah bernama test, dan angka
// test digabung jadi satu hasil; angka race condition dari minggu 13 (data/perjalanan.ts) menggantikan tempatnya.

export type Proyek = {
  nama: string;
  ringkas: string;
  // Satu masalah per peran pengguna; `siapa` ditampilkan sebagai label tulisan tangan.
  masalah: { siapa: string; isi: string }[];
  peran: string[];
  stack: { grup: string; isi: string[] }[];
  proses: { langkah: string; isi: string }[];
  hasil: { angka: string; label: string }[];
  // Foto layar dari server uji lokal (data seed fiktif, tanpa email atau nomor asli), dikecilkan ke WebP 1200 dan 640 px.
  foto: { src: string; alt: string; ket: string }[];
  // Sketsa alur digambar sendiri dengan HTML dan CSS (melengkapi dua foto layar).
  alur: string[];
};

export const proyek: Record<Bahasa, Proyek> = {
  id: {
    nama: "marketplace konsultasi online",
    // 11 Des (izin mentor menyebut nama "sewajarnya"): disebut sebagai produk perusahaan yang ikut dikembangkan, bukan
    // produk milik sendiri; tanpa alamat server, data asli, kode sumber, atau detail keamanan.
    // 14 Des (pilihan Dary): nama dan logo produk tidak ditampilkan karena brand belum final. Judul memakai jenis
    // produknya, dan logo di foto layar ditutup warna latar.
    ringkas:
      "Dikembangkan tim PT BeOne Optima Solusi, dan saya ikut membangunnya selama magang. Klien mencari ahli, memilih jadwal, membayar, lalu bertemu lewat video call.",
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
      "Fullstack Developer Intern: ikut mengerjakan desain alur, database, API, dan tampilan sampai rilis.",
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
      { langkah: "Pahami", isi: "Satu alur dipelajari dari sisi pengguna dan kode; setiap temuan dicatat dengan prioritas P0 (uang, data, akses) sampai P2." },
      { langkah: "Kerjakan", isi: "Fitur atau perbaikan dikerjakan dari database dan API sampai tampilan, lalu pola yang sama dicari di bagian lain aplikasi." },
      { langkah: "Uji", isi: "Dicek dengan unit test dan test end-to-end sebelum diajukan." },
      { langkah: "Review", isi: "Setiap perubahan masuk lewat merge request yang direview dan di-merge mentor." },
      { langkah: "Rilis", isi: "Catatan rilis per peran ditulis, lalu aplikasi dicek ulang di server sesudah deploy." },
    ],
    hasil: [
      { angka: "23", label: "alur aplikasi diaudit ulang secara berkala" },
      { angka: "12", label: "temuan race condition di alur uang diperbaiki" },
      { angka: "4.700+", label: "unit test, ditambah 1.000+ skenario end-to-end" },
    ],
    foto: [
      {
        src: "/proyek/beranda",
        alt: "Beranda aplikasi: judul Setiap masalah punya ahlinya, tombol Cari konsultan, dan kartu contoh konsultan dengan harga mulai Rp 250.000.",
        ket: "beranda publik",
      },
      {
        src: "/proyek/dashboard-klien",
        alt: "Dashboard klien: sapaan Selamat sore, Budi, pengingat pembayaran yang belum selesai, dan ringkasan booking, konsultasi selesai, tugas, serta saldo dompet.",
        ket: "dashboard klien",
      },
    ],
    alur: ["Cari konsultan", "Pilih paket dan jadwal", "Bayar", "Sesi video", "Laporan dan ulasan"],
  },
  en: {
    nama: "an online consultation marketplace",
    ringkas:
      "Developed by the PT BeOne Optima Solusi team. I worked on it during my internship. Clients find an expert, choose a schedule, pay, and then meet over a video call.",
    masalah: [
      {
        siapa: "Client",
        isi: "People who need a psychologist, tax consultant, or legal consultant find it hard to compare experts, prices, and open hours in one place.",
      },
      {
        siapa: "Consultant",
        isi: "Needs one way to manage schedules, receive payments, and run sessions without switching between apps.",
      },
      {
        siapa: "Admin",
        isi: "Has to verify consultants, settle session issues, and pay out funds with a record that can be checked.",
      },
    ],
    peran: [
      "Fullstack Developer Intern: worked on flow design, database, API, and UI through to release.",
      "Wrote documents for my mentor and the next developers: blueprint, data flow diagrams (DFD), test checklist, and handover notes.",
    ],
    stack: [
      { grup: "App", isi: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"] },
      { grup: "Data", isi: ["PostgreSQL", "Prisma ORM"] },
      { grup: "Realtime and sessions", isi: ["Socket.IO", "Jitsi (video call)"] },
      { grup: "Payments", isi: ["Duitku (sandbox)", "idempotent webhooks"] },
      { grup: "Quality", isi: ["Vitest", "Playwright", "axe-core", "ESLint"] },
      { grup: "Release", isi: ["GitLab CI/CD", "Docker"] },
    ],
    proses: [
      { langkah: "Understand", isi: "Go through one flow as a user and in the code; log each finding with a priority from P0 (money, data, access) to P2." },
      { langkah: "Build", isi: "Build the feature or fix from the database and API to the screen, then look for the same pattern in other parts of the app." },
      { langkah: "Test", isi: "Check it with unit tests and end-to-end tests before submitting it." },
      { langkah: "Review", isi: "Every change goes in through a merge request that my mentor reviews and merges." },
      { langkah: "Release", isi: "Write release notes per user role, then check the app again on the server after deploy." },
    ],
    hasil: [
      { angka: "23", label: "app flows audited again at regular intervals" },
      { angka: "12", label: "race condition findings fixed in payment flows" },
      { angka: "4,700+", label: "unit tests, plus 1,000+ end-to-end scenarios" },
    ],
    foto: [
      {
        src: "/proyek/beranda",
        alt: "Home page of the app, in Indonesian: the headline Setiap masalah punya ahlinya (every problem has its expert), a Cari konsultan (find a consultant) button, and sample consultant cards with prices from Rp 250,000.",
        ket: "public home page",
      },
      {
        src: "/proyek/dashboard-klien",
        alt: "Client dashboard, in Indonesian: the greeting Selamat sore, Budi (good afternoon, Budi), a reminder about an unfinished payment, and a summary of bookings, finished consultations, tasks, and wallet balance.",
        ket: "client dashboard",
      },
    ],
    alur: ["Find a consultant", "Choose a package and time", "Pay", "Video session", "Report and review"],
  },
};
