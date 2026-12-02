"use client";

import React, { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  Trash2,
  ExternalLink,
  Image as ImageIcon,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface FileUploadProps {
  value?: string | null;
  onChange: (url: string | null) => void;
  acceptType?: "image" | "pdf";
  folder?: string;
  label?: string;
  helperText?: string;
  className?: string;
}

export function FileUpload({
  value,
  onChange,
  acceptType = "image",
  folder = "general",
  label,
  helperText,
  className,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const acceptAttr =
    acceptType === "pdf"
      ? "application/pdf"
      : "image/jpeg,image/png,image/webp,image/gif";

  const uploadFile = (file: File) => {
    setUploading(true);
    setProgress(8);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);
    if (value) {
      formData.append("previousUrl", value);
    }

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/upload", true);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const pct = Math.min(95, Math.round((event.loaded / event.total) * 100));
        setProgress(pct);
      }
    };

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText || "{}");
        if (xhr.status >= 200 && xhr.status < 300 && data.url) {
          setProgress(100);
          onChange(data.url);
          toast.success(
            acceptType === "pdf"
              ? "Asik! File PDF berhasil diunggah ke cloud ✨"
              : "Cakep! Gambar berhasil diunggah ✨"
          );
        } else {
          toast.error(data.error || "Gagal mengunggah file, coba lagi ya!");
        }
      } catch {
        toast.error("Respons upload tidak dikenali, coba lagi ya!");
      } finally {
        setTimeout(() => {
          setUploading(false);
          setProgress(0);
        }, 350);
      }
    };

    xhr.onerror = () => {
      toast.error("Koneksi terputus pas lagi upload. Coba lagi ya!");
      setUploading(false);
      setProgress(0);
    };

    xhr.send(formData);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    uploadFile(file);
  };

  const handleRemove = async () => {
    if (!value) return;
    setDeleting(true);
    try {
      await fetch("/api/upload", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: value }),
      });
      onChange(null);
      toast.success("File lama udah dibersihin dari storage ya!");
    } catch {
      onChange(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className={cn("space-y-2.5", className)}>
      {label && (
        <p className="text-sm font-semibold text-[#334155]">{label}</p>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "relative rounded-2xl border-2 border-dashed p-5 transition-all duration-200",
          isDragging
            ? "border-[var(--accent-primary)] bg-[var(--accent-surface)] scale-[1.01]"
            : "border-[var(--accent-soft)] bg-[#FFF5F7]/50 hover:bg-[#FFF5F7]",
          uploading && "pointer-events-none opacity-90"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={acceptAttr}
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />

        {value && !uploading ? (
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {acceptType === "image" ? (
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-white shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={value}
                  alt="Preview unggahan"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)] border border-[var(--accent-border)]">
                <FileText className="h-8 w-8" />
              </div>
            )}

            <div className="flex-1 min-w-0 text-center sm:text-left space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                <CheckCircle2 className="h-3.5 w-3.5" />
                File siap dipakai!
              </div>
              <p className="text-xs text-slate-500 truncate max-w-xs sm:max-w-sm">
                {value}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="soft"
                  onClick={() => inputRef.current?.click()}
                >
                  Ganti File
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  asChild
                >
                  <a href={value} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Lihat
                  </a>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="text-rose-500 hover:text-rose-600 hover:bg-rose-50"
                  disabled={deleting}
                  onClick={handleRemove}
                >
                  {deleting ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="h-3.5 w-3.5" />
                  )}
                  Hapus
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-2 py-3 text-center cursor-pointer"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[var(--accent-primary)] shadow-sm border border-[var(--accent-border)]">
              {uploading ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : acceptType === "pdf" ? (
                <FileText className="h-6 w-6" />
              ) : (
                <ImageIcon className="h-6 w-6" />
              )}
            </div>
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-[#334155]">
                {uploading
                  ? `Lagi upload ke Vercel Blob... (${progress}%)`
                  : "Tarik file ke sini atau klik buat pilih ya!"}
              </p>
              <p className="text-xs text-slate-500">
                {helperText ||
                  (acceptType === "pdf"
                    ? "Format PDF, maksimal 10MB"
                    : "Format JPG, PNG, WebP, atau GIF, maksimal 5MB")}
              </p>
            </div>
            {!uploading && (
              <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--accent-badge-text)] border border-[var(--accent-border)] shadow-xs">
                <UploadCloud className="h-3.5 w-3.5" />
                Pilih {acceptType === "pdf" ? "PDF" : "Gambar"}
              </span>
            )}
          </button>
        )}

        {uploading && (
          <div className="mt-4 w-full overflow-hidden rounded-full bg-white h-2.5 border border-[var(--accent-border)]">
            <div
              className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
