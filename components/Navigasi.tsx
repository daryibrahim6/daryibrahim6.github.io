import { profil } from "@/data/profil";
import { TemaToggle } from "./TemaToggle";

// Satu daftar bagian untuk tiga pemakai: bilah atas (layar sedang), tab indeks di tepi jilid (layar lebar), baris tab
// di HP, dan warna selotip judul tiap bagian (komponen Bagian). Pratinjau 10 Des (katalog CY-04): post-it pelangi
// diganti tab indeks satu keluarga warna tinta, makin ke bawah makin pekat seperti pembatas buku yang bertumpuk.
export const tautan = [
  { href: "#tentang", label: "Tentang", warna: "#e3e8f6" },
  { href: "#proyek", label: "Proyek", warna: "#d5ddf3" },
  { href: "#perjalanan", label: "Perjalanan", warna: "#c7d2ef" },
  { href: "#skill", label: "Skill", warna: "#b9c7eb" },
  { href: "#kontak", label: "Kontak", warna: "#abbce7" },
];

// Bilah atas. Layar sedang (640-1279px): menu teks. Layar lebar: menu pindah ke tab indeks di tepi jilid (Bendera).
// HP (di bawah 640px): baris tab kecil di bawah bilah (pratinjau 11 Des; sebelumnya HP tidak punya menu bagian sama
// sekali, juga di situs live). Nama "Dary" adalah label kertas berklip (katalog CY-05).
export function Navigasi() {
  return (
    <header className="bg-meja/85 sticky top-0 z-40 backdrop-blur">
      <nav aria-label="Navigasi utama" className="lebar-jilid mx-auto flex items-center gap-4 px-4 py-3 sm:px-6">
        <a href="#" className="label-nama">
          Dary
          <svg aria-hidden="true" viewBox="0 0 14 34" className="klip" fill="none" strokeWidth="1.7" strokeLinecap="round">
            <path d="M4 28V7a3 3 0 0 1 6 0v19a5 5 0 0 1-10 0V9" />
          </svg>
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
      <ul aria-label="Bagian halaman" className="tab-hp-baris sm:hidden">
        {tautan.map((t) => (
          <li key={t.href}>
            <a href={t.href} data-penanda="" className="tab-hp" style={{ "--warna": t.warna } as React.CSSProperties}>
              {t.label}
            </a>
          </li>
        ))}
      </ul>
      {/* Bilah progres baca: hanya tampil bila browser mendukung scroll-driven animation (globals.css). */}
      <span aria-hidden="true" className="baca-progres bg-pulpen absolute bottom-0 left-0 h-0.5 w-full" />
    </header>
  );
}

// Tab indeks mendatar di tepi kanan jilid (pratinjau 11 Des A-binder; keluhan Dary "pin kata-kata vertikal jadi
// jelek"). Tulisan tegak diganti tulisan mendatar di tab lebar yang bertumpuk sedikit, seperti pembatas ordner. Tab bab
// yang sedang dibaca (aria-current dari komponen Tumpukan) menonjol paling jauh dan berwarna tinta penuh.
export function Bendera() {
  return (
    <nav aria-label="Bagian halaman" className="tab-wadah fixed top-28 z-30 hidden lebar:block">
      <ul>
        {tautan.map((t, i) => (
          <li key={t.href}>
            <a
              href={t.href}
              data-penanda=""
              className="tab-indeks"
              style={{ "--warna": t.warna } as React.CSSProperties}
            >
              <span className="tangan tab-nomor" aria-hidden="true">
                {i + 1}
              </span>
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
