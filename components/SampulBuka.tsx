// Sampul depan buku yang terangkat saat halaman pertama kali dibuka (pratinjau 10 Des, katalog CY-01, ide layar
// pembuka cyanswim.work yang ditulis ulang sendiri). Karton biru tua yang sama dengan sampul belakang (bagian Kontak),
// jadi halaman dibuka dan ditutup oleh satu buku.
// Aturan supaya tidak mengganggu: hanya CSS (tanpa menunggu JavaScript), selesai dalam 1,2 detik, tidak bisa disentuh
// (pointer-events none) sehingga tidak pernah menghalangi klik, disembunyikan dari pembaca layar, hanya sekali per
// sesi (atribut data-sampul diisi skrip kecil di layout.tsx sebelum halaman digambar), dan tidak tampil sama sekali
// bila pengguna memilih gerak dikurangi. Isi halaman sudah tergambar di bawahnya sejak awal.
export function SampulBuka({ teks }: { teks: { label: string; rentang: string } }) {
  return (
    <div aria-hidden="true" className="sampul-buka">
      <div className="sampul-label">
        <span className="selotip -top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />
        <p className="text-xs font-bold tracking-[0.3em] text-[#57534b] uppercase">{teks.label}</p>
        <p className="mt-2 text-4xl leading-tight font-extrabold tracking-tight text-[#1f1d1a] sm:text-5xl">Dary Ibrahim Akram</p>
        <p className="tangan mt-3 text-2xl text-[#2747a6]">{teks.rentang}</p>
        <svg viewBox="0 0 240 14" className="sampul-garis mt-1 h-4 w-72 text-[#2747a6]">
          <path
            d="M3 9 C 40 4, 70 12, 110 7 S 190 4, 237 8"
            pathLength={1}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
