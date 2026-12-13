import type { Metadata, Viewport } from "next";
import { Kalam, Plus_Jakarta_Sans } from "next/font/google";
import type { Bahasa } from "@/data/isi";

// Bagian yang sama untuk kedua root layout (app/(id)/layout.tsx dan app/(en)/en/layout.tsx) dan halaman 404
// (app/global-not-found.tsx). Sejak 14 Des 2026 tiap bahasa punya root layout sendiri supaya <html lang> benar sejak
// HTML pertama, bukan diganti JavaScript sesudah halaman dimuat.

// next/font mengunduh huruf saat build dan menyajikannya dari situs sendiri (tanpa request ke Google saat dibuka).
// Huruf mono (JetBrains Mono) dilepas 9 Des 2026 bersama tema git, jadi halaman memuat satu huruf lebih sedikit.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
// Tulisan tangan (lisensi SIL OFL) hanya untuk catatan pulpen, bukan untuk isi bacaan.
const kalam = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-kalam", display: "swap" });

export const kelasHuruf = `${jakarta.variable} ${kalam.variable}`;

const situs = "https://daryibrahim6.github.io";

const teksMeta: Record<Bahasa, { description: string; ogDescription: string; locale: string }> = {
  id: {
    description:
      "Portfolio Dary Ibrahim Akram, Fullstack Developer: studi kasus aplikasi marketplace konsultasi selama 24 minggu magang di PT BeOne Optima Solusi, perjalanan per bulan, dan skill sebelum lawan sesudah.",
    ogDescription: "Buku catatan 24 minggu magang Fullstack Developer: proyek, perjalanan, dan skill sebelum lawan sesudah.",
    locale: "id_ID",
  },
  en: {
    description:
      "Portfolio of Dary Ibrahim Akram, Fullstack Developer: a case study of an online consultation marketplace from a 24-week internship at PT BeOne Optima Solusi, the month-by-month journey, and skills before and after.",
    ogDescription: "A 24-week internship notebook of a Fullstack Developer: the project, the journey, and skills before and after.",
    locale: "en_US",
  },
};

// Metadata per bahasa. `alternates.languages` menulis <link rel="alternate" hreflang> supaya mesin pencari tahu kedua
// halaman adalah terjemahan satu sama lain; versi Indonesia menjadi x-default karena itu alamat utama.
export function metadataUntuk(bahasa: Bahasa): Metadata {
  const t = teksMeta[bahasa];
  const lain = bahasa === "id" ? "en" : "id";
  const title = "Dary Ibrahim Akram | Fullstack Developer";
  return {
    metadataBase: new URL(situs),
    title,
    description: t.description,
    alternates: {
      canonical: bahasa === "id" ? "/" : "/en/",
      languages: { id: "/", en: "/en/", "x-default": "/" },
    },
    openGraph: {
      title,
      description: t.ogDescription,
      url: bahasa === "id" ? situs : `${situs}/en/`,
      locale: t.locale,
      alternateLocale: [teksMeta[lain].locale],
      type: "website",
    },
  };
}

// Warna bilah browser di HP mengikuti warna meja (latar di luar lembar kertas).
export const viewportBersama: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d8d2c6" },
    { media: "(prefers-color-scheme: dark)", color: "#121418" },
  ],
};

// Dijalankan sebelum halaman digambar: pakai tema pilihan terakhir, kalau belum ada ikuti tema perangkat.
const skripTema = `try{var t=localStorage.getItem("tema");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;
// Sampul pembuka (components/SampulBuka.tsx) hanya diputar sekali per sesi tab: kunjungan berikutnya langsung ke isi.
// sessionStorage berlaku per situs, jadi pindah bahasa tidak memutar sampul lagi.
const skripSampul = `try{if(sessionStorage.getItem("sampul")){document.documentElement.dataset.sampul="lewat"}else{sessionStorage.setItem("sampul","1")}}catch(e){}`;

export function SkripAwal({ sampul = true }: { sampul?: boolean }) {
  return <script dangerouslySetInnerHTML={{ __html: sampul ? skripTema + skripSampul : skripTema }} />;
}

export function LewatiKeIsi({ teks }: { teks: string }) {
  return (
    <a
      href="#isi"
      className="bg-kartu text-teks sr-only z-50 rounded px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {teks}
    </a>
  );
}
