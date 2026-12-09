import { proyek } from "@/data/proyek";
import { Bagian, Baris } from "./Bagian";

// Proyek magang sebagai satu studi kasus: masalah, peran, alat, cara kerja, hasil (urutan brief mentor).
// Tanpa foto layar sistem kantor (aturan brief): alurnya digambar ulang sebagai sketsa garis tangan dengan HTML dan CSS.
export function Proyek() {
  return (
    <Bagian id="proyek" judul={`Proyek magang: ${proyek.nama}`} pengantar={proyek.ringkas}>
      <Sketsa />

      <div className="mt-16 max-w-4xl space-y-10 leading-relaxed">
        <Baris label="Masalah">
          <dl className="space-y-3">
            {proyek.masalah.map((m) => (
              <div key={m.siapa} className="grid gap-1 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-semibold">{m.siapa}</dt>
                <dd className="text-redup">{m.isi}</dd>
              </div>
            ))}
          </dl>
        </Baris>

        <Baris label="Peran saya">
          <ul className="text-redup space-y-2">
            {proyek.peran.map((p) => (
              <li key={p} className="flex gap-2">
                <span aria-hidden="true" className="tangan text-lg">
                  -
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Baris>

        <Baris label="Alat">
          <dl className="space-y-1.5">
            {proyek.stack.map((s) => (
              <div key={s.grup} className="grid gap-x-4 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
                <dt className="font-semibold">{s.grup}</dt>
                <dd className="text-redup">{s.isi.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Baris>

        <Baris label="Cara kerja">
          <ol className="space-y-4">
            {proyek.proses.map((p, i) => (
              <li key={p.langkah} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="sketsa tangan text-pulpen flex h-9 w-9 shrink-0 items-center justify-center text-lg font-bold"
                >
                  {i + 1}
                </span>
                <p>
                  <span className="font-semibold">{p.langkah}.</span> <span className="text-redup">{p.isi}</span>
                </p>
              </li>
            ))}
          </ol>
        </Baris>

        <Baris label="Hasil">
          <dl className="grid gap-6 sm:grid-cols-3">
            {proyek.hasil.map((h) => (
              // dt wajib sebelum dd dalam HTML; flex-col-reverse menaruh angka di atas secara visual.
              <div key={h.label} className="flex flex-col-reverse">
                <dt className="text-redup mt-1 text-sm leading-snug">{h.label}</dt>
                <dd className="tangan text-5xl font-bold">{h.angka}</dd>
              </div>
            ))}
          </dl>
        </Baris>
      </div>
    </Bagian>
  );
}

// Sketsa alur utama klien: kotak bergaris tangan dan panah pulpen. Satu baris di layar lebar (1024px ke atas);
// di bawahnya tersusun ke bawah supaya tidak ada panah yang menggantung di ujung baris.
function Sketsa() {
  return (
    <figure className="max-w-5xl">
      <ol aria-label="Alur utama klien" className="flex flex-col items-start gap-1 lg:flex-row lg:items-center">
        {proyek.alur.map((langkah, i) => (
          <li key={langkah} className="flex flex-col items-start gap-1 lg:flex-row lg:items-center">
            <span
              className={`sketsa tangan bg-latar px-3.5 py-2 text-lg whitespace-nowrap ${i % 2 ? "sketsa-2 -rotate-1" : "rotate-1"}`}
            >
              {langkah}
            </span>
            {i < proyek.alur.length - 1 && <Panah />}
          </li>
        ))}
      </ol>
      <figcaption className="tangan mt-5 text-lg">
        sketsa alur klien, digambar ulang sendiri; foto layar aplikasi kantor sengaja tidak ditampilkan
      </figcaption>
    </figure>
  );
}

function Panah() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 20"
      className="text-pulpen ml-6 h-5 w-10 shrink-0 rotate-90 lg:mx-1 lg:ml-1 lg:rotate-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 11 C 14 6, 28 14, 42 9" />
      <path d="M35 4 L 43 9 L 36 15" />
    </svg>
  );
}
