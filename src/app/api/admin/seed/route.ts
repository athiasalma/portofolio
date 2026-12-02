import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import {
  DEFAULT_SITE_CONFIG,
  DEFAULT_SKILLS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECTS,
  DEFAULT_CERTIFICATES,
} from "@/lib/default-data";

export async function POST() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { updatedAt: _u, ...configData } = DEFAULT_SITE_CONFIG;
    void _u;

    await prisma.siteConfig.upsert({
      where: { id: "default" },
      update: {},
      create: configData,
    });

    const [skillCount, expCount, projCount, certCount] = await Promise.all([
      prisma.skill.count(),
      prisma.experience.count(),
      prisma.project.count(),
      prisma.certificate.count(),
    ]);

    if (skillCount === 0) {
      await prisma.skill.createMany({
        data: DEFAULT_SKILLS.map(({ id: _i, createdAt: _c, updatedAt: _up, ...rest }) => {
          void _i;
          void _c;
          void _up;
          return rest;
        }),
      });
    }

    if (expCount === 0) {
      await prisma.experience.createMany({
        data: DEFAULT_EXPERIENCES.map(({ id: _i, createdAt: _c, updatedAt: _up, ...rest }) => {
          void _i;
          void _c;
          void _up;
          return rest;
        }),
      });
    }

    if (projCount === 0) {
      await prisma.project.createMany({
        data: DEFAULT_PROJECTS.map(({ id: _i, createdAt: _c, updatedAt: _up, ...rest }) => {
          void _i;
          void _c;
          void _up;
          return rest;
        }),
      });
    }

    if (certCount === 0) {
      await prisma.certificate.createMany({
        data: DEFAULT_CERTIFICATES.map(({ id: _i, createdAt: _c, updatedAt: _up, ...rest }) => {
          void _i;
          void _c;
          void _up;
          return rest;
        }),
      });
    }

    revalidatePath("/");

    return NextResponse.json({
      success: true,
      message: "Asik! Data contoh portofolio berhasil diisi ke database ✨",
    });
  } catch (error) {
    console.error("[api/admin/seed] POST error:", error);
    return NextResponse.json(
      {
        error:
          "Gagal mengisi data contoh. Pastikan DATABASE_URL sudah benar dan `npx prisma db push` sudah dijalankan.",
      },
      { status: 500 }
    );
  }
}
