import { kelasHuruf, LewatiKeIsi, metadataUntuk, SkripAwal, viewportBersama } from "@/components/Kerangka";
import { ambilIsi } from "@/data/isi";
import "../globals.css";

// Root layout versi Indonesia (alamat utama "/"). Grup (id) tidak memengaruhi alamat; grup ini ada supaya versi
// Indonesia dan Inggris masing-masing punya <html lang> sendiri (dokumentasi Next.js: route groups, multiple root
// layouts). Bagian yang sama untuk kedua bahasa ada di components/Kerangka.tsx.
export const metadata = metadataUntuk("id");
export const viewport = viewportBersama;

export default function TataLetakIndonesia({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={kelasHuruf} suppressHydrationWarning>
      <head>
        <SkripAwal />
      </head>
      <body className="font-sans antialiased">
        <LewatiKeIsi teks={ambilIsi("id").ui.lewati} />
        {children}
      </body>
    </html>
  );
}
