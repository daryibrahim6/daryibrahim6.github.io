import { TemaToggle } from "./TemaToggle";

// Satu daftar bagian untuk tiga pemakai: bilah atas (layar kecil dan sedang), post-it di tepi lembar (layar lebar),
// dan warna selotip judul tiap bagian (komponen Bagian). Warna post-it juga warna penanda bab.
export const tautan = [
  { href: "#tentang", label: "Tentang", warna: "#ffd84d" },
  { href: "#proyek", label: "Proyek", warna: "#8fc7ff" },
  { href: "#perjalanan", label: "Perjalanan", warna: "#9ee0a8" },
  { href: "#skill", label: "Skill", warna: "#ffb3a7" },
  { href: "#kontak", label: "Kontak", warna: "#d4c2ff" },
];

// Post-it butuh ruang di kanan lembar (lebar lembar 72rem + post-it 7,5rem di kedua sisi): hanya tampil mulai 1360px.
export function Navigasi() {
  return (
    <header className="bg-meja/85 sticky top-0 z-40 backdrop-blur">
      <nav aria-label="Navigasi utama" className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
        <a href="#" className="tangan text-2xl font-bold">
          Dary
        </a>
        <ul className="text-redup ml-auto hidden gap-5 text-sm font-medium sm:flex lebar:hidden">
          {tautan.map((t) => (
            <li key={t.href}>
              <a
                href={t.href}
                data-penanda=""
                className="hover:text-teks aria-[current]:text-teks decoration-2 underline-offset-[6px] transition-colors aria-[current]:underline"
                style={{ textDecorationColor: t.warna }}
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto sm:ml-0 lebar:ml-auto">
          <TemaToggle />
        </div>
      </nav>
      {/* Bilah progres baca: hanya tampil bila browser mendukung scroll-driven animation (globals.css). */}
      <span aria-hidden="true" className="baca-progres bg-pulpen absolute bottom-0 left-0 h-0.5 w-full" />
    </header>
  );
}

// Post-it di tepi kanan lembar, tetap di tempat saat digulir; post-it bab yang sedang dibaca keluar penuh.
export function Bendera() {
  return (
    <nav
      aria-label="Bagian halaman"
      className="fixed top-28 left-[calc(50%+36rem)] z-30 hidden lebar:block"
    >
      <ul className="space-y-2">
        {tautan.map((t) => (
          <li key={t.href}>
            <a
              href={t.href}
              data-penanda=""
              className="bendera"
              style={{ "--warna": t.warna } as React.CSSProperties}
            >
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
