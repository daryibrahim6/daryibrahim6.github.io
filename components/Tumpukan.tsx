"use client";

import { useEffect } from "react";

// Dua tugas kecil untuk lembar-lembar halaman (tanpa tampilan sendiri):
// 1. Lembar bertumpuk: menulis tinggi tiap lembar ke --tinggi lalu menyalakan data-tumpuk, supaya CSS bisa
//    menempelkan lembar tepat saat ujung bawahnya sampai di bawah layar (lihat .lembar[data-tumpuk] di globals.css).
//    Tinggi diukur ulang setiap kali berubah (misalnya catatan mingguan dibuka) lewat ResizeObserver.
// 2. Penanda bab: tautan menu bab yang sedang dibaca diberi aria-current="location". Karena lembar yang sudah lewat
//    tetap menempel di belakang, yang dipilih adalah lembar TERAKHIR yang ujung atasnya sudah melewati 40% layar.
// 3. Pindah bahasa tetap di bagian (pilihan Dary 14 Des 2026): tautan ke bahasa lain (data-ganti-bahasa) diberi #bagian
//    yang sedang dibaca, misalnya /en/#proyek, sehingga pembaca tidak dilempar kembali ke awal halaman. Id bagian sama
//    di kedua bahasa. Yang diubah atribut href-nya, bukan perilaku klik, jadi klik tengah, Ctrl+klik, dan salin tautan
//    ikut membawa bagian. Di lembar pertama (tanpa id) dan tanpa JavaScript, tautan tetap ke awal halaman.
export function Tumpukan() {
  useEffect(() => {
    const lembar = Array.from(document.querySelectorAll<HTMLElement>("main .lembar"));

    const pengukur = new ResizeObserver((catatan) => {
      for (const c of catatan) {
        const el = c.target as HTMLElement;
        el.style.setProperty("--tinggi", `${el.offsetHeight}px`);
        el.dataset.tumpuk = "";
      }
    });
    lembar.forEach((el) => pengukur.observe(el));

    const tautan = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[data-penanda]"));
    const tautanBahasa = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[data-ganti-bahasa]"));
    let antre = 0;
    function tandai() {
      antre = 0;
      const batas = window.innerHeight * 0.4;
      let aktif = "";
      for (const el of lembar) {
        if (el.id && el.getBoundingClientRect().top <= batas) aktif = `#${el.id}`;
      }
      for (const a of tautan) {
        if (a.getAttribute("href") === aktif) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      }
      for (const a of tautanBahasa) a.setAttribute("href", `${a.dataset.gantiBahasa}${aktif}`);
    }
    function saatGulir() {
      if (!antre) antre = requestAnimationFrame(tandai);
    }
    tandai();
    window.addEventListener("scroll", saatGulir, { passive: true });
    window.addEventListener("resize", saatGulir);

    return () => {
      pengukur.disconnect();
      window.removeEventListener("scroll", saatGulir);
      window.removeEventListener("resize", saatGulir);
      cancelAnimationFrame(antre);
    };
  }, []);

  return null;
}
