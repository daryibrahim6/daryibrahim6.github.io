import { alamat, type Bahasa, type Isi } from "@/data/isi";
import { TemaToggle } from "./TemaToggle";

// Satu daftar bagian untuk tiga pemakai: bilah atas (layar sedang), tab indeks di tepi jilid (layar lebar), baris tab
// di HP, dan warna selotip judul tiap bagian (komponen Bagian). Pratinjau 10 Des (katalog CY-04): post-it pelangi
// diganti tab indeks satu keluarga warna tinta, makin ke bawah makin pekat seperti pembatas buku yang bertumpuk.
// Label tab per bahasa ada di data/isi.ts (ui.nav.tab), dicari lewat `kunci`.
export const tautan = [
  { href: "#tentang", kunci: "tentang", warna: "#e3e8f6" },
  { href: "#proyek", kunci: "proyek", warna: "#d5ddf3" },
  { href: "#perjalanan", kunci: "perjalanan", warna: "#c7d2ef" },
  { href: "#skill", kunci: "skill", warna: "#b9c7eb" },
  { href: "#kontak", kunci: "kontak", warna: "#abbce7" },
] as const;

// Pilihan bahasa ID | EN (pilihan Dary 14 Des 2026). Tiap bahasa punya root layout sendiri, jadi pindah bahasa selalu
// memuat ulang halaman penuh (dokumentasi route groups). Karena itu dipakai <a> biasa, bukan next/link: next/link
// mengambil duluan data halaman lain lewat berkas __next.*.__PAGE__.txt yang tidak ada di hasil static export untuk
// route group, sehingga tiap kunjungan mencatat dua galat 404 di konsol (temuan uji 14 Des). Teks yang terlihat ("ID", "EN") ikut menjadi awal nama
// aksesibelnya (WCAG 2.5.3), lalu nama lengkap bahasanya untuk pembaca layar; atribut lang membuat nama itu dibaca
// dengan lafal bahasanya sendiri (WCAG 3.1.2). Area sentuh setinggi 40px seperti tombol tema.
const pilihanBahasa: { bahasa: Bahasa; kode: string; nama: string }[] = [
  { bahasa: "id", kode: "ID", nama: "Bahasa Indonesia" },
  { bahasa: "en", kode: "EN", nama: "English" },
];

function GantiBahasa({ bahasa, label }: { bahasa: Bahasa; label: string }) {
  return (
    <ul aria-label={label} className="flex items-center text-sm font-semibold">
      {pilihanBahasa.map((p, i) => (
        <li key={p.bahasa} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="text-redup">
              /
            </span>
          )}
          <a
            href={alamat[p.bahasa]}
            lang={p.bahasa}
            hrefLang={p.bahasa}
            aria-current={p.bahasa === bahasa ? "page" : undefined}
            data-ganti-bahasa={p.bahasa === bahasa ? undefined : alamat[p.bahasa]}
            className="text-redup hover:text-teks aria-[current]:text-teks decoration-pulpen inline-flex h-10 items-center px-1.5 decoration-2 underline-offset-[6px] transition-colors aria-[current]:underline"
          >
            {p.kode}
            <span className="sr-only"> ({p.nama})</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

// Bilah atas. Layar sedang (640-1279px): menu teks. Layar lebar: menu pindah ke tab indeks di tepi jilid (Bendera).
// HP (di bawah 640px): baris tab kecil di bawah bilah (pratinjau 11 Des; sebelumnya HP tidak punya menu bagian sama
// sekali, juga di situs live). Nama "Dary" adalah label kertas berklip (katalog CY-05).
export function Navigasi({ isi }: { isi: Isi }) {
  const { profil, ui, bahasa } = isi;
  return (
    <header className="bg-meja/85 sticky top-0 z-40 backdrop-blur">
      <nav aria-label={ui.nav.utama} className="lebar-jilid mx-auto flex items-center gap-4 px-4 py-3 sm:px-6">
        <a href="#" className="label-nama">
          Dary
          <svg aria-hidden="true" viewBox="0 0 14 34" className="klip" fill="none" strokeWidth="1.7" strokeLinecap="round">
            <path d="M4 28V7a3 3 0 0 1 6 0v19a5 5 0 0 1-10 0V9" />
          </svg>
        </a>
        <ul className="text-redup ml-auto hidden gap-5 text-sm font-medium md:flex lebar:hidden">
          {tautan.map((t) => (
            <li key={t.href}>
              <a
                href={t.href}
                data-penanda=""
                className="hover:text-teks aria-[current]:text-teks decoration-pulpen decoration-2 underline-offset-[6px] transition-colors aria-[current]:underline"
              >
                {ui.nav.tab[t.kunci]}
              </a>
            </li>
          ))}
        </ul>
        {/* Email selalu terlihat di bilah atas (pratinjau 10 Des, katalog HM-08): perekrut bisa menghubungi dari bagian
            mana pun tanpa menggulir ke Kontak. */}
        <a
          href={`mailto:${profil.kontak.email}`}
          className="border-teks/20 hover:border-pulpen hover:text-pulpen ml-auto hidden rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors md:ml-0 md:inline-flex lebar:ml-auto"
        >
          {ui.nav.kirimEmail}
        </a>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <GantiBahasa bahasa={bahasa} label={ui.nav.bahasa} />
          <TemaToggle teks={ui.tema} />
        </div>
      </nav>
      <ul aria-label={ui.nav.bagian} className="tab-hp-baris md:hidden">
        {tautan.map((t) => (
          <li key={t.href}>
            <a href={t.href} data-penanda="" className="tab-hp" style={{ "--warna": t.warna } as React.CSSProperties}>
              {ui.nav.tab[t.kunci]}
            </a>
          </li>
        ))}
      </ul>
      {/* Bilah progres baca: hanya tampil bila browser mendukung scroll-driven animation (globals.css). */}
      <span aria-hidden="true" className="baca-progres bg-pulpen absolute bottom-0 left-0 h-0.5 w-full" />
    </header>
  );
}

// Tab indeks mendatar di tepi kanan jilid (pratinjau 11 Des A-binder; revisi: tulisan tegak di pin sulit dibaca).
// Tulisan tegak diganti tulisan mendatar di tab lebar yang bertumpuk sedikit, seperti pembatas ordner. Tab bab
// yang sedang dibaca (aria-current dari komponen Tumpukan) menonjol paling jauh dan berwarna tinta penuh.
export function Bendera({ isi }: { isi: Isi }) {
  return (
    <nav aria-label={isi.ui.nav.bagian} className="tab-wadah fixed top-28 z-30 hidden lebar:block">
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
              {isi.ui.nav.tab[t.kunci]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
