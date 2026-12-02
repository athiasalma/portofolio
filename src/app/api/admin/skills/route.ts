import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { skillSchema } from "@/lib/validators";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await prisma.skill.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("[api/admin/skills] GET error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar keahlian." },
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
    const parsed = skillSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data keahlian belum valid." },
        { status: 400 }
      );
    }

    const created = await prisma.skill.create({ data: parsed.data });
    revalidatePath("/");

    return NextResponse.json(
      { data: created, message: "Keahlian baru berhasil ditambahkan! ✨" },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/admin/skills] POST error:", error);
    return NextResponse.json(
      { error: "Gagal menambah keahlian. Cek koneksi database ya!" },
      { status: 500 }
    );
  }
}
