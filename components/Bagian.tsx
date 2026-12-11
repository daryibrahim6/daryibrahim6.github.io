import { tautan } from "./Navigasi";

// Setiap bagian adalah selembar kertas sendiri (lembar bertumpuk, lihat globals.css). Judulnya ditempeli selotip
// berwarna bab, warna yang sama dengan post-it menu bagian itu (ciri warna per bab dari dada-montreal.ca).
export function Bagian({
  id,
  judul,
  pengantar,
  children,
  sesudah,
  kertas = "titik",
}: {
  id: string;
  judul: string;
  pengantar?: React.ReactNode;
  children: React.ReactNode;
  // Isi yang boleh selebar lembar (di luar batas lebar teks), misalnya bab menyamping di Perjalanan.
  sesudah?: React.ReactNode;
  // Jenis kertas: titik (bawaan) atau kotak-kotak (pratinjau 10 Des, katalog CY-07, dipakai Skill).
  kertas?: "titik" | "kotak";
}) {
  const warna = tautan.find((t) => t.href === `#${id}`)?.warna ?? "#ffe45e";
  return (
    <section id={id} aria-labelledby={`${id}-judul`} className={`lembar px-5 py-14 sm:px-10 sm:py-20 ${kertas === "kotak" ? "kertas-kotak" : ""}`}>
      <div className="mx-auto max-w-[72rem]">
        <h2 id={`${id}-judul`} className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          <span className="selotip-judul" style={{ "--warna": warna } as React.CSSProperties}>
            {judul}
          </span>
        </h2>
        {pengantar && <p className="text-redup mt-6 max-w-3xl text-lg leading-relaxed">{pengantar}</p>}
        <div className="mt-10">{children}</div>
      </div>
      {sesudah}
    </section>
  );
}

// Satu baris catatan: label tulisan tangan di kiri, isi di kanan (dipakai Tentang, Proyek, dan Skill).
export function Baris({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
      <h3 className="tangan text-2xl">{label}</h3>
      <div>{children}</div>
    </div>
  );
}
