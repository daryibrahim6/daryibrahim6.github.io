import { profil, tentang } from "@/data/profil";
import { Bagian, Baris } from "./Bagian";

// "Tentang saya": dibuka satu kalimat sikap berukuran besar (ciri hellomomo.co), lalu catatan dengan label tulisan
// tangan di kiri dan isi di kanan.
export function Tentang() {
  return (
    <Bagian id="tentang" judul="Tentang saya">
      <p className="max-w-4xl text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">{profil.sikap}</p>
      <p className="tangan mt-3 text-xl">pegangan saya selama magang</p>

      <div className="mt-14 max-w-4xl space-y-8 leading-relaxed">
        <Baris label="Latar">
          <div className="text-redup space-y-2">
            {tentang.latar.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Baris>
        <Baris label="Kenapa programming">
          <p className="text-redup">{tentang.kenapaProgramming}</p>
        </Baris>
        <Baris label="Minat">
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
        </Baris>
        <Baris label="Magang">
          <p className="text-redup">
            {profil.peranMagang} di {profil.perusahaan}, {profil.periodeMagang}, untuk Program Magang Industri{" "}
            {profil.prodi}, {profil.kampus}.
          </p>
        </Baris>
      </div>
    </Bagian>
  );
}
