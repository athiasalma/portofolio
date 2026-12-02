"use client";

import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { Skill } from "@prisma/client";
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
import {
  PortfolioEmptyState,
  PortfolioLoading,
} from "@/components/ui/portfolio-states";

interface SkillForm {
  name: string;
  category: "HARD_SKILL" | "SOFT_SKILL";
  level: number;
  description: string;
  icon: string;
  sortOrder: number;
}

const EMPTY_FORM: SkillForm = {
  name: "",
  category: "HARD_SKILL",
  level: 85,
  description: "",
  icon: "sparkles",
  sortOrder: 0,
};

const ICON_OPTIONS = [
  { value: "users", label: "Users (Rekrutmen / SDM)" },
  { value: "clipboard-list", label: "Clipboard (Anjab / ABK)" },
  { value: "folder-check", label: "Folder (Administrasi)" },
  { value: "laptop", label: "Laptop (Office / HRIS)" },
  { value: "heart-handshake", label: "Handshake (Pelayanan BerAKHLAK)" },
  { value: "message-circle-heart", label: "Chat Heart (Komunikasi)" },
  { value: "check-circle", label: "Check (Ketelitian / Waktu)" },
  { value: "palette", label: "Palette (Desain / Canva)" },
  { value: "award", label: "Award (Kompetensi)" },
  { value: "sparkles", label: "Sparkles (Umum)" },
];

export default function AdminSkillsPage() {
  const [items, setItems] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SkillForm>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadItems = async () => {
    try {
      const res = await fetch("/api/admin/skills", { cache: "no-store" });
      const json = await res.json();
      if (res.ok) {
        setItems(json.data || []);
      } else {
        toast.error(json.error || "Gagal memuat daftar keahlian.");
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
        const res = await fetch("/api/admin/skills", { cache: "no-store" });
        const json = await res.json();
        if (!active) return;
        if (res.ok) {
          setItems(json.data || []);
        } else {
          toast.error(json.error || "Gagal memuat daftar keahlian.");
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

  const openEdit = (item: Skill) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      category: (item.category as SkillForm["category"]) || "HARD_SKILL",
      level: item.level,
      description: item.description ?? "",
      icon: item.icon ?? "sparkles",
      sortOrder: item.sortOrder,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = editingId
        ? `/api/admin/skills/${editingId}`
        : "/api/admin/skills";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Gagal menyimpan keahlian.");
        return;
      }

      toast.success(json.message || "Keahlian berhasil disimpan ✨");
      setModalOpen(false);
      await loadItems();
    } catch {
      toast.error("Gagal menghubungi server.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin mau hapus keahlian ini?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/skills/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Gagal menghapus keahlian.");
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
      title="Daftar Keahlian (Skills)"
      subtitle="Kelola hard skills MSDM Aparatur & HR serta soft skills unggulan aku."
      action={
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Tambah Keahlian
        </Button>
      }
    >
      {loading ? (
        <PortfolioLoading />
      ) : items.length === 0 ? (
        <PortfolioEmptyState
          title="Wah, bagian ini masih kosong melompong nih, nanti aku isi ya!"
          subtitle="Klik tombol 'Tambah Keahlian' buat menambahkan skill andalan aku."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-5 flex flex-col justify-between gap-4 h-full">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF5F7] text-[#F472B6] border border-[#FCE7F3]">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-[#1E293B]">
                          {item.name}
                        </h3>
                        <Badge
                          variant={
                            item.category === "HARD_SKILL" ? "default" : "outline"
                          }
                          className="mt-1"
                        >
                          {item.category === "HARD_SKILL"
                            ? "Hard Skill"
                            : "Soft Skill"}
                        </Badge>
                      </div>
                    </div>
                    <span className="text-sm font-extrabold text-[#DB2777]">
                      {item.level}%
                    </span>
                  </div>

                  {item.description && (
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  <div className="h-2 w-full rounded-full bg-[#FFF5F7] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#F472B6]"
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-[#FCE7F3]">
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
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Keahlian" : "Tambah Keahlian Baru ✨"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label>Nama Keahlian</Label>
              <Input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Misal: Analisis Jabatan (Anjab & ABK)"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Kategori</Label>
                <Select
                  value={form.category}
                  onValueChange={(val) =>
                    setForm({ ...form, category: val as SkillForm["category"] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HARD_SKILL">Hard Skill</SelectItem>
                    <SelectItem value="SOFT_SKILL">Soft Skill</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Ikon</Label>
                <Select
                  value={form.icon}
                  onValueChange={(val) => setForm({ ...form, icon: val })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ICON_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Level Penguasaan ({form.level}%)</Label>
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={form.level}
                  onChange={(e) =>
                    setForm({ ...form, level: Number(e.target.value) })
                  }
                  className="w-full accent-[#F472B6] cursor-pointer"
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
              <Label>Deskripsi Singkat (Opsional)</Label>
              <Textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Jelaskan singkat pengalaman praktik keahlian ini..."
              />
            </div>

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
