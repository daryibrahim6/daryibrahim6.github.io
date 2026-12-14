# Portfolio Dary Ibrahim Akram

Situs portfolio Fullstack Developer dengan cerita utama magang di PT BeOne Optima Solusi (1 Juli sampai 12 Desember
2026), dengan konsep **buku catatan magang** (desain ulang 9 Des 2026). Konsepnya gabungan satu ciri dari empat situs
referensi pilihan Dary, ditulis ulang sendiri (bukan salinan):

| Referensi | Ciri yang diambil | Di situs ini |
|---|---|---|
| cyanswim.work | bahan buku catatan | kertas titik, polaroid, selotip, tulisan pulpen, menu post-it |
| dada-montreal.ca | lembar yang naik menutupi lembar sebelumnya, warna per bab | tiap bagian selembar kertas yang bertumpuk; selotip judul berwarna bab |
| jeremiebouchard.com | nama besar ditimpa foto, penutup dengan foto di dalam kalimat | hero dan sampul belakang (Kontak) |
| hellomomo.co | satu kalimat sikap berukuran besar | pembuka bagian Tentang |

Alamat: <https://daryibrahim6.github.io> (Indonesia) dan <https://daryibrahim6.github.io/en/> (Inggris, sejak 14 Des
2026). Tombol ID / EN di bilah atas berpindah di antara keduanya.

## Menjalankan di laptop

```bash
npm install
npm run dev      # buka http://localhost:3000
npm run build    # hasil statis di folder out/
```

## Struktur (yang perlu dijelaskan saat demo)

| Berkas | Isi |
|---|---|
| `data/isi.ts` | Pintu semua isi per bahasa (`ambilIsi("id")` atau `ambilIsi("en")`) dan teks antarmuka: label menu, tombol, aria. Teks Inggris bertipe sama dengan teks Indonesia, jadi label yang lupa diterjemahkan membuat typecheck gagal. |
| `data/profil.ts` | Nama, foto, kontak (sama di kedua bahasa), lalu per bahasa: peran, kalimat satu baris, kalimat sikap, tulisan di balik polaroid, dan bagian Tentang saya. Semua teks pribadi di sini. |
| `data/perjalanan.ts` | 24 minggu magang: ringkasan per minggu dan pelajaran dari kegagalan, teks Indonesia dan Inggris berdampingan. |
| `data/bab.ts` | 6 bab perjalanan (satu bab satu bulan): tantangan, keputusan, hasil, diringkas dari minggu-minggu di `perjalanan.ts`, dua bahasa berdampingan. |
| `data/proyek.ts` | Proyek magang per bahasa (nama dan logo produk tidak ditampilkan karena brand belum final, pilihan Dary 14 Des): masalah per peran pengguna, peran saya, alat, cara kerja, hasil, dan langkah sketsa alur. |
| `data/skill.ts` | Skill per kelompok per bahasa: sebelum (portfolio Februari 2026), sesudah magang, dan yang tetap. |
| `app/(id)/layout.tsx`, `app/(en)/en/layout.tsx` | Root layout tiap bahasa: `<html lang>`, metadata (termasuk hreflang), dan gambar pratinjau tautan di folder yang sama. Folder berkurung (route group) tidak mengubah alamat. |
| `app/(id)/page.tsx`, `app/(en)/en/page.tsx` | Halaman tiap bahasa; keduanya memakai `components/Beranda.tsx` yang menyusun semua lembar sesuai urutan brief mentor. |
| `components/Kerangka.tsx` | Yang sama untuk kedua bahasa: huruf (next/font), metadata per bahasa, dan skrip tema yang jalan sebelum halaman tampil. |
| `app/robots.ts`, `app/sitemap.ts` | `robots.txt` dan `sitemap.xml` (14 Des 2026): kedua versi bahasa beserta pasangan hreflang-nya. Alamat situs diambil dari `situs` di `data/isi.ts`, sumber yang sama dengan metadata. |
| `app/global-not-found.tsx` | Halaman 404 dua bahasa (dua root layout tidak punya satu layout bersama untuk 404; diaktifkan `experimental.globalNotFound`). |
| `app/globals.css` | Warna terang dan gelap sebagai variabel CSS (dipakai Tailwind lewat `@theme inline`) dan benda buku catatan: lembar, selotip, polaroid, sketsa, catatan tempel, post-it. |
| `components/*.tsx` | Satu komponen per bagian. Yang berjalan di browser (`"use client"`) hanya `TemaToggle` (ganti tema), `FotoDiri` (polaroid dibalik), `SalinEmail` (salin email), `KontrolGeser` (tombol bab Perjalanan), dan `Tumpukan` (ukur tinggi lembar, tandai bab di menu, dan beri tombol bahasa #bagian yang sedang dibaca); mereka hanya menerima teks yang ditampilkan lewat props, jadi kamus bahasa tidak ikut terkirim ke browser. |
| `.github/workflows/deploy.yml` | Build otomatis dan terbit ke GitHub Pages setiap push ke branch `site`. |

Keputusan teknis singkat:

- **Ekspor statis** (`output: "export"` di `next.config.ts`): tidak perlu server, gratis di GitHub Pages, dan cepat.
- **Data terpisah dari tampilan**: mengganti teks tidak perlu menyentuh komponen.
- **Dua bahasa** (14 Des 2026): Indonesia tetap di alamat utama, Inggris di `/en/`, masing-masing dengan root layout
  sendiri supaya `<html lang>` benar sejak HTML pertama. Tombol ID / EN memakai `<a>` biasa, bukan `next/link`:
  pindah root layout selalu memuat ulang halaman, dan prefetch `next/link` meminta berkas yang tidak ada di ekspor
  statis untuk route group (dua galat 404 di konsol per kunjungan, temuan uji 14 Des). Sejak 14 Des sore (pilihan
  Dary) tombol bahasa membawa bagian yang sedang dibaca, misalnya `/en/#proyek`: `Tumpukan` memperbarui `href`-nya
  saat bagian berganti, jadi klik biasa, klik tengah, dan salin tautan sama-sama membawa bagian itu.
- **Lembar bertumpuk**: tiap lembar `position: sticky` dengan `top: min(0px, 100svh - tinggi lembar)`, jadi lembar
  menempel tepat saat ujung bawahnya sampai di bawah layar, lalu lembar berikutnya naik menutupinya. Tinggi lembar
  diukur `Tumpukan` lewat `ResizeObserver`. Tanpa JavaScript, atau bila pengguna memilih gerak dikurangi, halaman
  menggulir biasa. Lembar yang memuat fokus keyboard kembali ke alur biasa dan naik ke atas supaya elemen berfokus
  tidak tertutup atau terlempar ke luar layar (WCAG 2.4.11); `scroll-padding-top` menjaga fokus tidak tertutup bilah
  atas.
- **Aksesibilitas**: tautan "Lewati ke isi utama", fokus keyboard terlihat, tombol tema dengan nama tetap "Mode gelap"
  dan `aria-pressed`, tombol bahasa dengan atribut `lang` dan nama lengkap bahasa untuk pembaca layar, menu menandai bab yang sedang dibaca dengan `aria-current`, `<details>` untuk catatan per minggu
  (bisa dibuka dengan keyboard tanpa JavaScript), catatan lama skill memakai `<del>`, animasi berhenti bila pengguna
  memilih gerak dikurangi.
- **Gerak kecil**: stabilo menyapu kalimat pembuka, garis tinta perjalanan terisi saat digulir, titik bab menyala,
  bilah progres baca, polaroid lurus dan berwarna saat disentuh. Animasi gulir memakai CSS `animation-timeline` yang
  hanya ditambahkan bila browser mendukung; keadaan bawaannya sudah keadaan akhir, jadi tidak ada isi yang tersembunyi.
- **Easter egg**: polaroid di halaman depan bisa dibalik (klik), belakangnya berisi catatan pulpen. Idenya dari brief
  mentor ("hari pertama lawan hari terakhir").

## Aturan isi (dari brief mentor)

Tidak memuat data internal, data klien, kode sumber kantor, kredensial, atau foto layar sistem kantor. Proyek kantor
diceritakan lewat masalah, peran, proses, pelajaran, dan angka; alurnya digambar ulang sebagai sketsa garis tangan.

## Menerbitkan pertama kali

1. Di GitHub (akun `daryibrahim6`) buat repo publik bernama persis `daryibrahim6.github.io`, **kosong** (tanpa
   README, .gitignore, atau lisensi), supaya branch pertama yang di-push (`site`) menjadi branch default.
2. Settings, Pages, Build and deployment, Source: **GitHub Actions**.
3. Push: `git remote add origin https://github.com/daryibrahim6/daryibrahim6.github.io.git` lalu
   `git push -u origin site`. Workflow `deploy.yml` jalan sendiri; hasilnya di tab Actions dan alamat di atas.
4. Bila deploy ditolak dengan pesan `Branch "site" is not allowed to deploy to github-pages due to environment
   protection rules`: Settings, Environments, `github-pages`, Deployment branches and tags, tambah aturan branch
   `site`, lalu jalankan ulang. Ini terjadi bila Source diset saat repo masih kosong: GitHub membuat environment dengan
   izin hanya untuk branch default sementara (`main`), sebelum `site` di-push (terjadi pada terbit pertama 7 Des 2026).

Commit memakai email portfolio (`git config user.email` di repo ini), bukan email pribadi.

## Sebelum diposting

1. Foto diri: SUDAH (8 Des; diganti 13 Des ke foto yang matanya menatap kamera: `public/foto-diri.webp` 512x640,
   `foto-diri-800.webp`, `foto-diri-1000.webp`, `foto-bulat.webp`, dan gambar pratinjau tautan; sejak 14 Des gambar
   pratinjau ada per bahasa: `app/(id)/opengraph-image.png` dan `app/(en)/en/opengraph-image.png`, plus
   `twitter-image.png` di folder yang sama; diambil ulang 14 Des 13.08 sesudah baris angka hero dan nama kampus di
   kalimat pembuka dihapus, pilihan Dary).
2. Minggu 24 di `data/perjalanan.ts`: perbarui ringkasannya bila ada pekerjaan baru sampai 12 Des.
3. Cek Lighthouse (Performance dan Accessibility minimal 80) di halaman yang sudah online.
