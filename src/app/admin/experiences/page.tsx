"use client";

import React, { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Briefcase,
  Loader2,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import type { Experience } from "@prisma/client";
import { AdminShell } from "@/components/admin/admin-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

interface ExpForm {
  title: string;
  organization: string;
  type: "INTERNSHIP" | "ORGANIZATION" | "COMMITTEE";
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  highlightsText: string;
  imageUrl: string | null;
  sortOrder: number;
}

const EMPTY_FORM: ExpForm = {
  title: "",
  organization: "",
  type: "INTERNSHIP",
  location: "",
  startDate: "",
  endDate: "",
  description: "",
  highlightsText: "",
  imageUrl: null,
  sortOrder: 0,
};

const TYPE_LABELS: Record<string, string> = {
  INTERNSHIP: "Magang",
  ORGANIZATION: "Organisasi",
  COMMITTEE: "Kepanitiaan",
};

export default function AdminExperiencesPage() {
  const [items, setItems] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ExpForm>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadItems = async () => {
    try {
      const res = await fetch("/api/admin/experiences", { cache: "no-store" });
      const json = await res.json();
      if (res.ok) {
        setItems(json.data || []);
      } else {
        toast.error(json.error || "Gagal memuat pengalaman.");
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
        const res = await fetch("/api/admin/experiences", { cache: "no-store" });
        const json = await res.json();
        if (!active) return;
        if (res.ok) {
          setItems(json.data || []);
        } else {
          toast.error(json.error || "Gagal memuat pengalaman.");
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

  const openEdit = (item: Experience) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      organization: item.organization,
      type: (item.type as ExpForm["type"]) || "INTERNSHIP",
      location: item.location ?? "",
      startDate: item.startDate,
      endDate: item.endDate,
      description: item.description,
      highlightsText: (item.highlights || []).join("\n"),
      imageUrl: item.imageUrl ?? null,
      sortOrder: item.sortOrder,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      title: form.title,
      organization: form.organization,
      type: form.type,
      location: form.location,
      startDate: form.startDate,
      endDate: form.endDate,
      description: form.description,
      highlights: form.highlightsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      imageUrl: form.imageUrl,
      sortOrder: Number(form.sortOrder) || 0,
    };

    try {
      const url = editingId
        ? `/api/admin/experiences/${editingId}`
        : "/api/admin/experiences";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Gagal menyimpan pengalaman.");
        return;
      }

      toast.success(json.message || "Pengalaman berhasil disimpan ✨");
      setModalOpen(false);
      await loadItems();
    } catch {
      toast.error("Gagal menghubungi server.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin mau hapus pengalaman ini?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/experiences/${id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Gagal menghapus.");
        return;
      }
      toast.success(json.message || "Berhasil dihapus!");
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch {
      toast.error("Gagal menghapus data.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AdminShell
      title="Pengalaman Magang & Organisasi"
      subtitle="Kelola riwayat magang instansi/perusahaan, organisasi kampus, dan kepanitiaan aku."
      action={
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Tambah Pengalaman
        </Button>
      }
    >
      {loading ? (
        <PortfolioLoading />
      ) : items.length === 0 ? (
        <PortfolioEmptyState
          title="Wah, bagian ini masih kosong melompong nih, nanti aku isi ya!"
          subtitle="Klik tombol 'Tambah Pengalaman' di kanan atas buat mulai mengisi riwayat magang & organisasi."
        />
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  {item.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-16 w-20 rounded-2xl object-cover border border-[#FCE7F3] shrink-0"
                    />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF5F7] text-[#F472B6] border border-[#FCE7F3]">
                      <Briefcase className="h-5 w-5" />
                    </span>
                  )}

                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{TYPE_LABELS[item.type] || item.type}</Badge>
                      <span className="text-xs font-semibold text-slate-400">
                        {item.startDate} — {item.endDate}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#1E293B]">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#BE185D] flex flex-wrap items-center gap-2">
                      <span>{item.organization}</span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 text-xs font-normal text-slate-400">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                      )}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 pt-1">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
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
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Pengalaman" : "Tambah Pengalaman Baru ✨"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Posisi / Peran</Label>
                <Input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Misal: HR Intern / Magang BKD"
                />
              </div>
              <div className="space-y-2">
                <Label>Instansi / Organisasi</Label>
                <Input
                  required
                  value={form.organization}
                  onChange={(e) =>
                    setForm({ ...form, organization: e.target.value })
                  }
                  placeholder="Misal: Badan Kepegawaian Daerah"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Kategori</Label>
                <Select
                  value={form.type}
                  onValueChange={(val) =>
                    setForm({ ...form, type: val as ExpForm["type"] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INTERNSHIP">Magang</SelectItem>
                    <SelectItem value="ORGANIZATION">Organisasi</SelectItem>
                    <SelectItem value="COMMITTEE">Kepanitiaan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Mulai</Label>
                <Input
                  required
                  value={form.startDate}
                  onChange={(e) =>
                    setForm({ ...form, startDate: e.target.value })
                  }
                  placeholder="Feb 2025"
                />
              </div>
              <div className="space-y-2">
                <Label>Selesai</Label>
                <Input
                  required
                  value={form.endDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  placeholder="Jul 2025 / Sekarang"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2 space-y-2">
                <Label>Lokasi (Opsional)</Label>
                <Input
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  placeholder="Bandung / Jakarta (Hybrid)"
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

            <div className="space-y-2">
              <Label>Deskripsi Singkat</Label>
              <Textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Ceritain peran utama aku di sini..."
              />
            </div>

            <div className="space-y-2">
              <Label>Poin Pencapaian (1 baris = 1 poin)</Label>
              <Textarea
                rows={4}
                value={form.highlightsText}
                onChange={(e) =>
                  setForm({ ...form, highlightsText: e.target.value })
                }
                placeholder={"Merapikan 350+ arsip kepegawaian digital\nMenyusun draft Anjab & ABK untuk 4 unit kerja"}
              />
            </div>

            <FileUpload
              label="Foto Kegiatan (Opsional - Vercel Blob)"
              acceptType="image"
              folder="experiences"
              value={form.imageUrl}
              onChange={(url) => setForm({ ...form, imageUrl: url })}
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
