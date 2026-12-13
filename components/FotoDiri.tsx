"use client";

import { useState } from "react";

// Foto diri sebagai polaroid yang ditempel selotip, berwarna sejak awal. Disentuh kursor: jadi lurus. Diklik: polaroid
// dibalik dan belakangnya berisi catatan pulpen (easter egg pengganti terminal, 9 Des 2026; ide "hari pertama lawan hari
// terakhir" dari brief mentor). 11 Des (keluhan Dary "harus hover dulu biar berwarna, takutnya orang gatau"): efek hitam
// putih ke berwarna dibuang, dan petunjuk "balik" selalu terlihat, tidak lagi menunggu hover, karena fitur yang hanya
// muncul saat hover tidak ditemukan pengguna HP maupun sebagian pengguna laptop.
// Tombol menutupi seluruh polaroid supaya mudah diklik, tetapi foto tetap di luar tombol sehingga teks alternatifnya
// tetap terbaca pembaca layar. Muka yang sedang tidak terlihat disembunyikan dari pembaca layar.
// `besar`: dipakai hero pratinjau 10 Des (foto setinggi blok nama); memuat berkas 800 px lewat srcset dan tidak memakai
// lebar bawaan, karena lebarnya diatur pemanggil.
// 14 Des (dua bahasa): komponen klien ini hanya menerima teks yang ia tampilkan, bukan seluruh kamus.
export function FotoDiri({
  kelas = "",
  besar = false,
  foto,
  balikFoto,
  teks,
}: {
  kelas?: string;
  besar?: boolean;
  foto: string | null;
  balikFoto: string[];
  teks: { alt: string; balik: string; balikSr: string; tanda: string };
}) {
  const [balik, setBalik] = useState(false);

  return (
    // Saat dibalik, polaroid diangkat ke depan (di atas nama besar di hero) supaya catatan di belakangnya tidak
    // tertutup huruf nama (temuan foto 9 Des). Gaya inline supaya menang atas kelas z-index dari pemanggil.
    <div
      className={`polaroid group relative ${besar ? "" : "w-52 sm:w-60"} ${kelas}`}
      data-balik={balik ? "" : undefined}
      style={balik ? { zIndex: 30 } : undefined}
    >
      <div className="balikan relative">
        <div className="muka polaroid-kertas" aria-hidden={balik || undefined}>
          <div className="relative aspect-[4/5] overflow-hidden bg-neutral-200">
            {foto && (
              // eslint-disable-next-line @next/next/no-img-element -- situs statis; foto sudah dikecilkan manual
              <img
                src={foto}
                srcSet={besar ? `${foto} 512w, /foto-diri-800.webp 800w, /foto-diri-1000.webp 1000w` : undefined}
                // Lebar tampil: kolom foto hero paling lebar 29rem (1024px ke atas), w-80 di 640px, w-60 di HP (kritik P8, 11 Des).
                sizes={besar ? "(min-width: 1024px) 29rem, (min-width: 640px) 20rem, 15rem" : undefined}
                alt={teks.alt}
                width={512}
                height={640}
                // Foto menjadi elemen LCP (Lighthouse 8 Des): minta browser memuatnya lebih dulu.
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <p className="tangan absolute right-0 bottom-2 left-0 text-center text-xl text-[#2747a6]">{teks.tanda}</p>
        </div>
        <div
          className="muka muka-belakang polaroid-kertas absolute inset-0 flex flex-col justify-center gap-3 px-5"
          aria-hidden={!balik || undefined}
        >
          {balikFoto.map((baris) => (
            <p key={baris} className="tangan text-xl text-[#2747a6]">
              {baris}
            </p>
          ))}
        </div>
      </div>
      <span aria-hidden="true" className="selotip -top-3 left-1/2 z-10 -translate-x-1/2 rotate-[-4deg]" />
      <button
        type="button"
        aria-pressed={balik}
        onClick={() => setBalik((b) => !b)}
        className="absolute inset-0 z-10 flex cursor-pointer items-end justify-end p-1.5"
      >
        <span className="tangan flex items-center gap-1 rounded bg-[#fdfdfb]/90 px-1.5 text-base text-[#2747a6]">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M13 8a5 5 0 1 1-1.6-3.7" />
            <path d="M13 2.5v2.8h-2.8" />
          </svg>
          {teks.balik}
          <span className="sr-only">{teks.balikSr}</span>
        </span>
      </button>
    </div>
  );
}
