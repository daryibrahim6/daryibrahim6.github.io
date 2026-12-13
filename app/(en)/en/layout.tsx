import { kelasHuruf, LewatiKeIsi, metadataUntuk, SkripAwal, viewportBersama } from "@/components/Kerangka";
import { ambilIsi } from "@/data/isi";
import "../../globals.css";

// Root layout versi Inggris (alamat "/en/", pilihan Dary 14 Des 2026). Pasangan dari app/(id)/layout.tsx.
export const metadata = metadataUntuk("en");
export const viewport = viewportBersama;

export default function TataLetakInggris({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={kelasHuruf} suppressHydrationWarning>
      <head>
        <SkripAwal />
      </head>
      <body className="font-sans antialiased">
        <LewatiKeIsi teks={ambilIsi("en").ui.lewati} />
        {children}
      </body>
    </html>
  );
}
