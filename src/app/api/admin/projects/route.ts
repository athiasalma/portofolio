import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { projectSchema } from "@/lib/validators";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await prisma.project.findMany({
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("[api/admin/projects] GET error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar proyek." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data proyek belum valid." },
        { status: 400 }
      );
    }

    const created = await prisma.project.create({ data: parsed.data });
    revalidatePath("/");

    return NextResponse.json(
      { data: created, message: "Karya baru berhasil dipajang! ✨" },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/admin/projects] POST error:", error);
    return NextResponse.json(
      { error: "Gagal menambah proyek." },
      { status: 500 }
    );
  }
}
