// Skill sebelum lawan sesudah magang, ditampilkan seperti `git diff`.
// "Sebelum" diambil dari portfolio lama Dary (Februari 2026). "Sesudah" dari pekerjaan nyata selama magang.
// Baris tanpa tanda (konteks) = skill yang tetap ada.

export type BarisDiff = { tanda: "-" | "+" | " "; teks: string };

export const diffSkill: { berkas: string; baris: BarisDiff[] }[] = [
  {
    berkas: "peran.md",
    baris: [
      { tanda: "-", teks: "Frontend Developer: fokus tampilan, backend seperlunya" },
      { tanda: "+", teks: "Fullstack Developer: database, API, tampilan, test, sampai rilis" },
    ],
  },
  {
    berkas: "teknis.md",
    baris: [
      { tanda: " ", teks: "React, Next.js, TypeScript, Tailwind CSS" },
      { tanda: "-", teks: "Backend: Laravel, Express, MySQL, Supabase, REST API" },
      { tanda: "+", teks: "Backend: Next.js App Router dengan server Socket.IO, Prisma, PostgreSQL" },
      { tanda: "+", teks: "Database: migrasi, transaksi, dan kunci supaya pembayaran ganda tidak lolos" },
      { tanda: "+", teks: "Pembayaran: payment gateway, webhook idempoten, refund, dompet, pencairan dana" },
      { tanda: "+", teks: "Realtime dan video: Socket.IO, Jitsi" },
    ],
  },
  {
    berkas: "kualitas.md",
    baris: [
      { tanda: "-", teks: "Pengujian: belum ada di daftar skill" },
      { tanda: "+", teks: "Pengujian: Vitest dan Playwright, bug fix selalu diawali test yang gagal" },
      { tanda: "+", teks: "Keamanan: 2FA TOTP, batas percobaan login, CSP, audit dependensi, tindak lanjut uji penetrasi" },
      { tanda: "+", teks: "Aksesibilitas: axe-core, kontras warna, navigasi keyboard" },
    ],
  },
  {
    berkas: "alat.md",
    baris: [
      { tanda: " ", teks: "Git, VS Code, Docker, Figma" },
      { tanda: "-", teks: "Deploy: Vercel" },
      { tanda: "+", teks: "Deploy: GitLab CI/CD, Docker, merge request dengan review mentor" },
      { tanda: "+", teks: "Alat kerja: Claude Code, Claude Design, Playwright untuk foto layar dan dokumen" },
    ],
  },
  {
    berkas: "cara-kerja.md",
    baris: [
      { tanda: " ", teks: "Memimpin tim kecil, problem solving" },
      { tanda: "+", teks: "Audit per alur dengan prioritas P0 sampai P2, catatan keputusan (ADR), catatan pelajaran" },
      { tanda: "+", teks: "Menulis dokumen yang bisa dipakai orang lain: panduan pengguna, blueprint, serah terima" },
    ],
  },
];
