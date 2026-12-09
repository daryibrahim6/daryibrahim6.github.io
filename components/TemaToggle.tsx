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

// Saat build statis belum ada dokumen; tombol menulis "tema" sampai halaman terbaca di peramban.
function temaServer(): Tema | null {
  return null;
}

export function TemaToggle() {
  const tema = useSyncExternalStore<Tema | null>(langganan, temaSekarang, temaServer);

  function ganti() {
    const baru: Tema = temaSekarang() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = baru;
    try {
      localStorage.setItem("tema", baru);
    } catch {
      // Penyimpanan diblokir (mode privat): tema tetap berganti untuk kunjungan ini.
    }
  }

  // Teks tombol menyebut aksinya ("mode gelap" = pindah ke gelap), jadi tidak memakai aria-pressed sekaligus.
  const aksi = tema === null ? "Tema" : tema === "dark" ? "Mode terang" : "Mode gelap";
  return (
    <button
      type="button"
      onClick={ganti}
      aria-label={tema === null ? "Ganti tema" : `Ganti ke ${aksi.toLowerCase()}`}
      className="border-teks/20 hover:border-pulpen hover:text-pulpen rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors"
    >
      {aksi}
    </button>
  );
}
