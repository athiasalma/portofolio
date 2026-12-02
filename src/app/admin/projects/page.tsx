"use client";

import React, { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  FolderHeart,
  Star,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import type { Project } from "@prisma/client";
import { AdminShell } from "@/components/admin/admin-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { FileUpload } from "@/components/ui/file-upload";
import {
  PortfolioEmptyState,
  PortfolioLoading,
} from "@/components/ui/portfolio-states";

interface ProjectForm {
  title: string;
  category: string;
  summary: string;
  description: string;
  role: string;
  period: string;
  tagsText: string;
  thumbnailUrl: string | null;
  externalUrl: string;
  featured: boolean;
  sortOrder: number;
}

const EMPTY_FORM: ProjectForm = {
  title: "",
  category: "Riset & Skripsi",
  summary: "",
  description: "",
  role: "",
  period: "",
  tagsText: "",
  thumbnailUrl: null,
  externalUrl: "",
  featured: false,
  sortOrder: 0,
};

export default function AdminProjectsPage() {
  const [items, setItems] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectForm>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadItems = async () => {
    try {
      const res = await fetch("/api/admin/projects", { cache: "no-store" });
      const json = await res.json();
      if (res.ok) {
        setItems(json.data || []);
      } else {
        toast.error(json.error || "Gagal memuat daftar proyek.");
      }
    } catch {
      toast.error("Koneksi ke server bermasalah.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/projects", { cache: "no-store" });
        const json = await res.json();
        if (!active) return;
        if (res.ok) {
          setItems(json.data || []);
        } else {
          toast.error(json.error || "Gagal memuat daftar proyek.");
        }
      } catch {
        if (active) toast.error("Koneksi ke server bermasalah.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, sortOrder: items.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (item: Project) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      summary: item.summary,
      description: item.description,
      role: item.role ?? "",
      period: item.period ?? "",
      tagsText: (item.tags || []).join(", "),
      thumbnailUrl: item.thumbnailUrl ?? null,
      externalUrl: item.externalUrl ?? "",
      featured: item.featured,
      sortOrder: item.sortOrder,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      title: form.title,
      category: form.category,
      summary: form.summary,
      description: form.description,
      role: form.role,
      period: form.period,
      tags: form.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      thumbnailUrl: form.thumbnailUrl,
      externalUrl: form.externalUrl,
      featured: form.featured,
      sortOrder: Number(form.sortOrder) || 0,
    };

    try {
      const url = editingId
        ? `/api/admin/projects/${editingId}`
        : "/api/admin/projects";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Gagal menyimpan proyek.");
        return;
      }

      toast.success(json.message || "Proyek berhasil disimpan ✨");
      setModalOpen(false);
      await loadItems();
    } catch {
      toast.error("Gagal menghubungi server.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin mau hapus proyek ini? File thumbnail-nya juga akan dihapus.")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Gagal menghapus proyek.");
        return;
      }
      toast.success(json.message || "Proyek berhasil dihapus!");
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch {
      toast.error("Gagal menghapus data.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AdminShell
      title="Portofolio Proyek & Riset"
      subtitle="Kelola karya skripsi, riset administrasi publik, inovasi HRIS, dan desain infografis rekrutmen."
      action={
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Tambah Proyek
        </Button>
      }
    >
      {loading ? (
        <PortfolioLoading />
      ) : items.length === 0 ? (
        <PortfolioEmptyState
          title="Wah, bagian ini masih kosong melompong nih, nanti aku isi ya!"
          subtitle="Klik tombol 'Tambah Proyek' buat memajang riset, skripsi, atau karya HR terbaik aku."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden flex flex-col">
              <div className="relative h-40 w-full bg-[#FFF5F7] border-b border-[#FCE7F3] flex items-center justify-center overflow-hidden">
                {item.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <FolderHeart className="h-10 w-10 text-[#F472B6]/60" />
                )}
                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <Badge className="bg-white/95">{item.category}</Badge>
                  {item.featured && (
                    <Badge variant="solid">
                      <Star className="h-3 w-3 fill-current" />
                      Unggulan
                    </Badge>
                  )}
                </div>
              </div>

              <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#1E293B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {item.summary}
                  </p>
                  {item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-[#FFF5F7] px-2 py-0.5 text-[11px] font-medium text-slate-600 border border-[#FCE7F3]"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#FCE7F3]">
                  {item.externalUrl ? (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#DB2777] hover:underline"
                    >
                      Buka Link
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400">Tanpa tautan</span>
                  )}

                  <div className="flex items-center gap-1.5">
                    <Button
                      size="sm"
                      variant="soft"
                      onClick={() => openEdit(item)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-rose-500 hover:bg-rose-50 hover:text-rose-600"
                      disabled={deletingId === item.id}
                      onClick={() => handleDelete(item.id)}
                    >
                      {deletingId === item.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Proyek Portofolio" : "Tambah Proyek Baru ✨"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label>Judul Proyek / Riset</Label>
              <Input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Misal: Skripsi Digitalisasi Layanan Kepegawaian"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Kategori</Label>
                <Input
                  required
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  placeholder="Riset & Skripsi"
                />
              </div>
              <div className="space-y-2">
                <Label>Peran (Opsional)</Label>
                <Input
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder="Peneliti Utama"
                />
              </div>
              <div className="space-y-2">
                <Label>Periode / Tahun</Label>
                <Input
                  value={form.period}
                  onChange={(e) => setForm({ ...form, period: e.target.value })}
                  placeholder="2025"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Ringkasan Singkat (Tampil di Kartu)</Label>
              <Textarea
                required
                rows={2}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                placeholder="Ringkasan 1-2 kalimat yang bikin penasaran..."
              />
            </div>

            <div className="space-y-2">
              <Label>Deskripsi Lengkap (Tampil di Modal Detail)</Label>
              <Textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Ceritakan latar belakang, metode, peran aku, dan hasil nyatanya..."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Tags (Pisahkan dengan koma)</Label>
                <Input
                  value={form.tagsText}
                  onChange={(e) =>
                    setForm({ ...form, tagsText: e.target.value })
                  }
                  placeholder="Skripsi, BerAKHLAK, HRIS, SOP"
                />
              </div>
              <div className="space-y-2">
                <Label>Link Dokumen / Demo / Canva (Opsional)</Label>
                <Input
                  value={form.externalUrl}
                  onChange={(e) =>
                    setForm({ ...form, externalUrl: e.target.value })
                  }
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 items-center">
              <div className="flex items-center justify-between rounded-2xl border border-[#FCE7F3] bg-[#FFF5F7] px-4 py-3">
                <div>
                  <p className="text-sm font-bold text-[#1E293B]">
                    Jadikan Karya Unggulan
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Tampil paling atas dengan badge bintang.
                  </p>
                </div>
                <Switch
                  checked={form.featured}
                  onCheckedChange={(checked) =>
                    setForm({ ...form, featured: checked })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Urutan Tampil</Label>
                <Input
                  type="number"
                  value={form.sortOrder}
                  onChange={(e) =>
                    setForm({ ...form, sortOrder: Number(e.target.value) })
                  }
                />
              </div>
            </div>

            <FileUpload
              label="Thumbnail Proyek (Vercel Blob)"
              acceptType="image"
              folder="projects"
              value={form.thumbnailUrl}
              onChange={(url) => setForm({ ...form, thumbnailUrl: url })}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setModalOpen(false)}
              >
                Batal
              </Button>
              <Button type="submit" disabled={saving}>
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                {editingId ? "Simpan Perubahan" : "Tambahkan"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AdminShell>
  );
}
