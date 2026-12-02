import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { skillSchema } from "@/lib/validators";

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
    const parsed = skillSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data keahlian belum valid." },
        { status: 400 }
      );
    }

    const updated = await prisma.skill.update({
      where: { id },
      data: parsed.data,
    });
    revalidatePath("/");

    return NextResponse.json({
      data: updated,
      message: "Keahlian berhasil diperbarui! ✨",
    });
  } catch (error) {
    console.error("[api/admin/skills/[id]] PUT error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui keahlian." },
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
    await prisma.skill.delete({ where: { id } });
    revalidatePath("/");

    return NextResponse.json({
      success: true,
      message: "Keahlian sudah dihapus ya!",
    });
  } catch (error) {
    console.error("[api/admin/skills/[id]] DELETE error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus keahlian." },
      { status: 500 }
    );
  }
}
