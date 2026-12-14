import { Hero } from "@/components/Hero";
import { Kontak } from "@/components/Kontak";
import { Bendera, Navigasi } from "@/components/Navigasi";
import { Perjalanan } from "@/components/Perjalanan";
import { Proyek } from "@/components/Proyek";
import { SampulBuka } from "@/components/SampulBuka";
import { Skill } from "@/components/Skill";
import { Tentang } from "@/components/Tentang";
import { Tumpukan } from "@/components/Tumpukan";
import { ambilIsi, type Bahasa } from "@/data/isi";

// Satu halaman, urutan sesuai brief mentor: Hero, Tentang saya, Proyek magang, Perjalanan, Skill, Kontak.
// Setiap bagian adalah selembar kertas; saat digulir, lembar berikutnya naik menutupi lembar sebelumnya.
// Lembar terakhir (Kontak) adalah sampul belakang. Tab indeks di tepi kanan menjadi menu di layar lebar.
// Pratinjau 10 Des: lembar dilebarkan (revisi: lembar terasa terlalu sempit di tengah).
// Pratinjau 11 Des A-binder (pilihan Dary "ring binder di kiri"; revisi: tampilan terasa seperti kartu biasa,
// referensinya seperti buku):
// semua lembar dijilid dalam satu ordner. Sampul karton biru terlihat di tepi kanan dan bawah, tiga cincin logam di
// kiri tetap di layar saat lembar digulir di bawahnya, tab indeks keluar dari tepi kanan. Lebar diatur .lebar-jilid.
// 14 Des: halaman yang sama dipakai versi Indonesia (app/(id)/page.tsx) dan Inggris (app/(en)/en/page.tsx).
export function Beranda({ bahasa }: { bahasa: Bahasa }) {
  const isi = ambilIsi(bahasa);
  return (
    <>
      <SampulBuka teks={isi.ui.sampul} />
      <Navigasi isi={isi} />
      <Bendera isi={isi} />
      <Tumpukan />
      <div className="lebar-jilid mx-auto px-1.5 pt-2 pb-6 sm:px-6">
        <div className="jilid">
          <span aria-hidden="true" className="cincin-kolom">
            <span className="cincin" />
          </span>
          <main id="isi" className="space-y-4">
            <Hero isi={isi} />
            <Tentang isi={isi} />
            <Proyek isi={isi} />
            <Perjalanan isi={isi} />
            <Skill isi={isi} />
            <Kontak isi={isi} />
          </main>
        </div>
      </div>
    </>
  );
}
