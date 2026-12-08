import { perjalanan, type Minggu } from "./perjalanan";

// Perjalanan magang dibagi menjadi 6 bab, satu bab satu bulan (pilihan Dary 8 Des 2026: "jalur perjalanan per bab").
// Isi tantangan, keputusan, dan hasil diringkas HANYA dari `pesan` dan `pelajaran` minggu-minggu di data/perjalanan.ts,
// jadi setiap kalimat bisa ditelusuri ke laporan kegiatan mingguan. Angka commit dan rilis dihitung dari data yang sama.

export type Bab = {
  ke: number;
  bulan: Minggu["bulan"];
  judul: string;
  tantangan: string;
  keputusan: string;
  hasil: string;
};

const isiBab: Bab[] = [
  {
    ke: 1,
    bulan: "Juli",
    judul: "Mengenal medan",
    tantangan:
      "Memahami blueprint dan aturan proyek, lalu membangun kerangka dashboard, booking, dan jadwal konsultan dari awal.",
    keputusan: "Build di CI gagal karena butuh database, jadi langkah build dipisah dari data.",
    hasil: "Pembayaran Duitku (sandbox), verifikasi email, pipeline CI pertama, 241 unit test, dan 20 test end-to-end.",
  },
  {
    ke: 2,
    bulan: "Agustus",
    judul: "Menutup celah",
    tantangan: "24 celah fungsi dan dashboard konsultan dengan 25 temuan audit.",
    keputusan: "Kesiapan produksi diaudit lebih dulu: transaksi, idempotensi, dan pemindaian keamanan.",
    hasil: "Wizard ketersediaan konsultan, integrasi mitra psikotes bertanda tangan HMAC, dan aksesibilitas dasar.",
  },
  {
    ke: 3,
    bulan: "September",
    judul: "Uang tidak boleh salah",
    tantangan: "Dua pembayaran yang datang bersamaan bisa sama-sama lolos, dan galat staging datang dari konfigurasi.",
    keputusan: "Alur uang memakai transaksi database dan kunci; konfigurasi divalidasi saat aplikasi mulai.",
    hasil: "12 temuan race condition diperbaiki, 23 alur diaudit ulang, kontras warna di 73 berkas, ESLint 122 galat jadi 0.",
  },
  {
    ke: 4,
    bulan: "Oktober",
    judul: "Naik ke produksi",
    tantangan: "Produksi sempat jatuh berulang karena crash-loop 504.",
    keputusan: "Setiap rilis punya runbook dan langkah cek sesudah deploy.",
    hasil: "Mesin slot baru, video Jitsi di dalam aplikasi, invoice PDF, alur sesi lengkap, dan 2FA admin wajib.",
  },
  {
    ke: 5,
    bulan: "November",
    judul: "Rapi dan bisa diteruskan",
    tantangan: "Smoke test menahan pipeline rilis karena tampilan layar memuat berubah.",
    keputusan: "Satu sumber status untuk 23 alur, catatan keputusan dan pelajaran, dan test ikut berubah bersama tampilan.",
    hasil: "Pengingat sesi, tarik saldo dompet, dashboard klien dan konsultan baru, dan dokumen untuk mentor.",
  },
  {
    ke: 6,
    bulan: "Desember",
    judul: "Serah terima",
    tantangan: "Test end-to-end gagal acak saat berganti akun.",
    keputusan: "Akar masalahnya dicari, bukan diulang sampai hijau.",
    hasil: "17 halaman panel admin dibedah dan diperbaiki, panduan pengguna per peran, dan dokumen serah terima proyek.",
  },
];

export type BabLengkap = Bab & {
  minggu: Minggu[];
  commit: number;
  rentang: string;
  rilisAwal?: string;
  rilisAkhir?: string;
};

// Nomor versi pertama dan terakhir yang disebut di kolom `rilis` minggu-minggu bab itu.
function versiDari(minggu: Minggu[]) {
  const semua = minggu.flatMap((m) => m.rilis?.match(/\d+\.\d+\.\d+/g) ?? []);
  return { rilisAwal: semua[0], rilisAkhir: semua.at(-1) };
}

export const bab: BabLengkap[] = isiBab.map((b) => {
  const minggu = perjalanan.filter((m) => m.bulan === b.bulan);
  return {
    ...b,
    minggu,
    commit: minggu.reduce((jumlah, m) => jumlah + m.commit, 0),
    rentang: `minggu ${minggu[0].ke}-${minggu.at(-1)!.ke}`,
    ...versiDari(minggu),
  };
});

export const commitBabTerbanyak = Math.max(...bab.map((b) => b.commit));
