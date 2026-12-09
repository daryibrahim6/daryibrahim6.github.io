// Skill sebelum lawan sesudah magang, per kelompok.
// - `sebelum`: diambil dari portfolio lama Dary (Februari 2026); di halaman dicoret pulpen karena sudah ditulis ulang.
// - `sesudah`: dari pekerjaan nyata selama magang.
// - `tetap`: skill yang ada di kedua masa, ditulis sekali di atas kedua kolom.

export type KelompokSkill = { nama: string; tetap?: string; sebelum: string[]; sesudah: string[] };

export const skill: KelompokSkill[] = [
  {
    nama: "Peran",
    sebelum: ["Frontend Developer: fokus tampilan, backend seperlunya"],
    sesudah: ["Fullstack Developer: database, API, tampilan, test, sampai rilis"],
  },
  {
    nama: "Teknis",
    tetap: "React, Next.js, TypeScript, Tailwind CSS",
    sebelum: ["Backend: Laravel, Express, MySQL, Supabase, REST API"],
    sesudah: [
      "Backend: Next.js App Router dengan server Socket.IO, Prisma, PostgreSQL",
      "Database: migrasi, transaksi, dan kunci supaya pembayaran ganda tidak lolos",
      "Pembayaran: payment gateway, webhook idempoten, refund, dompet, pencairan dana",
      "Realtime dan video: Socket.IO, Jitsi",
    ],
  },
  {
    nama: "Kualitas",
    sebelum: ["Pengujian: belum ada di daftar skill"],
    sesudah: [
      "Pengujian: Vitest dan Playwright, bug fix selalu diawali test yang gagal",
      "Keamanan: 2FA TOTP, batas percobaan login, CSP, audit dependensi, tindak lanjut uji penetrasi",
      "Aksesibilitas: axe-core, kontras warna, navigasi keyboard",
    ],
  },
  {
    nama: "Alat",
    tetap: "Git, VS Code, Docker, Figma",
    sebelum: ["Deploy: Vercel"],
    sesudah: [
      "Deploy: GitLab CI/CD, Docker, merge request dengan review mentor",
      "Alat kerja: Claude Code, Claude Design, Playwright untuk foto layar dan dokumen",
    ],
  },
  {
    nama: "Cara kerja",
    tetap: "Memimpin tim kecil, problem solving",
    sebelum: [],
    sesudah: [
      "Audit per alur dengan prioritas P0 sampai P2, catatan keputusan, dan catatan pelajaran",
      "Menulis dokumen yang bisa dipakai orang lain: panduan pengguna, blueprint, serah terima",
    ],
  },
];
