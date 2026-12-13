import type { Isi } from "@/data/isi";
import { perjalanan } from "@/data/perjalanan";
import { FotoDiri } from "./FotoDiri";

// Kalimat pembuka dengan satu potongan yang diberi stabilo (profil.sorot).
function KalimatSatu({ profil }: { profil: Isi["profil"] }) {
  const i = profil.kalimatSatu.indexOf(profil.sorot);
  if (i < 0) return <>{profil.kalimatSatu}</>;
  return (
    <>
      {profil.kalimatSatu.slice(0, i)}
      <mark className="stabilo">{profil.sorot}</mark>
      {profil.kalimatSatu.slice(i + profil.sorot.length)}
    </>
  );
}

// Lembar pertama. Pratinjau 10 Des (katalog JB-02, keluhan Dary "fotonya kecil bgt, kanan serasa kosong"): foto menjadi
// bidang besar di kolom kanan setinggi blok nama, dan nama melintas menimpa tepi kiri foto (ciri jeremiebouchard.com:
// nama di atas video). Huruf nama diberi garis tepi warna kertas (.nama-tempel) supaya tetap terbaca di atas foto.
// Nama tidak bisa diklik (pointer-events-none) supaya polaroid di bawahnya tetap bisa dibalik. Di HP foto turun ke
// bawah nama (di bawah 1024px sejak jilid binder 11 Des: di tablet 768 kolom teks tinggal 100px). Catatan angka dibesarkan jadi tiga angka tulisan tangan (kritik B4).
// 11 Des siang (kritik P10): di laptop berlayar pendek ukuran nama mengikuti tinggi layar (#hero-judul, .hero-bawah,
// .hero-aksi di globals.css) supaya tombol "Lihat proyeknya" masuk layar pertama.
export function Hero({ isi }: { isi: Isi }) {
  const { profil, ui } = isi;
  // Catatan pulpen di pinggir halaman: hal yang dikerjakan, bukan jumlah commit atau nomor versi (9 Des 2026).
  const catatan = [
    { nilai: String(perjalanan.length), label: ui.hero.catatan.minggu },
    { nilai: "1", label: ui.hero.catatan.aplikasi },
    { nilai: "3", label: ui.hero.catatan.peran },
  ];
  return (
    <section aria-labelledby="hero-judul" className="lembar overflow-hidden px-5 pt-10 pb-14 sm:px-10 sm:pt-14 sm:pb-16">
      <div className="mx-auto grid max-w-[80rem] lg:grid-cols-[minmax(0,1fr)_minmax(16rem,29rem)] lg:gap-x-10 xl:gap-x-14">
        <h1
          id="hero-judul"
          className="nama-tempel pointer-events-none relative z-20 text-[clamp(3.6rem,12vw,12rem)] leading-[0.86] font-extrabold tracking-[-0.045em] lg:col-start-1 lg:row-start-1 lg:mr-[-9rem] lg:self-start lg:pt-2 xl:mr-[-12rem]"
        >
          {profil.nama.split(" ").map((kata) => (
            <span key={kata} className="block">
              {kata}{" "}
            </span>
          ))}
        </h1>

        <FotoDiri
          besar
          foto={profil.foto}
          balikFoto={profil.balikFoto}
          teks={{ alt: ui.foto.alt(profil.nama), balik: ui.foto.balik, balikSr: ui.foto.balikSr, tanda: ui.foto.tanda }}
          kelas="polaroid-besar z-10 mt-3 ml-auto mr-1 w-60 sm:w-80 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-2 lg:mr-0 lg:w-full lg:self-start"
        />

        <div className="hero-bawah mt-10 lg:col-start-1 lg:row-start-2 lg:mt-12 lg:self-end">
          <p className="max-w-xl text-lg font-semibold sm:text-xl">
            {profil.peran}
            <span className="text-redup font-normal">, {ui.hero.magangDi} {profil.perusahaan}</span>
          </p>
          <p className="text-redup mt-4 max-w-xl text-lg leading-relaxed sm:text-xl">
            <KalimatSatu profil={profil} />
          </p>
          <div className="hero-aksi mt-8 flex flex-wrap items-end gap-x-10 gap-y-8">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#proyek"
                className="bg-pulpen text-latar inline-flex items-center rounded-md px-5 py-3 text-sm font-semibold transition hover:opacity-90 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                {ui.hero.lihatProyek}
              </a>
              {/* Tombol kedua sebagai perangko bergerigi (katalog DA-09, kritik B5: tombol jangan bergaya aplikasi). */}
              <a href="#kontak" className="perangko text-sm font-semibold">
                {ui.hero.hubungi}
              </a>
            </div>

            <dl className="flex gap-6">
              {catatan.map((c) => (
                // dt harus sebelum dd di HTML; angka tampil di atas lewat order.
                <div key={c.label} className="flex flex-col">
                  <dt className="tangan order-2 text-[0.95rem] leading-tight">{c.label}</dt>
                  <dd className="tangan order-1 text-5xl leading-none font-bold">{c.nilai}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
