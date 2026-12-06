import { DiffSkill } from "@/components/DiffSkill";
import { Hero } from "@/components/Hero";
import { Kontak } from "@/components/Kontak";
import { Navigasi } from "@/components/Navigasi";
import { Perjalanan } from "@/components/Perjalanan";
import { Proyek } from "@/components/Proyek";
import { Tentang } from "@/components/Tentang";
import { Terminal } from "@/components/Terminal";

// Satu halaman, urutan sesuai brief mentor: Hero, Tentang saya, Proyek magang, Perjalanan, Skill, Kontak.
export default function Beranda() {
  return (
    <>
      <Navigasi />
      <main id="isi" className="mx-auto max-w-5xl px-5">
        <Hero />
        <Tentang />
        <Proyek />
        <Perjalanan />
        <DiffSkill />
        <Kontak />
      </main>
      <footer className="border-garis mt-10 border-t">
        <div className="mx-auto max-w-5xl space-y-6 px-5 py-10">
          <Terminal />
          <p className="text-redup text-sm">
            Dibuat dengan Next.js dan Tailwind CSS, di-deploy otomatis ke GitHub Pages lewat GitHub Actions. Tidak memuat
            data, kode, atau foto layar sistem kantor.
          </p>
        </div>
      </footer>
    </>
  );
}
