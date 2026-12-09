import type { Metadata } from "next";
import Link from "next/link";

// Judul tab sendiri supaya halaman 404 tidak terbaca sebagai beranda (Next 16: not-found akar boleh mengekspor metadata).
export const metadata: Metadata = {
  title: "Halaman tidak ditemukan | Dary Ibrahim Akram",
};

// Selembar kertas kosong di meja, gaya yang sama dengan beranda.
export default function TidakDitemukan() {
  return (
    <main id="isi" className="flex min-h-screen items-center justify-center px-3">
      <div className="lembar w-full max-w-xl px-8 py-14 sm:px-12">
        <p className="tangan text-2xl">halaman ini sobek</p>
        <h1 className="mt-2 text-6xl font-extrabold tracking-tight">404</h1>
        <p className="text-redup mt-4 leading-relaxed">Halaman yang dicari tidak ada di buku catatan ini.</p>
        <Link
          href="/"
          className="bg-pulpen text-latar mt-8 inline-flex rounded-md px-4 py-2.5 text-sm font-semibold hover:opacity-90"
        >
          Kembali ke halaman depan
        </Link>
      </div>
    </main>
  );
}
