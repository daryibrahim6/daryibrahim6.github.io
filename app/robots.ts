import type { MetadataRoute } from "next";
import { situs } from "@/data/isi";

// robots.txt (14 Des 2026, pilihan Dary): semua halaman boleh dirayapi, dan mesin pencari diberi tahu letak sitemap.
// Memakai konvensi berkas metadata Next.js (dokumentasi: file-conventions/metadata/robots), dibuat sekali saat build
// menjadi out/robots.txt.
// force-static wajib untuk route handler saat output "export" (dokumentasi Next.js: Static Exports, Route Handlers).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${situs}/sitemap.xml`,
  };
}
