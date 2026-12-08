# Portfolio magang Dary Ibrahim Akram

Situs portfolio magang Fullstack Developer di PT BeOne Optima Solusi (1 Juli sampai 12 Desember 2026), dengan konsep
**riwayat git**: satu minggu magang = satu commit, skill sebelum dan sesudah = `git diff`, proyek = `README`.

Alamat: <https://daryibrahim6.github.io>

## Menjalankan di laptop

```bash
npm install
npm run dev      # buka http://localhost:3000
npm run build    # hasil statis di folder out/
```

## Struktur (yang perlu dijelaskan saat demo)

| Berkas | Isi |
|---|---|
| `data/profil.ts` | Nama, kalimat satu baris, foto, kontak, dan bagian Tentang saya. Semua teks pribadi di sini. |
| `data/perjalanan.ts` | 24 minggu magang: ringkasan, jumlah commit asli per minggu, rilis, dan pelajaran dari kegagalan. |
| `data/bab.ts` | 6 bab perjalanan (satu bab satu bulan): tantangan, keputusan, hasil, diringkas dari minggu-minggu di `perjalanan.ts`; commit dan rilis dihitung dari data itu. |
| `data/proyek.ts` | Proyek KonsulExpert: masalah, peran, stack, proses kerja, dan hasil dalam angka. |
| `data/skill.ts` | Skill sebelum (portfolio Februari 2026) lawan sesudah magang, dalam format diff. |
| `app/layout.tsx` | Kerangka HTML, huruf (next/font), metadata, dan skrip tema yang jalan sebelum halaman tampil. |
| `app/page.tsx` | Satu halaman yang menyusun semua bagian sesuai urutan brief mentor. |
| `app/globals.css` | Warna terang dan gelap sebagai variabel CSS, dipakai Tailwind lewat `@theme inline`. |
| `components/*.tsx` | Satu komponen per bagian. Hanya `TemaToggle`, `Terminal`, dan `AngkaNaik` (angka commit menghitung naik) yang berjalan di browser (`"use client"`). |
| `.github/workflows/deploy.yml` | Build otomatis dan terbit ke GitHub Pages setiap push ke branch `site`. |

Keputusan teknis singkat:

- **Ekspor statis** (`output: "export"` di `next.config.ts`): tidak perlu server, gratis di GitHub Pages, dan cepat.
- **Data terpisah dari tampilan**: mengganti teks tidak perlu menyentuh komponen.
- **Aksesibilitas**: tautan "Lewati ke isi utama", fokus keyboard terlihat, `<details>` untuk pelajaran (bisa dibuka
  dengan keyboard tanpa JavaScript), simbol `+` dan `-` di diff dibacakan sebagai "Sesudah" dan "Sebelum" untuk pembaca
  layar, animasi berhenti bila pengguna memilih gerak dikurangi.
- **Jalur perjalanan dan micro-interactions** (desain ulang 8 Des 2026): garis jalur terisi saat digulir, titik bab
  menyala di tengah layar, batang commit tumbuh, bilah progres baca, kartu terangkat saat disentuh. Semuanya CSS
  scroll-driven animation (`animation-timeline`) yang hanya ditambahkan bila browser mendukung dan pengguna tidak
  memilih gerak dikurangi; keadaan bawaannya sudah keadaan akhir, jadi tidak ada isi yang tersembunyi.
- **Easter egg**: terminal di kaki halaman; ketik `help`.

## Aturan isi (dari brief mentor)

Tidak memuat data internal, data klien, kode sumber kantor, kredensial, atau foto layar sistem kantor. Proyek kantor
diceritakan lewat masalah, peran, proses, pelajaran, dan angka.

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

1. Foto diri: SUDAH (8 Des, `public/foto-diri.webp` 512x640).
2. Minggu 24 di `data/perjalanan.ts`: dihitung 8 Des; hitung ulang bila masih ada commit sampai 12 Des.
3. Cek Lighthouse (Performance dan Accessibility minimal 80) di halaman yang sudah online.
