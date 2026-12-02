import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  DEFAULT_PORTFOLIO_DATA,
  DEFAULT_SITE_CONFIG,
  type PortfolioData,
} from "@/lib/default-data";

export async function getPortfolioData(): Promise<PortfolioData> {
  await connection();

  if (!process.env.DATABASE_URL) {
    return DEFAULT_PORTFOLIO_DATA;
  }

  try {
    const [configRow, skills, experiences, projects, certificates] =
      await Promise.all([
        prisma.siteConfig.findUnique({ where: { id: "default" } }),
        prisma.skill.findMany({
          orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        }),
        prisma.experience.findMany({
          orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        }),
        prisma.project.findMany({
          orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
        }),
        prisma.certificate.findMany({
          orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        }),
      ]);

    const config = configRow ?? DEFAULT_SITE_CONFIG;

    return {
      config,
      skills,
      experiences,
      projects,
      certificates,
      isFallback: false,
    };
  } catch (error) {
    console.warn(
      "[portfolio-data] Database belum terhubung atau tabel belum dibuat, menampilkan data bawaan:",
      error instanceof Error ? error.message : error
    );
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export async function getSiteConfigSafe() {
  if (!process.env.DATABASE_URL) {
    return DEFAULT_SITE_CONFIG;
  }
  try {
    const config = await prisma.siteConfig.findUnique({
      where: { id: "default" },
    });
    return config ?? DEFAULT_SITE_CONFIG;
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}
