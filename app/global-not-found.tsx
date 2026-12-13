import type { Metadata } from "next";
import { kelasHuruf, SkripAwal, viewportBersama } from "@/components/Kerangka";
import "./globals.css";

// Halaman 404 untuk alamat yang tidak ada. Sejak 14 Des 2026 situs punya dua root layout (Indonesia dan Inggris), jadi
// 404 tidak bisa lagi memakai not-found.tsx di bawah satu layout; dokumentasi Next.js meminta global-not-found.tsx
// (diaktifkan lewat experimental.globalNotFound di next.config.ts). Berkas ini tidak melewati layout mana pun, jadi
// gaya, huruf, dan skrip tema dipasang sendiri di sini. Alamat yang salah tidak memberi tahu bahasanya, jadi isinya
// ditulis dalam dua bahasa.
export const metadata: Metadata = {
  title: "Halaman tidak ditemukan / Page not found | Dary Ibrahim Akram",
};
export const viewport = viewportBersama;

// Selembar kertas kosong di meja, gaya yang sama dengan beranda.
export default function TidakDitemukan() {
  return (
    <html lang="id" className={kelasHuruf} suppressHydrationWarning>
      <head>
        <SkripAwal sampul={false} />
      </head>
      <body className="font-sans antialiased">
        <main id="isi" className="flex min-h-screen items-center justify-center px-3">
          <div className="lembar w-full max-w-xl px-8 py-14 sm:px-12">
            <p className="tangan text-2xl">halaman ini sobek</p>
            <h1 className="mt-2 text-6xl font-extrabold tracking-tight">404</h1>
            <p className="text-redup mt-4 leading-relaxed">Halaman yang dicari tidak ada di buku catatan ini.</p>
            <p lang="en" className="text-redup mt-2 leading-relaxed">
              The page you are looking for is not in this notebook.
            </p>
            {/* <a> biasa, bukan next/link: halaman ini di luar kedua root layout, jadi perpindahan selalu memuat ulang
                halaman penuh, dan prefetch next/link menghasilkan 404 di static export (lihat components/Navigasi.tsx). */}
            <div className="mt-8 flex flex-wrap gap-3">
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- alasan di atas */}
              <a
                href="/"
                className="bg-pulpen text-latar inline-flex rounded-md px-4 py-2.5 text-sm font-semibold hover:opacity-90"
              >
                Kembali ke halaman depan
              </a>
              <a
                href="/en/"
                lang="en"
                className="border-teks/25 hover:border-pulpen hover:text-pulpen inline-flex rounded-md border px-4 py-2.5 text-sm font-semibold"
              >
                Back to the front page
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
