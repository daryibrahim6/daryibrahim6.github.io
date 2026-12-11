import { Hero } from "@/components/Hero";
import { Kontak } from "@/components/Kontak";
import { Bendera, Navigasi } from "@/components/Navigasi";
import { Perjalanan } from "@/components/Perjalanan";
import { Proyek } from "@/components/Proyek";
import { SampulBuka } from "@/components/SampulBuka";
import { Skill } from "@/components/Skill";
import { Tentang } from "@/components/Tentang";
import { Tumpukan } from "@/components/Tumpukan";

// Satu halaman, urutan sesuai brief mentor: Hero, Tentang saya, Proyek magang, Perjalanan, Skill, Kontak.
// Setiap bagian adalah selembar kertas; saat digulir, lembar berikutnya naik menutupi lembar sebelumnya.
// Lembar terakhir (Kontak) adalah sampul belakang. Tab indeks di tepi kanan menjadi menu di layar lebar.
// Pratinjau 10 Des: lembar dilebarkan (keluhan Dary "terlalu sempit ke tengah").
// Pratinjau 11 Des A-binder (pilihan Dary "ring binder di kiri"; keluhan "kita kayak card biasa, referensi kayak buku"):
// semua lembar dijilid dalam satu ordner. Sampul karton biru terlihat di tepi kanan dan bawah, tiga cincin logam di
// kiri tetap di layar saat lembar digulir di bawahnya, tab indeks keluar dari tepi kanan. Lebar diatur .lebar-jilid.
export default function Beranda() {
  return (
    <>
      <SampulBuka />
      <Navigasi />
      <Bendera />
      <Tumpukan />
      <div className="lebar-jilid mx-auto px-1.5 pt-2 pb-6 sm:px-6">
        <div className="jilid">
          <span aria-hidden="true" className="cincin-kolom">
            <span className="cincin" />
          </span>
          <main id="isi" className="space-y-4">
            <Hero />
            <Tentang />
            <Proyek />
            <Perjalanan />
            <Skill />
            <Kontak />
          </main>
        </div>
      </div>
    </>
  );
}
