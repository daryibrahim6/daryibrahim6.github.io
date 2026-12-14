import type { Bahasa } from "./isi";
import { perjalanan, type Bulan } from "./perjalanan";

// Perjalanan magang dibagi menjadi 6 bab, satu bab satu bulan (pilihan Dary 8 Des 2026: "jalur perjalanan per bab").
// Isi tantangan, keputusan, dan hasil diringkas HANYA dari `pesan` dan `pelajaran` minggu-minggu di data/perjalanan.ts,
// jadi setiap kalimat bisa ditelusuri ke laporan kegiatan mingguan.
// 14 Des 2026: teks Inggris ditulis berdampingan dengan teks Indonesia per bab (sama seperti data/perjalanan.ts).

type Teks = Record<Bahasa, string>;

type IsiBab = {
  ke: number;
  bulan: Bulan;
  judul: Teks;
  tantangan: Teks;
  keputusan: Teks;
  hasil: Teks;
};

const isiBab: IsiBab[] = [
  {
    ke: 1,
    bulan: 7,
    judul: { id: "Mengenal medan", en: "Getting to know the project" },
    // 14 Des sore (pilihan Dary): "dari awal" dibuang, sama dengan catatan minggu 1-4 di perjalanan.ts dan versi Inggris.
    tantangan: {
      id: "Memahami blueprint dan aturan proyek, lalu membangun kerangka dashboard, booking, dan jadwal konsultan.",
      en: "Understanding the blueprint and project rules, then building the first version of the dashboard, booking, and consultant schedule.",
    },
    keputusan: {
      id: "Build di CI gagal karena butuh database, jadi langkah build dipisah dari data.",
      en: "The CI build failed because it needed a database, so the build step was separated from data.",
    },
    hasil: {
      id: "Pembayaran Duitku (sandbox), verifikasi email, pipeline CI pertama, 241 unit test, dan 20 test end-to-end.",
      en: "Duitku payments (sandbox), email verification, the first CI pipeline, 241 unit tests, and 20 end-to-end tests.",
    },
  },
  {
    ke: 2,
    bulan: 8,
    judul: { id: "Menutup celah", en: "Closing gaps" },
    tantangan: {
      id: "24 celah fungsi dan dashboard konsultan dengan 25 temuan audit.",
      en: "24 functional gaps, and a consultant dashboard with 25 audit findings.",
    },
    keputusan: {
      id: "Kesiapan produksi diaudit lebih dulu: transaksi, idempotensi, dan pemindaian keamanan.",
      en: "Audited production readiness first: transactions, idempotency, and security scans.",
    },
    hasil: {
      id: "Wizard ketersediaan konsultan, integrasi mitra psikotes bertanda tangan HMAC, dan aksesibilitas dasar.",
      en: "A consultant availability wizard, a psychological test partner integration signed with HMAC, and basic accessibility.",
    },
  },
  {
    ke: 3,
    bulan: 9,
    judul: { id: "Uang tidak boleh salah", en: "Money has to be right" },
    tantangan: {
      id: "Dua pembayaran yang datang bersamaan bisa sama-sama lolos, dan galat staging datang dari konfigurasi.",
      en: "Two payments arriving at the same time could both get through, and errors on staging came from configuration.",
    },
    keputusan: {
      id: "Alur uang memakai transaksi database dan kunci; konfigurasi divalidasi saat aplikasi mulai.",
      en: "Payment flows moved to database transactions and locks, and the app began checking its configuration at startup.",
    },
    hasil: {
      id: "12 temuan race condition diperbaiki, 23 alur diaudit ulang, kontras warna di 73 berkas, ESLint 122 galat jadi 0.",
      en: "12 race condition findings fixed, 23 flows audited again, color contrast fixed in 73 files, ESLint errors from 122 to 0.",
    },
  },
  {
    ke: 4,
    bulan: 10,
    judul: { id: "Naik ke produksi", en: "Going to production" },
    tantangan: {
      id: "Produksi sempat jatuh berulang karena crash-loop 504.",
      en: "Production went down more than once because of a 504 crash loop.",
    },
    keputusan: {
      id: "Setiap rilis punya runbook dan langkah cek sesudah deploy.",
      en: "Every release got a runbook and checks after deploy.",
    },
    hasil: {
      id: "Mesin slot baru, video Jitsi di dalam aplikasi, invoice PDF, alur sesi lengkap, dan 2FA admin wajib.",
      en: "A new slot engine, Jitsi video inside the app, PDF invoices, the full session flow, and 2FA required for admins.",
    },
  },
  {
    ke: 5,
    bulan: 11,
    judul: { id: "Rapi dan bisa diteruskan", en: "Tidy and easy to continue" },
    tantangan: {
      id: "Smoke test menahan pipeline rilis karena tampilan layar memuat berubah.",
      en: "A smoke test held up the release pipeline because the loading screen changed.",
    },
    keputusan: {
      id: "Satu sumber status untuk 23 alur, catatan keputusan dan pelajaran, dan test ikut berubah bersama tampilan.",
      en: "Kept one status record for 23 flows, wrote decision and lesson notes, and made tests change along with the UI.",
    },
    hasil: {
      id: "Pengingat sesi, tarik saldo dompet, dashboard klien dan konsultan baru, dan dokumen untuk mentor.",
      en: "Session reminders, wallet withdrawals, new client and consultant dashboards, and documents for my mentor.",
    },
  },
  {
    ke: 6,
    bulan: 12,
    judul: { id: "Serah terima", en: "Handover" },
    tantangan: {
      id: "Test end-to-end gagal acak saat berganti akun.",
      en: "End-to-end tests failed at random when switching accounts.",
    },
    keputusan: {
      id: "Akar masalahnya dicari, bukan diulang sampai hijau.",
      en: "Looked for the root cause instead of rerunning until it passed.",
    },
    hasil: {
      id: "17 halaman panel admin dibedah dan diperbaiki, panduan pengguna per peran, dan dokumen serah terima proyek.",
      en: "17 admin panel pages reviewed and fixed, user guides per role, and the project handover documents.",
    },
  },
];

const namaBulan: Record<Bahasa, Record<Bulan, string>> = {
  id: { 7: "Juli", 8: "Agustus", 9: "September", 10: "Oktober", 11: "November", 12: "Desember" },
  en: { 7: "July", 8: "August", 9: "September", 10: "October", 11: "November", 12: "December" },
};

export type MingguTampil = { ke: number; tanggal: string; pesan: string; pelajaran?: string };

export type BabTampil = {
  ke: number;
  bulan: string;
  judul: string;
  tantangan: string;
  keputusan: string;
  hasil: string;
  minggu: MingguTampil[];
  rentang: string;
};

// Bab dalam satu bahasa, siap ditampilkan komponen Perjalanan.
export function babDalam(bahasa: Bahasa): BabTampil[] {
  return isiBab.map((b) => {
    const minggu = perjalanan
      .filter((m) => m.bulan === b.bulan)
      .map((m) => ({ ke: m.ke, tanggal: m.tanggal[bahasa], pesan: m.pesan[bahasa], pelajaran: m.pelajaran?.[bahasa] }));
    const awal = minggu[0].ke;
    const akhir = minggu.at(-1)!.ke;
    return {
      ke: b.ke,
      bulan: namaBulan[bahasa][b.bulan],
      judul: b.judul[bahasa],
      tantangan: b.tantangan[bahasa],
      keputusan: b.keputusan[bahasa],
      hasil: b.hasil[bahasa],
      minggu,
      rentang: bahasa === "id" ? `minggu ${awal} sampai ${akhir}` : `weeks ${awal} to ${akhir}`,
    };
  });
}
