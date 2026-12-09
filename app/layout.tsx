import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Kalam, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// next/font mengunduh huruf saat build dan menyajikannya dari situs sendiri (tanpa request ke Google saat dibuka).
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
// Tulisan tangan (lisensi SIL OFL) hanya untuk catatan pulpen, bukan untuk isi bacaan.
const kalam = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-kalam", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://daryibrahim6.github.io"),
  title: "Dary Ibrahim Akram | Portfolio magang Fullstack Developer",
  description:
    "Riwayat 24 minggu magang Fullstack Developer di PT BeOne Optima Solusi, ditulis seperti riwayat git: proyek, perjalanan, dan skill sebelum lawan sesudah.",
  openGraph: {
    title: "Dary Ibrahim Akram | Portfolio magang",
    description: "24 minggu magang Fullstack Developer, ditulis seperti riwayat git.",
    url: "https://daryibrahim6.github.io",
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
  ],
};

// Dijalankan sebelum halaman digambar: pakai tema pilihan terakhir, kalau belum ada ikuti tema perangkat.
const skripTema = `try{var t=localStorage.getItem("tema");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${jetbrains.variable} ${kalam.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: skripTema }} />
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
