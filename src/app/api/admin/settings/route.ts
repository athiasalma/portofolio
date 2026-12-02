import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { siteConfigSchema } from "@/lib/validators";
import { deleteBlobIfManaged } from "@/lib/blob";
import { DEFAULT_SITE_CONFIG } from "@/lib/default-data";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const config = await prisma.siteConfig.findUnique({
      where: { id: "default" },
    });
    return NextResponse.json({
      data: config ?? DEFAULT_SITE_CONFIG,
      dbConnected: true,
    });
  } catch {
    return NextResponse.json({
      data: DEFAULT_SITE_CONFIG,
      dbConnected: false,
    });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = siteConfigSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Data pengaturan belum valid.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const existing = await prisma.siteConfig.findUnique({
      where: { id: "default" },
    });

    const updated = await prisma.siteConfig.upsert({
      where: { id: "default" },
      update: parsed.data,
      create: { id: "default", ...parsed.data },
    });

    // Hapus file foto profil atau CV lama di Vercel Blob jika diganti/dihapus
    if (
      existing?.profileImageUrl &&
      existing.profileImageUrl !== updated.profileImageUrl
    ) {
      await deleteBlobIfManaged(existing.profileImageUrl);
    }
    if (existing?.cvUrl && existing.cvUrl !== updated.cvUrl) {
      await deleteBlobIfManaged(existing.cvUrl);
    }

    revalidatePath("/");

    return NextResponse.json({
      data: updated,
      message: "Sip! Pengaturan portofolio aku udah kesimpen ✨",
    });
  } catch (error) {
    console.error("[api/admin/settings] PUT error:", error);
    return NextResponse.json(
      {
        error:
          "Gagal menyimpan pengaturan. Pastikan DATABASE_URL sudah terhubung ke Vercel Postgres ya!",
      },
      { status: 500 }
    );
  }
}
