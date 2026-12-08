import { bab, commitBabTerbanyak } from "@/data/bab";
import { type Jenis } from "@/data/perjalanan";
import { AngkaNaik } from "./AngkaNaik";
import { Bagian } from "./Bagian";

// Perjalanan magang sebagai jalur 6 bab (Juli sampai Desember). Garis jalur di kiri terisi saat halaman digulir dan
// titik bab menyala saat bab itu sampai di tengah layar (CSS scroll-driven animation di globals.css, tanpa
// JavaScript). Browser yang belum mendukung, atau pengguna yang memilih gerak dikurangi, langsung melihat jalur penuh.
// Log mingguan asli tetap ada di setiap bab lewat <details>, jadi bisa dibuka dengan keyboard tanpa JavaScript.

const warnaJenis: Record<Jenis, string> = {
  feat: "text-tambah",
  fix: "text-hapus",
  test: "text-hash",
  docs: "text-aksen",
  chore: "text-redup",
};

const baris = [
  { kunci: "tantangan", label: "tantangan", warna: "text-hapus", tanda: "-" },
  { kunci: "keputusan", label: "keputusan", warna: "text-hash", tanda: "~" },
  { kunci: "hasil", label: "hasil", warna: "text-tambah", tanda: "+" },
] as const;

export function Perjalanan() {
  return (
    <Bagian id="perjalanan" perintah="git log --graph --since=2026-07-01" judul="Perjalanan dalam 6 bab">
      <p className="text-redup max-w-3xl leading-relaxed">
        Enam bulan, enam bab. Setiap bab berisi tantangan terbesar bulan itu, keputusan yang saya ambil, dan hasilnya.
        Angka commit dihitung dari riwayat git sungguhan; buka log mingguan untuk melihat rinciannya, termasuk
        kegagalan dan pelajarannya.
      </p>

      <div className="jalur relative mt-12">
        <span aria-hidden="true" className="bg-garis absolute top-2 bottom-2 left-[11px] w-0.5 rounded-full" />
        <span aria-hidden="true" className="jalur-isi bg-aksen absolute top-2 bottom-2 left-[11px] w-0.5 rounded-full" />
        <ol className="relative">

        {bab.map((b) => (
          <li key={b.ke} className="relative pb-12 pl-12 last:pb-2">
            <span
              aria-hidden="true"
              className="titik-bab border-latar bg-aksen text-latar absolute top-0 left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 font-mono text-[11px] font-bold"
            >
              {b.ke}
            </span>

            <article className="kartu-bab border-garis bg-kartu rounded-2xl border p-5 shadow-sm sm:p-6">
              <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-redup font-mono text-xs tracking-wider uppercase">
                  Bab {b.ke} · {b.bulan} 2026 · {b.rentang}
                </p>
                {b.rilisAwal && (
                  <p className="text-tambah font-mono text-xs">
                    tag: v{b.rilisAwal}
                    {b.rilisAkhir !== b.rilisAwal && <> → v{b.rilisAkhir}</>}
                  </p>
                )}
              </header>
              <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">{b.judul}</h3>

              <dl className="mt-4 space-y-3">
                {baris.map((r) => (
                  <div key={r.kunci} className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                    <dt className={`font-mono text-sm font-semibold ${r.warna}`}>
                      <span aria-hidden="true">{r.tanda} </span>
                      {r.label}
                    </dt>
                    <dd className="leading-relaxed">{b[r.kunci]}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center gap-3">
                <div className="bg-garis h-1.5 w-40 overflow-hidden rounded-full sm:w-64" aria-hidden="true">
                  <div
                    className="batang-commit bg-tambah h-full rounded-full"
                    style={{ width: `${(b.commit / commitBabTerbanyak) * 100}%` }}
                  />
                </div>
                <span className="text-redup font-mono text-xs">
                  <AngkaNaik nilai={b.commit} /> commit
                </span>
              </div>

              <details className="group mt-5">
                <summary className="text-aksen hover:text-teks inline-flex cursor-pointer items-center gap-2 font-mono text-sm transition-colors select-none">
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform group-open:rotate-90 motion-reduce:transition-none"
                  >
                    ›
                  </span>
                  log mingguan ({b.minggu.length} minggu)
                </summary>
                <ul className="border-garis mt-4 space-y-4 border-l pl-4">
                  {b.minggu.map((m) => (
                    <li key={m.ke}>
                      <p className="flex flex-wrap items-baseline gap-x-3 font-mono text-xs">
                        <span className="text-hash">minggu-{String(m.ke).padStart(2, "0")}</span>
                        <span className="text-redup">{m.tanggal}</span>
                        <span className="text-redup">{m.commit} commit</span>
                        {m.rilis && <span className="text-tambah">tag: v{m.rilis}</span>}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed">
                        <span className={`font-mono font-semibold ${warnaJenis[m.jenis]}`}>{m.jenis}:</span> {m.pesan}
                      </p>
                      {m.pelajaran && (
                        <p className="border-hapus bg-hapus-latar mt-2 rounded-r-lg border-l-2 px-3 py-2 text-sm leading-relaxed">
                          <span className="text-hapus font-mono text-xs font-semibold">pelajaran: </span>
                          {m.pelajaran}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </details>
            </article>
          </li>
        ))}
        </ol>
      </div>
      <p className="text-redup mt-2 pl-12 font-mono text-sm">
        <span className="text-aksen" aria-hidden="true">
          ●{" "}
        </span>
        HEAD: magang selesai 12 Desember 2026
      </p>
    </Bagian>
  );
}
