import { diffSkill } from "@/data/skill";
import { Bagian } from "./Bagian";

// Skill sebelum lawan sesudah magang dalam format `git diff`. Tanda dibacakan untuk pembaca layar
// ("dihapus", "ditambah") karena simbol - dan + saja tidak bermakna bila didengar.
const gaya = {
  "-": { kelas: "bg-hapus-latar text-hapus", label: "Sebelum magang" },
  "+": { kelas: "bg-tambah-latar text-tambah", label: "Sesudah magang" },
  " ": { kelas: "text-redup", label: "Tetap" },
} as const;

export function DiffSkill() {
  return (
    <Bagian id="skill" perintah="git diff sebelum-magang..sesudah-magang" judul="Skill sebelum lawan sesudah">
      <div className="space-y-6">
        {diffSkill.map((f) => (
          <div key={f.berkas} className="border-garis bg-kartu overflow-hidden rounded-2xl border">
            <div className="border-garis text-redup border-b px-5 py-2.5 font-mono text-xs">{f.berkas}</div>
            <ul className="py-2 font-mono text-sm">
              {f.baris.map((b) => (
                <li key={b.teks} className={`flex gap-3 px-5 py-1.5 ${gaya[b.tanda].kelas}`}>
                  <span aria-hidden="true" className="w-3 shrink-0 select-none">
                    {b.tanda}
                  </span>
                  <span className="sr-only">{gaya[b.tanda].label}: </span>
                  <span className={b.tanda === " " ? "" : "text-teks"}>{b.teks}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-redup mt-4 text-sm">
        Baris merah diambil dari portfolio saya sebelumnya (Februari 2026); baris hijau dari pekerjaan selama magang.
      </p>
    </Bagian>
  );
}
