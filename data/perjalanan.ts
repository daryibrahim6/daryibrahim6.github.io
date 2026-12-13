import type { Bahasa } from "./isi";

// Catatan magang per minggu (24 minggu, 1 Juli sampai 11 Desember 2026).
// - `pesan`: ringkasan laporan kegiatan mingguan yang sudah ditandatangani pembimbing industri.
// - `pelajaran`: kegagalan nyata minggu itu dan apa yang dipelajari (brief mentor: cerita juga kegagalannya).
// Konsep git (jumlah commit, jenis commit, nomor rilis) dibuang 9 Des 2026 atas permintaan Dary.
// 14 Des 2026: teks Inggris ditulis berdampingan dengan teks Indonesia per minggu, supaya saat satu diubah yang lain
// ikut terlihat. `bulan` berupa nomor bulan; nama bulan per bahasa ada di data/isi.ts.

type Teks = Record<Bahasa, string>;
export type Bulan = 7 | 8 | 9 | 10 | 11 | 12;

export type Minggu = {
  ke: number;
  bulan: Bulan;
  tanggal: Teks;
  pesan: Teks;
  pelajaran?: Teks;
};

export const perjalanan: Minggu[] = [
  {
    ke: 1,
    bulan: 7,
    tanggal: { id: "1-3 Jul", en: "Jul 1-3" },
    pesan: {
      id: "onboarding, membaca blueprint dan aturan proyek, kerangka dashboard, booking, dan jadwal konsultan",
      en: "onboarding, reading the blueprint and project rules, first version of the dashboard, booking, and consultant schedule",
    },
  },
  {
    ke: 2,
    bulan: 7,
    tanggal: { id: "6-10 Jul", en: "Jul 6-10" },
    pesan: {
      id: "pembayaran Duitku (sandbox), email notifikasi, 241 unit test dan 20 test end-to-end pertama",
      en: "Duitku payments (sandbox), notification emails, the first 241 unit tests and 20 end-to-end tests",
    },
  },
  {
    ke: 3,
    bulan: 7,
    tanggal: { id: "13-17 Jul", en: "Jul 13-17" },
    pesan: {
      id: "verifikasi email, tampilan autentikasi baru, nama produk menjadi KonsulExpert, pipeline CI pertama",
      en: "email verification, new sign-in screens, the product renamed to KonsulExpert, first CI pipeline",
    },
  },
  {
    ke: 4,
    bulan: 7,
    tanggal: { id: "20-24 Jul", en: "Jul 20-24" },
    pesan: {
      id: "build di CI gagal karena butuh database; build dipisah dari database, data diambil saat aplikasi jalan",
      en: "the CI build failed because it needed a database; the build was separated from the database, and data is loaded while the app runs",
    },
    pelajaran: {
      id: "Build yang bergantung pada database membuat deploy rapuh. Pisahkan langkah build dari data.",
      en: "A build that depends on the database makes deploys fragile. Keep the build step separate from data.",
    },
  },
  {
    ke: 5,
    bulan: 7,
    tanggal: { id: "27-31 Jul", en: "Jul 27-31" },
    pesan: {
      id: "audit alur admin dan notifikasi, uji kegunaan dari sisi pengguna, 15+ temuan tampilan diperbaiki",
      en: "audit of the admin and notification flows, usability checks from the user's side, 15+ UI findings fixed",
    },
  },
  {
    ke: 6,
    bulan: 8,
    tanggal: { id: "3-7 Agu", en: "Aug 3-7" },
    pesan: {
      id: "24 celah fungsi ditutup; aksesibilitas: label tombol, gerak dikurangi, kerangka memuat",
      en: "24 functional gaps closed; accessibility: button labels, reduced motion, loading skeletons",
    },
  },
  {
    ke: 7,
    bulan: 8,
    tanggal: { id: "10-14 Agu", en: "Aug 10-14" },
    pesan: {
      id: "audit kesiapan produksi (transaksi, idempotensi, pemindaian keamanan) dan endpoint kesehatan aplikasi",
      en: "production readiness audit (transactions, idempotency, security scans) and an app health endpoint",
    },
  },
  {
    ke: 8,
    bulan: 8,
    tanggal: { id: "17-21 Agu", en: "Aug 17-21" },
    pesan: {
      id: "kualifikasi konsultan dan wizard ketersediaan; audit dashboard konsultan dengan 25 temuan",
      en: "consultant qualifications and an availability wizard; consultant dashboard audit with 25 findings",
    },
  },
  {
    ke: 9,
    bulan: 8,
    tanggal: { id: "24-28 Agu", en: "Aug 24-28" },
    pesan: {
      id: "integrasi mitra psikotes dengan tanda tangan HMAC dan voucher; halaman publik stabil saat build",
      en: "integration with a psychological test partner using HMAC signatures and vouchers; public pages stable at build time",
    },
  },
  {
    ke: 10,
    bulan: 9,
    tanggal: { id: "31 Agu-4 Sep", en: "Aug 31-Sep 4" },
    pesan: {
      id: "konfigurasi lingkungan, zona waktu Jakarta, Docker, dan cadangan koneksi realtime untuk staging",
      en: "environment configuration, Jakarta time zone, Docker, and a fallback for the realtime connection on staging",
    },
    pelajaran: {
      id: "Galat di staging sering berasal dari konfigurasi, bukan kode. Validasi konfigurasi saat aplikasi mulai.",
      en: "Errors on staging often come from configuration, not code. Validate the configuration when the app starts.",
    },
  },
  {
    ke: 11,
    bulan: 9,
    tanggal: { id: "7-11 Sep", en: "Sep 7-11" },
    pesan: {
      id: "re-audit 23 alur aplikasi, matriks cakupan test, reset password dengan OTP lewat WhatsApp",
      en: "re-audit of 23 app flows, test coverage matrix, password reset with a one-time code over WhatsApp",
    },
  },
  {
    ke: 12,
    bulan: 9,
    tanggal: { id: "14-18 Sep", en: "Sep 14-18" },
    pesan: {
      id: "kontras warna di 73 berkas lewat pemindai axe-core; sesi: konsultan tidak hadir berujung refund",
      en: "color contrast fixed in 73 files with the axe-core scanner; sessions: a consultant no-show ends in a refund",
    },
  },
  {
    ke: 13,
    bulan: 9,
    tanggal: { id: "21-25 Sep", en: "Sep 21-25" },
    pesan: {
      id: "12 temuan race condition di alur uang diperbaiki; ESLint 122 galat jadi 0; celah kritis ditutup lewat pembaruan Next.js",
      en: "12 race condition findings fixed in payment flows; ESLint errors from 122 to 0; a critical vulnerability closed by updating Next.js",
    },
    pelajaran: {
      id: "Dua pembayaran yang datang bersamaan bisa sama-sama lolos. Uang butuh transaksi database dan kunci, bukan sekadar pengecekan biasa.",
      en: "Two payments that arrive at the same time can both get through. Money needs database transactions and locks, not just a normal check.",
    },
  },
  {
    ke: 14,
    bulan: 10,
    tanggal: { id: "28 Sep-2 Okt", en: "Sep 28-Oct 2" },
    pesan: {
      id: "Docker multi-stage, header keamanan, npm audit 0 temuan, 1.623 peringatan ESLint jadi 0, video promo aplikasi",
      en: "multi-stage Docker build, security headers, npm audit at 0 findings, ESLint warnings from 1,623 to 0, an app promo video",
    },
  },
  {
    ke: 15,
    bulan: 10,
    tanggal: { id: "5-9 Okt", en: "Oct 5-9" },
    pesan: {
      id: "re-audit versi 3 untuk 23 alur; desain ulang beranda dan halaman detail konsultan",
      en: "third round of re-audits for 23 flows; redesign of the home page and the consultant detail page",
    },
  },
  {
    ke: 16,
    bulan: 10,
    tanggal: { id: "12-16 Okt", en: "Oct 12-16" },
    pesan: {
      id: "versi aplikasi di footer dan health check, checkout tamu, perbaikan crash-loop 504 di produksi",
      en: "app version in the footer and health check, guest checkout, fix for a 504 crash loop in production",
    },
    pelajaran: {
      id: "Produksi sempat jatuh berulang. Sejak itu setiap rilis punya runbook dan langkah cek sesudah deploy.",
      en: "Production went down more than once. Since then every release has a runbook and checks after deploy.",
    },
  },
  {
    ke: 17,
    bulan: 10,
    tanggal: { id: "19-23 Okt", en: "Oct 19-23" },
    pesan: {
      id: "model jam buka dan mesin slot baru, video Jitsi di dalam aplikasi, invoice PDF",
      en: "new opening hours model and slot engine, Jitsi video inside the app, PDF invoices",
    },
  },
  {
    ke: 18,
    bulan: 10,
    tanggal: { id: "26-30 Okt", en: "Oct 26-30" },
    pesan: {
      id: "alur sesi dari mockup sampai aplikasi: bayar, ruang tunggu, ruang sesi, laporan; 2FA admin wajib",
      en: "session flow from mockup to app: payment, waiting room, session room, report; two-factor login required for admins",
    },
  },
  {
    ke: 19,
    bulan: 11,
    tanggal: { id: "2-6 Nov", en: "Nov 2-6" },
    pesan: {
      id: "pengingat sesi H-24 dan H-1, persiapan uji coba oleh HR, pagar otomatis untuk perintah berbahaya",
      en: "session reminders 24 hours and 1 hour before, preparing a trial run by HR, an automatic guard against dangerous commands",
    },
  },
  {
    ke: 20,
    bulan: 11,
    tanggal: { id: "9-13 Nov", en: "Nov 9-13" },
    pesan: {
      id: "satu sumber status untuk 23 alur, catatan keputusan dan pelajaran; landing page baru",
      en: "one status record for 23 flows, decision and lesson notes; a new landing page",
    },
  },
  {
    ke: 21,
    bulan: 11,
    tanggal: { id: "16-20 Nov", en: "Nov 16-20" },
    pesan: {
      id: "checkout dua kolom, tarik saldo dompet, dokumen untuk mentor (blueprint, DFD, checklist test)",
      en: "two-column checkout, wallet withdrawals, documents for my mentor (blueprint, DFD, test checklist)",
    },
    pelajaran: {
      id: "Smoke test sempat menahan pipeline rilis karena layar memuat berubah. Test harus ikut berubah bersama tampilan.",
      en: "A smoke test held up the release pipeline because the loading screen changed. Tests have to change along with the UI.",
    },
  },
  {
    ke: 22,
    bulan: 11,
    tanggal: { id: "23-27 Nov", en: "Nov 23-27" },
    pesan: {
      id: "blok kontak di luar aplikasi, dashboard klien dan konsultan baru, tindak lanjut uji penetrasi mentor",
      en: "blocking contact details meant to move users off the app, new client and consultant dashboards, follow-up on my mentor's penetration test",
    },
  },
  {
    ke: 23,
    bulan: 12,
    tanggal: { id: "30 Nov-4 Des", en: "Nov 30-Dec 4" },
    pesan: {
      id: "bedah 17 halaman panel admin (18 temuan) dan perbaikannya; test end-to-end yang gagal acak saat berganti akun",
      en: "review of 17 admin panel pages (18 findings) and their fixes; end-to-end tests that failed at random when switching accounts",
    },
    pelajaran: {
      id: "Test yang kadang lulus kadang gagal lebih berbahaya dari test yang selalu gagal. Cari akar masalahnya, jangan diulang sampai hijau.",
      en: "A test that sometimes passes and sometimes fails is more dangerous than one that always fails. Find the root cause instead of rerunning it until it passes.",
    },
  },
  {
    ke: 24,
    bulan: 12,
    tanggal: { id: "7-11 Des", en: "Dec 7-11" },
    pesan: {
      id: "panel admin, panduan pengguna per peran, perbaikan build Docker, dan serah terima proyek",
      en: "admin panel, user guides per role, a Docker build fix, and project handover",
    },
  },
];
