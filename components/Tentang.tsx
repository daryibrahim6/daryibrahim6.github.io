import { profil, tentang } from "@/data/profil";
import { Bagian } from "./Bagian";

// "Tentang saya" sebagai halaman catatan: label tulisan tangan di kiri, isi di kanan.
const baris = "grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-8";

export function Tentang() {
  return (
    <Bagian id="tentang" perintah="cat README.md" judul="Tentang saya">
      <div className="max-w-3xl space-y-8 leading-relaxed">
        <div className={baris}>
          <h3 className="tangan text-2xl">Latar</h3>
          <div className="space-y-2">
            {tentang.latar.map((p) => (
              <p key={p} className="text-redup">
                {p}
              </p>
            ))}
          </div>
        </div>
        <div className={baris}>
          <h3 className="tangan text-2xl">Kenapa programming</h3>
          <p className="text-redup">{tentang.kenapaProgramming}</p>
        </div>
        <div className={baris}>
          <h3 className="tangan text-2xl">Minat</h3>
          <ul className="text-redup space-y-1">
            {tentang.minat.map((m) => (
              <li key={m} className="flex gap-2">
                <span aria-hidden="true" className="tangan text-lg">
                  -
                </span>
                {m}
              </li>
            ))}
          </ul>
        </div>
        <div className={baris}>
          <h3 className="tangan text-2xl">Magang</h3>
          <p className="text-redup">
            {profil.peran} di {profil.perusahaan}, {profil.periodeMagang}, untuk Program Magang Industri {profil.prodi},{" "}
            {profil.kampus}.
          </p>
        </div>
      </div>
    </Bagian>
  );
}
