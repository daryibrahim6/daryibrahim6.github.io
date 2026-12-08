// Perjalanan magang sebagai riwayat git: satu minggu = satu "commit".
// - `commit`: jumlah commit Dary di proyek KonsulExpert minggu itu, dihitung dengan
//   `git log --branches --remotes --author=Dary --no-merges` per minggu Senin sampai Minggu (dihitung ulang 8 Des 2026).
// - `pesan`: ringkasan laporan kegiatan mingguan yang sudah ditandatangani pembimbing industri.
// - `pelajaran`: kegagalan nyata minggu itu dan apa yang dipelajari (brief mentor: cerita juga kegagalannya).
// Minggu 24 dihitung 8 Des pagi; dihitung ulang bila masih ada commit sampai magang berakhir 12 Des.

export type Jenis = "feat" | "fix" | "test" | "docs" | "chore";

export type Minggu = {
  ke: number;
  tanggal: string;
  bulan: "Juli" | "Agustus" | "September" | "Oktober" | "November" | "Desember";
  jenis: Jenis;
  pesan: string;
  commit: number;
  pelajaran?: string;
  rilis?: string;
};

export const perjalanan: Minggu[] = [
  {
    ke: 1,
    tanggal: "1-3 Jul",
    bulan: "Juli",
    jenis: "feat",
    pesan: "onboarding, membaca blueprint dan aturan proyek, kerangka dashboard, booking, dan jadwal konsultan",
    commit: 2,
  },
  {
    ke: 2,
    tanggal: "6-10 Jul",
    bulan: "Juli",
    jenis: "feat",
    pesan: "pembayaran Duitku (sandbox), email notifikasi, 241 unit test dan 20 test end-to-end pertama",
    commit: 15,
  },
  {
    ke: 3,
    tanggal: "13-17 Jul",
    bulan: "Juli",
    jenis: "feat",
    pesan: "verifikasi email, tampilan autentikasi baru, nama produk menjadi KonsulExpert, pipeline CI pertama",
    commit: 8,
  },
  {
    ke: 4,
    tanggal: "20-24 Jul",
    bulan: "Juli",
    jenis: "fix",
    pesan: "build di CI gagal karena butuh database; build dipisah dari database, data diambil saat aplikasi jalan",
    commit: 7,
    pelajaran: "Build yang bergantung pada database membuat deploy rapuh. Pisahkan langkah build dari data.",
  },
  {
    ke: 5,
    tanggal: "27-31 Jul",
    bulan: "Juli",
    jenis: "test",
    pesan: "audit alur admin dan notifikasi, uji kegunaan dari sisi pengguna, 15+ temuan tampilan diperbaiki",
    commit: 23,
  },
  {
    ke: 6,
    tanggal: "3-7 Agu",
    bulan: "Agustus",
    jenis: "feat",
    pesan: "24 celah fungsi ditutup; aksesibilitas: label tombol, gerak dikurangi, kerangka memuat",
    commit: 18,
  },
  {
    ke: 7,
    tanggal: "10-14 Agu",
    bulan: "Agustus",
    jenis: "chore",
    pesan: "audit kesiapan produksi (transaksi, idempotensi, pemindaian keamanan) dan endpoint kesehatan aplikasi",
    commit: 9,
  },
  {
    ke: 8,
    tanggal: "17-21 Agu",
    bulan: "Agustus",
    jenis: "feat",
    pesan: "kualifikasi konsultan dan wizard ketersediaan; audit dashboard konsultan dengan 25 temuan",
    commit: 9,
  },
  {
    ke: 9,
    tanggal: "24-28 Agu",
    bulan: "Agustus",
    jenis: "feat",
    pesan: "integrasi mitra psikotes dengan tanda tangan HMAC dan voucher; halaman publik stabil saat build",
    commit: 16,
  },
  {
    ke: 10,
    tanggal: "31 Agu-4 Sep",
    bulan: "September",
    jenis: "fix",
    pesan: "konfigurasi lingkungan, zona waktu Jakarta, Docker, dan cadangan koneksi realtime untuk staging",
    commit: 33,
    pelajaran: "Galat di staging sering berasal dari konfigurasi, bukan kode. Validasi konfigurasi saat aplikasi mulai.",
  },
  {
    ke: 11,
    tanggal: "7-11 Sep",
    bulan: "September",
    jenis: "test",
    pesan: "re-audit 23 alur aplikasi, matriks cakupan test, reset password dengan OTP lewat WhatsApp",
    commit: 97,
  },
  {
    ke: 12,
    tanggal: "14-18 Sep",
    bulan: "September",
    jenis: "fix",
    pesan: "kontras warna di 73 berkas lewat pemindai axe-core; sesi: konsultan tidak hadir berujung refund",
    commit: 68,
  },
  {
    ke: 13,
    tanggal: "21-25 Sep",
    bulan: "September",
    jenis: "fix",
    pesan: "12 temuan race condition di alur uang diperbaiki; ESLint 122 galat jadi 0; celah kritis ditutup lewat pembaruan Next.js",
    commit: 78,
    pelajaran:
      "Dua pembayaran yang datang bersamaan bisa sama-sama lolos. Uang butuh transaksi database dan kunci, bukan sekadar pengecekan biasa.",
  },
  {
    ke: 14,
    tanggal: "28 Sep-2 Okt",
    bulan: "Oktober",
    jenis: "chore",
    pesan: "Docker multi-stage, header keamanan, npm audit 0 temuan, 1.623 peringatan ESLint jadi 0, video promo aplikasi",
    commit: 77,
  },
  {
    ke: 15,
    tanggal: "5-9 Okt",
    bulan: "Oktober",
    jenis: "test",
    pesan: "re-audit versi 3 untuk 23 alur; desain ulang beranda dan halaman detail konsultan",
    commit: 95,
  },
  {
    ke: 16,
    tanggal: "12-16 Okt",
    bulan: "Oktober",
    jenis: "fix",
    pesan: "versi aplikasi di footer dan health check, checkout tamu, perbaikan crash-loop 504 di produksi",
    commit: 128,
    rilis: "0.2.1, 0.2.2",
    pelajaran: "Produksi sempat jatuh berulang. Sejak itu setiap rilis punya runbook dan langkah cek sesudah deploy.",
  },
  {
    ke: 17,
    tanggal: "19-23 Okt",
    bulan: "Oktober",
    jenis: "feat",
    pesan: "model jam buka dan mesin slot baru, video Jitsi di dalam aplikasi, invoice PDF",
    commit: 136,
    rilis: "0.2.3, 0.2.4",
  },
  {
    ke: 18,
    tanggal: "26-30 Okt",
    bulan: "Oktober",
    jenis: "feat",
    pesan: "alur sesi dari mockup sampai aplikasi: bayar, ruang tunggu, ruang sesi, laporan; 2FA admin wajib",
    commit: 122,
  },
  {
    ke: 19,
    tanggal: "2-6 Nov",
    bulan: "November",
    jenis: "feat",
    pesan: "pengingat sesi H-24 dan H-1, persiapan uji coba oleh HR, pagar otomatis untuk perintah berbahaya",
    commit: 128,
    rilis: "0.3.2, 0.3.3",
  },
  {
    ke: 20,
    tanggal: "9-13 Nov",
    bulan: "November",
    jenis: "docs",
    pesan: "satu sumber status untuk 23 alur, catatan keputusan dan pelajaran; landing page baru",
    commit: 155,
    rilis: "0.3.5 sampai 0.3.9",
  },
  {
    ke: 21,
    tanggal: "16-20 Nov",
    bulan: "November",
    jenis: "feat",
    pesan: "checkout dua kolom, tarik saldo dompet, dokumen untuk mentor (blueprint, DFD, checklist test)",
    commit: 69,
    rilis: "0.3.11 sampai 0.3.15 (produksi)",
    pelajaran: "Smoke test sempat menahan pipeline rilis karena layar memuat berubah. Test harus ikut berubah bersama tampilan.",
  },
  {
    ke: 22,
    tanggal: "23-27 Nov",
    bulan: "November",
    jenis: "feat",
    pesan: "blok kontak di luar aplikasi, dashboard klien dan konsultan baru, tindak lanjut uji penetrasi mentor",
    commit: 123,
    rilis: "0.3.21 sampai 0.3.25",
  },
  {
    ke: 23,
    tanggal: "30 Nov-4 Des",
    bulan: "Desember",
    jenis: "fix",
    pesan: "bedah 17 halaman panel admin (18 temuan) dan perbaikannya; test end-to-end yang gagal acak saat berganti akun",
    commit: 126,
    rilis: "0.3.26",
    pelajaran:
      "Test yang kadang lulus kadang gagal lebih berbahaya dari test yang selalu gagal. Cari akar masalahnya, jangan diulang sampai hijau.",
  },
  {
    ke: 24,
    tanggal: "7-11 Des",
    bulan: "Desember",
    jenis: "docs",
    pesan: "rilis 0.3.27 dan 0.3.28: panel admin, panduan pengguna per peran, perbaikan build Docker, dan serah terima proyek",
    commit: 7,
    rilis: "0.3.27 dan 0.3.28",
  },
];

export const totalCommit = perjalanan.reduce((jumlah, m) => jumlah + m.commit, 0);
