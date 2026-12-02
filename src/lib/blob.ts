import { del } from "@vercel/blob";
import { unlink } from "node:fs/promises";
import path from "node:path";

function cleanToken(raw?: string): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw.trim().replace(/^["']+|["']+$/g, "").trim();
  return cleaned.length > 0 ? cleaned : undefined;
}

export function getBlobReadWriteToken(): string | undefined {
  const direct = cleanToken(process.env.BLOB_READ_WRITE_TOKEN);
  if (direct) return direct;

  const prefixedKey = Object.keys(process.env).find(
    (key) => key.endsWith("_BLOB_READ_WRITE_TOKEN") && cleanToken(process.env[key])
  );
  return prefixedKey ? cleanToken(process.env[prefixedKey]) : undefined;
}

export function isVercelBlobUrl(url?: string | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.hostname.endsWith(".blob.vercel-storage.com");
  } catch {
    return false;
  }
}

/**
 * Menghapus file lama dari Vercel Blob (atau folder public/uploads saat mode dev lokal)
 * secara aman agar tidak ada file yatim piatu yang menumpuk.
 */
export async function deleteBlobIfManaged(url?: string | null): Promise<void> {
  if (!url) return;

  try {
    const token = getBlobReadWriteToken();
    if (isVercelBlobUrl(url) && token) {
      await del(url, { token });
      return;
    }

    // Pembersihan fallback lokal (khusus development tanpa BLOB_READ_WRITE_TOKEN)
    if (url.startsWith("/uploads/")) {
      const safeName = path.basename(url);
      const localPath = path.join(process.cwd(), "public", "uploads", safeName);
      await unlink(localPath).catch(() => {});
    }
  } catch (error) {
    console.warn("[blob] Gagal menghapus file lama:", error);
  }
}
