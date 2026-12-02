import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { experienceSchema } from "@/lib/validators";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await prisma.experience.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("[api/admin/experiences] GET error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar pengalaman." },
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
    const parsed = experienceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data pengalaman belum valid." },
        { status: 400 }
      );
    }

    const created = await prisma.experience.create({ data: parsed.data });
    revalidatePath("/");

    return NextResponse.json(
      { data: created, message: "Pengalaman baru berhasil dicatat! ✨" },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/admin/experiences] POST error:", error);
    return NextResponse.json(
      { error: "Gagal menambah pengalaman." },
      { status: 500 }
    );
  }
}
