import type { Isi } from "@/data/isi";
import { Bagian, Baris } from "./Bagian";

// Proyek magang sebagai satu studi kasus: masalah, peran, alat, cara kerja, hasil (urutan brief mentor).
// 11 Des (pilihan Dary): dua foto layar berdata uji fiktif ditempel seperti cetakan foto di kertas, lalu sketsa alur
// garis tangan. Brief mentor membolehkan "demo data dummy"; panel admin tetap tidak ditampilkan.
export function Proyek({ isi }: { isi: Isi }) {
  const { proyek, ui } = isi;
  return (
    <Bagian id="proyek" judul={ui.proyek.judul(proyek.nama)} pengantar={proyek.ringkas}>
      <FotoLayar isi={isi} />
      <Sketsa isi={isi} />

      {/* 11 Des (revisi: sisi kanan terasa kosong, kritik P3): di 1280px ke atas catatan dibagi dua kolom. Kiri:
          masalah, peran, cara kerja. Kanan: alat dan hasil di kartu bergaris tepi (tidak menempel saat digulir, karena
          lembarnya sendiri sudah menempel).
          Di bawah 1280px kolom kanan turun ke bawah dengan urutan brief mentor tetap (alat sebelum hasil). */}
      <div className="mt-16 grid gap-10 leading-relaxed xl:grid-cols-[minmax(0,1fr)_19rem] xl:gap-14">
        <div className="space-y-10">
        <Baris label={ui.proyek.masalah}>
          <dl className="space-y-3">
            {proyek.masalah.map((m) => (
              <div key={m.siapa} className="grid gap-1 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-semibold">{m.siapa}</dt>
                <dd className="text-redup">{m.isi}</dd>
              </div>
            ))}
          </dl>
        </Baris>

        <Baris label={ui.proyek.peran}>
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

        <Baris label={ui.proyek.caraKerja}>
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
        </div>

        <aside aria-label={ui.proyek.samping} className="kartu-samping space-y-10 xl:self-start">
          <BarisSamping label={ui.proyek.alat}>
            <dl className="space-y-1.5">
              {proyek.stack.map((s) => (
                <div key={s.grup} className="grid gap-x-4 sm:grid-cols-[9.5rem_minmax(0,1fr)] xl:grid-cols-1">
                  <dt className="font-semibold">{s.grup}</dt>
                  <dd className="text-redup">{s.isi.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </BarisSamping>

          <BarisSamping label={ui.proyek.hasil}>
            <dl className="grid gap-6 sm:grid-cols-3 xl:grid-cols-1 xl:gap-4">
              {proyek.hasil.map((h) => (
                // dt wajib sebelum dd dalam HTML; flex-col-reverse menaruh angka di atas secara visual.
                <div key={h.label} className="flex flex-col-reverse">
                  <dt className="text-redup mt-1 text-sm leading-snug">{h.label}</dt>
                  <dd className="tangan text-5xl font-bold">{h.angka}</dd>
                </div>
              ))}
            </dl>
          </BarisSamping>
        </aside>
      </div>
    </Bagian>
  );
}

// Seperti Baris, tetapi di kolom samping (1280px ke atas) label pindah ke atas isi karena kolomnya sempit.
function BarisSamping({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8 xl:grid-cols-1 xl:gap-3">
      <h3 className="tangan text-2xl">{label}</h3>
      <div>{children}</div>
    </div>
  );
}

// Sketsa alur utama klien: kotak bergaris tangan dan panah pulpen. Satu baris di layar lebar (1024px ke atas);
// di bawahnya tersusun ke bawah supaya tidak ada panah yang menggantung di ujung baris.
function Sketsa({ isi }: { isi: Isi }) {
  const { proyek, ui } = isi;
  return (
    <figure className="mt-16 max-w-5xl">
      {/* Mendatar mulai 1280px: di 1024 lima langkah tidak muat di dalam jilid dan halaman bergeser 20px (11 Des). */}
      <ol aria-label={ui.proyek.alur} className="flex flex-col items-start gap-1 xl:flex-row xl:items-center">
        {proyek.alur.map((langkah, i) => (
          <li key={langkah} className="flex flex-col items-start gap-1 xl:flex-row xl:items-center">
            <span
              className={`sketsa tangan bg-latar px-3.5 py-2 text-lg whitespace-nowrap ${i % 2 ? "sketsa-2 -rotate-1" : "rotate-1"}`}
            >
              {langkah}
            </span>
            {i < proyek.alur.length - 1 && <Panah />}
          </li>
        ))}
      </ol>
      <figcaption className="tangan mt-5 text-lg">{ui.proyek.ketSketsa}</figcaption>
    </figure>
  );
}

// Dua cetakan foto layar bertempel selotip, sedikit miring seperti ditempel tangan; yang kedua turun sedikit di layar
// lebar supaya terasa ditempel, bukan grid kartu. Gambar 640 px untuk HP, 1200 px untuk layar lebar.
function FotoLayar({ isi }: { isi: Isi }) {
  const { proyek, ui } = isi;
  return (
    <figure className="max-w-5xl">
      <ul className="grid gap-10 md:grid-cols-2 md:gap-8">
        {proyek.foto.map((f, i) => (
          <li key={f.src} className={i % 2 ? "md:mt-12" : ""}>
            <div className={`cetak-layar relative ${i % 2 ? "rotate-[1.2deg]" : "rotate-[-1.4deg]"}`}>
              <span aria-hidden="true" className="selotip -top-3 left-6 z-10 rotate-[-6deg]" />
              <span aria-hidden="true" className="selotip -top-3 right-6 z-10 rotate-[5deg]" />
              {/* eslint-disable-next-line @next/next/no-img-element -- situs statis; ukuran disiapkan manual (WebP) */}
              <img
                src={`${f.src}-1200.webp`}
                srcSet={`${f.src}-640.webp 640w, ${f.src}-1200.webp 1200w`}
                sizes="(min-width: 768px) 30rem, 92vw"
                alt={f.alt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full rounded-[3px]"
              />
            </div>
            <p className="tangan mt-4 text-lg">{f.ket}</p>
          </li>
        ))}
      </ul>
      <figcaption className="text-redup mt-6 text-sm">{ui.proyek.ketFoto}</figcaption>
    </figure>
  );
}

function Panah() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 20"
      className="text-pulpen ml-6 h-5 w-10 shrink-0 rotate-90 xl:mx-1 xl:ml-1 xl:rotate-0"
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
