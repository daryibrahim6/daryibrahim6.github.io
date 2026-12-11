import type { Metadata, Viewport } from "next";
import { Kalam, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// next/font mengunduh huruf saat build dan menyajikannya dari situs sendiri (tanpa request ke Google saat dibuka).
// Huruf mono (JetBrains Mono) dilepas 9 Des 2026 bersama tema git, jadi halaman memuat satu huruf lebih sedikit.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
// Tulisan tangan (lisensi SIL OFL) hanya untuk catatan pulpen, bukan untuk isi bacaan.
const kalam = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-kalam", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://daryibrahim6.github.io"),
  title: "Dary Ibrahim Akram | Fullstack Developer",
  description:
    "Portfolio Dary Ibrahim Akram, Fullstack Developer: studi kasus aplikasi marketplace konsultasi selama 24 minggu magang di PT BeOne Optima Solusi, perjalanan per bulan, dan skill sebelum lawan sesudah.",
  openGraph: {
    title: "Dary Ibrahim Akram | Fullstack Developer",
    description: "Buku catatan 24 minggu magang Fullstack Developer: proyek, perjalanan, dan skill sebelum lawan sesudah.",
    url: "https://daryibrahim6.github.io",
    locale: "id_ID",
    type: "website",
  },
};

// Warna bilah browser di HP mengikuti warna meja (latar di luar lembar kertas).
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d8d2c6" },
    { media: "(prefers-color-scheme: dark)", color: "#121418" },
  ],
};

// Dijalankan sebelum halaman digambar: pakai tema pilihan terakhir, kalau belum ada ikuti tema perangkat.
const skripTema = `try{var t=localStorage.getItem("tema");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;
// Sampul pembuka (components/SampulBuka.tsx) hanya diputar sekali per sesi tab: kunjungan berikutnya langsung ke isi.
const skripSampul = `try{if(sessionStorage.getItem("sampul")){document.documentElement.dataset.sampul="lewat"}else{sessionStorage.setItem("sampul","1")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${kalam.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: skripTema + skripSampul }} />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#isi"
          className="bg-kartu text-teks sr-only z-50 rounded px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Lewati ke isi utama
        </a>
        {children}
      </body>
    </html>
  );
}
