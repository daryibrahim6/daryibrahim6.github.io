import { profil } from "@/data/profil";

// Foto diri dibingkai seperti avatar commit dengan label "HEAD -> dary". Saat kursor diarahkan, foto berubah dari
// hitam putih ke berwarna dan labelnya menampilkan perintah git show. Selama foto belum ada, tampil inisial.
export function FotoDiri() {
  return (
    <figure className="group relative mx-auto w-56 sm:w-64">
      <div className="border-garis bg-kartu relative aspect-[4/5] overflow-hidden rounded-2xl border shadow-sm">
        {profil.foto ? (
          // eslint-disable-next-line @next/next/no-img-element -- situs statis; foto sudah dikecilkan manual
          <img
            src={profil.foto}
            alt={`Foto ${profil.nama}`}
            width={512}
            height={640}
            // Foto menjadi elemen LCP (Lighthouse 8 Des): minta browser memuatnya lebih dulu.
            fetchPriority="high"
            className="h-full w-full object-cover grayscale transition duration-500 group-hover:grayscale-0 motion-reduce:transition-none"
          />
        ) : (
          <div
            role="img"
            aria-label={`Inisial ${profil.nama}`}
            className="text-redup flex h-full w-full items-center justify-center font-mono text-5xl font-bold"
          >
            DIA
          </div>
        )}
      </div>
      <figcaption className="border-garis bg-kartu absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full border px-3 py-1 font-mono text-xs whitespace-nowrap shadow-sm">
        <span className="text-hash">HEAD</span> <span aria-hidden="true">-&gt;</span>
        <span className="sr-only">menunjuk ke</span> <span className="text-aksen">dary</span>
        <span className="text-redup hidden group-hover:inline"> · magang selesai</span>
      </figcaption>
    </figure>
  );
}
