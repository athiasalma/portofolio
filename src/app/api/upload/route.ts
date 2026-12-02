import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getAdminSession } from "@/lib/auth";
import { deleteBlobIfManaged, getBlobReadWriteToken } from "@/lib/blob";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const ALLOWED_PDF_TYPES = new Set(["application/pdf"]);
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_PDF_SIZE = 10 * 1024 * 1024; // 10MB

function sanitizeFilename(name: string): string {
  const ext = path.extname(name).toLowerCase() || "";
  const base = path
    .basename(name, ext)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 48);
  return `${base || "file"}-${Date.now()}${ext}`;
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Eits, login admin dulu sebelum upload file ya!" },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder =
      typeof formData.get("folder") === "string"
        ? String(formData.get("folder")).replace(/[^a-z0-9-_]/gi, "")
        : "general";
    const previousUrl =
      typeof formData.get("previousUrl") === "string"
        ? String(formData.get("previousUrl"))
        : null;

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File-nya belum dipilih nih!" },
        { status: 400 }
      );
    }

    const isImage = ALLOWED_IMAGE_TYPES.has(file.type);
    const isPdf = ALLOWED_PDF_TYPES.has(file.type);

    if (!isImage && !isPdf) {
      return NextResponse.json(
        {
          error:
            "Format file belum didukung. Pakai JPG, PNG, WebP, GIF, atau PDF ya!",
        },
        { status: 400 }
      );
    }

    const maxSize = isPdf ? MAX_PDF_SIZE : MAX_IMAGE_SIZE;
    if (file.size > maxSize) {
      return NextResponse.json(
        {
          error: `Ukuran file kebesaran nih! Maksimal ${isPdf ? "10MB" : "5MB"} ya.`,
        },
        { status: 400 }
      );
    }

    const safeName = sanitizeFilename(file.name);
    let uploadedUrl = "";
    let storageProvider: "vercel-blob" | "local-dev" = "vercel-blob";

    const blobToken = getBlobReadWriteToken();

    if (blobToken) {
      if (!blobToken.startsWith("vercel_blob_rw_")) {
        return NextResponse.json(
          {
            error:
              "Format BLOB_READ_WRITE_TOKEN belum pas (harus diawali vercel_blob_rw_...). Cek ulang di Vercel Environment Variables ya!",
          },
          { status: 500 }
        );
      }

      const fileBuffer = Buffer.from(await file.arrayBuffer());
      const blob = await put(`portfolio/${folder}/${safeName}`, fileBuffer, {
        access: "public",
        addRandomSuffix: true,
        contentType: file.type,
        token: blobToken,
      });
      uploadedUrl = blob.url;
    } else if (process.env.NODE_ENV !== "production") {
      // Fallback khusus development lokal agar tetap bisa dites sebelum token Blob diisi
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      await mkdir(uploadsDir, { recursive: true });
      const buffer = Buffer.from(await file.arrayBuffer());
      await writeFile(path.join(uploadsDir, safeName), buffer);
      uploadedUrl = `/uploads/${safeName}`;
      storageProvider = "local-dev";
    } else {
      return NextResponse.json(
        {
          error:
            "BLOB_READ_WRITE_TOKEN belum terpasang di Vercel Environment Variables.",
        },
        { status: 500 }
      );
    }

    // Hapus file lama di Vercel Blob jika ada
    if (previousUrl && previousUrl !== uploadedUrl) {
      await deleteBlobIfManaged(previousUrl);
    }

    return NextResponse.json({
      url: uploadedUrl,
      filename: file.name,
      contentType: file.type,
      size: file.size,
      storage: storageProvider,
    });
  } catch (error) {
    console.error("[api/upload] POST error:", error);
    const detail =
      error instanceof Error && error.message ? ` (${error.message})` : "";
    return NextResponse.json(
      { error: `Gagal mengunggah file${detail}` },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const url = typeof body.url === "string" ? body.url : null;
    if (!url) {
      return NextResponse.json(
        { error: "URL file wajib dikirim." },
        { status: 400 }
      );
    }

    await deleteBlobIfManaged(url);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[api/upload] DELETE error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus file." },
      { status: 500 }
    );
  }
}
