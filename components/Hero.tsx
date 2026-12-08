import { profil } from "@/data/profil";
import { perjalanan, totalCommit } from "@/data/perjalanan";
import { versiTerakhir } from "@/data/proyek";
import { FotoDiri } from "./FotoDiri";

const angka = [
  { nilai: String(perjalanan.length), label: "minggu magang" },
  { nilai: totalCommit.toLocaleString("id-ID"), label: "commit" },
  { nilai: "23", label: "alur diaudit" },
  { nilai: versiTerakhir, label: "versi terakhir" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-judul" className="grid items-center gap-12 py-16 sm:py-24 md:grid-cols-[1fr_auto]">
      <div>
        <p className="text-redup font-mono text-sm break-words">
          <span className="text-aksen">dary@polindra</span>:~$ git log --author=&quot;{profil.nama}&quot;
          <span className="kursor" aria-hidden="true">
            ▍
          </span>
        </p>
        <h1 id="hero-judul" className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">
          {profil.nama}
        </h1>
        <p className="mt-3 font-mono text-base">
          <span className="text-hash">{profil.peran}</span>
          <span className="text-redup"> @ {profil.perusahaan}</span>
        </p>
        <p className="text-redup mt-5 max-w-xl text-lg leading-relaxed">{profil.kalimatSatu}</p>

        <dl className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
          {angka.map((a) => (
            <div key={a.label} className="border-garis bg-kartu rounded-xl border px-3 py-3">
              <dt className="text-redup text-xs">{a.label}</dt>
              <dd className="mt-1 font-mono text-xl font-bold">{a.nilai}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#perjalanan"
            className="bg-teks text-latar rounded-lg px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
          >
            Baca log perjalanan
          </a>
          <a
            href="#kontak"
            className="border-garis hover:border-aksen rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors"
          >
            Hubungi saya
          </a>
        </div>
      </div>
      <FotoDiri />
    </section>
  );
}
