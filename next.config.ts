import type { NextConfig } from "next";

// Situs ini statis penuh: `next build` menghasilkan folder `out/` berisi HTML, CSS, dan JS biasa yang
// di-host GitHub Pages. Karena tidak ada server Next.js, fitur server (Server Actions, cookies, optimasi
// gambar bawaan) tidak dipakai. Rujukan: dokumentasi Next.js "Static Exports".
const nextConfig: NextConfig = {
  output: "export",
  // GitHub Pages menyajikan folder/index.html, jadi setiap halaman dibuat sebagai folder.
  trailingSlash: true,
  // Optimasi gambar bawaan butuh server; foto sudah dikecilkan manual sebelum ditaruh di public/.
  images: { unoptimized: true },
};

export default nextConfig;
