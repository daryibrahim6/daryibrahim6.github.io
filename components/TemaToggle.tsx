"use client";

import { useSyncExternalStore } from "react";

type Tema = "light" | "dark";

// Tema awal dipasang skrip di layout.tsx sebelum halaman digambar, jadi sumber kebenarannya atribut `data-theme` di
// <html>. Komponen ini berlangganan ke atribut itu (useSyncExternalStore), bukan menyalinnya ke state lewat effect.
function langganan(ubah: () => void) {
  const pengamat = new MutationObserver(ubah);
  pengamat.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => pengamat.disconnect();
}

function temaSekarang(): Tema {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

// Saat build statis belum ada dokumen; tombol belum menyatakan tekan atau tidak sampai halaman terbaca di peramban.
function temaServer(): Tema | null {
  return null;
}

// Tombol ikon (9 Des 2026: teks "Mode gelap" terasa janggal). Pola aksesibel: nama tetap "Mode gelap" dan
// aria-pressed menyatakan nyala atau mati (hidde.blog/dark-light). Ikon menunjukkan tujuan: bulan saat terang
// (klik untuk gelap), matahari saat gelap (klik untuk terang). Area sentuh 40px.
export function TemaToggle({ teks }: { teks: { nama: string; keTerang: string; keGelap: string } }) {
  const tema = useSyncExternalStore<Tema | null>(langganan, temaSekarang, temaServer);
  const gelap = tema === "dark";

  function ganti() {
    const baru: Tema = temaSekarang() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = baru;
    try {
      localStorage.setItem("tema", baru);
    } catch {
      // Penyimpanan diblokir (mode privat): tema tetap berganti untuk kunjungan ini.
    }
  }

  return (
    <button
      type="button"
      onClick={ganti}
      aria-label={teks.nama}
      aria-pressed={tema === null ? undefined : gelap}
      title={gelap ? teks.keTerang : teks.keGelap}
      className="hover:text-pulpen hover:bg-latar/70 inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        {gelap ? (
          <>
            <circle cx="12" cy="12" r="4.5" />
            <path
              strokeLinecap="round"
              d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"
            />
          </>
        ) : (
          <path strokeLinejoin="round" d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
        )}
      </svg>
    </button>
  );
}
