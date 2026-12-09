// Catatan magang per minggu (24 minggu, 1 Juli sampai 11 Desember 2026).
// - `pesan`: ringkasan laporan kegiatan mingguan yang sudah ditandatangani pembimbing industri.
// - `pelajaran`: kegagalan nyata minggu itu dan apa yang dipelajari (brief mentor: cerita juga kegagalannya).
// Konsep git (jumlah commit, jenis commit, nomor rilis) dibuang 9 Des 2026 atas permintaan Dary.

export type Minggu = {
  ke: number;
  tanggal: string;
  bulan: "Juli" | "Agustus" | "September" | "Oktober" | "November" | "Desember";
  pesan: string;
  pelajaran?: string;
};

export const perjalanan: Minggu[] = [
  {
    ke: 1,
    tanggal: "1-3 Jul",
    bulan: "Juli",
    pesan: "onboarding, membaca blueprint dan aturan proyek, kerangka dashboard, booking, dan jadwal konsultan",
  },
  {
    ke: 2,
    tanggal: "6-10 Jul",
    bulan: "Juli",
    pesan: "pembayaran Duitku (sandbox), email notifikasi, 241 unit test dan 20 test end-to-end pertama",
  },
  {
    ke: 3,
    tanggal: "13-17 Jul",
    bulan: "Juli",
    pesan: "verifikasi email, tampilan autentikasi baru, nama produk menjadi KonsulExpert, pipeline CI pertama",
  },
  {
    ke: 4,
    tanggal: "20-24 Jul",
    bulan: "Juli",
    pesan: "build di CI gagal karena butuh database; build dipisah dari database, data diambil saat aplikasi jalan",
    pelajaran: "Build yang bergantung pada database membuat deploy rapuh. Pisahkan langkah build dari data.",
  },
  {
    ke: 5,
    tanggal: "27-31 Jul",
    bulan: "Juli",
    pesan: "audit alur admin dan notifikasi, uji kegunaan dari sisi pengguna, 15+ temuan tampilan diperbaiki",
  },
  {
    ke: 6,
    tanggal: "3-7 Agu",
    bulan: "Agustus",
    pesan: "24 celah fungsi ditutup; aksesibilitas: label tombol, gerak dikurangi, kerangka memuat",
  },
  {
    ke: 7,
    tanggal: "10-14 Agu",
    bulan: "Agustus",
    pesan: "audit kesiapan produksi (transaksi, idempotensi, pemindaian keamanan) dan endpoint kesehatan aplikasi",
  },
  {
    ke: 8,
    tanggal: "17-21 Agu",
    bulan: "Agustus",
    pesan: "kualifikasi konsultan dan wizard ketersediaan; audit dashboard konsultan dengan 25 temuan",
  },
  {
    ke: 9,
    tanggal: "24-28 Agu",
    bulan: "Agustus",
    pesan: "integrasi mitra psikotes dengan tanda tangan HMAC dan voucher; halaman publik stabil saat build",
  },
  {
    ke: 10,
    tanggal: "31 Agu-4 Sep",
    bulan: "September",
    pesan: "konfigurasi lingkungan, zona waktu Jakarta, Docker, dan cadangan koneksi realtime untuk staging",
    pelajaran: "Galat di staging sering berasal dari konfigurasi, bukan kode. Validasi konfigurasi saat aplikasi mulai.",
  },
  {
    ke: 11,
    tanggal: "7-11 Sep",
    bulan: "September",
    pesan: "re-audit 23 alur aplikasi, matriks cakupan test, reset password dengan OTP lewat WhatsApp",
  },
  {
    ke: 12,
    tanggal: "14-18 Sep",
    bulan: "September",
    pesan: "kontras warna di 73 berkas lewat pemindai axe-core; sesi: konsultan tidak hadir berujung refund",
  },
  {
    ke: 13,
    tanggal: "21-25 Sep",
    bulan: "September",
    pesan: "12 temuan race condition di alur uang diperbaiki; ESLint 122 galat jadi 0; celah kritis ditutup lewat pembaruan Next.js",
    pelajaran:
      "Dua pembayaran yang datang bersamaan bisa sama-sama lolos. Uang butuh transaksi database dan kunci, bukan sekadar pengecekan biasa.",
  },
  {
    ke: 14,
    tanggal: "28 Sep-2 Okt",
    bulan: "Oktober",
    pesan: "Docker multi-stage, header keamanan, npm audit 0 temuan, 1.623 peringatan ESLint jadi 0, video promo aplikasi",
  },
  {
    ke: 15,
    tanggal: "5-9 Okt",
    bulan: "Oktober",
    pesan: "re-audit versi 3 untuk 23 alur; desain ulang beranda dan halaman detail konsultan",
  },
  {
    ke: 16,
    tanggal: "12-16 Okt",
    bulan: "Oktober",
    pesan: "versi aplikasi di footer dan health check, checkout tamu, perbaikan crash-loop 504 di produksi",
    pelajaran: "Produksi sempat jatuh berulang. Sejak itu setiap rilis punya runbook dan langkah cek sesudah deploy.",
  },
  {
    ke: 17,
    tanggal: "19-23 Okt",
    bulan: "Oktober",
    pesan: "model jam buka dan mesin slot baru, video Jitsi di dalam aplikasi, invoice PDF",
  },
  {
    ke: 18,
    tanggal: "26-30 Okt",
    bulan: "Oktober",
    pesan: "alur sesi dari mockup sampai aplikasi: bayar, ruang tunggu, ruang sesi, laporan; 2FA admin wajib",
  },
  {
    ke: 19,
    tanggal: "2-6 Nov",
    bulan: "November",
    pesan: "pengingat sesi H-24 dan H-1, persiapan uji coba oleh HR, pagar otomatis untuk perintah berbahaya",
  },
  {
    ke: 20,
    tanggal: "9-13 Nov",
    bulan: "November",
    pesan: "satu sumber status untuk 23 alur, catatan keputusan dan pelajaran; landing page baru",
  },
  {
    ke: 21,
    tanggal: "16-20 Nov",
    bulan: "November",
    pesan: "checkout dua kolom, tarik saldo dompet, dokumen untuk mentor (blueprint, DFD, checklist test)",
    pelajaran: "Smoke test sempat menahan pipeline rilis karena layar memuat berubah. Test harus ikut berubah bersama tampilan.",
  },
  {
    ke: 22,
    tanggal: "23-27 Nov",
    bulan: "November",
    pesan: "blok kontak di luar aplikasi, dashboard klien dan konsultan baru, tindak lanjut uji penetrasi mentor",
  },
  {
    ke: 23,
    tanggal: "30 Nov-4 Des",
    bulan: "Desember",
    pesan: "bedah 17 halaman panel admin (18 temuan) dan perbaikannya; test end-to-end yang gagal acak saat berganti akun",
    pelajaran:
      "Test yang kadang lulus kadang gagal lebih berbahaya dari test yang selalu gagal. Cari akar masalahnya, jangan diulang sampai hijau.",
  },
  {
    ke: 24,
    tanggal: "7-11 Des",
    bulan: "Desember",
    pesan: "panel admin, panduan pengguna per peran, perbaikan build Docker, dan serah terima proyek",
  },
];
