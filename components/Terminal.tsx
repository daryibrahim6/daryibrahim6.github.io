"use client";

import { useState } from "react";
import { perjalanan, totalCommit } from "@/data/perjalanan";
import { profil } from "@/data/profil";

// Easter egg: terminal kecil di kaki halaman. Ketik "help" untuk melihat perintah.
// Semua jawaban dihitung dari data yang sama dengan halaman, jadi tidak ada angka yang ditulis dua kali.
function jalankan(perintah: string): string[] {
  const p = perintah.trim().replace(/\s+/g, " ");
  switch (p) {
    case "":
      return [];
    case "help":
      return ["perintah: whoami, git status, git log --oneline, git shortlog, clear"];
    case "whoami":
      return [`${profil.nama}, ${profil.peran} di ${profil.perusahaan}`];
    case "git status":
      return [
        "On branch magang",
        `${perjalanan.length} minggu selesai, ${totalCommit.toLocaleString("id-ID")} commit tercatat.`,
        "nothing to commit, working tree clean",
      ];
    case "git log --oneline":
      return [...perjalanan]
        .reverse()
        .slice(0, 3)
        .map((m) => `minggu-${String(m.ke).padStart(2, "0")} ${m.jenis}: ${m.pesan}`);
    case "git shortlog":
      return [`${profil.nama} (${totalCommit.toLocaleString("id-ID")})`, "  dan satu mentor yang sabar mereview"];
    default:
      return [`perintah tidak dikenal: ${p}. Coba "help".`];
  }
}

export function Terminal() {
  const [riwayat, setRiwayat] = useState<{ masuk: string; keluar: string[] }[]>([]);
  const [isian, setIsian] = useState("");

  function kirim(e: React.FormEvent) {
    e.preventDefault();
    if (isian.trim() === "clear") {
      setRiwayat([]);
    } else {
      setRiwayat((r) => [...r.slice(-4), { masuk: isian, keluar: jalankan(isian) }]);
    }
    setIsian("");
  }

  return (
    // Isian memakai outline-none, jadi tanda fokus keyboard dipindah ke kotak terminal (focus-within).
    <div className="border-garis bg-kartu focus-within:border-aksen focus-within:ring-aksen rounded-2xl border p-4 font-mono text-sm focus-within:ring-1">
      <div aria-live="polite" className="space-y-1">
        {riwayat.map((r, i) => (
          <div key={i}>
            <p>
              <span className="text-aksen">$</span> {r.masuk}
            </p>
            {r.keluar.map((baris, j) => (
              <p key={j} className="text-redup whitespace-pre-wrap">
                {baris}
              </p>
            ))}
          </div>
        ))}
      </div>
      <form onSubmit={kirim} className="mt-1 flex items-center gap-2">
        <label htmlFor="terminal-isian" className="text-aksen">
          $<span className="sr-only">Ketik perintah, misalnya help</span>
        </label>
        <input
          id="terminal-isian"
          value={isian}
          onChange={(e) => setIsian(e.target.value)}
          placeholder='ketik "help"'
          autoComplete="off"
          spellCheck={false}
          className="placeholder:text-redup w-full bg-transparent outline-none"
        />
      </form>
    </div>
  );
}
