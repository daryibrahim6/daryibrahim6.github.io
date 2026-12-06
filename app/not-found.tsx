import type { Metadata } from "next";
import Link from "next/link";

// Judul tab sendiri supaya halaman 404 tidak terbaca sebagai beranda (Next 16: not-found akar boleh mengekspor metadata).
export const metadata: Metadata = {
  title: "Halaman tidak ditemukan | Dary Ibrahim Akram",
};

export default function TidakDitemukan() {
  return (
    <main id="isi" className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-5 font-mono">
      <p className="text-hapus">fatal: halaman ini tidak ada di riwayat.</p>
      <h1 className="mt-3 font-sans text-3xl font-bold">404</h1>
      <Link href="/" className="text-aksen mt-6 underline underline-offset-4">
        git checkout beranda
      </Link>
    </main>
  );
}
