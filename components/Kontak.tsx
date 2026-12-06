import { profil } from "@/data/profil";
import { Bagian } from "./Bagian";

// Kontak ditampilkan seperti keluaran `git remote -v`.
const remote = [
  { nama: "email", href: `mailto:${profil.kontak.email}`, teks: profil.kontak.email },
  { nama: "linkedin", href: profil.kontak.linkedin, teks: profil.kontak.linkedin.replace("https://www.", "") },
  { nama: "github", href: profil.kontak.github, teks: profil.kontak.github.replace("https://", "") },
];

export function Kontak() {
  return (
    <Bagian id="kontak" perintah="git remote -v" judul="Kontak">
      <p className="text-redup max-w-2xl leading-relaxed">
        Terbuka untuk ngobrol soal pekerjaan fullstack, pengujian, atau proyek yang butuh orang teliti. Cara paling cepat:
        email.
      </p>
      <ul className="border-garis bg-kartu mt-6 divide-y divide-[var(--garis)] overflow-hidden rounded-2xl border font-mono text-sm">
        {remote.map((r) => (
          <li key={r.nama}>
            <a
              href={r.href}
              {...(r.nama === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="hover:bg-latar flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4 transition-colors"
            >
              <span className="text-hash w-20">{r.nama}</span>
              <span className="break-all">{r.teks}</span>
              <span className="text-redup ml-auto text-xs">(push)</span>
            </a>
          </li>
        ))}
      </ul>
    </Bagian>
  );
}
