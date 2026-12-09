import { profil } from "@/data/profil";
import { perjalanan } from "@/data/perjalanan";
import { FotoDiri } from "./FotoDiri";

// Catatan pulpen di pinggir halaman: hal yang dikerjakan, bukan jumlah commit atau nomor versi (9 Des 2026).
const catatan = [
  { nilai: String(perjalanan.length), label: "minggu magang" },
  { nilai: "1", label: "aplikasi marketplace konsultasi" },
  { nilai: "3", label: "peran pengguna" },
];

// Kalimat pembuka dengan satu potongan yang diberi stabilo (profil.sorot).
function KalimatSatu() {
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

// Lembar pertama. Nama raksasa yang menimpa foto (ciri jeremiebouchard.com: nama di atas video), foto sebagai
// polaroid ditempel selotip (ciri cyanswim.work). Nama berada di lapisan atas (z-10) dan tidak bisa diklik
// (pointer-events-none) supaya polaroid di bawahnya tetap bisa dibalik. Di HP polaroid turun ke bawah nama.
export function Hero() {
  return (
    <section aria-labelledby="hero-judul" className="lembar overflow-hidden px-5 pt-10 pb-14 sm:px-10 sm:pt-14 sm:pb-16">
      <div className="mx-auto max-w-5xl">
        {/* Blok nama dan polaroid. Di layar sedang ke atas polaroid diposisikan terhadap blok ini saja, dan tinggi
            minimal blok menjamin polaroid tidak turun menimpa kalimat di bawahnya (temuan foto 1024px, 9 Des). */}
        <div className="relative md:min-h-[19rem]">
          <h1
            id="hero-judul"
            className="pointer-events-none relative z-20 text-[clamp(3.6rem,13vw,11.5rem)] leading-[0.86] font-extrabold tracking-[-0.045em]"
          >
            {profil.nama.split(" ").map((kata) => (
              <span key={kata} className="block">
                {kata}{" "}
              </span>
            ))}
          </h1>
          <FotoDiri kelas="z-10 -mt-10 ml-auto mr-2 md:absolute md:top-0 md:left-[50%] md:mt-0 md:mr-0 md:w-48 lg:left-[54%] lg:w-56 xl:w-60" />
        </div>

        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="max-w-xl">
            <p className="text-lg font-semibold sm:text-xl">
              {profil.peran}
              <span className="text-redup font-normal">, magang di {profil.perusahaan}</span>
            </p>
            <p className="text-redup mt-4 text-lg leading-relaxed">
              <KalimatSatu />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#proyek"
                className="bg-pulpen text-latar inline-flex items-center rounded-md px-4 py-2.5 text-sm font-semibold transition hover:opacity-90 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                Lihat proyeknya
              </a>
              <a
                href="#kontak"
                className="border-teks/25 hover:border-pulpen hover:text-pulpen rounded-md border px-4 py-2.5 text-sm font-semibold transition active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                Hubungi saya
              </a>
            </div>
          </div>

          {/* Catatan pulpen dikurung kurung kurawal tulisan tangan. */}
          <div className="flex items-stretch gap-3">
            <svg aria-hidden="true" viewBox="0 0 16 120" preserveAspectRatio="none" className="text-pulpen w-3 shrink-0">
              <path
                d="M13 2 C 6 4, 7 20, 7 40 C 7 52, 4 58, 2 60 C 4 62, 7 68, 7 80 C 7 100, 6 116, 13 118"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <dl className="tangan -rotate-1 space-y-0.5 text-xl">
              {catatan.map((c) => (
                // dt harus sebelum dd di HTML; angka tampil di depan lewat order.
                <div key={c.label} className="flex gap-2">
                  <dt className="order-2">{c.label}</dt>
                  <dd className="order-1 font-bold">{c.nilai}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
