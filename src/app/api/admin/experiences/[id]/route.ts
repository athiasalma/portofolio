import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { experienceSchema } from "@/lib/validators";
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
    const parsed = experienceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data pengalaman belum valid." },
        { status: 400 }
      );
    }

    const existing = await prisma.experience.findUnique({ where: { id } });
    const updated = await prisma.experience.update({
      where: { id },
      data: parsed.data,
    });

    if (existing?.imageUrl && existing.imageUrl !== updated.imageUrl) {
      await deleteBlobIfManaged(existing.imageUrl);
    }

    revalidatePath("/");

    return NextResponse.json({
      data: updated,
      message: "Pengalaman berhasil diperbarui! ✨",
    });
  } catch (error) {
    console.error("[api/admin/experiences/[id]] PUT error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui pengalaman." },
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
    const existing = await prisma.experience.findUnique({ where: { id } });
    await prisma.experience.delete({ where: { id } });

    if (existing?.imageUrl) {
      await deleteBlobIfManaged(existing.imageUrl);
    }

    revalidatePath("/");

    return NextResponse.json({
      success: true,
      message: "Pengalaman sudah dihapus dari daftar ya!",
    });
  } catch (error) {
    console.error("[api/admin/experiences/[id]] DELETE error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus pengalaman." },
      { status: 500 }
    );
  }
}
