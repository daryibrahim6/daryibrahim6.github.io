"use client";

import { useEffect, useRef } from "react";

// Angka yang menghitung naik saat pertama kali masuk layar. HTML statis selalu berisi angka akhir (tanpa JavaScript,
// mesin pencari, dan pembaca layar membaca angka yang benar). Angka hanya disetel ke 0 bila masih di luar layar,
// jadi tidak ada kedipan, dan tidak dianimasikan sama sekali untuk pengguna yang memilih gerak dikurangi.
export function AngkaNaik({ nilai, durasi = 900 }: { nilai: number; durasi?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const akhir = nilai.toLocaleString("id-ID");

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const kotak = el.getBoundingClientRect();
    if (kotak.top < innerHeight && kotak.bottom > 0) return; // sudah terlihat saat dimuat: biarkan angka akhir

    el.textContent = "0";
    let bingkai = 0;
    const pengamat = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        pengamat.disconnect();
        const mulai = performance.now();
        const langkah = (kini: number) => {
          const t = Math.min(1, (kini - mulai) / durasi);
          const halus = 1 - Math.pow(1 - t, 3); // cepat di awal, melambat di akhir
          el.textContent = Math.round(nilai * halus).toLocaleString("id-ID");
          if (t < 1) bingkai = requestAnimationFrame(langkah);
        };
        bingkai = requestAnimationFrame(langkah);
      },
      { threshold: 0.6 },
    );
    pengamat.observe(el);
    return () => {
      pengamat.disconnect();
      cancelAnimationFrame(bingkai);
      el.textContent = akhir;
    };
  }, [nilai, durasi, akhir]);

  return (
    <span className="tabular-nums">
      <span ref={ref} aria-hidden="true">
        {akhir}
      </span>
      <span className="sr-only">{akhir}</span>
    </span>
  );
}
