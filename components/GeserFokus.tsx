"use client";

import { useEffect } from "react";

// Pendamping bab menyamping di Perjalanan (pratinjau 10 Des). Saat bab bergeser lewat scroll-driven animation, bab
// yang belum terlihat ada di luar layar ke kanan. Bila pengguna keyboard memfokus sesuatu di bab itu (misalnya
// "Catatan per minggu"), halaman digulir ke posisi gulir milik bab tersebut supaya fokus tidak tersembunyi
// (WCAG 2.4.11). Tidak melakukan apa pun saat mode menyamping tidak aktif (HP, gerak dikurangi, browser lama).
export function GeserFokus() {
  useEffect(() => {
    const luar = document.querySelector<HTMLElement>(".geser-luar");
    const bingkai = document.querySelector<HTMLElement>(".geser-bingkai");
    const jalur = document.querySelector<HTMLElement>(".geser-jalur");
    if (!luar || !bingkai || !jalur) return;
    const kartu = Array.from(jalur.children) as HTMLElement[];

    function saatFokus(e: FocusEvent) {
      if (!jalur || getComputedStyle(jalur).animationName !== "geser-kiri") return;
      const i = kartu.findIndex((k) => k.contains(e.target as Node));
      if (i < 0 || !luar || !bingkai) return;
      const atas = parseFloat(getComputedStyle(bingkai).top) || 0;
      const awal = luar.getBoundingClientRect().top + window.scrollY - atas;
      const jarak = luar.offsetHeight - (window.innerHeight - atas);
      const posisi = kartu.length > 1 ? i / (kartu.length - 1) : 0;
      window.scrollTo({ top: awal + posisi * jarak, behavior: "instant" });
    }

    jalur.addEventListener("focusin", saatFokus);
    return () => jalur.removeEventListener("focusin", saatFokus);
  }, []);

  return null;
}
