import { proyek } from "@/data/proyek";
import { Bagian } from "./Bagian";

// Proyek magang: masalah, peran, stack, proses, hasil. Tanpa foto layar sistem kantor (aturan brief mentor);
// alurnya digambar sendiri dengan HTML.
export function Proyek() {
  return (
    <Bagian id="proyek" perintah="git show --stat proyek-magang" judul={`Proyek magang: ${proyek.nama}`}>
      <p className="text-redup max-w-3xl text-lg leading-relaxed">{proyek.ringkas}</p>

      <ol aria-label="Alur utama klien" className="mt-8 flex flex-wrap items-center gap-2 font-mono text-sm">
        {proyek.alur.map((langkah, i) => (
          <li key={langkah} className="flex items-center gap-2">
            <span className="border-garis bg-kartu rounded-lg border px-3 py-2">
              <span className="text-hash">{i + 1}</span> {langkah}
            </span>
            {i < proyek.alur.length - 1 && (
              <span aria-hidden="true" className="text-redup">
                →
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Kotak judul="Masalah">
          <ul className="space-y-2">
            {proyek.masalah.map((m) => (
              <li key={m} className="text-redup flex gap-2">
                <span className="text-hapus font-mono" aria-hidden="true">
                  !
                </span>
                {m}
              </li>
            ))}
          </ul>
        </Kotak>
        <Kotak judul="Peran saya">
          <ul className="space-y-2">
            {proyek.peran.map((p) => (
              <li key={p} className="text-redup flex gap-2">
                <span className="text-tambah font-mono" aria-hidden="true">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Kotak>
      </div>

      <Kotak judul="Tech stack" kelas="mt-6">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {proyek.stack.map((s) => (
            <div key={s.grup}>
              <dt className="text-redup font-mono text-xs">{s.grup}</dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {s.isi.map((t) => (
                  <span key={t} className="border-garis rounded-md border px-2 py-0.5 text-sm">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Kotak>

      <Kotak judul="Proses kerja" kelas="mt-6">
        <ol className="grid gap-4 sm:grid-cols-5">
          {proyek.proses.map((p, i) => (
            <li key={p.langkah}>
              <p className="font-mono text-sm font-semibold">
                <span className="text-hash">{String(i + 1).padStart(2, "0")}</span> {p.langkah}
              </p>
              <p className="text-redup mt-1 text-sm leading-relaxed">{p.isi}</p>
            </li>
          ))}
        </ol>
      </Kotak>

      <h3 className="mt-10 font-mono text-sm font-semibold">Hasil</h3>
      <dl className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
        {proyek.hasil.map((h) => (
          // dt wajib sebelum dd dalam HTML; flex-col-reverse menaruh angka di atas secara visual.
          <div key={h.label} className="angkat border-garis bg-kartu flex flex-col-reverse rounded-xl border px-4 py-4">
            <dt className="text-redup mt-1 text-sm">{h.label}</dt>
            <dd className="font-mono text-2xl font-bold">{h.angka}</dd>
          </div>
        ))}
      </dl>
    </Bagian>
  );
}

function Kotak({ judul, kelas = "", children }: { judul: string; kelas?: string; children: React.ReactNode }) {
  return (
    <div className={`border-garis bg-kartu rounded-2xl border p-5 sm:p-6 ${kelas}`}>
      <h3 className="mb-4 font-mono text-sm font-semibold">{judul}</h3>
      {children}
    </div>
  );
}
