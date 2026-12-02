import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { projectSchema } from "@/lib/validators";
import { deleteBlobIfManaged } from "@/lib/blob";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data proyek belum valid." },
        { status: 400 }
      );
    }

    const existing = await prisma.project.findUnique({ where: { id } });
    const updated = await prisma.project.update({
      where: { id },
      data: parsed.data,
    });

    if (
      existing?.thumbnailUrl &&
      existing.thumbnailUrl !== updated.thumbnailUrl
    ) {
      await deleteBlobIfManaged(existing.thumbnailUrl);
    }

    revalidatePath("/");

    return NextResponse.json({
      data: updated,
      message: "Proyek berhasil diperbarui! ✨",
    });
  } catch (error) {
    console.error("[api/admin/projects/[id]] PUT error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui proyek." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const existing = await prisma.project.findUnique({ where: { id } });
    await prisma.project.delete({ where: { id } });

    if (existing?.thumbnailUrl) {
      await deleteBlobIfManaged(existing.thumbnailUrl);
    }

    revalidatePath("/");

    return NextResponse.json({
      success: true,
      message: "Proyek berhasil dihapus ya!",
    });
  } catch (error) {
    console.error("[api/admin/projects/[id]] DELETE error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus proyek." },
      { status: 500 }
    );
  }
}
