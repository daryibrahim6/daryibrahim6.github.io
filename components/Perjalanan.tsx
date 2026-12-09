import { bab } from "@/data/bab";
import { Bagian } from "./Bagian";

// Perjalanan magang sebagai jurnal 6 bab (Juli sampai Desember). Garis tinta di kiri terisi saat halaman digulir dan
// titik bab menyala saat bab itu sampai di tengah layar (CSS scroll-driven animation di globals.css, tanpa
// JavaScript). Pelajaran dari kegagalan ditempel sebagai catatan tempel di samping bab (brief mentor: ceritakan juga
// kegagalannya). Catatan per minggu ada di <details>, jadi bisa dibuka dengan keyboard tanpa JavaScript.

const baris = [
  { kunci: "tantangan", label: "Tantangan" },
  { kunci: "keputusan", label: "Keputusan" },
  { kunci: "hasil", label: "Hasil" },
] as const;

export function Perjalanan() {
  return (
    <Bagian
      id="perjalanan"
      judul="Perjalanan magang"
      pengantar="Enam bulan, enam bab. Tiap bab berisi tantangan terbesar bulan itu, keputusan yang saya ambil, dan hasilnya. Kegagalan dan pelajarannya ditempel di samping; catatan per minggu bisa dibuka di tiap bab."
    >
      <div className="relative">
        <span aria-hidden="true" className="bg-garis absolute top-4 bottom-4 left-[7px] w-0.5 rounded-full" />
        <span aria-hidden="true" className="jalur-isi bg-pulpen absolute top-4 bottom-4 left-[7px] w-0.5 rounded-full" />
        <ol className="relative space-y-16">
          {bab.map((b) => {
            const pelajaran = b.minggu.filter((m) => m.pelajaran);
            return (
              <li key={b.ke} className="relative pl-10 sm:pl-14">
                <span aria-hidden="true" className="titik-bab bg-pulpen absolute top-3.5 left-0 h-4 w-4 rounded-full" />
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
                  <article aria-labelledby={`bab-${b.ke}`}>
                    <p className="flex flex-wrap items-baseline gap-x-3">
                      <span className="tangan text-3xl font-bold">{b.bulan}</span>
                      <span className="text-redup text-sm">
                        Bab {b.ke}, {b.rentang}
                      </span>
                    </p>
                    <h3 id={`bab-${b.ke}`} className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                      {b.judul}
                    </h3>
                    <dl className="mt-5 space-y-3">
                      {baris.map((r) => (
                        <div key={r.kunci} className="grid gap-1 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
                          <dt className="font-semibold">{r.label}</dt>
                          <dd className="text-redup leading-relaxed">{b[r.kunci]}</dd>
                        </div>
                      ))}
                    </dl>

                    <details className="group mt-6">
                      <summary className="text-pulpen hover:text-teks inline-flex cursor-pointer items-center gap-2 text-sm font-semibold transition-colors select-none">
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform group-open:rotate-90 motion-reduce:transition-none"
                        >
                          ›
                        </span>
                        Catatan per minggu ({b.minggu.length} minggu)
                      </summary>
                      <ul className="border-garis mt-4 space-y-3 border-l-2 pl-4">
                        {b.minggu.map((m) => (
                          <li key={m.ke} className="text-sm leading-relaxed">
                            <span className="font-semibold">Minggu {m.ke}</span>{" "}
                            <span className="text-redup">({m.tanggal})</span>: {m.pesan}
                          </li>
                        ))}
                      </ul>
                    </details>
                  </article>

                  {pelajaran.length > 0 && (
                    <div className="space-y-5 lg:pt-14">
                      {pelajaran.map((m) => (
                        <div key={m.ke} className="catatan-tempel max-w-sm p-4">
                          <p className="tangan text-lg">pelajaran, minggu {m.ke}</p>
                          <p className="mt-1 text-sm leading-relaxed">{m.pelajaran}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="tangan mt-10 pl-10 text-2xl sm:pl-14">12 Desember 2026: magang selesai.</p>
    </Bagian>
  );
}
