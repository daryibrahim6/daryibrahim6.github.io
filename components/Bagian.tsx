// Pembungkus setiap bagian: judul dengan garis bawah coretan pulpen.
// `perintah` (label terminal lama) belum dihapus dari pemanggil selama pratinjau; tidak ditampilkan lagi.
export function Bagian({
  id,
  judul,
  children,
}: {
  id: string;
  perintah?: string;
  judul: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-judul`} className="muncul scroll-mt-20 py-16 sm:py-20">
      <h2 id={`${id}-judul`} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        <span className="coret">{judul}</span>
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}
