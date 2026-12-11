import { skill } from "@/data/skill";
import { Bagian } from "./Bagian";

// Skill sebelum lawan sesudah magang, per kelompok. Catatan lama dicoret pulpen (<del>), catatan baru ditulis di
// sebelahnya. Judul kolom tampil sekali di layar lebar; di HP (dan untuk pembaca layar) label kolom ada di tiap kelompok.
// Titik henti dinaikkan 11 Des (jilid binder memakan lebar; di 640 kolom sempat tinggal 89px): sebelum/sesudah
// berdampingan mulai 768px, label kelompok di kiri mulai 1024px.
const kolom = "grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-8";
const barisKelompok = "grid gap-3 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-8";

export function Skill() {
  return (
    <Bagian
      id="skill"
      kertas="kotak"
      judul="Skill sebelum lawan sesudah"
      pengantar="Kolom kiri diambil dari portfolio saya Februari 2026, sebelum magang. Yang dicoret sudah saya tulis ulang sesudah magang, bukan berarti dilupakan."
    >
      <div aria-hidden="true" className={`${barisKelompok} border-garis hidden border-b pb-3 md:grid`}>
        <span />
        <div className={`${kolom} tangan text-xl`}>
          <span>sebelum magang</span>
          <span>sesudah magang</span>
        </div>
      </div>

      <div className="divide-garis divide-y">
        {skill.map((k) => (
          <div key={k.nama} className={`${barisKelompok} py-6`}>
            <h3 className="tangan text-2xl">{k.nama}</h3>
            <div>
              {k.tetap && (
                <p className="text-redup mb-3">
                  <span className="text-teks font-semibold">Tetap:</span> {k.tetap}
                </p>
              )}
              <div className={kolom}>
                <div>
                  {k.sebelum.length > 0 && (
                    <>
                      <p className="tangan text-lg md:sr-only">sebelum magang</p>
                      <ul className="space-y-1.5">
                        {k.sebelum.map((s) => (
                          <li key={s}>
                            <del className="text-redup decoration-pulpen decoration-2">{s}</del>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
                <div>
                  <p className="tangan text-lg md:sr-only">sesudah magang</p>
                  <ul className="space-y-1.5">
                    {k.sesudah.map((s) => (
                      <li key={s} className="flex gap-2">
                        <span aria-hidden="true" className="tangan text-lg leading-6">
                          -
                        </span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Bagian>
  );
}
