import { profil, tentang } from "@/data/profil";
import { Bagian } from "./Bagian";

// "Tentang saya" ditampilkan seperti berkas README.md.
export function Tentang() {
  return (
    <Bagian id="tentang" perintah="cat README.md" judul="Tentang saya">
      <article className="border-garis bg-kartu overflow-hidden rounded-2xl border">
        <div className="border-garis text-redup border-b px-5 py-2.5 font-mono text-xs">README.md</div>
        <div className="space-y-6 px-5 py-6 leading-relaxed sm:px-8">
          <div>
            <h3 className="font-mono text-sm font-semibold"># Latar</h3>
            {tentang.latar.map((p) => (
              <p key={p} className="text-redup mt-2">
                {p}
              </p>
            ))}
          </div>
          <div>
            <h3 className="font-mono text-sm font-semibold"># Kenapa programming</h3>
            <p className="text-redup mt-2">{tentang.kenapaProgramming}</p>
          </div>
          <div>
            <h3 className="font-mono text-sm font-semibold"># Minat</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {tentang.minat.map((m) => (
                <li key={m} className="border-garis rounded-full border px-3 py-1 text-sm">
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-sm font-semibold"># Magang</h3>
            <p className="text-redup mt-2">
              {profil.peran} di {profil.perusahaan}, {profil.periodeMagang}, untuk Program Magang Industri{" "}
              {profil.prodi}, {profil.kampus}.
            </p>
          </div>
        </div>
      </article>
    </Bagian>
  );
}
