import { profil } from "@/data/profil";

// Foto diri sebagai polaroid yang ditempel selotip di halaman. Saat disentuh kursor, polaroid jadi lurus dan foto
// berubah dari hitam putih ke berwarna. Selama foto belum ada, tampil inisial.
export function FotoDiri() {
  return (
    <figure className="polaroid group relative mx-auto w-56 sm:w-64">
      <span aria-hidden="true" className="selotip -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-200">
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
            className="flex h-full w-full items-center justify-center text-5xl font-bold text-neutral-500"
          >
            DIA
          </div>
        )}
      </div>
      <figcaption className="absolute right-0 bottom-2 left-0 text-center font-[family-name:var(--font-tangan)] text-xl text-[#2747a6]">
        Dary, 2026
      </figcaption>
    </figure>
  );
}
