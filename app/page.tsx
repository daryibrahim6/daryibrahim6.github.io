import { Hero } from "@/components/Hero";
import { Kontak } from "@/components/Kontak";
import { Bendera, Navigasi } from "@/components/Navigasi";
import { Perjalanan } from "@/components/Perjalanan";
import { Proyek } from "@/components/Proyek";
import { Skill } from "@/components/Skill";
import { Tentang } from "@/components/Tentang";
import { Tumpukan } from "@/components/Tumpukan";

// Satu halaman, urutan sesuai brief mentor: Hero, Tentang saya, Proyek magang, Perjalanan, Skill, Kontak.
// Setiap bagian adalah selembar kertas; saat digulir, lembar berikutnya naik menutupi lembar sebelumnya.
// Lembar terakhir (Kontak) adalah sampul belakang. Post-it di tepi kanan menjadi menu di layar lebar.
export default function Beranda() {
  return (
    <>
      <Navigasi />
      <Bendera />
      <Tumpukan />
      <main id="isi" className="mx-auto max-w-6xl space-y-6 px-2 pt-2 pb-6 sm:px-6 lebar:px-0">
        <Hero />
        <Tentang />
        <Proyek />
        <Perjalanan />
        <Skill />
        <Kontak />
      </main>
    </>
  );
}
