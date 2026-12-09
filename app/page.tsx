import { DiffSkill } from "@/components/DiffSkill";
import { Hero } from "@/components/Hero";
import { Kontak } from "@/components/Kontak";
import { Bendera, Navigasi } from "@/components/Navigasi";
import { Perjalanan } from "@/components/Perjalanan";
import { Proyek } from "@/components/Proyek";
import { Tentang } from "@/components/Tentang";
import { Terminal } from "@/components/Terminal";

// Satu halaman, urutan sesuai brief mentor: Hero, Tentang saya, Proyek magang, Perjalanan, Skill, Kontak.
// Seluruh isi berada di selembar kertas di atas meja; post-it di tepi kanan kertas menjadi menu di layar lebar.
export default function Beranda() {
  return (
    <>
      <Navigasi />
      <div className="kertas relative mx-auto mb-10 max-w-6xl sm:mx-6 sm:mt-2 lg:mx-auto">
        <Bendera />
        <main id="isi" className="mx-auto max-w-5xl px-5 sm:px-10">
          <Hero />
          <Tentang />
          <Proyek />
          <Perjalanan />
          <DiffSkill />
          <Kontak />
        </main>
        <footer className="border-garis border-t">
          <div className="mx-auto max-w-5xl space-y-6 px-5 py-10 sm:px-10">
            <Terminal />
            <p className="text-redup text-sm">
              Dibuat dengan Next.js dan Tailwind CSS, di-deploy otomatis ke GitHub Pages lewat GitHub Actions. Tidak
              memuat data, kode, atau foto layar sistem kantor.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
