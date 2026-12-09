import { TemaToggle } from "./TemaToggle";

// Satu daftar tautan untuk dua tampilan: bilah atas (layar kecil dan sedang) dan post-it di tepi kertas (layar lebar).
export const tautan = [
  { href: "#tentang", label: "Tentang", warna: "#ffd84d" },
  { href: "#proyek", label: "Proyek", warna: "#8fc7ff" },
  { href: "#perjalanan", label: "Perjalanan", warna: "#9ee0a8" },
  { href: "#skill", label: "Skill", warna: "#ffb3a7" },
  { href: "#kontak", label: "Kontak", warna: "#d4c2ff" },
];

export function Navigasi() {
  return (
    <header className="bg-meja/85 sticky top-0 z-40 backdrop-blur">
      <nav aria-label="Navigasi utama" className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
        <a href="#" className="tangan text-2xl font-bold">
          Dary
        </a>
        <ul className="text-redup ml-auto hidden gap-5 text-sm font-medium sm:flex lg:hidden">
          {tautan.map((t) => (
            <li key={t.href}>
              <a href={t.href} className="hover:text-teks transition-colors">
                {t.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto sm:ml-0 lg:ml-auto">
          <TemaToggle />
        </div>
      </nav>
      {/* Bilah progres baca: hanya tampil bila browser mendukung scroll-driven animation (globals.css). */}
      <span aria-hidden="true" className="baca-progres bg-pulpen absolute bottom-0 left-0 h-0.5 w-full" />
    </header>
  );
}

// Post-it di tepi kanan kertas, ikut menempel saat digulir. Hanya di layar lebar; di layar kecil memakai bilah atas.
export function Bendera() {
  return (
    <nav aria-label="Bagian halaman" className="absolute top-0 bottom-0 left-full hidden lg:block">
      <ul className="sticky top-28 space-y-2">
        {tautan.map((t) => (
          <li key={t.href}>
            <a href={t.href} className="bendera" style={{ "--warna": t.warna } as React.CSSProperties}>
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
