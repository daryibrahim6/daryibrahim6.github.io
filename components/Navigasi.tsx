import { TemaToggle } from "./TemaToggle";

const tautan = [
  { href: "#tentang", label: "README" },
  { href: "#proyek", label: "proyek" },
  { href: "#perjalanan", label: "log" },
  { href: "#skill", label: "diff" },
  { href: "#kontak", label: "remote" },
];

export function Navigasi() {
  return (
    <header className="border-garis bg-latar/85 sticky top-0 z-40 border-b backdrop-blur">
      <nav aria-label="Navigasi utama" className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-3">
        <a href="#" className="font-mono text-sm font-semibold">
          <span className="text-aksen">~/</span>dary
        </a>
        <ul className="text-redup ml-auto hidden gap-5 font-mono text-sm sm:flex">
          {tautan.map((t) => (
            <li key={t.href}>
              <a href={t.href} className="hover:text-teks transition-colors">
                {t.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto sm:ml-0">
          <TemaToggle />
        </div>
      </nav>
      {/* Bilah progres baca: hanya tampil bila browser mendukung scroll-driven animation (globals.css). */}
      <span aria-hidden="true" className="baca-progres bg-aksen absolute bottom-0 left-0 h-0.5 w-full" />
    </header>
  );
}
