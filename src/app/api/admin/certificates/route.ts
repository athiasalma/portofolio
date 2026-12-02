import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { certificateSchema } from "@/lib/validators";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await prisma.certificate.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("[api/admin/certificates] GET error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar sertifikat." },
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
    const parsed = certificateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data sertifikat belum valid." },
        { status: 400 }
      );
    }

    const created = await prisma.certificate.create({ data: parsed.data });
    revalidatePath("/");

    return NextResponse.json(
      { data: created, message: "Sertifikat baru berhasil ditambahkan! ✨" },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/admin/certificates] POST error:", error);
    return NextResponse.json(
      { error: "Gagal menambah sertifikat." },
      { status: 500 }
    );
  }
}
