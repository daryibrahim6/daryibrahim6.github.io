import { babDalam } from "./bab";
import { profil, teksProfil, tentang } from "./profil";
import { proyek } from "./proyek";
import { skill } from "./skill";

// Dua bahasa (pilihan Dary 14 Des 2026): Indonesia di alamat utama, Inggris di /en. Pola kamus mengikuti panduan
// Internationalization di dokumentasi Next.js (node_modules/next/dist/docs/app/guides/internationalization.md): isi per
// bahasa dipilih di Server Component, jadi kamus tidak ikut terkirim sebagai JavaScript ke browser. Komponen klien
// (FotoDiri, KontrolGeser, SalinEmail, TemaToggle) hanya menerima teks yang ia tampilkan lewat props.
export type Bahasa = "id" | "en";

// Alamat situs dan alamat tiap versi. trailingSlash di next.config.ts membuat /en disajikan sebagai /en/. `situs` dipakai
// metadata (components/Kerangka.tsx), robots (app/robots.ts), dan sitemap (app/sitemap.ts), jadi cukup ditulis di sini.
export const situs = "https://daryibrahim6.github.io";
export const alamat: Record<Bahasa, string> = { id: "/", en: "/en/" };

// Teks antarmuka (label, tombol, aria) per bahasa. Teks isi (profil, proyek, skill, perjalanan) ada di berkas data
// masing-masing.
const uiId = {
  lewati: "Lewati ke isi utama",
  nav: {
    utama: "Navigasi utama",
    bagian: "Bagian halaman",
    bahasa: "Bahasa",
    kirimEmail: "Kirim email",
    tab: { tentang: "Tentang", proyek: "Proyek", perjalanan: "Perjalanan", skill: "Skill", kontak: "Kontak" },
  },
  tema: { nama: "Mode gelap", keTerang: "Ganti ke mode terang", keGelap: "Ganti ke mode gelap" },
  sampul: { label: "Jurnal magang", rentang: "Juli sampai Desember 2026" },
  hero: {
    magangDi: "magang di",
    lihatProyek: "Lihat proyeknya",
    hubungi: "Hubungi saya",
  },
  foto: { alt: (nama: string) => `Foto ${nama}`, balik: "balik", balikSr: " foto", tanda: "Dary, 2026" },
  tentang: {
    judul: "Tentang saya",
    bawahSikap: "singkatnya",
    latar: "Latar",
    kenapa: "Kenapa programming",
    minat: "Minat",
    magang: "Magang",
    kalimatMagang: (p: { peranMagang: string; perusahaan: string; periodeMagang: string; prodi: string; kampus: string }) =>
      `${p.peranMagang} di ${p.perusahaan}, ${p.periodeMagang}, untuk Program Magang Industri ${p.prodi}, ${p.kampus}.`,
  },
  proyek: {
    judul: (nama: string) => `Proyek magang: ${nama}`,
    masalah: "Masalah",
    peran: "Peran saya",
    caraKerja: "Cara kerja",
    alat: "Alat",
    hasil: "Hasil",
    samping: "Alat dan hasil",
    alur: "Alur utama klien",
    ketSketsa: "sketsa alur klien, digambar ulang sendiri",
    ketFoto: "Foto layar dari server uji lokal. Semua nama, jadwal, dan angka di dalamnya adalah data uji fiktif. Nama dan logo produk tidak ditampilkan karena belum final.",
  },
  perjalanan: {
    judul: "Perjalanan magang",
    pengantar:
      "Enam bulan, enam bab. Tiap bab berisi tantangan terbesar bulan itu, keputusan yang saya ambil, dan hasilnya. Kegagalan dan pelajarannya ditempel di samping; catatan per minggu bisa dibuka di tiap bab.",
    tantangan: "Tantangan",
    keputusan: "Keputusan",
    hasil: "Hasil",
    wilayah: "Enam bab perjalanan magang",
    bab: (ke: number, rentang: string) => `Bab ${ke}, ${rentang}`,
    catatanMinggu: (n: number) => `Catatan per minggu (${n} minggu)`,
    minggu: (ke: number) => `Minggu ${ke}`,
    pelajaran: (ke: number) => `pelajaran, minggu ${ke}`,
    selesai: "12 Desember 2026: magang selesai.",
  },
  geser: {
    petunjuk: "geser ke samping, atau pakai tombol di kanan",
    bab: "Bab",
    dari: "dari",
    sebelumnya: "Bab sebelumnya",
    berikutnya: "Bab berikutnya",
  },
  skill: {
    judul: "Skill sebelum lawan sesudah",
    pengantar:
      "Kolom kiri diambil dari portfolio saya Februari 2026, sebelum magang. Yang dicoret sudah saya tulis ulang sesudah magang, bukan berarti dilupakan.",
    sebelum: "sebelum magang",
    sesudah: "sesudah magang",
    tetap: "Tetap:",
  },
  kontak: {
    judul: "Kontak",
    ajakAwal: "Ayo",
    ajakAkhir: "ngobrol.",
    ajakan: "Terbuka untuk pekerjaan fullstack web. Paling cepat lewat email.",
    tabBaru: " (buka di tab baru)",
    salin: { biasa: "Salin email", ok: "Tersalin", gagal: "Gagal, salin manual", srOk: "Email tersalin", srGagal: "Gagal menyalin email" },
    kaki: "Dibuat dengan Next.js dan Tailwind CSS, di-deploy ke GitHub Pages lewat GitHub Actions. Huruf Plus Jakarta Sans dan Kalam (SIL Open Font License). Foto layar aplikasi memakai data uji fiktif; tidak memuat data asli, kode sumber, atau kredensial kantor.",
  },
};

export type TeksUi = typeof uiId;

// Bertipe TeksUi: bila satu label lupa diterjemahkan, typecheck gagal.
const uiEn: TeksUi = {
  lewati: "Skip to main content",
  nav: {
    utama: "Main navigation",
    bagian: "Page sections",
    bahasa: "Language",
    kirimEmail: "Send email",
    tab: { tentang: "About", proyek: "Project", perjalanan: "Journey", skill: "Skills", kontak: "Contact" },
  },
  tema: { nama: "Dark mode", keTerang: "Switch to light mode", keGelap: "Switch to dark mode" },
  sampul: { label: "Internship journal", rentang: "July to December 2026" },
  hero: {
    magangDi: "interned at",
    lihatProyek: "See the project",
    hubungi: "Contact me",
  },
  foto: { alt: (nama: string) => `Photo of ${nama}`, balik: "flip", balikSr: " photo", tanda: "Dary, 2026" },
  tentang: {
    judul: "About me",
    bawahSikap: "in short",
    latar: "Background",
    kenapa: "Why programming",
    minat: "Interests",
    magang: "Internship",
    kalimatMagang: (p: { peranMagang: string; perusahaan: string; periodeMagang: string; prodi: string; kampus: string }) =>
      `${p.peranMagang} at ${p.perusahaan}, ${p.periodeMagang}, as part of the industry internship program at ${p.kampus}.`,
  },
  proyek: {
    judul: (nama: string) => `Internship project: ${nama}`,
    masalah: "Problem",
    peran: "My role",
    caraKerja: "How I worked",
    alat: "Tools",
    hasil: "Results",
    samping: "Tools and results",
    alur: "Main client flow",
    ketSketsa: "client flow sketch, redrawn by me",
    ketFoto:
      "Screenshots from a local test server. The app is in Indonesian, and every name, schedule, and number in them is fictional test data. The product name and logo are hidden because they are not final yet.",
  },
  perjalanan: {
    judul: "Internship journey",
    pengantar:
      "Six months, six chapters. Each chapter has the biggest challenge of that month, the decision I made, and the result. Failures and what I learned are pinned to the side; weekly notes open inside each chapter.",
    tantangan: "Challenge",
    keputusan: "Decision",
    hasil: "Result",
    wilayah: "Six chapters of the internship",
    bab: (ke: number, rentang: string) => `Chapter ${ke}, ${rentang}`,
    catatanMinggu: (n: number) => `Weekly notes (${n} weeks)`,
    minggu: (ke: number) => `Week ${ke}`,
    pelajaran: (ke: number) => `lesson, week ${ke}`,
    selesai: "December 12, 2026: internship done.",
  },
  geser: {
    petunjuk: "swipe sideways, or use the buttons on the right",
    bab: "Chapter",
    dari: "of",
    sebelumnya: "Previous chapter",
    berikutnya: "Next chapter",
  },
  skill: {
    judul: "Skills, before and after",
    pengantar:
      "The left column comes from my portfolio in February 2026, before the internship. Crossed-out items are ones I rewrote after the internship, not ones I forgot.",
    sebelum: "before the internship",
    sesudah: "after the internship",
    tetap: "Unchanged:",
  },
  kontak: {
    judul: "Contact",
    ajakAwal: "Let's",
    ajakAkhir: "talk.",
    ajakan: "Open to fullstack web work. Email is the quickest way to reach me.",
    tabBaru: " (opens in a new tab)",
    salin: { biasa: "Copy email", ok: "Copied", gagal: "Failed, copy it manually", srOk: "Email copied", srGagal: "Could not copy the email" },
    kaki: "Built with Next.js and Tailwind CSS, deployed to GitHub Pages with GitHub Actions. Fonts: Plus Jakarta Sans and Kalam (SIL Open Font License). The app screenshots use fictional test data and contain no real data, source code, or company credentials.",
  },
};

const ui: Record<Bahasa, TeksUi> = { id: uiId, en: uiEn };

// Semua isi satu bahasa untuk satu halaman.
export function ambilIsi(bahasa: Bahasa) {
  return {
    bahasa,
    ui: ui[bahasa],
    profil: { ...profil, ...teksProfil[bahasa] },
    tentang: tentang[bahasa],
    proyek: proyek[bahasa],
    skill: skill[bahasa],
    bab: babDalam(bahasa),
  };
}

export type Isi = ReturnType<typeof ambilIsi>;
