import { profil, tentang } from "@/data/profil";
import { Bagian, Baris } from "./Bagian";

// "Tentang saya": dibuka satu kalimat sikap berukuran besar (ciri hellomomo.co), lalu catatan dengan label tulisan
// tangan di kiri dan isi di kanan.
export function Tentang() {
  return (
    <Bagian id="tentang" judul="Tentang saya">
      <p className="max-w-4xl text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">{profil.sikap}</p>
      <p className="tangan mt-3 text-xl">pegangan saya selama magang</p>

      {/* Laptop: catatan di kiri, kartu ringkas bertempel selotip di kanan supaya lembar tidak kosong di sisi kanan
          (keluhan Dary 9 Des, "kanan kosong"). HP: kartu turun ke bawah catatan. Isi teks tidak berubah. */}
      <div className="mt-14 grid gap-12 leading-relaxed lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-16">
        <div className="space-y-8">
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
        </div>
        <div className="kartu-ringkas relative px-6 pt-8 pb-6">
          <span aria-hidden="true" className="selotip -top-3 left-1/2 -translate-x-1/2 -rotate-2" />
          <h3 className="tangan text-2xl">Minat</h3>
          <ul className="text-redup mt-2 space-y-1">
            {tentang.minat.map((m) => (
              <li key={m} className="flex gap-2">
                <span aria-hidden="true" className="tangan text-lg">
                  -
                </span>
                {m}
              </li>
            ))}
          </ul>
          <h3 className="tangan mt-6 text-2xl">Magang</h3>
          <p className="text-redup mt-2">
            {profil.peranMagang} di {profil.perusahaan}, {profil.periodeMagang}, untuk Program Magang Industri{" "}
            {profil.prodi}, {profil.kampus}.
          </p>
        </div>
      </div>
    </Bagian>
  );
}
