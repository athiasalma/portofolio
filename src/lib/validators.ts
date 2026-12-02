import { z } from "zod";

const optionalUrlSchema = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((v) => (v && v.length > 0 ? v : null));

export const siteConfigSchema = z.object({
  fullName: z.string().trim().min(2, "Nama lengkap wajib diisi ya!"),
  nickname: z.string().trim().min(1, "Nama panggilan wajib diisi!"),
  roleTitle: z.string().trim().min(2, "Title peran wajib diisi!"),
  headline: z.string().trim().min(5, "Headline hero minimal 5 karakter."),
  subheadline: z.string().trim().min(5, "Subheadline minimal 5 karakter."),
  aboutTitle: z.string().trim().min(2, "Judul About Me wajib diisi."),
  bio: z.string().trim().min(10, "Bio minimal 10 karakter biar makin kenal."),
  location: z.string().trim().min(2, "Lokasi wajib diisi."),
  university: z.string().trim().min(2, "Program studi / kampus wajib diisi."),
  accentTheme: z
    .enum([
      "soft-rose",
      "blush-peach",
      "strawberry-milk",
      "cotton-candy",
      "lilac-pink",
    ])
    .default("soft-rose"),
  isOpenToWork: z.boolean().default(true),
  openToWorkText: z.string().trim().min(2, "Teks status Open to Work wajib diisi."),
  profileImageUrl: optionalUrlSchema,
  cvUrl: optionalUrlSchema,
  email: z.string().trim().email("Format email belum valid nih."),
  linkedinUrl: optionalUrlSchema,
  instagramUrl: optionalUrlSchema,
  whatsappNumber: optionalUrlSchema,
  footerNote: z.string().trim().min(2, "Teks footer wajib diisi."),
});

export const skillSchema = z.object({
  name: z.string().trim().min(2, "Nama keahlian wajib diisi!"),
  category: z.enum(["HARD_SKILL", "SOFT_SKILL"]).default("HARD_SKILL"),
  level: z.coerce.number().int().min(10).max(100).default(85),
  description: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  icon: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : "sparkles")),
  sortOrder: z.coerce.number().int().default(0),
});

export const experienceSchema = z.object({
  title: z.string().trim().min(2, "Posisi / peran wajib diisi!"),
  organization: z.string().trim().min(2, "Nama instansi / organisasi wajib diisi!"),
  type: z.enum(["INTERNSHIP", "ORGANIZATION", "COMMITTEE"]).default("INTERNSHIP"),
  location: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  startDate: z.string().trim().min(2, "Tanggal mulai wajib diisi!"),
  endDate: z.string().trim().min(2, "Tanggal selesai wajib diisi!"),
  description: z.string().trim().min(5, "Deskripsi pengalaman wajib diisi!"),
  highlights: z.array(z.string().trim().min(1)).default([]),
  imageUrl: optionalUrlSchema,
  sortOrder: z.coerce.number().int().default(0),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Judul proyek wajib diisi!"),
  category: z.string().trim().min(2, "Kategori proyek wajib diisi!"),
  summary: z.string().trim().min(5, "Ringkasan singkat wajib diisi!"),
  description: z.string().trim().min(10, "Deskripsi lengkap proyek wajib diisi!"),
  role: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  period: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  tags: z.array(z.string().trim().min(1)).default([]),
  thumbnailUrl: optionalUrlSchema,
  externalUrl: optionalUrlSchema,
  featured: z.boolean().default(false),
  sortOrder: z.coerce.number().int().default(0),
});

export const certificateSchema = z.object({
  title: z.string().trim().min(2, "Nama sertifikat wajib diisi!"),
  issuer: z.string().trim().min(2, "Nama penyelenggara wajib diisi!"),
  issuedDate: z.string().trim().min(2, "Waktu terbit wajib diisi!"),
  description: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  imageUrl: optionalUrlSchema,
  credentialUrl: optionalUrlSchema,
  sortOrder: z.coerce.number().int().default(0),
});
