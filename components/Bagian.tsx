// Pembungkus setiap bagian: perintah terminal kecil di atas judul, misalnya "$ cat README.md".
export function Bagian({
  id,
  perintah,
  judul,
  children,
}: {
  id: string;
  perintah: string;
  judul: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-judul`} className="muncul scroll-mt-20 py-16 sm:py-20">
      <p className="text-redup font-mono text-sm">
        <span className="text-aksen" aria-hidden="true">
          ${" "}
        </span>
        {perintah}
      </p>
      <h2 id={`${id}-judul`} className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        {judul}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}
