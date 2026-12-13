import type { Bahasa } from "./isi";

// Skill sebelum lawan sesudah magang, per kelompok.
// - `sebelum`: diambil dari portfolio lama Dary (Februari 2026); di halaman dicoret pulpen karena sudah ditulis ulang.
// - `sesudah`: dari pekerjaan nyata selama magang.
// - `tetap`: skill yang ada di kedua masa, ditulis sekali di atas kedua kolom.
// 14 Des 2026 (pilihan Dary "testing disebut sekali saja"): testing hanya di baris Pengujian kelompok Kualitas.
// 14 Des 2026 (Dary: menyebut merek AI terasa lebay; "ikut lu aja"): baris alat kerja ditulis tanpa merek.

export type KelompokSkill = { nama: string; tetap?: string; sebelum: string[]; sesudah: string[] };

export const skill: Record<Bahasa, KelompokSkill[]> = {
  id: [
    {
      nama: "Peran",
      sebelum: ["Frontend Developer: fokus tampilan, backend seperlunya"],
      sesudah: ["Fullstack Developer: database, API, tampilan, sampai rilis"],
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
        "Pengujian: Vitest dan Playwright",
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
        "Alat kerja: alat bantu AI dan Playwright, untuk kode, foto layar, dan dokumen",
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
  ],
  en: [
    {
      nama: "Role",
      sebelum: ["Frontend Developer: focused on the UI, backend only as needed"],
      sesudah: ["Fullstack Developer: database, API, UI, through to release"],
    },
    {
      nama: "Technical",
      tetap: "React, Next.js, TypeScript, Tailwind CSS",
      sebelum: ["Backend: Laravel, Express, MySQL, Supabase, REST API"],
      sesudah: [
        "Backend: Next.js App Router with a Socket.IO server, Prisma, PostgreSQL",
        "Database: migrations, transactions, and locks so a double payment cannot get through",
        "Payments: payment gateway, idempotent webhooks, refunds, wallet, payouts",
        "Realtime and video: Socket.IO, Jitsi",
      ],
    },
    {
      nama: "Quality",
      sebelum: ["Testing: not on my skill list yet"],
      sesudah: [
        "Testing: Vitest and Playwright",
        "Security: TOTP 2FA, login attempt limits, CSP, dependency audits, follow-up on penetration testing",
        "Accessibility: axe-core, color contrast, keyboard navigation",
      ],
    },
    {
      nama: "Tools",
      tetap: "Git, VS Code, Docker, Figma",
      sebelum: ["Deploy: Vercel"],
      sesudah: [
        "Deploy: GitLab CI/CD, Docker, merge requests reviewed by my mentor",
        "Work tools: AI assistants and Playwright, for code, screenshots, and documents",
      ],
    },
    {
      nama: "Way of working",
      tetap: "Leading a small team, problem solving",
      sebelum: [],
      sesudah: [
        "Auditing one flow at a time with P0 to P2 priorities, decision notes, and lesson notes",
        "Writing documents other people can use: user guides, blueprint, handover notes",
      ],
    },
  ],
};
