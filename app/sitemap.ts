import type { MetadataRoute } from "next";
import { alamat, situs } from "@/data/isi";

// sitemap.xml (14 Des 2026, pilihan Dary). Situs baru dengan sedikit tautan dari luar paling terbantu sitemap (Google
// Search Central, "Learn about sitemaps"). Tiap versi bahasa menyebut pasangannya (hreflang), sama dengan
// alternates.languages di components/Kerangka.tsx; versi Indonesia menjadi x-default. Alamat harus lengkap karena
// sitemap tidak membaca metadataBase. lastModified sengaja tidak diisi: tanggal yang tidak ikut diperbarui saat isi
// berubah justru menyesatkan, dan Google hanya memakai lastmod yang terbukti akurat.
// force-static wajib untuk route handler saat output "export" (dokumentasi Next.js: Static Exports, Route Handlers).
export const dynamic = "force-static";

const bahasaLain = {
  id: `${situs}${alamat.id}`,
  en: `${situs}${alamat.en}`,
  "x-default": `${situs}${alamat.id}`,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${situs}${alamat.id}`, alternates: { languages: bahasaLain } },
    { url: `${situs}${alamat.en}`, alternates: { languages: bahasaLain } },
  ];
}
