import { profil } from "@/data/profil";
import { perjalanan, totalCommit } from "@/data/perjalanan";
import { versiTerakhir } from "@/data/proyek";
import { FotoDiri } from "./FotoDiri";

const angka = [
  { nilai: String(perjalanan.length), label: "minggu magang" },
  { nilai: totalCommit.toLocaleString("id-ID"), label: "commit" },
  { nilai: "23", label: "alur diaudit" },
  { nilai: versiTerakhir, label: "rilis terakhir" },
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

// Halaman pertama buku catatan: nama, peran, satu kalimat, catatan pulpen berisi angka, dan foto polaroid.
export function Hero() {
  return (
    <section aria-labelledby="hero-judul" className="grid items-center gap-14 py-14 sm:py-20 md:grid-cols-[1fr_auto]">
      <div>
        <h1 id="hero-judul" className="text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl">
          {profil.nama}
        </h1>
        <p className="mt-4 text-lg font-semibold sm:text-xl">
          {profil.peran}
          <span className="text-redup font-normal"> di {profil.perusahaan}</span>
        </p>
        <p className="text-redup mt-5 max-w-xl text-lg leading-relaxed">
          <KalimatSatu />
        </p>

        {/* Catatan pulpen di pinggir halaman, dikurung tanda kurung kurawal tulisan tangan. */}
        <div className="mt-8 flex max-w-md items-stretch gap-3">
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
            {angka.map((a) => (
              // dt harus sebelum dd di HTML; angka tampil di depan lewat order.
              <div key={a.label} className="flex gap-2">
                <dt className="order-2">{a.label}</dt>
                <dd className="order-1 font-bold">{a.nilai}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#perjalanan"
            className="bg-pulpen text-latar inline-flex items-center rounded-md px-4 py-2.5 text-sm font-semibold transition hover:opacity-90 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            Baca 6 bab perjalanan
          </a>
          <a
            href="#kontak"
            className="border-teks/25 hover:border-pulpen hover:text-pulpen rounded-md border px-4 py-2.5 text-sm font-semibold transition active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            Hubungi saya
          </a>
        </div>
      </div>
      <FotoDiri />
    </section>
  );
}
