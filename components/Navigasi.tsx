import { profil } from "@/data/profil";
import { TemaToggle } from "./TemaToggle";

// Satu daftar bagian untuk tiga pemakai: bilah atas (layar kecil dan sedang), tab indeks di tepi lembar (layar lebar),
// dan warna selotip judul tiap bagian (komponen Bagian). Pratinjau 10 Des (katalog CY-04): post-it pelangi diganti
// tab indeks satu keluarga warna tinta, makin ke bawah makin pekat seperti pembatas buku yang bertumpuk.
export const tautan = [
  { href: "#tentang", label: "Tentang", warna: "#e3e8f6" },
  { href: "#proyek", label: "Proyek", warna: "#d5ddf3" },
  { href: "#perjalanan", label: "Perjalanan", warna: "#c7d2ef" },
  { href: "#skill", label: "Skill", warna: "#b9c7eb" },
  { href: "#kontak", label: "Kontak", warna: "#abbce7" },
];

// Tab indeks butuh ruang di kanan lembar: hanya tampil mulai titik henti "lebar" (1280px), menu atas disembunyikan.
export function Navigasi() {
  return (
    <header className="bg-meja/85 sticky top-0 z-40 backdrop-blur">
      <nav aria-label="Navigasi utama" className="lebar-lembar mx-auto flex items-center gap-4 px-5 py-3">
        <a href="#" className="tangan text-2xl font-bold">
          Dary
        </a>
        <ul className="text-redup ml-auto hidden gap-5 text-sm font-medium sm:flex lebar:hidden">
          {tautan.map((t) => (
            <li key={t.href}>
              <a
                href={t.href}
                data-penanda=""
                className="hover:text-teks aria-[current]:text-teks decoration-pulpen decoration-2 underline-offset-[6px] transition-colors aria-[current]:underline"
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
        {/* Email selalu terlihat di bilah atas (pratinjau 10 Des, katalog HM-08): perekrut bisa menghubungi dari bagian
            mana pun tanpa menggulir ke Kontak. */}
        <a
          href={`mailto:${profil.kontak.email}`}
          className="border-teks/20 hover:border-pulpen hover:text-pulpen ml-auto hidden rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors sm:ml-0 sm:inline-flex lebar:ml-auto"
        >
          Kirim email
        </a>
        <div className="ml-auto sm:ml-0">
          <TemaToggle />
        </div>
      </nav>
      {/* Bilah progres baca: hanya tampil bila browser mendukung scroll-driven animation (globals.css). */}
      <span aria-hidden="true" className="baca-progres bg-pulpen absolute bottom-0 left-0 h-0.5 w-full" />
    </header>
  );
}

// Tab indeks menempel di tepi kanan lembar, tetap di tempat saat digulir; tab bab yang sedang dibaca menonjol keluar
// dan berwarna tinta penuh (aria-current dari komponen Tumpukan).
export function Bendera() {
  return (
    <nav aria-label="Bagian halaman" className="tab-wadah fixed top-24 z-30 hidden lebar:block">
      <ul className="space-y-1">
        {tautan.map((t) => (
          <li key={t.href}>
            <a
              href={t.href}
              data-penanda=""
              className="tab-indeks"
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
