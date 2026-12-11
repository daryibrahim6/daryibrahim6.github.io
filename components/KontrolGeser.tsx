"use client";

import { useEffect, useState } from "react";

// Kontrol bab menyamping di Perjalanan (pratinjau 11 Des, pilihan Dary 10 Des: "geser manual, gulir normal").
// Pengganti gulir yang dibajak: gulir halaman ke bawah tetap biasa, keenam bab berjajar dalam satu baris yang digeser
// sendiri lewat usap touchpad, Shift + roda mouse, tombol panah di sini, titik bab, atau tombol panah keyboard saat
// baris difokus. Baris memakai scroll-snap bawaan browser (tanpa animasi buatan), jadi tetap mulus di laptop yang
// sedang sibuk. Komponen ini hanya menambah tombol; tanpa JavaScript baris tetap bisa digeser.
export function KontrolGeser({ jumlah, label }: { jumlah: number; label: string[] }) {
  const [aktif, setAktif] = useState(0);
  const [bisaGeser, setBisaGeser] = useState(false);

  useEffect(() => {
    const bingkai = document.getElementById("bab-geser");
    if (!bingkai) return;
    const kartu = Array.from(bingkai.querySelectorAll<HTMLElement>(".geser-jalur > li"));

    const cekLebar = () => {
      const meluap = bingkai.scrollWidth > bingkai.clientWidth + 4;
      setBisaGeser(meluap);
      // Wilayah yang bisa digulir harus bisa difokus keyboard (WCAG 2.1.1); di HP baris tidak meluap, jadi tidak
      // menambah tab stop yang tidak berguna.
      if (meluap) bingkai.setAttribute("tabindex", "0");
      else bingkai.removeAttribute("tabindex");
    };
    cekLebar();
    window.addEventListener("resize", cekLebar);

    const amati = new IntersectionObserver(
      (isi) => {
        for (const e of isi) {
          if (e.isIntersecting) setAktif(kartu.indexOf(e.target as HTMLElement));
        }
      },
      { root: bingkai, threshold: 0.6 },
    );
    kartu.forEach((k) => amati.observe(k));
    return () => {
      window.removeEventListener("resize", cekLebar);
      amati.disconnect();
    };
  }, []);

  function ke(i: number) {
    const bingkai = document.getElementById("bab-geser");
    const kartu = bingkai?.querySelectorAll<HTMLElement>(".geser-jalur > li")[i];
    if (!bingkai || !kartu) return;
    const halus = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    bingkai.scrollTo({
      left: kartu.offsetLeft - (bingkai.clientWidth - kartu.offsetWidth) / 2,
      behavior: halus ? "smooth" : "auto",
    });
  }

  if (!bisaGeser) return null;
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
      <p className="tangan text-xl">geser ke samping, atau pakai tombol di kanan</p>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          {label.map((l, i) => (
            <button
              key={l}
              type="button"
              onClick={() => ke(i)}
              aria-label={`Bab ${i + 1}: ${l}`}
              aria-current={i === aktif ? "step" : undefined}
              className="group grid h-8 w-6 place-items-center"
            >
              <span
                className={`block h-2.5 rounded-full transition-all motion-reduce:transition-none ${
                  i === aktif ? "bg-pulpen w-6" : "bg-garis group-hover:bg-redup w-2.5"
                }`}
              />
            </button>
          ))}
        </div>
        <p className="text-redup w-24 text-center text-sm tabular-nums" aria-live="polite">
          Bab {aktif + 1} dari {jumlah}
        </p>
        <button
          type="button"
          onClick={() => ke(Math.max(0, aktif - 1))}
          disabled={aktif === 0}
          aria-label="Bab sebelumnya"
          className="border-teks/25 hover:border-pulpen hover:text-pulpen grid h-10 w-10 place-items-center rounded-full border text-lg transition-colors disabled:opacity-35 disabled:hover:border-current"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => ke(Math.min(jumlah - 1, aktif + 1))}
          disabled={aktif === jumlah - 1}
          aria-label="Bab berikutnya"
          className="border-teks/25 hover:border-pulpen hover:text-pulpen grid h-10 w-10 place-items-center rounded-full border text-lg transition-colors disabled:opacity-35 disabled:hover:border-current"
        >
          ›
        </button>
      </div>
    </div>
  );
}
