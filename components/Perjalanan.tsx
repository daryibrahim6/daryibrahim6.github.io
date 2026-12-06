import { perjalanan, type Jenis } from "@/data/perjalanan";
import { Bagian } from "./Bagian";

// Perjalanan magang ditampilkan seperti `git log --graph`: titik per minggu di garis vertikal, terbaru di atas.
// Lebar batang = jumlah commit minggu itu dibanding minggu tersibuk. Pelajaran dibuka lewat <details>, jadi
// bisa dipakai dengan keyboard tanpa JavaScript.

const warnaJenis: Record<Jenis, string> = {
  feat: "text-tambah",
  fix: "text-hapus",
  test: "text-hash",
  docs: "text-aksen",
  chore: "text-redup",
};

const terbanyak = Math.max(...perjalanan.map((m) => m.commit));
const terbaruDulu = [...perjalanan].reverse();

export function Perjalanan() {
  return (
    <Bagian id="perjalanan" perintah="git log --graph --since=2026-07-01" judul="Perjalanan 24 minggu">
      <p className="text-redup max-w-3xl leading-relaxed">
        Satu minggu satu commit, terbaru di atas. Angka di kanan adalah jumlah commit sungguhan minggu itu. Minggu yang
        punya kegagalan diberi tanda <span className="text-hapus font-mono">pelajaran</span>; buka untuk membaca apa
        yang salah dan apa yang saya ubah sesudahnya.
      </p>

      <ol className="border-garis relative mt-10 ml-2 border-l">
        {terbaruDulu.map((m, i) => {
          const bulanBaru = i === 0 || terbaruDulu[i - 1].bulan !== m.bulan;
          return (
            <li key={m.ke} className="relative pb-7 pl-7">
              <span
                aria-hidden="true"
                className={`border-latar absolute top-1.5 -left-[7px] h-3 w-3 rounded-full border-2 ${
                  i === 0 ? "bg-aksen" : "bg-hash"
                }`}
              />
              {bulanBaru && (
                <p className="text-redup mb-2 font-mono text-xs tracking-wider uppercase">{m.bulan} 2026</p>
              )}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-sm">
                <span className="text-hash">minggu-{String(m.ke).padStart(2, "0")}</span>
                {i === 0 && (
                  <span className="text-aksen">
                    (HEAD <span aria-hidden="true">-&gt;</span> magang)
                  </span>
                )}
                {m.rilis && <span className="text-tambah">(tag: v{m.rilis})</span>}
                <span className="text-redup">{m.tanggal}</span>
              </div>
              <p className="mt-1 leading-relaxed">
                <span className={`font-mono text-sm font-semibold ${warnaJenis[m.jenis]}`}>{m.jenis}:</span>{" "}
                {m.pesan}
              </p>
              {m.commit > 0 && (
                <div className="mt-2 flex items-center gap-3">
                  <div className="bg-garis h-1.5 w-40 overflow-hidden rounded-full sm:w-56" aria-hidden="true">
                    <div className="bg-tambah h-full rounded-full" style={{ width: `${(m.commit / terbanyak) * 100}%` }} />
                  </div>
                  <span className="text-redup font-mono text-xs">{m.commit} commit</span>
                </div>
              )}
              {m.pelajaran && (
                <details className="group mt-3 max-w-2xl">
                  <summary className="text-hapus cursor-pointer font-mono text-xs select-none">
                    pelajaran <span className="text-redup">(git show)</span>
                  </summary>
                  <p className="border-hapus bg-hapus-latar mt-2 rounded-r-lg border-l-2 px-4 py-3 text-sm leading-relaxed">
                    {m.pelajaran}
                  </p>
                </details>
              )}
            </li>
          );
        })}
        <li className="relative pl-7">
          <span aria-hidden="true" className="bg-garis absolute top-1.5 -left-[7px] h-3 w-3 rounded-full" />
          <p className="text-redup font-mono text-sm">root: mulai magang, 1 Juli 2026</p>
        </li>
      </ol>
    </Bagian>
  );
}
