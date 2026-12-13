"use client";

import { useState } from "react";

// Tombol salin email: banyak orang membuka portfolio di komputer tanpa aplikasi email bawaan, jadi tautan mailto saja
// tidak cukup. Hasilnya diumumkan ke pembaca layar lewat role="status".
export function SalinEmail({
  email,
  teks,
}: {
  email: string;
  teks: { biasa: string; ok: string; gagal: string; srOk: string; srGagal: string };
}) {
  const [status, setStatus] = useState<"" | "ok" | "gagal">("");

  async function salin() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("ok");
    } catch {
      setStatus("gagal");
    }
    window.setTimeout(() => setStatus(""), 2500);
  }

  return (
    <>
      <button
        type="button"
        onClick={salin}
        className="border-sampul-teks/40 hover:border-sampul-teks rounded-md border px-4 py-3 text-sm font-semibold transition-colors"
      >
        {status === "ok" ? teks.ok : status === "gagal" ? teks.gagal : teks.biasa}
      </button>
      <span role="status" className="sr-only">
        {status === "ok" ? teks.srOk : status === "gagal" ? teks.srGagal : ""}
      </span>
    </>
  );
}
