import { PrismaClient } from "@prisma/client";
import {
  DEFAULT_SITE_CONFIG,
  DEFAULT_SKILLS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECTS,
  DEFAULT_CERTIFICATES,
} from "../src/lib/default-data";

const prisma = new PrismaClient();

async function main() {
  console.log("🌸 Mulai mengisi data awal portofolio ke database...");

  // Upsert SiteConfig
  const { updatedAt: _u, ...configData } = DEFAULT_SITE_CONFIG;
  void _u;

  await prisma.siteConfig.upsert({
    where: { id: "default" },
    update: {},
    create: configData,
  });

  // Seed Skills if empty
  const skillCount = await prisma.skill.count();
  if (skillCount === 0) {
    await prisma.skill.createMany({
      data: DEFAULT_SKILLS.map(({ id: _id, createdAt: _c, updatedAt: _up, ...rest }) => {
        void _id;
        void _c;
        void _up;
        return rest;
      }),
    });
    console.log(`✅ Berhasil menambahkan ${DEFAULT_SKILLS.length} keahlian.`);
  }

  // Seed Experiences if empty
  const expCount = await prisma.experience.count();
  if (expCount === 0) {
    await prisma.experience.createMany({
      data: DEFAULT_EXPERIENCES.map(({ id: _id, createdAt: _c, updatedAt: _up, ...rest }) => {
        void _id;
        void _c;
        void _up;
        return rest;
      }),
    });
    console.log(`✅ Berhasil menambahkan ${DEFAULT_EXPERIENCES.length} pengalaman.`);
  }

  // Seed Projects if empty
  const projectCount = await prisma.project.count();
  if (projectCount === 0) {
    await prisma.project.createMany({
      data: DEFAULT_PROJECTS.map(({ id: _id, createdAt: _c, updatedAt: _up, ...rest }) => {
        void _id;
        void _c;
        void _up;
        return rest;
      }),
    });
    console.log(`✅ Berhasil menambahkan ${DEFAULT_PROJECTS.length} proyek portofolio.`);
  }

  // Seed Certificates if empty
  const certCount = await prisma.certificate.count();
  if (certCount === 0) {
    await prisma.certificate.createMany({
      data: DEFAULT_CERTIFICATES.map(({ id: _id, createdAt: _c, updatedAt: _up, ...rest }) => {
        void _id;
        void _c;
        void _up;
        return rest;
      }),
    });
    console.log(`✅ Berhasil menambahkan ${DEFAULT_CERTIFICATES.length} sertifikat.`);
  }

  console.log("✨ Seeding selesai! Portofolio siap tampil kece.");
}

main()
  .catch((e) => {
    console.error("❌ Gagal menjalankan seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
