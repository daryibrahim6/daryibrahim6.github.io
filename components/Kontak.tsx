import { profil } from "@/data/profil";
import { SalinEmail } from "./SalinEmail";

// Label "Kontak" di sampul gelap memakai kertas kraft yang sama dengan label nama di bilah atas (kritik P11, 11 Des):
// selotip ungu muda di atas biru tua tampak seperti teks yang tidak sengaja terseleksi.
const warna = "#f1e6cf";

const lain = [
  { nama: "LinkedIn", href: profil.kontak.linkedin },
  { nama: "GitHub", href: profil.kontak.github },
];

// Lembar terakhir: sampul belakang buku yang gelap. Kalimat ajakan besar dengan foto kecil di dalam kalimat (ciri
// penutup jeremiebouchard.com). Email jadi tombol utama; LinkedIn dan GitHub di bawahnya. Kaki halaman ada di sini.
// 11 Des (keluhan Dary): foto pil lebar memotong dagu dan berwarna abu. Sekarang stiker bulat berwarna dari potongan
// persegi khusus (foto-bulat.webp, kepala sampai dagu utuh), sedikit miring dengan tepi putih seperti stiker.
export function Kontak() {
  return (
    <section
      id="kontak"
      aria-labelledby="kontak-judul"
      className="lembar sampul flex flex-col px-5 pt-14 pb-8 sm:px-10 sm:pt-20"
      style={{ "--pekat-selotip": "100%" } as React.CSSProperties}
    >
      {/* Tinggi minimum ada di .sampul (globals.css): di akhir halaman sampul belakang mengisi seluruh layar di bawah
          bilah atas, seperti buku yang ditutup. */}
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col">
        <h2 id="kontak-judul" className="text-xl font-extrabold text-[#1f1d1a]">
          <span className="selotip-judul" style={{ "--warna": warna } as React.CSSProperties}>
            Kontak
          </span>
        </h2>
        <p className="mt-6 text-[clamp(3.2rem,11vw,8.5rem)] leading-[0.92] font-extrabold tracking-[-0.045em]">
          Ayo{" "}
          {profil.foto && (
            // eslint-disable-next-line @next/next/no-img-element -- situs statis; hiasan, foto yang sama dengan hero
            <img
              src="/foto-bulat.webp"
              alt=""
              width={256}
              height={256}
              loading="lazy"
              className="inline-block h-[0.8em] w-[0.8em] rotate-[-6deg] rounded-full border-[0.045em] border-[#fdfdfb] object-cover align-[-0.07em] shadow-[0_0.06em_0.18em_rgb(0_0_0/0.35)]"
            />
          )}{" "}
          ngobrol.
        </p>
        <p className="text-sampul-redup mt-8 max-w-xl text-lg leading-relaxed">
          Terbuka untuk pekerjaan fullstack, pengujian, atau proyek yang butuh orang teliti. Paling cepat lewat email.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profil.kontak.email}`}
            className="rounded-md bg-[#ffe45e] px-4 py-3 text-sm font-bold break-all text-[#1f1d1a] transition hover:bg-[#fff0a0] active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            {profil.kontak.email}
          </a>
          <SalinEmail email={profil.kontak.email} />
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {lain.map((l) => (
            <li key={l.nama}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="decoration-sampul-teks/40 hover:decoration-sampul-teks font-semibold underline decoration-2 underline-offset-4"
              >
                {l.nama}
                <span className="sr-only"> (buka di tab baru)</span>
              </a>
            </li>
          ))}
        </ul>

        <footer className="text-sampul-redup mt-auto border-t border-white/15 pt-6 text-sm leading-relaxed">
          <p>
            Dibuat dengan Next.js dan Tailwind CSS, di-deploy ke GitHub Pages lewat GitHub Actions. Huruf Plus Jakarta Sans
            dan Kalam (SIL Open Font License). Foto layar KonsulExpert memakai data uji fiktif; tidak memuat data asli,
            kode sumber, atau kredensial kantor.
          </p>
        </footer>
      </div>
    </section>
  );
}
